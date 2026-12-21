const UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36";
const sleep=ms=>new Promise(r=>setTimeout(r,ms));const get=async(u,t=0)=>{await sleep(2500);const r=await fetch(u,{headers:{"user-agent":UA,accept:"application/json"}});if(r.status===429&&t<4){await sleep(20000*(t+1));return get(u,t+1);}if(!r.ok)throw new Error(u+" "+r.status);return r.json();};
const handle=process.argv[2]||"quietlevers";
const p=await get(`https://substack.com/api/v1/user/${handle}/public_profile`);
const out=[];let cursor=null;
for(let i=0;i<(+process.argv[3]||40);i++){const u=new URL(`https://substack.com/api/v1/reader/feed/profile/${p.id}`);u.searchParams.append("types[]","note");if(cursor)u.searchParams.set("cursor",cursor);
 const d=await get(u);for(const it of d.items||[]){const c=it.comment;if(it.type!=="comment"||!c)continue;
 out.push({id:c.id,date:c.date,body:c.body,likes:c.reaction_count||0,restacks:c.restacks||0,replies:c.children_count||0,isReply:!!c.ancestor_path,att:(c.attachments||[]).map(a=>a.type),hasPost:!!it.post,postTitle:it.post?.title||null,postPub:it.publication?.name||null,url:`https://substack.com/@${c.handle}/note/c-${c.id}`});}
 cursor=d.nextCursor;if(!cursor)break;}
console.error(`followers=${p.followerCount} subs=${p.subscriberCountString} notes=${out.length}`);
console.log(JSON.stringify(out,null,1));
