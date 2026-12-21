"""tree.py: numbers, replies and quote checks behind the Quiet Levers opportunity tree.

  python tools/tree/tree.py snapshot [--month YYYY-MM]    month numbers from daily-log.csv -> tree-history.js, post counts -> tree-data.js
  python tools/tree/tree.py pull [--month YYYY-MM]        new public replies -> inputs/data/<today>/ and outputs/tree/new-<month>.json
  python tools/tree/tree.py propose [--month YYYY-MM]     outputs/tree/proposed-<month>.json -> "waiting for your OK" on the page
  python tools/tree/tree.py approve all | <id> [--card X] count a proposal
  python tools/tree/tree.py reject all | <id> [...]       drop a proposal
  python tools/tree/tree.py talk --card X --who "CFO, conversation 3" --date YYYY-MM-DD --q "..." [--fin]
  python tools/tree/tree.py set <month> <liFollowers|yt|buyers|revenue> <number>
  python tools/tree/tree.py check | status | month

Month defaults to the current one, or to last month during the first 7 days (a late run still closes the right month).
Quotes must match the raw reply word for word or they are refused. Public Substack endpoints only; nothing is posted.
"""
import argparse, csv, datetime as dt, json, os, re, sys, time, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
TREE = ROOT / 'Quiet Levers Planning' / 'opportunity-tree'
DATA, HIST = TREE / 'tree-data.js', TREE / 'tree-history.js'
LOG, RAW, OUT = ROOT / 'inputs/substack-stats/daily-log.csv', ROOT / 'inputs/data', ROOT / 'outputs/tree'
ME, MANUAL = 510230655, ('liFollowers', 'yt', 'buyers', 'revenue')
TODAY = dt.date.today()


def default_month():
    d = TODAY.replace(day=1) - dt.timedelta(days=1) if TODAY.day <= 7 else TODAY
    return d.strftime('%Y-%m')

def month_end(m):
    y, k = map(int, m.split('-'))
    return (dt.date(y + k // 12, k % 12 + 1, 1) - dt.timedelta(days=1)).isoformat()

def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + '.tmp')
    tmp.write_text(text, encoding='utf-8')
    for i in range(10):  # OneDrive can hold the file for a moment
        try:
            return os.replace(tmp, path)
        except PermissionError:
            time.sleep(1)
    raise SystemExit(f'could not write {path}: file is locked')

def load_js(path):
    s = path.read_text(encoding='utf-8')
    i = s.index(' = ', s.index('\nwindow.'))  # the comment above may contain ' = ' too
    return s[:i], json.loads(s[i + 3:].strip().rstrip(';'))

def save_js(path, head, obj):
    write(path, head + ' = ' + json.dumps(obj, ensure_ascii=False, indent=1) + ';\n')

def load_json(path, default):
    return json.loads(path.read_text(encoding='utf-8')) if path.exists() else default

def save_json(path, obj):
    write(path, json.dumps(obj, ensure_ascii=False, indent=1))

def norm(s):
    for a, b in (('\u2019', "'"), ('\u2018', "'"), ('\u201c', '"'), ('\u201d', '"')):
        s = s.replace(a, b)
    return re.sub(r'\s+', ' ', s).strip()

def newest(name):
    files = sorted(RAW.glob('????-??-??/' + name))
    return files[-1] if files else None

def num(x):
    try:
        return int(float(x))
    except (TypeError, ValueError):
        return 0

def cards(T):
    return {c['id']: c for b in T['branches'] for c in b['cards']}


def snapshot(month):
    rows = [r for r in csv.DictReader(LOG.open(encoding='utf-8-sig')) if r['date'] <= month_end(month)]
    days = sorted({r['date'] for r in rows if r['item_id'] == 'pub-total' and r['date'].startswith(month)})
    if not days:
        raise SystemExit(f'no daily numbers for {month} in daily-log.csv')
    asof = days[-1]
    R = {r['item_id']: r for r in rows if r['date'] == asof}
    src = lambda *names: sum(num(R.get('src:' + n, {}).get('subs')) for n in names)
    total = num(R['pub-total']['subs'])
    s = dict(notes=src('Substack > Notes'), substack=src('Substack') - src('Substack > Notes'), direct=src('Direct', 'Direct to App'),
             linkedin=src('LinkedIn'), search=src('Google', 'Bing', 'Yahoo', 'DuckDuckGo', 'Qwant', 'Brave'))
    s['other'] = total - sum(s.values())
    raw = load_json(LOG.parent / 'daily' / f'{asof}.json', {})
    head, H = load_js(HIST)
    old = next((m for m in H['months'] if m['month'] == month), {})
    new = dict(month=month, asOf=asof, subs=total, paid=(raw.get('publication') or {}).get('paid_subscribers'), sources=s,
               liVisits=num(R.get('src:LinkedIn', {}).get('traffic')),
               days=[[r['date'], num(r['subs'])] for r in rows if r['item_id'] == 'pub-total' and r['date'].startswith(month)])
    for k in MANUAL + ('read', 'readReviewed'):
        new[k] = old.get(k)
    H['months'] = sorted([m for m in H['months'] if m['month'] != month] + [new], key=lambda m: m['month'])
    save_js(HIST, head, H)
    if month != H['months'][-1]['month']:
        return print(f'{month}: {total} subscribers as of {asof} (older month, post counts left alone)')
    dhead, T = load_js(DATA)
    on = {}
    for c in cards(T).values():
        for p in c['posts']:
            on[p['id']] = p
            if p['id'] in R:
                p['d'], p['n'] = num(R[p['id']]['subs']), num(R[p['id']]['subs_via_notes'])
    save_js(DATA, dhead, T)
    skip = set(on) | set(T['ignoredPosts']) | {p.get('id_post') for p in T['proposed']}
    f = OUT / f'new-{month}.json'
    N = load_json(f, dict(month=month, replies=[], posts=[]))
    N['posts'] = [dict(id=k, title=r['text'].strip(), posted=r['posted'], subs=num(r['subs']), via_notes=num(r['subs_via_notes']))
                  for k, r in R.items() if r['type'] == 'post' and k not in skip]
    save_json(f, N)
    print(f'{month}: {total} subscribers as of {asof}; {len(N["posts"])} posts not on the tree yet')


def get(url, tries=4):
    for i in range(tries):
        try:
            return json.load(urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=25))
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == tries - 1:
                raise
            time.sleep(15 * (i + 1))

