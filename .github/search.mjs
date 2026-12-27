import {readFileSync as read,writeFileSync as write,renameSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {setTimeout as wait} from 'node:timers/promises';
import assert from 'node:assert/strict';
const base='https://www.gzxxschool.cn/', file=process.argv[2];
const xml=read('sitemap.xml','utf8').trim();
const urls=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
assert(urls.includes(base)&&new Set(urls).size===urls.length);
const hash=s=>createHash('sha256').update(s.replaceAll('\r\n','\n')).digest('hex');
const versions={}, bodyVersions={};
// Keep deployment checks on the full file. Only page-specific content drives re-submission.
function pageVersion(html,u){
  const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  if(!main)return hash(html);
  const body=main[1].replace(/<aside class="(?:wx-side|story-side)"[^>]*>[\s\S]*?<\/aside>/gi,'')
    .replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/gi,'');
  const meta=html.match(/<title>[^<]*<\/title>|<meta name="(?:description|robots)"[^>]*>|<link rel="canonical"[^>]*>/gi);
  const graph=[];
  for(const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)){
    const obj=JSON.parse(m[1]);
    for(const n of obj['@graph']??[obj]){
      if(n['@type']==='WebSite')continue;
      if(n['@type']==='School'&&!['','about/','parents/','admissions/','contact/'].includes(u.slice(base.length)))continue;
      graph.push(n);
    }
  }
  return hash(JSON.stringify([meta,body.replace(/\s+/g,' ').trim(),graph]));
}
for(const u of urls){
  assert(u.startsWith(base)&&/^(?:[\w-]+\/)*$/.test(u.slice(base.length)));
  const html=read(u.slice(base.length)+'index.html','utf8');
  versions[u]=hash(html);
  bodyVersions[u]=pageVersion(html,u);
}
if(process.argv.includes('--seed')){
  write(file,JSON.stringify({baidu:{},indexnow:versions},null,2)+'\n');process.exit(0);
}
const state=JSON.parse(read(file,'utf8'));
// Backfill only from exact old receipts. Never create a receipt by migration.
const content=state.contentV2??={baidu:{},indexnow:{}};
let migrated=0;
for(const k of ['baidu','indexnow'])for(const u of urls){
  if(!content[k][u]&&state[k][u]===versions[u]){
    content[k][u]=bodyVersions[u];migrated++;
  }
}
function record(k,u){
  state[k][u]=versions[u];
  content[k][u]=bodyVersions[u];
}
function save(){
  write(file+'.tmp',JSON.stringify(state,null,2)+'\n');renameSync(file+'.tmp',file);
}
const today=new Date(Date.now()+8*3600000).toISOString().slice(0,10);
const priority=['','admissions/','post/transfer-spring/','contact/','about/','parents/','primary/','junior/'].map(p=>base+p);
const ordered=[...new Set([...priority,...urls])].filter(u=>versions[u]);
const focus=[
  'post/fee/','teachers/','post/primary/','post/junior/','post/transition/',
  'campus/','outcomes/','arts/','defense/','post/ccnu/',
  'post/story-defense-curriculum/','baseball/','post/softball/','community/','history/',
  'group/','post/family-meetings/','post/class-routines/','post/teaching/','life/',
  'notices/','news/','chronicles/','chair/','post/midterm-awards/',
  'post/learning-motivation/','post/seeing/','post/story-campus-visit/','gallery/','films/'
].map(p=>base+p);
const archive=new Set([
  'post/plan/','post/policy/','post/story-menu-week-15/','post/story-menu-week-12/','post/story-menu-week-7/','post/story-enrolment-2026/','post/story-autumn-2026/','post/story-spring-2026/','post/story-autumn-2025-update/','post/story-autumn-2025-intake/',
  'post/story-autumn-2025/','post/story-new-year-2025/','post/story-return-autumn-2024/','post/story-autumn-2024/','post/story-term-2023/','post/story-spring-2024/','post/story-holiday-safety/','post/story-cambridge-2022/','post/story-national-holiday-2026/','post/story-menu-week-2/'
].map(p=>base+p));
const baiduOrder=[...new Set([...priority,...focus,...urls.filter(u=>!archive.has(u)),...urls])]
  .filter(u=>versions[u]);
