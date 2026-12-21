# Publishing Day Checklist — Quiet Levers

Run this in the Substack **web** editor (the mobile app is missing half of these controls).
Companion to the `ql-seo-check` skill, which produces the values you paste in Step 1.

---

## Every post

### 1. Paste the SEO panel
- [ ] **Title** — top line of the editor
- [ ] **Subtitle** — under the title
- [ ] **SEO description** — Post settings → SEO & Social → Description
- [ ] **URL slug** — Post settings → SEO & Social → URL  ⚠️ **pre-publish only.** Changing it after
      publish breaks every existing link to the post.
- [ ] **Social preview image** — Post settings → SEO & Social → Image. Never skip this; a post with
      a preview image averages roughly twice the signups of one without.

### 2. Alt text on every image
Click the image → **three dots, top-right** → *Edit alt text* → type it → OK.
(Some images show an **ALT** button on the preview instead. Right-click works too.)

- [ ] Every image has alt text — screenshots especially, since they carry the how-to

**How to write it:** describe what is literally on screen, in one sentence, the way you'd say it to
someone on the phone. Skip "image of" / "screenshot of" — that's assumed.

> ✅ `The kimi.ps1 launcher script showing four environment variables pointing Claude Code at Moonshot's endpoint`
> ❌ `kimi screenshot` · ❌ `Kimi K3 Claude Code AI model comparison SEO`

**Alt text is not a caption.** The caption is visible and adds commentary; alt text is invisible and
describes. Don't put the same words in both.

If the keyword doesn't fit an honest description, leave it out. Forced alt text reads as spam to
both Google and a screen reader.

### 3. Internal links — both directions
Highlight the words → `Ctrl+K` → paste the URL. Anchor the **descriptive phrase**
(`variance commentary`), never `here` or `read more` — the linked words tell Google what's at
the other end.

- [ ] **Backward:** 2–3 links from this post to older related posts *(do while drafting)*
- [ ] **Forward:** open 1–2 older related posts and add a line linking to this new one
      *(do right after publishing)*

The forward links are the step everyone skips. Old posts have accumulated credibility with Google
and the new post has none — linking old → new passes some along and gets the new post crawled
sooner. Budget two minutes.

### 4. Last look
- [ ] At least one heading is in the question form a reader would actually type
- [ ] The 2–3 sentences under that heading answer it completely, standalone — that's the block
      Google's snippet and AI answer engines lift
- [ ] Voice and the W-2 guardrail intact — SEO never wins that argument

---

## One-time setup — not done yet

Three things worth doing once; they compound across every post after.

- [ ] **Google Search Console.** Substack generates the sitemap automatically; connect GSC and
      submit it. Until this exists, every keyword choice is judgment rather than data — this is the
      one change that fixes that.
- [ ] **Substack Sections for the three lanes.** Each Section becomes its own indexable page.
      Lane A (Finance/FP&A) · Lane B (Parent + household) · Lane C (General workflows) — the
      taxonomy in `context/brand.md` currently lives only on paper. Roughly ten minutes.
- [ ] **Decide on a custom domain.** Real tradeoff: the Substack subdomain borrows Substack's
      authority, your own domain starts at zero and dips for a few weeks. But the equity becomes
      yours and your links survive leaving Substack. The switching cost only grows with the archive
      — cheapest at 7 posts, painful at 70.

## Don't bother
Keyword density tricks, meta keywords, backlink services, schema markup, page-speed work. Substack
owns the template, so that effort has nowhere to land.