def walk(o, hit):
    if isinstance(o, dict):
        if 'body' in o and 'user_id' in o and o['user_id'] != ME and o.get('body'):
            hit(o)
        for v in o.values():
            walk(v, hit)
    elif isinstance(o, list):
        for v in o:
            walk(v, hit)

def pull(month):
    prev_file, state_file = newest('reader-replies.json'), newest('reader-replies-state.json')
    prev, state = load_json(prev_file, []) if prev_file else [], load_json(state_file, {}) if state_file else {}
    jobs, cur = [], None
    while True:
        d = get('https://quietlevers.substack.com/api/v1/archive?sort=new&limit=25' + (f'&cursor={urllib.parse.quote(cur)}' if cur else ''))
        jobs += [('p%s' % p['id'], p.get('comment_count') or 0, p['title'], f"https://quietlevers.substack.com/api/v1/post/{p['id']}/comments?all_comments=true&sort=best_first") for p in d['posts']]
        cur = d.get('nextCursor')
        if not cur or not d['posts']:
            break
        time.sleep(.5)
    cur = None
    while True:
        d = get(f'https://substack.com/api/v1/reader/feed/profile/{ME}?types%5B%5D=note' + (f'&cursor={urllib.parse.quote(cur)}' if cur else ''))
        for i in d.get('items', []):
            c = i.get('comment')
            if c and c.get('user_id') == ME:
                jobs.append(('n%s' % c['id'], c.get('children_count') or 0, (c.get('body') or '')[:70], f"https://substack.com/api/v1/reader/comment/{c['id']}/replies"))
        cur = d.get('nextCursor')
        if not cur or not d.get('items'):
            break
        time.sleep(.4)
    todo = [j for j in jobs if j[1] and state.get(j[0]) != j[1]]  # only threads whose reply count moved
    found, failed = [], []
    def fetch(j):
        t = time.time()
        try:
            def hit(o):
                found.append(dict(source='Post comment' if j[0][0] == 'p' else 'Note reply', on=j[2], name=o.get('name') or '', uid=o['user_id'], date=(o.get('date') or '')[:10], body=o['body']))
            walk(get(j[3]), hit)
            state[j[0]] = j[1]
        except Exception as e:
            failed.append(f'{j[2][:40]} ({str(e)[:40]})')
        time.sleep(max(0, 2.6 - (time.time() - t)))
    with ThreadPoolExecutor(3) as ex:
        list(ex.map(fetch, todo))
    known = {(r['uid'], r['body']) for r in prev}
    new = []
    for r in found:
        if (r['uid'], r['body']) not in known:
            known.add((r['uid'], r['body']))
            new.append(r)
    folder = RAW / TODAY.isoformat()
    save_json(folder / 'reader-replies.json', sorted(prev + new, key=lambda r: r['date']))
    save_json(folder / 'reader-replies-state.json', state)
    f = OUT / f'new-{month}.json'
    N = load_json(f, dict(month=month, replies=[], posts=[]))
    left = [r for r in N['replies'] if not r.get('sorted')]
    earlier = [g for g in sorted(OUT.glob('new-????-??.json')) if g.name < f.name]  # a month whose sorting step failed
    for g in earlier:
        left += [r for r in load_json(g, {})['replies'] if not r.get('sorted')]
    N['replies'] = left + [{k: r[k] for k in ('name', 'date', 'source', 'on', 'body')} for r in new]
    save_json(f, N)
    for g in earlier:
        E = load_json(g, {})
        if any(not r.get('sorted') for r in E['replies']):
            for r in E['replies']:
                r['sorted'] = True
            save_json(g, E)
    head, T = load_js(DATA)
    T['asOf'] = TODAY.isoformat()
    save_js(DATA, head, T)
    print(f'{len(todo)} threads read, {len(new)} new replies, {len(N["replies"])} to sort' + (f'; {len(failed)} threads failed, retried next run: {failed[:3]}' if failed else ''))