const queue=k=>{
  const pending=(k==='baidu'?baiduOrder:ordered).filter(u=>!state[k][u]||content[k][u]!==bodyVersions[u]);
  if(k!=='baidu')return pending;
  // Keep the existing priority within each group. Site-wide edits must not
  // spend the daily quota on updates while unseen URLs are still waiting.
  const unseen=[],updates=[];
  for(const u of pending){
    if(Object.hasOwn(state.baidu,u))updates.push(u);
    else unseen.push(u);
  }
  return unseen.concat(updates);
};
const report=s=>{
  console.log(s);
  if(process.env.GITHUB_STEP_SUMMARY)write(process.env.GITHUB_STEP_SUMMARY,s+'\n\n',{flag:'a'});
};
const request=(u,opts={})=>fetch(u,{...opts,redirect:'error',signal:AbortSignal.timeout(25000)});
async function live(u,expected){
  for(let i=0;i<7;i++){
    try {const r=await request(u);if(r.ok&&hash((await r.text()).trimEnd())===expected)return;}catch{}
    if(i<6)await wait(15000);
  }
  throw Error('Not live');
}
const checked=new Set();
async function check(batch){
  for(const u of batch)if(!checked.has(u)){
    await live(u,hash(read(u.slice(base.length)+'index.html','utf8').trimEnd()));checked.add(u);
  }
}
async function baidu(){
  let pending=queue('baidu');
  if(!pending.length)return report('百度无变化');
  if(state.exhausted===today)return report('百度今日额度已用完，等待次日');
  const token=process.env.BAIDU_TOKEN;
  assert(token&&/^[a-z0-9]+$/i.test(token));
  const endpoint='http://data.zz.baidu.com/urls?site='+base.slice(0,-1)+'&token='+token;
  let size=1;
  while(pending.length){
    const batch=pending.slice(0,size);
    await check(batch);
    const r=await request(endpoint,{method:'POST',headers:{'Content-Type':'text/plain'},body:batch.join('\n')});
    const data=await r.json();
    if(data.error===400&&/over quota|quota exceeded|daily limit/i.test(data.message)){
      if(size>1){size=1;continue}
      state.exhausted=today;save();return report('百度今日额度已用完，保留队列');
    }
    if(!r.ok||data.success!==batch.length||!Number.isSafeInteger(data.remain)||data.remain<0){
      report('百度未确认整批接收，HTTP '+r.status+'，错误类型 '+(['site error','token is not valid','not same site','not valid','over quota','site not verified'].includes(data.message)?data.message:'其他'));throw Error();
    }
    for(const u of batch)record('baidu',u);
    state.lastBaidu={day:today,remain:data.remain};
    if(!data.remain)state.exhausted=today;
    save();report('百度接收 '+batch.length+' 条，余额 '+data.remain);
    if(!data.remain)break;
    pending=pending.slice(batch.length);size=Math.min(data.remain,20);
  }
}
async function indexnow(){
  const pending=queue('indexnow');
  if(!pending.length)return report('IndexNow 无变化');
  const key='13cca2f9bd90fd7e88e51c5618f8d5de',keyLocation=base+key+'.txt';
  await live(keyLocation,hash(key));
  await check(pending);
  const r=await request('https://api.indexnow.org/indexnow',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({host:new URL(base).hostname,key,keyLocation,urlList:pending})});
  assert([200,202].includes(r.status));
  for(const u of pending)record('indexnow',u);
  save();report('IndexNow '+r.status+'，提交 '+pending.length+' 条');
}
report('地图 '+urls.length+' 条，百度待提交 '+queue('baidu').length+'，IndexNow 待提交 '+queue('indexnow').length);
report('百度候选前十 '+queue('baidu').slice(0,10).map(u=>new URL(u).pathname).join(' '));
report('匹配旧记录可迁移 '+migrated+' 项');
if(process.argv.includes('--dry-run'))process.exit(0);
await live(base+'sitemap.xml',hash(xml));
if(migrated)save();
for(const task of [baidu,indexnow]){
  try{await task()}catch(e){report(task.name+' 未完成，保留队列，'+e.name);process.exitCode=1}
}
report('百度待提交 '+queue('baidu').length+'，IndexNow 待提交 '+queue('indexnow').length);
