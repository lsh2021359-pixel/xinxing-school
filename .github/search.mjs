import {readFileSync as read,writeFileSync as write,renameSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {setTimeout as wait} from 'node:timers/promises';
import assert from 'node:assert/strict';
const base='https://www.gzxxschool.cn/', file=process.argv[2];
const xml=read('sitemap.xml','utf8').trim();
const urls=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
assert(urls.includes(base)&&new Set(urls).size===urls.length);
const hash=s=>createHash('sha256').update(s.replaceAll('\r\n','\n')).digest('hex');
const versions={};
for(const u of urls){
  assert(u.startsWith(base)&&/^(?:[\w-]+\/)*$/.test(u.slice(base.length)));
  versions[u]=hash(read(u.slice(base.length)+'index.html','utf8'));
}
if(process.argv.includes('--seed')){
  write(file,JSON.stringify({baidu:{},indexnow:versions},null,2)+'\n');process.exit(0);
}
const state=JSON.parse(read(file,'utf8'));
function save(){
  write(file+'.tmp',JSON.stringify(state,null,2)+'\n');renameSync(file+'.tmp',file);
}
const today=new Date(Date.now()+8*3600000).toISOString().slice(0,10);
const priority=['','admissions/','post/transfer-spring/','contact/','about/','parents/','primary/','junior/'].map(p=>base+p);
const ordered=[...new Set([...priority,...urls])].filter(u=>versions[u]);
const queue=k=>{
  const pending=ordered.filter(u=>state[k][u]!==versions[u]);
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
    for(const u of batch)state.baidu[u]=versions[u];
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
  for(const u of pending)state.indexnow[u]=versions[u];
  save();report('IndexNow '+r.status+'，提交 '+pending.length+' 条');
}
report('地图 '+urls.length+' 条，百度待提交 '+queue('baidu').length+'，IndexNow 待提交 '+queue('indexnow').length);
if(process.argv.includes('--dry-run'))process.exit(0);
await live(base+'sitemap.xml',hash(xml));
for(const task of [baidu,indexnow]){
  try{await task()}catch(e){report(task.name+' 未完成，保留队列，'+e.name);process.exitCode=1}
}
report('百度待提交 '+queue('baidu').length+'，IndexNow 待提交 '+queue('indexnow').length);