def find(raw, who, q):
    return [r for r in raw if r['name'].strip() == who.strip() and norm(q) in norm(r['body'])]

def propose(month):
    P, N = load_json(OUT / f'proposed-{month}.json', None), load_json(OUT / f'new-{month}.json', dict(replies=[], posts=[]))
    if P is None:
        raise SystemExit(f'outputs/tree/proposed-{month}.json is missing')
    raw, (head, T) = load_json(newest('reader-replies.json'), []), load_js(DATA)
    ids, have = cards(T), {(e['who'], norm(e['q'])) for e in T['evidence'] + T['proposed'] + T.get('rejected', []) if e.get('q')}
    seq = T.setdefault('lastId', {})  # ids are never reused, so an id always means the same quote
    k, added, nq, bad = seq.get(month, 0), 0, 0, []
    decided = {p['id'] for c in ids.values() for p in c['posts']} | set(T['ignoredPosts']) | {q.get('id_post') for q in T['proposed']}
    for x in P.get('quotes', []):
        m = find(raw, x['who'], x['q'])
        if x['card'] not in ids or not m or len(x['q'].split()) < 3:
            bad.append(f"{x['who']}: {x['q'][:50]}")
        elif (m[0]['name'].strip(), norm(x['q'])) not in have:
            k, added, nq, r = k + 1, added + 1, nq + 1, m[0]
            have.add((r['name'].strip(), norm(x['q'])))
            T['proposed'].append(dict(id=f'N{month}-{k}', card=x['card'], who=r['name'].strip(), date=r['date'], src=r['source'],
                                      on=norm(r['on']), q=x['q'].strip(), fin=bool(x.get('fin')), why=x.get('why', '')))
    posts = {p['id']: p for p in N['posts']}
    for x in P.get('posts', []):
        p = posts.get(x['id'])
        if x['id'] in decided:
            continue
        if not p or x['card'] not in ids:
            bad.append(f"post {x['id']}")
        else:
            decided.add(x['id'])
            k, added = k + 1, added + 1
            T['proposed'].append(dict(id=f'N{month}-{k}', card=x['card'], id_post=x['id'], why=x.get('why', ''),
                                      t=f"{p['title']}, {dt.date.fromisoformat(p['posted']).strftime('%b %d').replace(' 0', ' ')}", d=p['subs'], n=p['via_notes']))
    seq[month] = k
    save_js(DATA, head, T)
    fresh = sum(not r.get('sorted') for r in N['replies'])
    for r in N['replies']:
        r['sorted'] = True
    save_json(OUT / f'new-{month}.json', N)
    if P.get('read') and (fresh or added or not N['replies']):
        counted = [f"{fresh} new {'reply' if fresh == 1 else 'replies'} since the last update, {nq} suggested for a card."] if fresh else ['No new replies since the last update.']
        hh, H = load_js(HIST)
        for m in H['months']:
            if m['month'] == month:
                m['read'], m['readReviewed'] = P['read'][:4] + counted, False
        save_js(HIST, hh, H)
    print(f'{added} proposals waiting; {len(bad)} refused' + (f': {bad}' if bad else ''))


def decide(ids, yes, card=None):
    head, T = load_js(DATA)
    C, left, n = cards(T), [], 0
    if card and card not in C:
        raise SystemExit(f'no card {card}')
    missing = set(ids) - {p['id'] for p in T['proposed']} - {'all'}
    if missing:
        raise SystemExit(f'no such proposal: {sorted(missing)}')
    for p in T['proposed']:
        if 'all' not in ids and p['id'] not in ids:
            left.append(p)
            continue
        n += 1
        if 'id_post' in p:
            if yes:
                C[card or p['card']]['posts'].append(dict(t=p['t'], id=p['id_post'], d=p['d'], n=p['n']))
            else:
                T['ignoredPosts'].append(p['id_post'])
        elif not yes:
            T.setdefault('rejected', []).append(dict(who=p['who'], q=p['q']))
        else:
            T['evidence'].append(dict(card=card or p['card'], **{k: p[k] for k in ('who', 'date', 'src', 'on', 'q', 'fin')}))
    T['proposed'] = left
    save_js(DATA, head, T)
    print(f'{n} {"approved" if yes else "rejected"}, {len(left)} still waiting')

def talk(a):
    head, T = load_js(DATA)
    if a.card not in cards(T):
        raise SystemExit(f'no card {a.card}')
    T['evidence'].append(dict(card=a.card, who=a.who, date=a.date, src='Conversation', on='Conversation', q=a.q, fin=a.fin))
    save_js(DATA, head, T)
    print('added')

def setval(month, key, value):
    if key not in MANUAL:
        raise SystemExit(f'key must be one of {MANUAL}')
    head, H = load_js(HIST)
    m = next((m for m in H['months'] if m['month'] == month), None)
    if not m:
        raise SystemExit(f'no snapshot for {month} yet')
    m[key] = float(value) if '.' in value else int(value)
    save_js(HIST, head, H)
    print(month, key, m[key])

def check():
    _, T = load_js(DATA)
    _, H = load_js(HIST)
    raw, ids, bad, seen = load_json(newest('reader-replies.json'), []), cards(T), [], set()
    for e in T['evidence'] + [p for p in T['proposed'] if 'q' in p]:
        k = (e['who'], norm(e['q']))
        if e['card'] not in ids:
            bad.append(f'unknown card {e["card"]}: {e["q"][:40]}')
        if k in seen:
            bad.append(f'counted twice: {e["who"]}: {e["q"][:40]}')
        if e['src'] != 'Conversation' and not find(raw, e['who'], e['q']):
            bad.append(f'not word for word: {e["who"]}: {e["q"][:40]}')
        seen.add(k)
    posts = [p['id'] for c in ids.values() for p in c['posts']]
    bad += [f'post on two cards: {p}' for p in set(posts) if posts.count(p) > 1]
    bad += [f'{m["month"]}: sources do not add up' for m in H['months'] if sum(m['sources'].values()) != m['subs'] or min(m['sources'].values()) < 0]
    if [m['month'] for m in H['months']] != sorted({m['month'] for m in H['months']}):
        bad.append('months out of order')
    print('\n'.join(['CHECK FAILED'] + bad) if bad else f'check ok: {len(T["evidence"])} quotes, {len({e["who"] for e in T["evidence"]})} people, {len(T["proposed"])} waiting, {len(H["months"])} months')
    return 1 if bad else 0

def status(month):
    _, T = load_js(DATA)
    N = load_json(OUT / f'new-{month}.json', dict(replies=[], posts=[]))
    print(json.dumps(dict(month=month, waiting=T['proposed'], unsorted=sum(not r.get('sorted') for r in N['replies']), new_posts=len(N['posts'])), ensure_ascii=False, indent=1))


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sp = ap.add_subparsers(dest='cmd', required=True)
    for c in ('snapshot', 'pull', 'propose', 'status', 'check', 'month'):
        sp.add_parser(c).add_argument('--month', default=default_month())
    for c in ('approve', 'reject'):
        x = sp.add_parser(c); x.add_argument('ids', nargs='+'); x.add_argument('--card')
    x = sp.add_parser('talk')
    for f in ('card', 'who', 'date', 'q'):
        x.add_argument('--' + f, required=True)
    x.add_argument('--fin', action='store_true')
    x = sp.add_parser('set'); x.add_argument('month'); x.add_argument('key'); x.add_argument('value')
    a = ap.parse_args()
    if a.cmd == 'check': sys.exit(check())
    if a.cmd == 'month': print(a.month)
    elif a.cmd in ('approve', 'reject'): decide(a.ids, a.cmd == 'approve', a.card)
    elif a.cmd == 'talk': talk(a)
    elif a.cmd == 'set': setval(a.month, a.key, a.value)
    else: dict(snapshot=snapshot, pull=pull, propose=propose, status=status)[a.cmd](a.month)
