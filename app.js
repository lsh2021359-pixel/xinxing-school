'use strict';
const browser=typeof document!=='undefined';
const offline=browser && location.protocol==='file:';
const asset=name=>offline ? window.schoolAssets[name] : name;
const staticBase=browser&&document.querySelector('base[data-static]')?.getAttribute('href');
const href=key=>offline?'#'+key:staticBase?staticBase+(key==='home'?'':key+'/'):(key==='home'?'/':'/'+key);
const $ = (selector, base = document) => base.querySelector(selector);
const $$ = (selector, base = document) => [...base.querySelectorAll(selector)];
const esc = value => String(value ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const school = '广州市增城区新星学校';
const phone = '020-82771593';
const mobile = '18100223269';
const teacher = '吕老师';
export const schoolContact={school,phone,mobile,teacher};
const address = '广州市增城区新塘镇甘竹山路12号';
const map = 'https://uri.amap.com/search?keyword='+encodeURIComponent(school)+'&city=广州';
export const campus={address,map};
const district = 'https://www.zc.gov.cn/jg/qzfbm/qjyj/tzgg/';
const scheme = district+'content/post_10790404.html';
const paths = {
  search:'<circle cx="10.8" cy="10.8" r="7.4"/><path d="m16.5 16.5 5 5"/>',
  menu:'<path d="M2 5h20M2 12h20M2 19h20"/>',
  exit:'<path d="m5 5 14 14M19 5 5 19"/>',
  prev:'<path d="M21 12H3m7-7-7 7 7 7"/>',
  next:'<path d="M3 12h18m-7-7 7 7-7 7"/>',
  out:'<path d="M5 19 19 5H6m13 0v13"/>',
  pause:'<path d="M8 5v14M16 5v14" stroke-width="3"/>',
  play:'<path d="M8 5v14l11-7Z" fill="currentColor"/>',
  phone:'<path d="M4 3h4l2 5-3 2c1.5 3.4 3.9 5.4 7 7l2-3 5 2v4c-1 4-10 0-14-4S0 4 4 3Z"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  plus:'<path d="M4 12h16M12 4v16"/>',top:'<path d="M12 21V3m-7 7 7-7 7 7"/>'
};
const icon = (name, size = 22) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
const spark = `<svg aria-hidden="true" class="spark" viewBox="0 0 56 52" fill="none"><path d="M15 17C16 32 15 35 3 38c12-1 14 1 16 12 0-13 3-15 13-18-13 2-13-5-17-15ZM36 1c2 17-1 20-12 24 12-1 15 3 18 14-1-14 0-16 12-21C39 20 40 12 36 1Z" fill="currentColor"/></svg>`;
const brush = `<svg class="swoop" viewBox="0 0 244 31" aria-hidden="true"><path fill="currentColor" d="M2 19 Q106 -5 216 6L211 7L243 12L205 10L222 13L153 10Q83 11 16 24L29 19L0 24L9 20Z M38 24Q98 11 186 15 Q105 15 63 23L88 18Z"/></svg>`;
const nav = [['home','首页'],['about','走进新星'],['study','教育教学'],['programs','特色教育'],['life','校园生活'],['news','校园动态'],['contact','联系我们'],['admissions','招生入学']];
const extra = [['group','新星教育集团'],['chair','董事长寄语'],['history','办学历程'],['campus','校园环境'],['primary','小学部'],['junior','初中部'],['teachers','师资教研'],['outcomes','学习成果'],['arts','新星美育'],['gallery','美育展厅'],['baseball','棒垒球'],['defense','国防教育'],['community','星无界'],['magazine','星坐标校刊'],['films','新星影像馆'],['notices','通知公告'],['parents','家长指南'],['chronicles','新星纪事']];
const allPages = [...nav,...extra];
const names = Object.fromEntries(allPages);
const sections = {'新星纪事':'chronicles','小学部':'primary','初中部':'junior','教师风采':'teachers','校园新闻':'news','美育作品':'gallery','通知公告':'notices','招生入学':'admissions'};
const groups={about:['about','group','chair','history','campus'],study:['study','primary','junior','teachers','outcomes'],programs:['programs','arts','gallery','baseball','defense','community'],life:['life','magazine','films'],news:['news','chronicles','notices'],contact:['contact','parents']};
const parent=k=>Object.keys(groups).find(g=>groups[g].includes(k))||k;

const link = (url, label, cls='') => `<a class="${cls}" href="${href(url)}">${label}</a>`;
const outside = (url, label, cls='text-link') => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}${icon('out',16)}</a>`;
const more = (url, text='查看更多') => link(url,text+icon('next',20),'more');
const pic = (file, alt='', eager=false) => `<img src="${esc(asset(file.replace(/^\//,'')))}" alt="${esc(alt)}" ${eager?'':'loading="lazy"'} decoding="async">`;
const img = (id, alt='', eager=false) => pic('images/'+id+'.webp',alt,eager);
const brand = link('home',`<span class="mark"><img src="${asset('images/school-logo.png')}" alt=""></span><span class="name">${school}<small>GUANGZHOU ZENGCHENG XINXING SCHOOL</small></span>`,'brand');

// Keep the school name and its English line on one scale across mobile font settings.
// The existing square school icon already frames the emblem and renders as one image.
const mastBrand=offline?brand:link('home',`
  <img class="mast-logo" src="icon.svg" alt="" width="44" height="44" fetchpriority="high">
  <svg class="mast-name" viewBox="-4 -10 328 80" width="328" height="80" role="img" aria-label="${school}" fill="currentColor">
    <text x="2" y="28" font-size="30" font-weight="760" textLength="316" lengthAdjust="spacingAndGlyphs">${school}</text>
    <text x="3" y="56" font-size="11.6" font-family="Arial,sans-serif" font-weight="600" letter-spacing="1.35" textLength="314" lengthAdjust="spacingAndGlyphs">GUANGZHOU ZENGCHENG XINXING SCHOOL</text>
  </svg>`,'brand mast-brand');

const filmData = {
  promo: ['新星学校宣传片','02:52','school','学校概况','从校园走进课堂，再到运动场。影片中的办学数据为拍摄时记录。'],
  aerial: ['俯瞰新星','01:59','xinxing','学校概况','从四望岗上空俯瞰校园，沿树荫走进教室和书屋。'],
  learning: ['被认真看见的一次学习','02:05','exhibit','教育教学','在学习成果展上，听学生和老师讲述作品背后的思考。'],
  beauty: ['美的发生','00:58','clay','艺术教育','一张纸，一只纸盒，一块泥，一束光。跟着孩子的视线，走近作品。'],
  arts: ['以美育人','06:31','arts-17','艺术教育','从水墨长卷到陶土塑形，看老师如何陪伴孩子创作。'],
  poetry: ['诗意的深处','02:49','poetry-45','艺术教育','走过树荫与美术小院，听课堂里的诗，看院子里的画。'],
  space: ['星无界 · 布置逸龙湾空间','02:08','space','社区美育','在社区长廊挂起画作，把邻居每天走过的路变成展厅。'],
  paper: ['星无界 · 非遗文化剪纸','00:47','paper-22','社区美育','孩子们和老师、家长一起，用折叠和剪刻把图案藏进红纸里。'],
  defense: ['国防教育展示','03:39','formation','校园生活','从操场集合到小组配合，看看同学们怎样共同完成展示。']
};
const filmKeys=Object.keys(filmData);
const photoPath = id=>id==='chair'?'stills/chair.jpg':
  (['xinxing','star','studio','ball','lane','library','track','campus','hall','circle','clay','wall','paper','blue','planet'].includes(id)?'images/':'stills/')+id+'.webp';
const imageOf=(id,alt='',eager=false)=>pic(photoPath(id),alt,eager);
const filmButton=(id,label,cls='play-film')=>`<button class="${cls}" type="button" data-action="film" data-film="${id}"><span>${icon('play',19)}</span>${label||'观看《'+filmData[id][0]+'》'}</button>`;
const playFilm = filmButton('beauty');
function cover(id,cls=''){
  const [title,duration,photo]=filmData[id];
  return `<button class="poster ${cls}" type="button" data-action="film" data-film="${id}" aria-label="播放${title}">${imageOf(photo)}<span class="disc">${icon('play',25)}</span><span class="duration">${duration}</span></button>`;
}
function filmGrid(keys=filmKeys){
  return `<div class="cinema">${keys.map(id=>{
    const [title,,,kind,desc]=filmData[id];
    return `<div>${cover(id)}<small>${kind}</small><h3><button data-action="film" data-film="${id}">${title}</button></h3><p>${desc}</p></div>`;
  }).join('')}</div>`;
}
function filmSelection(keys){
  return shelf('校园影片',filmGrid(keys));
}
function filmsPage(){
  return `<div class="filter" aria-label="按主题选择影片">${['全部影片',...new Set(filmKeys.map(k=>filmData[k][3]))].map((k,i)=>`<button data-kind="${k}" aria-pressed="${!i}">${k}</button>`).join('')}</div><div id="collection">${filmGrid()}</div>`;
}
function film(e){
  const id=e.target.closest('[data-film]').dataset.film;
  const [title,duration,photo,kind,desc]=filmData[id];
  show('movie',title,`<video src="${asset('films/'+id+'.mp4')}" poster="${asset(photoPath(photo))}" controls autoplay playsinline aria-label="${title}"></video><div><small>${kind}　/　${duration}</small><h2>${title}</h2><p>${desc}</p>${more('films','新星影像馆')}</div>`);
  const video=$('video',modal);
  video.addEventListener('error',()=>{
    const message=document.createElement('p');
    message.textContent=offline?'影片加载失败，请确认离线预览文件和 public/films 视频文件夹仍在同一个项目中。':'影片暂时无法播放，请稍后重试。';
    video.replaceWith(message);
  });
}

const main = browser && $('main'), modal = browser && $('dialog');
export const coreIdea='发现每个孩子身上的星光';
export const ideaStatement='学校的核心育人理念是“'+coreIdea+'”。';
const heroData = [
  ['star','发现每个孩子','身上的','星光','新星学校　 · 　核心育人理念',filmButton('promo','观看学校宣传片'),'两个孩子追着纸飞机跑过开满鲜花的山坡'],
  ['studio','从一节美术课','看见','创造','新星美育　 · 　90 分钟美术课堂',more('arts','走进新星美育'),'阳光下，女孩在画布上画一条金鱼'],
  ['ball','每一次挥棒','都是','成长','校园体育　 · 　棒垒球特色课程',more('baseball','了解棒垒球'),'绿荫下，少年在球场挥棒'],
  ['xinxing','四望岗上','走进','新星','广州增城　 · 　甘竹山路 12 号',more('campus','漫步校园'),'新星学校航拍，林木环绕的教学楼与运动场']
];
const pad = n => String(n).padStart(2,'0');
let posts=[],slide=0,lightIndex=0,originFocus,failed=false;
const by = category => posts.filter(p=>p.category===category);
const works = () => by('美育作品').filter(p=>p.image);
// Topic and event month belong to the story. They need not match the date the website first hosted it.
const storyTopics={
  "learning-motivation": "教师成长",
  "forest-study": "校园生活",
  "memorial-day": "校园生活",
  "growing-up": "家校共育",
  "poetry-contest": "教育教学",
  "october-teachers": "教师成长",
  "class-routines": "教育教学",
  "holiday-stories": "校园生活",
  "nanshan-weekend": "教师成长",
  "september-growth": "教育教学",
  "midterm-awards": "教育教学",
  "family-meetings": "家校共育",
  "ccnu": "教育教学",
  "transfer-spring": "招生入学",
  "teachers-day": "教师成长",
  "traffic-safety": "校园生活",
  "autumn-opening": "校园生活",
  "transition": "校园生活",
  "softball": "校园生活",
  "visitors": "校园生活",
  "seeing": "教育教学"
};
// Short editorial introductions for the news feed. New posts default to their published summaries.
const newsBriefs={
  "seeing": "孩子用纸盒造城，用陶土塑形，作品走进了校园展厅。跟着这部 58 秒的美育短片，看看他们的创作。",
  "family-meetings": "一至七年级老师记录孩子的进步，班主任会后跟进家长反映的问题。",
  "story-math-day": "小学数学游园按学段设关，拼七巧板练空间想象，解数独练逻辑推理。",
  "story-teachers-nov": "罗老师每天记录孩子的表现，每周向家长反馈。陈老师把错题做成互动练习。",
  "ccnu": "华中师大教育学院到校授牌，共同探讨教师培养与美育课程衔接。",
  "midterm-awards": "中学部本次区考位列全区第10，努力进步的孩子也登上了领奖台。",
  "class-routines": "一年级从课前准备练到整队集合，老师逐项评比，帮孩子养成好习惯。",
  "story-sports-day": "两天校运会有接力赛、趣味比赛，还有武术操、拳击和跆拳道展示。",
  "transfer-spring": "2027年春季一至八年级各有少量插班学位，可在线预登记、预约到校参观。",
  "forest-study": "森林海研学把自然课搬到户外，孩子们动手用湿沙塑形，近距离观察犀鸟的长喙。",
  "learning-motivation": "全校教师在培训中练习课堂反馈，肯定孩子时说清进步，指出问题时给出改进方法。",
  "story-pioneers-2026": "入队仪式由学生主持、领誓，三年级队员一对一为二年级新队员系上红领巾。",
  "poetry-contest": "增城南片区八所小学齐聚新星，五年级学生组队比拼诗词吟诵、抢答和飞花令。",
  "september-growth": "九年级作业全批全改，老师课间答疑，班主任每周在成长记录册上反馈。",
  "october-teachers": "语文、数学、英语、物理等学科开展师徒结对，资深教师带新教师备课、听课、评课。",
  "nanshan-weekend": "学校工会邀请教职工和家人同游南香山，老师们带着孩子登山、露营、野炊。",
  "holiday-stories": "国庆作业可以交照片和视频。孩子们拍下家乡的街巷，也记录了第一次独立下厨。",
  "memorial-day": "孩子们带着亲手制作的菊花参加公祭，在烈士纪念碑前听老兵讲述往事。",
  "growing-up": "七年级青春期讲座分男女生两场，讲情绪调适、交往边界和遇到侵害时如何求助。",
  "traffic-safety": "孩子们在实车旁测试驾驶员的视线盲区，回到班里讨论怎样安全出行。",
  "teachers-day": "教师节表彰优秀班主任、师德标兵和教学先进个人，也把掌声送给后勤工作者。",
  "autumn-opening": "七年级牵着一年级新生入场，法治副校长教孩子们如何保护自己、向谁求助。",
  "transition": "新星为新生设计两套适应活动，一年级练习独立接水、主动求助，七年级学习自我管理与协作。",
  "visitors": "新塘镇退役军人服务站与镇武装部邀请老兵进校园，孩子们面对面听亲历者讲历史。",
  "softball": "新星2019年引入棒垒球，2022年推广至各年级，2023年举办第二届“校长杯”联赛。"
};
const briefText=p=>newsBriefs[p.id]||p.summary;
const articleSummary=p=>p.category==='招生入学'?p.summary:briefText(p);
const newsHighlights={
  'story-campus-visit':'广州美术学院博士研究生',
  'midterm-awards':'全区第10',
  'transfer-spring':'一至八年级',
  'september-growth':'作业全批全改'
};
function briefPhrases(id,text){
  const focus=newsHighlights[id];
  // Keep the plain-text summary available for search and metadata.
  return (text.match(/[^，。？！]*[，。？！]|[^，。？！]+$/gu)||[]).map(part=>{
    const safe=esc(part);
    const phrase=focus?safe.replace(esc(focus),'<strong>$&</strong>'):safe;
    return '<span>'+phrase+'</span>';
  }).join('');
}
function newsBrief(p){
  const text=briefText(p);
  return text?'<small class="news-brief">'+briefPhrases(p.id,text)+'</small>':'';
}
const archivedIds=new Set(["learning-motivation","forest-study","memorial-day","growing-up","poetry-contest","october-teachers","class-routines","holiday-stories","nanshan-weekend","september-growth","midterm-awards","family-meetings","ccnu","transfer-spring","teachers-day","traffic-safety","autumn-opening"]);
const archivedStory=p=>archivedIds.has(p.id);
export const websitePostDate=p=>p.id!=='ccnu'&&archivedStory(p)?'2026-12-24':p.date;
const byMonth=new Set(['holiday-stories','nanshan-weekend','transfer-spring','teachers-day','autumn-opening','traffic-safety']);
const topicOf=p=>p.topic||storyTopics[p.id]||p.category;
const isChronicle=p=>p?.category==='新星纪事';
const storyDate=p=>p.eventDate||(p.id==='ccnu'?'2026-11-27':byMonth.has(p.id)?p.date.slice(0,7):p.date);
const byDate=(a,b)=>storyDate(b).localeCompare(storyDate(a));
const schoolNews=()=>posts.filter(p=>p.category==='校园新闻'||p.eventDate).sort(byDate);
const newsItems=()=>posts.filter(p=>p.category==='校园新闻'||p.eventDate||p.id==='transfer-spring').sort(byDate);
// Official account reprints are rendered on the server. Only text and verified media paths
// cross from the publishing archive. No embedded source markup runs on the site.
function wxCollection(){
  const articles=posts.filter(isChronicle);
  const priority=['story-poetry','story-chongyang','story-october-meeting'];
  const rank=p=>p.eventDate?-2:p.id==='story-defense-curriculum'?-1:priority.includes(p.id)?priority.indexOf(p.id):['招生回顾','往期通知','校园食谱'].includes(p.topic)?5:4;
  articles.sort((a,b)=>rank(a)-rank(b));
  const topics=['全部',...new Set(articles.map(p=>p.topic))];
  if(!articles.length)return '<div class="empty">'+more('news','查看校园动态')+'</div>';
  return `<div class="editions wx-editions">
    <div class="wx-bar"><h2>校园故事 <small>共 ${articles.length} 篇</small></h2>
    <label hidden>${icon('search',19)}<input type="search" maxlength="80" aria-label="在新星纪事中搜索" placeholder="搜索文章标题"></label></div>
    <div class="news-topics" hidden role="group" aria-label="按主题阅读">${topics.map((name,i)=>`<button type="button" data-topic="${esc(name)}" aria-pressed="${!i}">${esc(name)}</button>`).join('')}</div>
    <div class="wx-grid">${articles.map(p=>`<a href="${href('post/'+p.id)}" class="wx-card" data-section="${esc(p.topic)}">
      <div class="wx-thumb">${pic(p.image)}</div><div class="wx-intro"><small>${esc(p.topic)}<i></i>${p.eventDate?dateText(p):p.capture?'长图与文字':p.pictures+' 幅图'}</small>
      <h3>${esc(p.title)}</h3></div></a>`).join('')}</div>
    <div class="wx-nothing" role="status" hidden>当前分类下没有匹配的文章，请更换关键词或选择“全部”。</div>
  </div>`;
}

function wxFilter(){
  const root=$('.wx-editions');
  const q=$('input',root).value.trim().toLowerCase();
  const topic=$('[data-topic][aria-pressed=true]',root).dataset.topic;
  let count=0;
  for(const card of $$('.wx-card',root)){
    card.hidden=!!((topic!=='全部'&&topic!==card.dataset.section)||!$('h3',card).textContent.toLowerCase().includes(q));
    if(!card.hidden)count++;
  }
  $('.wx-bar small',root).textContent='共 '+count+' 篇';
  $('.wx-nothing',root).hidden=!!count;
  directory?.reset();
}
function wxBody(p){
  const out=[],run=[];
  let n=0;
  function flush(){
    if(!run.length)return;
    const group=run.splice(0);
    for(let start=0;start<group.length;){
      const count=group.length-start;
      const pair=count>1&&count%2===0;
      out.push('<div class="wx-sheet'+(pair?' wx-pair':'')+'">'+group.slice(start,start+(pair?2:1)).join('')+'</div>');
      start+=pair?2:1;
    }
  }
  for(const [i,[kind,value,w,h,alt,mobile]] of p.blocks.entries()){
    if(kind==='img'){
      n++;
      const art=w<=275||w/h>3.2;
      const solo=art||h/w>1.65||w===h||w<460||!!mobile;
      const label=esc(alt||p.title+' · 图 '+n);
      const photo=`<img src="${esc(value)}" alt="${label}" width="${w}" height="${h}" decoding="async" ${n>1?'loading="lazy"':''}>`;
      const media=mobile?`<picture><source media="(max-width:600px)" srcset="${esc(mobile[0])}" width="${mobile[1]}" height="${mobile[2]}">${photo}</picture>`:photo;
      const image=`<a class="wx-photo${art?' wx-ornament':''}" href="${esc(value)}" target="_blank" rel="noopener" aria-label="查看原图 · ${label}">${media}</a>`;
      if(solo)flush();
      run.push(image);
      if(solo)flush();
      continue;
    }
    flush();
    if(kind==='missing'){
      n++;
      out.push('<div class="wx-caption">第 '+esc(String(value))+' 张配图暂未收录。'+outside(p.wx,'查看微信原文')+'</div>');
    }else if(kind==='table'){
      out.push('<div class="wx-table" tabindex="0" aria-label="考点一览"><table><tbody>'+value.map(row=>'<tr>'+row.map(([v,r,c])=>`<td rowspan="${r}" colspan="${c}">${esc(v)}</td>`).join('')+'</tr>').join('')+'</tbody></table></div>');
    }else if(kind==='transcript'){
      out.push('<details class="wx-text"><summary>阅读文字版</summary>'+value.map(line=>'<p>'+esc(line)+'</p>').join('')+'</details>');
    }else if(kind==='cap')out.push('<div class="wx-caption">'+esc(value)+'</div>');
    else if(kind==='sub')out.push('<h3>'+esc(value)+'</h3>');
    else if(kind==='point')out.push('<div class="wx-point">'+esc(value)+'</div>');
    else if(kind==='num')out.push('<div class="wx-number">'+esc(value)+'</div>');
    else if(kind==='h'&&!/^(END|广州市增城区新星学校|增城区新星学校|诚邀学子共赴知识之旅|扫码|咨询|招生热线|招生电话|新星教育集团|学校地址|第.+周食谱)/.test(value))
      out.push('<h2>'+esc(value)+'</h2>');
    else if(kind!=='p'||/^(?:1[3-9]\d{9}|020-|招生热线|学校地址|热线电话|邮箱|微信号)/.test(value))out.push('<div class="wx-line">'+esc(value)+'</div>');
    else out.push('<p>'+esc(value)+'</p>');
  }
  flush();
  if(p.capture){
    const image=out.pop();
    return `<details class="wx-text"><summary>阅读文字版</summary>${out.join('')}</details>${image}`;
  }
  return out.join('');
}
// Keep the original wording in one accessible heading, including its separator.
function articleTitle(value){
  const pair=value.split('｜');
  if(pair.length===2&&pair.every(Boolean)){
    return esc(pair[0])+'<span class="title-separator">｜</span><span class="title-sub">'+articleTitle(pair[1])+'</span>';
  }
  const clauses=value.match(/^([^，：]{3,11}[，：])([^，：]{4,12})$/u)
    || value.match(/^(.{3,9}(?:学院|学校))((?:实习|召开).{3,10})$/u);
  if(!clauses)return esc(value);
  return clauses.slice(1).map(s=>'<span class="title-unit">'+esc(s)+'</span>').join('');
}
function wxArticle(p){
  const all=posts.filter(row=>isChronicle(row)&&row.topic===p.topic);
  const next=all[(all.indexOf(p)+1)%all.length];
  const old=p.topic==='招生回顾'?'本文所述报名期已结束，请勿使用文中登记二维码。':
      p.topic==='往期通知'?'这是往期通知，文中时间和安排仅供回顾。':
      p.topic==='校园食谱'?'这是往期食谱，供家长了解学校膳食。':'本文为往期报道，文中时间、二维码和联系方式请以最新公告为准。';
  const original=p.wx?outside(p.wx,'查看原文','wx-original'):'';
  const dated=['招生回顾','往期通知','校园食谱'].includes(p.topic);
  const note=`<div class="wx-note">${old} ${activeIntake()?springLink('2027 年春季插班登记 ↗'):link('admissions','最新招生信息 ↗')}</div>`;
  return `<article class="wrap report wx-story">
    <div class="trail">${link('home','首页')}<span>/</span>${link('news','校园动态')}<span>/</span>${link('chronicles','新星纪事')}</div>
    <div class="report-head">
      <div class="report-label">${esc(p.topic)}<i></i>${p.eventDate?'校园报道':p.id==='story-defense-curriculum'?'课程纪实':'往期回顾'}</div>
      <h1>${articleTitle(p.title)}</h1>
      ${p.eventDate?'<p>'+briefPhrases(p.id,articleSummary(p))+'</p>':''}
      <div class="wx-credit"><span>${school}</span>${p.eventDate||p.originalDate?`<span>${p.eventDate?'活动时间':'原文发布'}　<time datetime="${p.eventDate||p.originalDate}">${(p.eventDate||p.originalDate).replaceAll('-','.')}</time></span>`:''}</div>
    </div>
    <div class="wx-layout">
      <div class="wx-main">
        ${dated?note:''}<div class="wx-copy">${wxBody(p)}</div>${dated||p.eventDate?'':note}
        <div class="wx-end">${more('chronicles','返回新星纪事')}${original}</div>
      </div>
      <aside class="wx-side" aria-label="延伸阅读">
      ${p.related&&posts.some(a=>a.id===p.related)?more('post/'+p.related,'阅读相关报道'):''}
      ${all.length>1?`<div>同主题阅读</div>${link('post/'+next.id,pic(next.image)+'<b>'+esc(next.title)+'</b>')}`:''}
      ${more('chronicles','返回新星纪事')}${more('news','校园动态')}
      </aside>
    </div>
  </article>`;
}
function journal(){
  const items=newsItems();
  const topics=['全部',...new Set(items.map(topicOf))];
  return `<div class="editions news-index as-list">
      <div class="news-tools"><h2>动态一览</h2>
        ${posts.some(isChronicle)?'<div class="wx-entry">'+more('chronicles','新星纪事 · '+posts.filter(isChronicle).length+' 篇')+'</div>':''}
        <div class="layouts" role="group" aria-label="显示方式" hidden>
         <button type="button" data-layout="list" aria-pressed="true"><i aria-hidden="true"></i>列表</button>
         <button type="button" data-layout="grid" aria-pressed="false"><i aria-hidden="true"></i>图文</button>
        </div>
      </div>
      <div class="news-topics" role="group" aria-label="按主题阅读" hidden>${topics.map((name,i)=>`<button type="button" data-topic="${esc(name)}" aria-pressed="${i===0}">${esc(name)}</button>`).join('')}</div>
      <div class="cards">${items.map(p=>`<div class="issue" data-section="${esc(topicOf(p))}">${tile(p)}</div>`).join('')}</div></div>`;
}
function storyNav(p,sections){
  const related=newsItems().filter(row=>row.id!==p.id);
  const chosen=[...related.filter(row=>topicOf(row)===topicOf(p)),...related.filter(row=>topicOf(row)!==topicOf(p))].slice(0,3);
  return `<aside class="story-side">
    ${sections.length>1?`<section class="toc" hidden><h2>本文导读</h2>${sections.map((name,i)=>`<button type="button" data-chapter="${i+1}">${esc(name)}</button>`).join('')}</section>`:''}
    <section class="also"><h2>相关阅读</h2>${chosen.map(row=>link('post/'+row.id,esc(row.title))).join('')}${more('news','全部校园动态')}</section>
  </aside>`;
}
function feature(p){
  const sections=[];
  const body=p.body.split(/\n{2,}/).map(value=>{
    const block=value.trim();
    const picture=block.match(/^!\[([^\]\n]+)\]\((\/images\/campus-[a-z]+-\d+\.jpg)\)$/);
    if(picture)return `<figure>${pic(picture[2],picture[1])}<figcaption>${esc(picture[1])}</figcaption></figure>`;
    if(block.startsWith('## ')){
      const label=block.slice(3);
      sections.push(label);
      return `<h2 id="chapter-${sections.length}" tabindex="-1">${esc(label)}</h2>`;
    }
    if(block.startsWith('### '))return '<h3>'+esc(block.slice(4))+'</h3>';
    if(block.startsWith('> '))return '<blockquote>'+esc(block.slice(2))+'</blockquote>';
    return paragraphs(block);
  }).join('');
  const trail=p.category==='招生入学'?'admissions':'news';
  const current=p.id===springIntake.slug&&activeIntake();
  const extra=current?springEnd():'';
  return `<article class="wrap report${current?' spring-article':''}">
    <div class="trail">${link('home','首页')}<span>/</span>${link(trail,trail==='news'?'校园动态':'招生入学')}<span>/</span>${current?'春季插班':esc(topicOf(p))}</div>
    <div class="report-head">
      <div class="report-label">${esc(topicOf(p))}<i></i><span${current?' hidden':''}>${byMonth.has(p.id)?'稿件月份':'活动日期'}　<time datetime="${storyDate(p)}">${dateText(p)}</time></span>${websitePostDate(p)!==p.date?`<span>官网发布　<time datetime="${websitePostDate(p)}">${websitePostDate(p).replaceAll('-','.')}</time></span>`:''}</div>
      <h1>${current?esc(p.title).split('｜').map(t=>'<span class="spring-title">'+t+'</span>').join('<span class="spring-divider">｜</span>'):esc(p.title)}</h1>
      <p>${briefPhrases(p.id,articleSummary(p))}</p>
    </div>
    ${current?springPanel():''}
    <div class="report-body">
      <div class="reading">
        ${p.image?`<figure class="lead-photo">${pic(p.image,p.id==='autumn-opening'?'新星学校校园全景':p.title,true)}</figure>`:''}
        ${body}${extra}${posts.filter(a=>a.related===p.id).map(a=>more('post/'+a.id,'阅读《新星纪事》完整报道')).join('')}
        <div class="end">${more(trail,trail==='news'?'返回校园动态':'返回招生入学')}</div>
      </div>
      ${storyNav(p,sections)}
    </div>
  </article>`;
}
const dateText = p=>storyDate(p).replaceAll('-','.');
const heading = (cn,en) => `<div class="heading"><h2>${cn}</h2><span>${en}</span></div>`;

function navItem([k,label]){
  const children=groups[k]?.slice(1);
  if(!children)return link(k,label);
  return `<div class="subnav">${link(k,label)}<div class="submenu">${children.map(child=>link(child,names[child])).join('')}</div></div>`;
}
function contactLinks(){
  return `<div class="school-calls"><a href="tel:02082771593">${icon('phone',18)}<span>招生办</span> ${phone}</a><a href="tel:${mobile}">${icon('phone',18)}<span>${teacher}</span> ${mobile}</a></div>`;
}
function frame(){
  const head=`<div class="mast-inner">${mastBrand}<nav aria-label="主导航">${nav.map(navItem).join('')}</nav><div class="head-tools">${link("admissions","招生入学","mobile-enrol")}<button aria-label="站内搜索" data-action="search">${icon('search',23)}</button><button aria-label="全部栏目" data-action="menu">${icon('menu',24)}</button></div></div>`;
  const foot=`<div class="wrap"><div class="foot-top"><div>${brand}<p>${coreIdea.replace('发现','发现 ')}</p></div>
    <div class="quick"><b>快速访问</b>${[extra[4],extra[5],extra[8],extra[14],nav[7],['parents','家长指南']].map(([k,n])=>link(k,n)).join('')}</div>
    <div class="touch"><b>联系我们</b>${contactLinks()}<a href="${map}" target="_blank" rel="noopener">${icon('pin',18)}${address}</a></div></div>
    <div class="foot-base">© ${new Date().getFullYear()} ${school}<button data-action="top">回到顶部 ${icon('top',16)}</button></div></div>`;
  return {head,foot};
}
// The CMS article controls whether the current intake is promoted. Turn off the
// campaign after this intake ends without removing the article from the archive.
export const springIntake={enabled:true,slug:'transfer-spring',form:'https://v.wjx.cn/vm/YOJQDH1.aspx',
  name:'2027年春季插班生登记',grades:'一至八年级',places:'各年级少量学位'};
const activeIntake=()=>springIntake.enabled&&posts.some(p=>p.id===springIntake.slug&&p.category==='招生入学');
const springLink=(label,cls='')=>link('post/'+springIntake.slug,label,cls);
const springForm=(label='填写预登记表')=>outside(springIntake.form,label,'spring-form');
function springStrip(){
  if(!activeIntake())return '';
  return `<aside class="spring-strip" aria-label="招生快讯"><div class="wrap spring-row">
    ${springLink(`<span class="spring-seal">${spark}<span>招生快讯</span></span><span class="spring-copy"><strong>${springIntake.name}</strong><span>${springIntake.grades} · ${springIntake.places}</span></span><span class="spring-read">查看详情 ${icon('next',17)}</span>`,'spring-info')}
    ${springForm('在线预登记')}
  </div></aside>`;
}
function springHighlight(){
  if(!activeIntake())return '';
  return `<div class="spring-highlight">${springLink('<span>招生快讯</span><b>'+springIntake.name+'<em>一至八年级</em></b>'+icon('next',20))}</div>`;
}
function springPanel(full=false){
  const title=full?'<h2>'+springIntake.name+'</h2>':'';
  const linkToStory=full?springLink('查看招生详情'+icon('next',17),'spring-detail'):'';
  return `<section class="spring-panel" aria-label="2027年春季插班预登记">
    <div class="spring-apply">${title}
      ${full?'<p>面向一至八年级，各年级少量学位。可致电招生办确认学位，预约到校参观。</p>':''}
      <div class="spring-steps">${springForm()}${linkToStory}</div>
      <div class="spring-hint">在问卷星表单中，请选拟入读年级的下学期，如“七年级（下）”。预登记用于学校联系家长，录取以学校通知为准。</div>
    </div>
    <div class="spring-calls"><strong>招生咨询与到校预约</strong>${contactLinks()}<a href="tel:13066377447">${icon('phone',18)}<span>蒋老师</span> 13066377447</a></div>
  </section>`;
}
function springEnd(){
  return `<section class="spring-end"><h2>预登记与到校咨询</h2>
  <div class="spring-bottom"><a href="${springIntake.form}" target="_blank" rel="noopener noreferrer" aria-label="打开问卷星预登记表">${pic('/images/campus-spring-9.png','2027年春季插班生登记二维码、招生电话和学校地址')}</a>
    <div><strong>2027 年春季 · 一至八年级</strong><p>家长可扫码或直接打开预登记表。需要确认学位、办理材料或参观时间，请联系招生办。</p>${springForm()}
    ${contactLinks()}${more('admissions','查看入学流程与收费资料')}</div>
  </div></section>`;
}
function hero(){
  return `<section class="hero" aria-label="新星校园画卷" aria-roledescription="轮播图" tabindex="0">
    <div class="panels">${heroData.map(([id,,, , , ,alt],i)=>`<div class="painting ${id} ${!i?'on ready':''}">${i?'<template>':''}<img src="${asset('images/'+id+'.webp')}" alt="${alt}" fetchpriority="${i?'auto':'high'}">${i?'</template>':''}</div>`).join('')}</div>
    <div class="wrap hero-inner"><div class="lines" aria-live="polite">${heroText()}</div>
    <div class="hero-foot"><div class="pager"><span class="current">01</span><div>${heroData.map((d,i)=>`<button aria-label="第 ${i+1} 幅" data-slide="${i}" aria-pressed="${i===0}"></button>`).join('')}</div><span>${pad(heroData.length)}</span></div>
    <div class="arrows"><button class="round" type="button" data-action="slide-toggle" aria-label="暂停轮播">${icon("pause",20)}</button>${arrows('slide')}</div></div></div>
    <div class="paper-edge"></div></section>`;
}
function arrows(id){
  return ['prev','next'].map((key,i)=>`<button data-action="${id}-${key}" class="round" aria-label="${i?'下一幅':'上一幅'}">${icon(key,23)}</button>`).join('');
}
function heroText(){
  const [,first,second,accent,context,cta]=heroData[slide];
  return `<div class="phrase"><p class="pre">${context}</p><h1><span>${first}</span><span>${second}<em>${accent}${brush}</em></span></h1>
    <div class="hero-actions">${cta}${link("parents","家长指南"+icon("next",19),"ask")}</div></div>`;
}
// Leave the current picture visible until the next image finishes loading.
let carousel;
function mountCarousel(){
  carousel?.dispose();
  carousel=null;
  const box=$('.hero');
  if(!box)return;
  const panels=$$('.painting',box), dots=$$('[data-slide]',box);
  const toggle=$('[data-action="slide-toggle"]',box)||document.createElement('button');
  if(!toggle.isConnected){
    toggle.className='round';
    toggle.dataset.action='slide-toggle';
    $('.arrows',box).prepend(toggle);
  }
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=motion.matches, hover=false, focused=false, visible=true, timer, warmup;
  const pictures=panels.map(el=>$('img',el));
  function prepare(i){
    if(!pictures[i]){
      const holder=$('template',panels[i]);
      if(holder)panels[i].append(holder.content);
      holder?.remove();
      pictures[i]=$('img',panels[i]);
      panels[i].classList.add('ready');
    }
    return pictures[i];
  }
  function schedule(){
    clearTimeout(timer);
    clearTimeout(warmup);
    if(paused||hover||focused||document.hidden||!visible||modal.open)return;
    const next=(slide+1)%panels.length;
    if(!navigator.connection?.saveData)warmup=setTimeout(()=>prepare(next),3800);
    timer=setTimeout(()=>step(next),6800);
  }
  function step(n){
    const next=(n+panels.length)%panels.length;
    const img=prepare(next);
    if(img.complete&&!img.naturalWidth){
      // If a weak connection dropped this picture, allow another attempt.
      img.src=img.getAttribute('src');
    }
    const reveal=()=>{
      if(slide!==next)return;
      panels.forEach((el,i)=>el.classList.toggle('on',i===next));
    };
    slide=next;
    if(img.complete&&img.naturalWidth)reveal();
    else {
      img.addEventListener('load',reveal,{once:true});
      img.onerror=()=>{
        const active=panels.findIndex(el=>el.classList.contains('on'));
        if(slide===next&&active>=0&&active!==next)step(active);
      };
    }
    panels.forEach((el,i)=>el.setAttribute('aria-hidden',String(i!==slide)));
    dots.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===slide)));
    $('.current',box).textContent=pad(slide+1);
    $('.lines',box).innerHTML=heroText();
    schedule();
  }
  function pause(value){
    paused=value;
    toggle.setAttribute('aria-label',paused?'开始轮播':'暂停轮播');
    toggle.innerHTML=icon(paused?'play':'pause',20);
    $('.lines',box).setAttribute('aria-live',paused?'polite':'off');
    schedule();
  }
  const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(([e])=>{
    visible=e.isIntersecting;
    schedule();
  }):null;
  observer?.observe(box);
  box.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;schedule()}});
  box.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hover=false;schedule()}});
  box.addEventListener('focusin',e=>{focused=e.target.matches(':focus-visible');schedule()});
  box.addEventListener('focusout',()=>{focused=false;schedule()});
  const preference=()=>pause(motion.matches);
  motion.addEventListener?.('change',preference);
  document.addEventListener('visibilitychange',schedule);
  modal.addEventListener('close',schedule);
  carousel={step,toggle:()=>{hover=false;focused=false;pause(!paused)},dispose(){
    clearTimeout(timer);clearTimeout(warmup);observer?.disconnect();
    document.removeEventListener('visibilitychange',schedule);
    motion.removeEventListener?.('change',preference);
    modal.removeEventListener('close',schedule);
  }};
  pause(paused);
}
function step(n){carousel?.step(n)}
function tile(p){
  return link('post/'+p.id,`<div class="photo">${p.image?pic(p.image):img('library')}</div><div class="meta">${esc(topicOf(p))}<i></i><time datetime="${storyDate(p)}">${dateText(p)}</time></div><div class="news-copy"><h3>${articleTitle(p.title)}</h3>${newsBrief(p)}</div>`,'tile');
}
function list(items){
  return items.length?`<div class="list">${items.map(p=>link('post/'+p.id,`<time>${dateText(p)}</time><span><b>${esc(p.title)}</b><small>${esc(p.summary)}</small></span>${icon('next')}`)).join('')}</div>`:`<p class="empty">${failed?'内容暂时无法加载，请刷新重试。':'本栏目暂无新内容。'}</p>`;
}
function cards(items){
  return items.length?`<div class="cards">${items.map(tile).join('')}</div>`:list([]);
}
function recentDate(p){
  const date=storyDate(p);
  const year=date.slice(0,4), day=date.slice(5).replace('-','.');
  return `<time datetime="${esc(date)}"><span>${esc(year)}</span><span>.</span><span${date.length===7?' class="month-only"':''}>${esc(day)}</span></time>`;
}
function recentNews(){
  const items=schoolNews();
  const lead=items.find(p=>p.id==='seeing');
  const recent=items.filter(p=>p!==lead).slice(0,8);
  const feature=lead?link('post/'+lead.id,`
    <div class="recent-cover">${pic(lead.image||'/images/paper.webp')}</div>
    <div class="recent-label">${spark}美育专栏 <i></i> <time datetime="${lead.date}">${dateText(lead)} 发布</time></div>
    <div class="news-copy"><h3>${esc(lead.title)}</h3>${newsBrief(lead)}</div>`,'recent-feature'):'';
  const feed=`<ol class="recent-list" aria-label="近期校园动态">${recent.map(p=>`<li>${link('post/'+p.id,
    `${recentDate(p)}<span class="news-copy"><span class="recent-title">${articleTitle(p.title)}</span>${newsBrief(p)}</span>${icon('next',17)}`)}</li>`).join('')}</ol>`;
  return `<div class="recent-columns">${feature}<div class="recent-feed">
    <div class="recent-window" id="news-window" tabindex="0" role="region" aria-label="校园新闻，可上下滚动">${feed}</div>
    <div class="recent-foot">
      <div class="recent-steps" hidden>
        <button type="button" aria-label="上一条校园新闻" aria-controls="news-window">${icon('top',16)}</button>
        <output aria-label="当前显示的新闻"></output>
        <button type="button" aria-label="下一条校园新闻" aria-controls="news-window">${icon('top',16)}</button>
      </div>
      ${posts.some(isChronicle)?more('chronicles','浏览新星纪事'):''}
    </div>
  </div></div>`;
}
function newsBlock(category='校园新闻'){
  const isNews=category==='校园新闻';
  return `<div class="section-head">${heading('近期动态','Campus News')}
   <div class="tabs" role="group" aria-label="切换动态栏目">${['校园新闻','通知公告'].map(n=>`<button data-tab="${n}" aria-pressed="${category===n}">${n}</button>`).join('')}${more(isNews?'news':'notices','全部动态')}</div></div>
   ${isNews?recentNews():list(by(category).slice(0,3))}`;
}
function gallery(limit){
  const data=works().slice(0,limit);
  return `<div class="gallery">${data.map((p,i)=>`<a href="${href('post/'+p.id)}" class="artwork" data-art="${i}" aria-label="放大观看${esc(p.title)}"><div class="photo">${pic(p.image)}<span>${icon('plus')}</span></div>
    <b>${esc(p.title)}</b><small>${esc(p.summary)}</small></a>`).join('')}</div>`;
}

const intro='广州市增城区新星学校创办于 2006 年 9 月，是新星教育集团旗下的一所九年一贯制民办学校。学校<strong>办学实力位居增城区第一梯队</strong>。'+ideaStatement;
const details='学校坐落于广州市增城区新塘镇甘竹山路12号，与四望岗公园相连，设小学部和初中部。自 2016 年起，学校持续推进课堂教学改革，在国家课程之外开设四十余门选修课，形成美育、棒垒球、国防教育三大特色。';
function facts(){
  return `<dl class="facts">${[['2006','年','学校创办'],['56,700','㎡','校园占地'],['54','个','教学班级'],['14,023','㎡','运动场面积']].map(([n,u,label])=>`<div><dt>${label}</dt><dd>${n}<small>${u}</small></dd></div>`).join('')}</dl>`;
}
const eyebrow=label=>`<div class="eyebrow">${label}</div>`;
const go=(name,label)=>link(name,label+icon('out',18),'go');
// Keep the public source links and the school record in sync.
export const references=[
  {name:'华中师范大学教育学院',date:'2026-11-30',label:'与华中师范大学教育学院共建实习实践基地',detail:'2026 年 11 月 27 日，双方在新星学校举行实习实践基地授牌仪式，并就师范生培养和美育课程衔接进行交流。',url:'https://edu.ccnu.edu.cn/info/1021/94821.htm'},
  {name:'广州华立学院教育学院',date:'2026-09-29',label:'广州华立学院教育学院来校看望实习生',detail:'作为校外实习基地，新星学校与学院走访团队交流实习教师的成长情况和实习管理工作。',url:'https://www.hualixy.edu.cn/shyjy/xyxw/content_83559'},
  {name:'广州市增城区人民政府',date:'2025-09-02',label:'退役军人走进新星课堂',detail:'新塘镇退役军人服务站联合镇武装部开展校园宣讲，学生在交流中了解老兵的亲身经历。',url:'https://www.zc.gov.cn/zfxxgkml/gzszcqtyjrswj/gzdt/content/mpost_10427865.html'},
  {name:'广州日报·新花城',date:'2023-03-03',label:'新星学校获授“全国软式棒垒球实验学校”称号',detail:'学校于 2019 年引入棒垒球项目，2021 年获广东省大中小学生棒垒球锦标赛小学组第三名。2023 年 3 月，学校举行授牌仪式。',url:'https://huacheng.gz-cmc.com/pages/2023/03/03/4d57d1abdf17488d9d00e251a8867995.html'}
];
export const tuition={
  url:'https://www.zc.gov.cn/gzzcfg/gkmlpt/content/10/10389/post_10389850.html',
  text:'增城区发展和改革局对广州市增城区新星学校的批复自 2025 年秋季起实施。按每生每学期计算，小学学费 11,500 元，初中学费 14,000 元，住宿费 3,000 元。学费按“新生新办法，老生老办法”执行，具体以入学年度及年级的收费公示为准。'
};
export const educationPlan={url:scheme,table:'https://www.zc.gov.cn/attachment/8/8015/8015302/10790404.pdf#page=35'};
// Both public pages and the offline preview use the same answers. Only
// reference a school article while that article is actually published.
const policyPdf=educationPlan.table.split('#')[0];
// Historical destination schools only. A missing year is not evidence of non-admission.
const destinationSchools=[
  ["广州市第二中学",[2024,2025],"广州二中 广州市二中 二中"],
  ["广大附中增城实验中学",[2024,2025],"广附增城 广附增实"],
  ["广州市增城区增城中学",[2024,2025],"增中"],
  ["广州市增城区应元学校",[2024,2025],"增城应元"],
  ["广州市增城区郑中钧中学",[2024,2025],""],
  ["广州市增城区第一中学",[2024,2025],"增城一中"],
  ["广州市增城区新塘中学",[2024,2025],""],
  ["广州市增城区高级中学",[2024,2025],"增城高级中学"],
  ["广州市增城区荔城中学",[2024,2025],""],
  ["广州市增城区派潭中学",[2024,2025],""],
  ["广州市增城区仙村中学",[2024,2025],""],
  ["广州市增城区中新中学",[2024,2025],""],
  ["广州市增城区永和中学",[2024,2025],""],
  ["广州市香江中学",[2024,2025],""],
  ["广州大学附属中学",[2024],"广附 广大附中"],
  ["广东广雅中学",[2024],""],
  ["广州外国语学校",[2024],"广州市外国语学校 广外"],
  ["广州协和学校",[2024],""],
  ["广州市培英中学",[2024],""],
  ["广州思源学校",[2024],""],
  ["广州市南外实验学校",[2024],""],
  ["肇庆市华赋实验学校",[2024],""],
  ["广州南方学院番禺附属中学",[2024],"南方学院番禺附中"],
  ["广州市华商外语实验高级中学",[2024],""],
  ["华南师范大学附属中学",[2025],"华附 华师附中"],
  ["广东实验中学",[2025],"省实"],
  ["广州市铁一中学",[2025],"广州铁一 铁一"],
  ["广州市明珠高级中学",[2025],""]
].sort(([a],[b])=>a.localeCompare(b,'zh-CN'));
const examOffice='https://gzzk.gz.gov.cn/zkzz/';
const findSchool=(name,aliases,query)=>name.includes(query)||aliases.includes(query);
function schoolDirectory(){
  const list=destinationSchools.map(([name,years])=>
    `<li><span>${esc(name)}</span><span>${years.map(y=>y+' 届').join('、')}</span></li>`).join('');
  return `<section id="destinations" class="next-schools" aria-labelledby="dest-title">
    <div class="next-intro"><h2 id="dest-title">初中毕业生去向</h2>
      <p>这里收录了新星学校 2024 届和 2025 届部分毕业生的高中录取去向，按校名拼音排列。</p>
      <p>和孩子选高中时，可以先了解课程，再比较通勤时间和住宿条件。报考前，请核对当年的招生范围、报考资格和具体校区。</p>
      ${outside(examOffice,'广州市招考办 · 中考中招','faq-link more')}
    </div>
    <div class="next-index">
      <div class="next-controls" hidden>
        <label>${icon('search',18)}<input type="search" aria-label="查找录取学校" maxlength="40" autocomplete="off" placeholder="输入校名或简称"></label>
        <select aria-label="选择毕业届别"><option value="">全部届别</option><option value="2025">2025 届</option><option value="2024">2024 届</option></select>
      </div>
      <div class="next-caption"><span>录取学校</span><span>毕业届别</span></div>
      <div class="next-scroll" tabindex="0" role="region" aria-label="部分录取学校，可上下滚动">
        <ul>${list}</ul>
        <div role="status" class="next-empty" hidden>当前资料中没有匹配的校名。请试试其他关键词或届别。</div>
      </div>
      <div class="next-note">上下滑动查阅。两届均为阶段性记录，2024 届截至当年 7 月 23 日。未列出某校，不代表该届无人被录取。</div>
    </div>
  </section>`;
}
function mountSchoolDirectory(){
  const panel=$('#destinations');
  if(!panel)return;
  const input=$('input',panel),year=$('select',panel),list=$('.next-scroll',panel),rows=$$('li',list);
  $('.next-controls',panel).hidden=false;
  const schoolsByName=new Map(destinationSchools.map(row=>[row[0],row]));
  function filter(){
    const query=input.value.trim().replace(/\s/g,'');
    rows.forEach(row=>{
      const name=row.firstElementChild.textContent;
      const [,years,aliases]=schoolsByName.get(name);
      row.hidden=!!((year.value&&!years.includes(Number(year.value)))||!findSchool(name,aliases,query));
    });
    $('.next-empty',list).hidden=rows.some(row=>!row.hidden);
    list.scrollTop=0;
  }
  const match=new URLSearchParams(location.search).get('highschool');
  if(schoolsByName.has(match))input.value=match;
  input.addEventListener('input',filter);
  year.addEventListener('change',filter);
  filter();
}

const familyTopics=['升学教学','报名转学','在校生活','收费交通'];
const familyAnswers=[
  [0,'direct','一至四年级入读，能直升本校初中吗？',
    '小学一至四年级入读，并在新星学校连续读完四至六年级的孩子，可以自愿申请直升。按增城区 2026 年招生方案，连续就读情况以广州市学籍信息为准。通过审核的申请人数不超过本校初中招生计划，学校直接录取。超过计划时，由区教育部门组织电脑派位（摇号）。具体以毕业当年政策为准。',
    [[policyPdf+'#page=10','直升条件'],[policyPdf+'#page=24','审核与录取办法']]],
  [0,'transfer','五、六年级转入，能读本校初中吗？',
    '可以参加对外招生。按增城区 2026 年招生方案，五、六年级才转入的学生不符合校内直升条件。校内招生结束后，如有剩余学位，符合条件的学生可在市招生报名系统填报志愿。报名人数不超过对外招生计划时直接录取，超过时才需要摇号。',
    [[policyPdf+'#page=25','民办初中对外招生办法'],[district,'区教育局最新通知']]],
  [0,'quality','新星学校初中部的教学质量怎样？',
    '新星学校创办于 2006 年，至 2026 年已有 20 年办学经验。学校办学实力位居增城区第一梯队。我校初中部在区考中位列全区第 10（详见 2026 年 11 月期中表彰报道）。日常教学中，老师会跟进错题订正，也会记录孩子在学习习惯和课堂表现上的进步。',
    [['post/midterm-awards','查看本次区考报道'],['junior','走进初中部']]],
  [0,'destinations','往届初中毕业生被哪些高中录取？',
    '可在初中部的“初中毕业生去向”中按校名或届别查询，现有资料涵盖新星学校 2024 届和 2025 届部分毕业生的录取学校。选校时，请结合孩子的兴趣和通勤、住宿需求，核对当年招生范围及具体校区。',
    [['junior#destinations','查阅毕业生去向'],[examOffice,'广州市中考中招信息']]],
  [0,'value','在新星读初中，性价比怎么样？',
    '按现行批复，初中学费为每生每学期 14,000 元。家长可以从课堂、晚辅和课外活动三方面了解孩子在校能获得的支持。数学课上，老师指导孩子分析错因、整理思路，再用同类题检验是否掌握。晚辅时有老师进班答疑，孩子还可以参加美术创作、棒垒球训练等活动。',
    [['study','了解课堂和晚辅'],['programs','查看特色课程'],[tuition.url,'查看收费批复']]],
  [1,'apply','小学一年级、初中七年级怎样报名？',
    '请先核对入学当年的招生条件和时间。参加民办学校对外招生的家庭，请按通知登录广州市义务教育学校招生报名系统，填写报名信息，填报志愿时认准“广州市增城区新星学校”。录取后请按时确认并注册。本校申请直升的家庭，请先向班主任了解资格审核和确认手续。',
    [[district,'区教育局通知'],[educationPlan.url,'2026 年招生方案']]],
  [1,'places','怎样申请插班？预登记能留学位吗？',
    '预登记用于学校联系家长，不保留学位，也不代表已经录取。请先联系招生办，说明孩子当前的年级、拟转入的学期和住宿需求。确认该年级有学位后，再按通知准备材料、办理手续。',
    [['post/transfer-spring','春季插班详情'],['contact','联系招生办']]],
  [1,'residence','孩子没有广州户籍，可以报名吗？',
    '可以按条件申请。按增城区 2026 年招生方案，非广州户籍学生可依据本人或父母一方（或其他法定监护人）的广东省居住证等有效证件地址，或孩子的小学毕业学籍，确定所属区。具体可报读的学校和学位，以当年招生计划及报名系统显示为准。',
    [[policyPdf+'#page=7','民办学校招生范围'],[district,'区教育局通知']]],
  [2,'primary','小学低年级怎样培养学习习惯？',
    '老师从听清要求、认真书写、坚持阅读和清楚表达入手。比如在数学课上，孩子先动手摆一摆、画一画，再把解题方法讲给同学听。家长在家也可以请孩子讲一道当天学过的题，听听他是怎样想的。',
    [['primary','小学部课程'],['post/story-math-day','走进数学游园']]],
  [2,'transition','上初一科目增多，跟不上怎么办？',
    '老师会带孩子学习课前预习，用“新星笔记”和思维导图梳理各科知识，再根据错题安排复习。课堂上没听懂的地方，可以在晚辅时向老师提问。班主任也会通过谈心了解孩子的学习压力、同伴交往和作息适应情况。',
    [['junior','了解小初衔接'],['teachers','师资与教研']]],
  [2,'progress','家长怎样了解孩子在校的进步？',
    '家长可以和班主任一起看孩子的课堂表现、作业样本和错题订正。以 2026 年 12 月一至七年级家长会为例，老师为孩子整理了进步清单，会后继续跟进家长提出的问题。九年级还通过成长记录册，让家长了解孩子每周的学习情况。',
    [['post/family-meetings','一份进步清单'],['post/september-growth','九年级成长记录']]],
  [2,'activities','除了文化课，孩子有哪些兴趣选择？',
    '学校开设四十余门选修课，特色项目包括美育、棒垒球和国防教育。孩子可以在 90 分钟的美术课上完成作品，在“星无界”社区美育坊体验剪纸，也可以在球场上练习传接球、参加班级联赛。各年级可选项目以当学期安排为准。',
    [['arts','新星美育'],['baseball','棒垒球'],['life','校园生活']]],
  [3,'fees','学费和住宿费多少？学费含哪些项目？',
    '按 2025 年秋季起执行的收费批复，每生每学期小学学费 11,500 元，初中学费 14,000 元，住宿费 3,000 元。学费已含课本费、作业本费和学生体检费等。学费按“新生新办法，老生老办法”执行，具体以入学年度及年级的收费公示为准。',
    [[tuition.url,'区发改局收费批复']]],
  [3,'boarding','住宿、校车和用餐怎样安排？',
    '请向招生办说明孩子的年级和居住片区，分别确认可申请的宿位、校车线路、接送时间和用餐方式。伙食费、校车费等服务性收费遵循自愿原则，据实结算。建议在报名之前一并核对当学期的服务安排和费用。',
    [['contact','联系学校'],[tuition.url,'收费项目说明']]],
  [3,'visit','怎样预约参观校园？学校在哪里？',
    '学校位于'+address+'，紧邻四望岗公园。请提前致电招生办 '+phone+' 或联系'+teacher+' '+mobile+'，告知拟入读年级、来访人数和方便到校的时间。确认参观日期及入校安排后再出发。',
    [['campus','预览校园环境'],['contact','到校路线']]]
];

export function answersFor(rows){
  return familyAnswers.map(([group,id,q,a,refs])=>({
    group,id,q,a,refs:refs.filter(([url])=>!url.startsWith('post/')||
      (rows.some(p=>p.id===url.slice(5))&&(url!=='post/transfer-spring'||springIntake.enabled)))
  }));
}

/* The same no-script controls work in the full site and the small family page. */
export const familyStyles=`
.family-faq{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));position:relative;align-items:start;margin:12px 0 8px;padding:0;min-width:0;border:0}
.family-faq>input,.family-faq>legend{position:absolute;opacity:0;width:1px;height:1px;margin:0;padding:0;overflow:hidden;pointer-events:none}
.family-faq>label{color:#495e76;text-align:center;padding:10px 0 9px;cursor:pointer;border-bottom:2px solid #e3e5e4;font-size:16px;line-height:1.55}
.family-faq input:checked+label{color:var(--blue);font-weight:650;border-color:#ad7b35}
.family-faq input:focus-visible+label,.family-faq summary:focus-visible{outline:2px solid #ac7b32;outline-offset:-2px}
.family-faq .family-group{display:none;grid-column:1/-1}
${familyTopics.map((_,i)=>'#topic-'+i+':checked~#answers-'+i).join(',')}{display:block}
.family-faq details{margin:0;padding:0;border-bottom:1px solid var(--line);scroll-margin-top:8px}
.family-faq summary{list-style:none;text-wrap:balance;display:flex;align-items:center;justify-content:space-between;gap:10px;line-height:1.6;font-size:17px;font-weight:600;color:var(--ink);padding:16px 4px 16px 0;cursor:pointer}
.family-faq summary::-webkit-details-marker{display:none}
.family-faq summary svg{flex:none;color:#8b672e}
.family-faq details[open]>summary{color:var(--blue);padding-bottom:7px}
.family-faq details[open]>summary svg{transform:rotate(45deg)}
.family-faq details[open] a svg{transform:none}
.family-faq details p,.guide .family-faq details p{margin:0;text-indent:2em;font-size:16px;line-height:1.9;color:#374f67;text-align:justify;letter-spacing:0}
.faq-more{display:flex;gap:1px 20px;flex-wrap:wrap;padding:6px 0 12px}
.faq-more a{display:inline-flex;align-items:center;gap:6px;min-height:36px;font-size:14px;color:var(--blue);font-weight:550}
.faq-more svg{color:#956a2e;flex:none}
.faq-more a:hover{text-decoration:underline;text-underline-offset:4px}
@media(max-width:760px){
 .family-faq>label{font-size:clamp(13px,3.6vw,15px);padding:11px 0}
 .family-faq summary{font-size:15px;padding-block:13px}
 .family-faq details p,.guide .family-faq details p{font-size:15px;line-height:1.82}
 .faq-more{gap:0 14px;padding:5px 0 9px}
 .faq-more a{font-size:13px;gap:4px}
}
@media print{
 .family-faq .family-group{display:block}
 .family-faq>label,.family-faq>input,.family-faq summary svg{display:none}
 .family-faq details::details-content{content-visibility:visible}
}`;

function familyRefs(refs){
  const parts=refs.map(([key,text])=>{
    if(key.startsWith('https://'))return outside(key,text,'faq-link');
    const [path,section]=key.split('#');
    const url=href(path)+(section&&!offline?'#'+section:'');
    return `<a href="${url}" class="faq-link">${esc(text)}${icon('next',15)}</a>`;
  });
  return '<div class="faq-more">'+parts.join('')+'</div>';
}
export function familyPanel(answers){
  const labels=familyTopics.map((topic,i)=>
    `<input type="radio" name="question-topic" id="topic-${i}" aria-controls="answers-${i}" ${!i?'checked':''}><label for="topic-${i}">${topic}</label>`);
  const groups=familyTopics.map((topic,i)=>{
    const entries=answers.filter(row=>row.group===i).map(({id,q,a,refs},j)=>
      `<details id="faq-${id}" name="question-${i}" ${!j?'open':''}><summary>${esc(q)}${icon('plus',17)}</summary><p>${esc(a)}</p>${familyRefs(refs)}</details>`);
    return `<div id="answers-${i}" class="family-group" role="group" aria-label="${topic}">${entries.join('')}</div>`;
  });
  return `<fieldset class="family-faq"><legend>按主题查看家长问答</legend>${labels.join('')}${groups.join('')}</fieldset>`;
}
function openFamilyAnswer(){
  const id=location.hash.slice(1);
  if(!/^faq-[a-z]+$/.test(id))return;
  const answer=document.getElementById(id);
  if(!answer?.closest('.family-faq'))return;
  const input=$('[aria-controls="'+answer.parentElement.id+'"]');
  if(!input)return;
  input.checked=true;
  answer.open=true;
  requestAnimationFrame(()=>answer.scrollIntoView({block:'start',behavior:'instant'}));
}

export const schoolSummary=school+'位于广州市增城区新塘镇，是新星教育集团旗下的九年一贯制民办学校，设小学部（一至六年级）和初中部（七至九年级）。';
const coreFacts=[
  ['办学性质与学段',schoolSummary,'primary','小学部','junior','初中部'],
  ['办学历程与校址','学校前身华英于 2006 年 9 月开办，2016 年更名为新星学校。现校址为'+address+'，毗邻四望岗公园。','history','办学历程','contact','到校路线'],
  ['校长与教师团队','卢映晖于 2026 年秋季到任新星学校校长。教师通过集体备课、听课评课和师徒结对开展教研，晚辅时各科老师轮流进班答疑。','teachers','师资教研','post/october-teachers','师徒结对纪实'],
  ['课程与学习成果','学校在国家课程以外开设四十余门选修课。美育、棒垒球、国防教育是三大特色课程。学生通过学习成果展、古诗词比赛和作品展览展示所学。','outcomes','学习成果','gallery','美育展厅'],
  ['与高校的合作','2026 年 11 月 27 日，华中师范大学教育学院在广州市增城区新星学校举行实习实践基地授牌仪式，双方就师范生培养、教师发展与美育课程衔接展开交流。','post/ccnu','授牌现场',references[0].url,'华中师大教育学院报道'],
  ['招生与收费','小学一年级、初中七年级和插班咨询可致电招生办 '+phone+' 或'+teacher+' '+mobile+'。请向招生办核实拟入读年级的学位情况。','admissions','招生入学','post/fee','学费与住宿费']
];
function schoolProfile(){
  const ref=(url,label)=>url.startsWith('https://')?outside(url,label,'more'):url.startsWith('post/')?postLink(url.slice(5),label):more(url,label);
  return `<section id="profile" class="profile-index"><h2>学校基本信息</h2>
    ${shelf('学校基本信息',`<dl>${coreFacts.map(([key,text,a,first,b,second])=>`<div><dt>${key}</dt><dd><p>${text}</p><div class="profile-links">${ref(a,first)}${ref(b,second)}</div></dd></div>`).join('')}</dl>`,true)}
  </section>`;
}
function schoolRecords(){
  return `<section class="school-records" id="reports"><div>${eyebrow('校园纪事　 /　 IN THE NEWS')}<h2>校外报道</h2></div>
    ${shelf('校外报道',`<div class="coverage">${references.map(r=>`<article><small><time datetime="${r.date}">${r.date.replaceAll('-','.')}</time>　${r.name}</small><h3>${r.label}</h3><p>${r.detail}</p>${outside(r.url,'阅读原文','more')}</article>`).join('')}</div>`,true)}</section>`;
}
function overview(){
  return `<section class="wrap overview">
    <div class="school-intro"><div>${eyebrow('学校概况　 /　 ABOUT XINXING')}<h2>广州市增城区新星学校</h2>
    <p>${intro}</p><p>${details}</p>
    <div class="actions">${more('about','走进新星')}${more('group','了解教育集团')}</div></div>
    <div class="preview-air">${cover('aerial')}<div>${icon('play',17)}俯瞰新星</div></div></div>${facts()}
  </section>`;
}
function stages(){
  return `<div class="stages">${[['primary','小学部','一年级至六年级','primary'],['junior','初中部','七年级至九年级','study']].map(([key,label,age,image])=>link(key,`${imageOf(image)}<div><small>${age}</small><h3>${label}</h3></div><span class="round">${icon('out')}</span>`)).join('')}</div>`;
}
const teaching=[
  ['课堂教学','黑板上的《春》','语文课上，老师在黑板上画了一朵花。五片花瓣，串起朱自清笔下的春草、春花、春风、春雨和迎春。再读“你不让我，我不让你”，体会作者怎样写出百花争春的热闹。','seminar','study','走进新星课堂'],
  ['学习方法','做错的题，怎样复习？','初中部老师指导学生找出错误的原因，写清正确的解题方法，再把同类题放在一起比较。隔一段时间回过头来，重新做一遍，看看自己还有哪一步不明白。','study','junior','了解初中学习方法'],
  ['课后答疑','晚辅时间，老师进班答疑','课堂上没听明白的地方，做练习时遇到的难题，都可以带到晚辅时间。每天，老师轮流进班，针对学生的疑问再作讲解。','tutor','teachers','了解教师指导'],
  ['家校沟通','家长会上的进步清单','从不敢举手到主动发言，从需要提醒到能自觉完成自己的事，老师把孩子开学以来的变化写进进步清单，在家长会上与家长分享。','parents','chair','阅读董事长家书']
];
function teachingDetail(i){
  const [,title,desc,photo,key,label]=teaching[i];
  return `<div class="lesson-view">${imageOf(photo,title)}<div><h3>${title}</h3><p>${desc}</p>${more(key,label)}</div></div>`;
}
function lesson(){
  return `<section class="lesson"><div class="wrap block">
    <div class="section-head">${heading('教育教学','Teaching & Learning')}${more('study','了解教学')}</div>
    <div class="lesson-layout"><div class="lesson-tabs" role="group" aria-label="教学专题">${teaching.map(([name],i)=>`<button data-lesson="${i}" aria-controls="lesson-view" aria-pressed="${i===0}"><small>0${i+1}</small>${name}</button>`).join('')}</div>
    <div id="lesson-view" aria-live="polite">${teachingDetail(0)}</div></div>
    ${stages()}</div></section>`;
}
const features=[
  ['arts','美育','90 分钟的美术课','ink','走进美术小院和「星万象」儿童艺术馆。'],
  ['baseball','棒垒球','从校队到班级联赛','player','在一传一接之间，学会判断和配合。'],
  ['defense','国防教育','操场上的集体课','formation','从队列到集体任务，学会为同伴负责。'],
  ['community','星无界','社区美育坊','paper-22','把美术课带进社区，和邻居办一场展览。']
];
function pathways(){
  return `<section class="paths"><div class="wrap block"><div class="section-head">${heading('特色教育','Beyond the Classroom')}${more('programs','全部专题')}</div>
   ${shelf('特色教育',`<div class="pathgrid">${features.map(([id,label,title,photo],index)=>link(id,`${imageOf(photo)}<div><small aria-hidden="true">${pad(index+1)}</small><h3>${label}</h3><p>${title}</p></div><span class="round">${icon('out')}</span>`)).join('')}</div>`,true)}</div></section>`;
}
function invite(){
  return `<div class="invitation">${imageOf('aerial-32')}<div class="wrap"><div><h2>欢迎走进新星</h2><p>小学一年级、初中七年级及转学咨询</p></div><div class="actions">${go('admissions','入学指引')}${contactLinks()}</div></div></div>`;
}
function home(){
  slide=0;
  return hero()+springStrip()+overview()+`<section id="recent" class="wrap block news-block">${newsBlock()}</section>`+lesson()+pathways()+
    `<section class="wrap block reel"><div class="section-head">${heading('校园生活','School Life')}${more('films','新星影像馆')}</div>
    ${shelf('校园生活影片',filmGrid(['learning','beauty','space']))}
    <div class="reel-foot">${more('life','校园生活一览')}${more('gallery','美育展厅')}</div></section>`+invite();
}


const banners={
  about:['About Xinxing','gate','广州增城新塘　·　九年一贯制民办学校'],
  group:['Xinxing Education Group','aerial-32','从幼儿园到九年一贯制学校。'],
  chair:['From the Chairwoman','xinxing','让爱与尊重伴随孩子成长。'],
  history:['Our History','gate','从 2006 年的四望岗出发。'],
  campus:['Our Campus','aerial-32','走过林荫道，看看教室、球场与美术小院。'],
  study:['Teaching & Learning','classroom','打好学科基础，掌握学习方法。'],
  primary:['Primary School','primary','一年级至六年级'],
  junior:['Middle School','study','七年级至九年级'],
  teachers:['Our Teachers','staff','从课堂教学到课后辅导，关注学生的每一步进展。'],
  outcomes:['Student Learning','wall','从一次讲题、一份作业到一场展览。'],
  programs:['Special Programs','studio','给孩子时间，找到自己愿意坚持的事。'],
  arts:['Arts at Xinxing','courtyard','从一节 90 分钟的美术课开始。'],
  gallery:['Art Gallery','paper','走近一些，看孩子们笔下的世界。'],
  baseball:['Baseball & Softball','ball','从接住第一个球，到与队友并肩上场。'],
  defense:['National Defense Education','formation','在集体中学会自律、协作与担当。'],
  community:['Art in the Community','neighbors','社区美育坊 · 把课堂延伸到家门口。'],
  life:['Campus Life','running','书屋、运动场和美术小院，都是孩子们的天地。'],
  magazine:['School Journal','library','让孩子的文字和画作留在母校。'],
  films:['School Films','open','从镜头里走进新星的课堂与校园。'],
  chronicles:['Xinxing Chronicle','library','从一堂课到一场比赛，记录师生共同走过的日子。'],
  news:['Campus News','lane','学校新闻与校园故事。'],
  notices:['Notices','hall','查阅学校通知与政策资料。'],
  admissions:['Admissions','school','小学、初中入学及转学咨询。'],
  parents:['Parent Guide','school','小学、初中入学与到校咨询。'],
  contact:['Contact Us','lane','欢迎来访广州增城新塘镇四望岗。']
};
function banner(key){
  const [en,file,words]=banners[key];
  const group=groups[parent(key)];
  return `<div class="banner b-${key}">${imageOf(file,'',true)}<div class="wrap"><small>${en}</small><h1>${names[key]}</h1><p>${words}</p></div><div class="paper-edge"></div></div>
   <div class="wrap trail">${link('home','首页')}<span> / </span>${names[key]}${group?`<div>${group.map(k=>link(k,names[k],k===key?'selected':'')).join('')}</div>`:''}</div>`;
}
function storyShelf(label,rows){
  return shelf(label,'<div class="story-slides">'+rows+'</div>',true);
}
function split(image,title,content,reverse=false){
  return `<div class="split ${reverse?'reverse':''}">${imageOf(image,title)}<div><h2>${title}</h2>${content}</div></div>`;
}
function row(photo,title,text,cta='',reverse=false){
  return split(photo,title,`<p>${text}</p>${cta}`,reverse);
}
function sectionHead(cn,en,url,label){
  return `<div class="section-head">${heading(cn,en)}${url?more(url,label):''}</div>`;
}
function points(rows){
  return shelf('教学要点',`<div class="points">${rows.map(([title,body],i)=>`<div><small>${pad(i+1)}</small><h3>${title}</h3><p>${body}</p></div>`).join('')}</div>`,true);
}
const policyLink = outside(scheme,'2026 年增城区招生方案');
const postLink=(id,label)=>posts.some(p=>p.id===id)?more('post/'+id,label):'';
function postList(name){
  const features={'小学部':['class-routines','poetry-contest','autumn-opening'],'初中部':['midterm-awards','september-growth','growing-up'],'教师风采':['learning-motivation','october-teachers','family-meetings']};
  const extra=(features[name]||[]).map(id=>posts.find(row=>row.id===id)).filter(Boolean);
  const items=[...by(name),...extra];
  return items.length?list(items):'';
}
const enrol=()=>`<div class="adstrip"><div><h3>入读新星</h3><p>了解报名流程、入学政策与到校咨询方式。</p></div>${more('admissions','招生入学')}</div>`;
// 完整采用校方公众号版新年家书。每组按原稿的自然段分页。
const letterPages = [
  [
    "亲爱的家长朋友们：",
    "见信如晤！",
    "又是一年岁末。提笔写下这封信的时候，过去一年里许多温暖的画面，陆续浮现在我的脑海里。",
    "2026年，是新星学校办学二十周年。二十年，对于一所学校而言，是一段不断探索与积淀的历程。对于一个孩子而言，却足以从懵懂的孩童成长为独立的青年。",
    "前些日子，一位从新星幼儿园毕业、如今正在攻读博士学位的孩子回来看望我。听他谈起儿时的老师，谈起在幼儿园里度过的那些日子，许多连我们自己都渐渐淡忘的细节，他依然记得那么清楚。",
    "那一天，我感慨良多。",
    "我们今天所做的教育，会在一个孩子的生命里留下什么？",
    "从事教育工作越久，我越觉得这个问题值得我们时常思考。"
  ],
  [
    "回望这一年，相信许多家长都感受到了新星的变化。从校园环境到校风校貌，从课堂教学到班级管理，老师们在许多细微之处下了功夫。而最让我欣慰的，是孩子们身上发生的变化。",
    "在前不久的家长会上，老师们为孩子梳理了一份份进步清单。开学初与现在做对比，课堂上从不敢举手到主动发言，从需要反复提醒到能够自觉完成自己的事情……这些发生在日常学习和生活中的点滴进步，都被老师们认认真真地记录下来。",
    "我很喜欢这样的家长会。",
    "当一位老师能够细细说出一个孩子这几个月以来的变化，我想，作为父母，心里一定是欣慰的。因为自己的孩子，在学校里一直被用心地关注着。"
  ],
  [
    "办一所学校，教学质量始终是立校之本。让孩子掌握扎实的知识，养成良好的学习习惯，具备独立思考和解决问题的能力，是我们必须尽到的责任。",
    "而在多年的办学过程中，我愈发深切地体会到，一个孩子能否在学习的道路上走得长远，与他的品格、习惯和内在的精神力量有着密切的关系。",
    "一个有责任感的孩子，会逐渐懂得为自己的学习负责；一个懂得自律的孩子，能够在日复一日的学习中有所坚持；一个拥有坚定信念的孩子，面对困难和挫折时，更有勇气去克服它。",
    "这正是我们坚持德育为先的原因。",
    "我希望从新星走出去的孩子，既有求知的能力，又有向上的力量，还有感受生活中种种美好的心境。"
  ],
  [
    "亲爱的家长朋友们，陪伴一个孩子长大，是一件充满喜悦又时常伴随着牵挂的事情。我们都盼望孩子优秀，有时难免心急。愿我们在对孩子有所期待的同时，多一份对成长规律的尊重，多一些等待的耐心，让孩子在一次次进步中积累信心，逐渐找到自己努力的方向。",
    "新的一年，新星学校会继续把功夫下在每一堂课上，下在教师队伍的建设上，下在每一个孩子的教育与培养上。对于家长们的意见和建议，我们会认真倾听，对于学校工作中存在的不足，我们会切实改进。"
  ],
  [
    "走过二十年，今天的新星校园里，又有两千多名孩子在这里读书、生活、成长。",
    "我常常想，若干年以后，当他们像前些日子那位回来看望我的孩子一样，再次走进这座校园，谈起当年的老师、同学，谈起自己曾经为一个目标努力过的日子，脸上依然洋溢着笑容，心中依然怀着温暖。",
    "那该是多么幸福的一件事。",
    "岁月向前，孩子向上。",
    "值此新年到来之际，我谨代表新星教育集团全体教职工，衷心祝愿各位家长新年快乐、阖家安康、万事顺遂！",
    "祝愿亲爱的孩子们在新的一年里，身体健康，学业进步，心有所向，日日成长！",
    "新星教育集团董事长肖珊",
    "2026年12月30日"
  ]
];
function letter(){
  const pages=letterPages.map((paragraphs,i)=>`<section class="letter-page" aria-label="第 ${i+1} 页">${paragraphs.map((p,j)=>{
    const type=i===0&&j===0?'salutation':i===letterPages.length-1&&j>=paragraphs.length-2?'signature':'';
    return `<p class="${type}">${esc(p).replace('新星教育集团董事长肖珊','新星教育集团董事长　肖珊')}</p>`;
  }).join('')}</section>`).join('');
  return `<article class="letter" aria-labelledby="letter-title">
    <figure>${imageOf('chair','肖珊董事长',true)}<figcaption>肖珊<span>新星教育集团董事长</span></figcaption></figure>
    <div class="reader">
      <div class="letter-head">${eyebrow('2027 年新年家书')}
        <button type="button" class="read-mode" data-read="mode" aria-controls="letter-text">全文阅读</button>
      </div>
      <h2 id="letter-title">岁月向前，孩子向上</h2>
      <div class="letter-credit">——新星教育集团董事长肖珊致家长的一封新年家书</div>
      <div id="letter-text" tabindex="0">${pages}</div>
      <div class="read-nav">
        <button type="button" data-read="prev" aria-controls="letter-text">${icon('prev',18)}上一页</button>
        <span class="read-status" aria-live="polite" aria-atomic="true"></span>
        <button type="button" data-read="next" aria-controls="letter-text">下一页${icon('next',18)}</button>
      </div>
    </div>
  </article>`;
}
function setLetterPage(reader,page,continuous=false,initial=false){
  const pages=$$('.letter-page',reader);
  if(page<0||page>=pages.length)return;
  reader.dataset.page=page;
  reader.classList.toggle('continuous',continuous);
  reader.classList.add('ready');
  pages.forEach((el,i)=>el.hidden=!continuous&&page!==i);
  $('[data-read="mode"]',reader).textContent=continuous?'分页阅读':'全文阅读';
  $('[data-read="prev"]',reader).disabled=page===0;
  $('[data-read="next"]',reader).disabled=page===pages.length-1;
  $('.read-status',reader).textContent=`第 ${page+1} 页 / 共 ${pages.length} 页`;
  if(initial)return;
  if(!continuous)$('#letter-text',reader).focus({preventScroll:true});
  if(reader.getBoundingClientRect().top<$('.mast').offsetHeight){
    reader.scrollIntoView({block:'start'});
  }
}
function turnLetter(reader,op){
  const page=Number(reader.dataset.page);
  if(op==='mode')setLetterPage(reader,page,!reader.classList.contains('continuous'));
  else if(!reader.classList.contains('continuous'))setLetterPage(reader,page+(op==='next'?1:-1));
}

function shelf(label,body,phoneOnly=false){
  return `<div class="shelf${phoneOnly?' phone-shelf':''}" role="region" aria-label="${label}">
    ${body}
    <div class="shelf-nav">
      <div class="shelf-track"><i></i></div>
      <span class="shelf-count" aria-live="polite"></span>
      <button type="button" data-shift="-1" aria-label="上一张${label}">${icon('prev',19)}</button>
      <button type="button" data-shift="1" aria-label="下一张${label}">${icon('next',19)}</button>
    </div>
  </div>`;
}
function updateShelf(wrap,move=0){
  const rail=wrap.firstElementChild;
  const n=rail.children.length;
  if(n<2||rail.scrollWidth<=rail.clientWidth+1){
    wrap.classList.remove('active');
    rail.removeAttribute('tabindex');
    return;
  }
  const stride=rail.children[1].offsetLeft-rail.children[0].offsetLeft;
  if(!stride)return;
  const shown=Math.max(1,Math.round(rail.clientWidth/stride));
  const last=n-shown;
  const clamp=i=>Math.min(last,Math.max(0,i));
  const current=clamp(Math.round(rail.scrollLeft/stride));
  if(move){
    rail.scrollTo({left:clamp(current+move)*stride,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    return;
  }
  const active=last>0;
  wrap.classList.toggle('active',active);
  rail.tabIndex=active?0:-1;
  if(!active)return;
  const status=(shown===1?pad(current+1):pad(current+1)+' – '+pad(current+shown))+' / '+pad(n);
  const count=$('.shelf-count',wrap);
  if(count.textContent===status)return;
  count.textContent=status;
  $('[data-shift="-1"]',wrap).disabled=current===0;
  $('[data-shift="1"]',wrap).disabled=current===last;
  const indicator=$('.shelf-track i',wrap);
  indicator.style.width=shown/n*100+'%';
  indicator.style.left=current/n*100+'%';
}
let recentObserver;
function mountRecent(){
  recentObserver?.disconnect();
  const windowEl=$('.recent-window');
  if(!windowEl)return;
  const list=$('.recent-list',windowEl), panel=windowEl.parentElement;
  const controls=$('.recent-steps',panel), counter=$('output',controls);
  const [up,down]=$$('button',controls);
  const total=list.children.length;
  if(!total)return;
  let stride=0, shown=0;
  const first=()=>Math.max(0,Math.min(total-shown,Math.round(windowEl.scrollTop/stride)));
  function position(){
    if(!stride)return;
    const i=first();
    const label=pad(i+1)+'–'+pad(i+shown)+' / '+pad(total);
    if(counter.textContent!==label)counter.textContent=label;
    up.disabled=windowEl.scrollTop<=0.5;
    down.disabled=windowEl.scrollTop>=windowEl.scrollHeight-windowEl.clientHeight-1;
  }
  function size(){
    // Uniform grid rows follow the tallest item, including enlarged text.
    stride=list.getBoundingClientRect().height/total;
    if(!stride)return;
    const phone=matchMedia('(max-width:760px)').matches;
    const rows=phone?3:4;
    shown=Math.min(total,rows,Math.max(2,Math.floor((phone?400:420)/stride)));
    // Match the scroll range to whole CSS pixels. A fractional remainder
    // can consume the next swipe instead of scrolling the page.
    const travel=Math.floor((total-shown)*stride);
    windowEl.style.maxHeight=(stride*total-travel)+'px';
    controls.hidden=shown===total;
    windowEl.tabIndex=shown===total?-1:0;
    position();
  }
  function move(to){
    const index=Math.max(0,Math.min(total-shown,to));
    windowEl.scrollTo({top:index===total-shown?list.scrollHeight:index*stride,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  up.onclick=()=>move(first()-1);
  down.onclick=()=>move(first()+1);
  windowEl.addEventListener('scroll',position,{passive:true});
  windowEl.addEventListener('keydown',e=>{
    const i=first();
    const targets={ArrowDown:i+1,ArrowUp:i-1,PageDown:i+shown,PageUp:i-shown,Home:0,End:total};
    if(!(e.key in targets)||e.ctrlKey||e.metaKey||e.altKey)return;
    if((targets[e.key]<0&&i===0)||(targets[e.key]>i&&i+shown===total&&e.key!=='End'))return;
    e.preventDefault();
    move(targets[e.key]);
  });
  size();
  if(typeof ResizeObserver==='function'){
    recentObserver=new ResizeObserver(size);
    recentObserver.observe(list);
  }
}
// Keep every link in the document. Enhance the existing index only when
// scripting is available, with a native scroll area and page-sized steps.
let directory;
const smallScreen=()=>matchMedia('(max-width:760px)').matches;
const motion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
function mountDirectory(){
  directory?.stop();
  directory=null;
  const root=$('.editions,#collection');
  if(!root)return;
  const films=root.id==='collection';
  const grid=$('.wx-grid,.cards,.cinema',root);
  if(!grid)return;
  const archive=grid.classList.contains('wx-grid');
  const name=archive?'新星纪事':films?'校园影片':'校园动态';
  const frame=document.createElement('div');
  frame.className='catalog-frame'+(films?' film-directory':'');
  grid.before(frame);
  frame.innerHTML=`<div class="catalog-window" id="catalog-items" role="region" aria-label="${name}目录，可上下滚动"></div>
    <div class="catalog-tools" hidden>
      <button class="catalog-all" type="button" aria-controls="catalog-items" aria-expanded="false">展开全部</button>
      <div class="catalog-pages">
        <button type="button" aria-label="上一页${name}" aria-controls="catalog-items">${icon('top',16)}</button>
        <output aria-label="当前显示的条目" aria-live="off"></output>
        <button type="button" aria-label="下一页${name}" aria-controls="catalog-items">${icon('top',16)}</button>
      </div>
    </div>`;
  const view=frame.firstElementChild;
  view.append(grid);
  const bar=frame.lastElementChild, label=$('output',bar);
  const [all,up,down]=$$('button',bar);
  let expanded=false, rows=[], count=0, scrollFrame=0;
  const distance=()=>Math.max(0,view.scrollHeight-view.clientHeight);
  function progress(){
    scrollFrame=0;
    if(!rows.length||bar.hidden||expanded)return;
    const y=view.scrollTop, end=y+view.clientHeight;
    const first=rows.find(r=>r.end>y+6)||rows[rows.length-1];
    const last=rows.filter(r=>r.y<end-6).pop()||first;
    const value=(first.from===last.to?first.from:first.from+'–'+last.to)+' / '+count;
    if(label.textContent!==value)label.textContent=value;
    up.disabled=y<1;
    down.disabled=y>=distance()-1;
    frame.style.setProperty('--thumb-pos',Math.max(0,Math.min(1,y/(distance()||1))));
  }
  function measure(){
    if(!frame.isConnected)return;
    const y0=grid.getBoundingClientRect().top;
    rows=[];count=0;
    for(const el of grid.children){
      if(el.hidden||!el.offsetHeight)continue;
      const rect=el.getBoundingClientRect();
      const y=rect.top-y0, end=rect.bottom-y0, prev=rows[rows.length-1];
      count++;
      if(prev&&Math.abs(prev.y-y)<2){prev.to=count;prev.end=Math.max(prev.end,end)}
      else rows.push({from:count,to:count,y,end});
    }
    const compact=!films||smallScreen();
    const max=Math.round(Math.min(smallScreen()?430:690,Math.max(smallScreen()?248:345,innerHeight*(smallScreen()?0.435:0.61))));
    const fit=rows.filter(r=>r.end<=max+12).pop();
    const height=fit&&fit.end>max*.72?Math.ceil(fit.end):max;
    const limited=compact&&grid.offsetHeight>height+3;
    frame.classList.toggle('bounded',limited&&!expanded);
    frame.classList.toggle('unfolded',limited&&expanded);
    view.style.maxHeight=limited&&!expanded?height+'px':'';
    view.tabIndex=limited&&!expanded?0:-1;
    bar.hidden=!limited;
    all.setAttribute('aria-expanded',String(expanded));
    all.textContent=expanded?'收起目录':'展开全部';
    frame.style.setProperty('--thumb-size',Math.max(.065,view.clientHeight/(view.scrollHeight||1)));
    progress();
  }
  function reset(){
    expanded=false;
    view.scrollTop=0;
    measure();
  }
  function turn(dir){
    const y=view.scrollTop, h=view.clientHeight;
    // Start the next page with the first partly visible row. Tall rows can
    // continue on the next screen, so navigation never skips their content.
    const bottom=y+h, limit=Math.max(50,h*.45);
    const target=dir>0?rows.find(r=>r.end>bottom+1):rows.filter(r=>r.y<y-1).pop();
    let top=target?(dir>0?target.y:target.end-h):dir>0?distance():0;
    if(Math.abs(top-y)<limit||dir*(top-y)<=0)top=y+dir*(h-26);
    view.scrollTo({top:Math.max(0,Math.min(distance(),top)),behavior:motion()});
  }
  up.onclick=()=>turn(-1);
  down.onclick=()=>turn(1);
  all.onclick=()=>{
    expanded=!expanded;
    measure();
    frame.scrollIntoView({block:'start',behavior:'instant'});
    if(!expanded)view.focus({preventScroll:true});
  };
  view.addEventListener('scroll',()=>{
    if(!scrollFrame)scrollFrame=requestAnimationFrame(progress);
  },{passive:true});
  view.addEventListener('keydown',e=>{
    if(e.target!==view||expanded||bar.hidden||e.ctrlKey||e.altKey||e.metaKey)return;
    if(e.key==='PageDown'&&!down.disabled){e.preventDefault();turn(1)}
    if(e.key==='PageUp'&&!up.disabled){e.preventDefault();turn(-1)}
  });
  const observer=typeof ResizeObserver==='function'?new ResizeObserver(measure):null;
  observer?.observe(grid);
  window.addEventListener('resize',measure);
  directory={reset,stop(){
    observer?.disconnect();
    cancelAnimationFrame(scrollFrame);
    window.removeEventListener('resize',measure);
  }};
  measure();
  // Back from a story should reopen the same topic and reading position,
  // even in browsers that discard their back/forward cache.
  if(!films&&!offline){
    const prev=history.state?.schoolIndex;
    const query=$('.wx-bar input',root);
    if(prev&&prev.name===name){
      if(query)query.value=prev.query;
      if(prev.grid)$('[data-layout="grid"]',root)?.click();
      const topic=$$('[data-topic]',root).find(el=>el.dataset.topic===prev.topic);
      topic?.click();
      if(!topic&&query)wxFilter();
      expanded=prev.expanded;
      measure();
      view.scrollTop=prev.y;
      progress();
    }
    view.addEventListener('click',e=>{
      if(!e.target.closest('a')||e.ctrlKey||e.metaKey||e.shiftKey)return;
      const state={name,y:view.scrollTop,expanded,query:query?.value||'',
        grid:!!$('[data-layout="grid"][aria-pressed=true]',root),
        topic:$('[data-topic][aria-pressed=true]',root)?.dataset.topic};
      try{history.replaceState({...history.state,schoolIndex:state},'')}catch{}
    });
  }
}

// Group complete story blocks for small screens. The server document,
// desktop version and printed copy always contain the full article in order.
let resetReading;
function mountReading(){
  resetReading?.();
  resetReading=null;
  const report=$('.report');
  if(!report)return;
  const copy=$('.wx-copy,.reading',report);
  if(!copy)return;
  const phone=matchMedia('(max-width:760px)');
  const articles=$$('.wx-sheet img',copy);
  // Reserve the proper size before lazy images load, including alternate posters.
  for(const image of articles){
    const source=image.closest('picture')?.querySelector('source');
    function reserve(){
      const choice=source&&matchMedia(source.media).matches?source:image;
      const w=Number(choice.getAttribute('width')),h=Number(choice.getAttribute('height'));
      if(!w||!h)return;
      const max=image.closest('.wx-ornament')?Math.min(w,105*w/h):w;
      image.style.setProperty('--picture-width',max+'px');
      image.style.setProperty('--picture-ratio',w+' / '+h);
    }
    reserve();
    if(source)matchMedia(source.media).addEventListener?.('change',reserve);
  }
  // Some archived issues are a single tall poster. They retain an original
  // image link and their existing text transcript, with an optional full view.
  if(articles.length===1){
    const image=articles[0],sheet=image.closest('.wx-sheet');
    const w=+image.getAttribute('width'),h=+image.getAttribute('height');
    if(w&&h/w>3.6){
      const poster=document.createElement('div');
      poster.className='poster-reader';
      poster.innerHTML='<button class="poster-mode" type="button" aria-expanded="false"><span>上下滑动浏览长图</span><b>展开长图</b></button><div class="poster-scroll" role="region" aria-label="文章长图" tabindex="0"></div>';
      sheet.before(poster);
      poster.lastElementChild.append(sheet);
      const toggle=poster.firstElementChild;
      toggle.onclick=()=>{
        const expand=poster.classList.toggle('open');
        toggle.setAttribute('aria-expanded',String(expand));
        $('span',toggle).textContent=expand?'长图全文':'上下滑动浏览长图';
        $('b',toggle).textContent=expand?'收起长图':'展开长图';
        if(!expand)poster.scrollIntoView({block:'start',behavior:'instant'});
      };
    }
  }
  const blocks=[...copy.children].filter(el=>!el.matches('.end,.more,.spring-end'));
  let top,bottom,leaves=[],page=0,continuous=false;
  function jump(el){
    const mast=$('.mast')?.offsetHeight||0;
    const y=el.getBoundingClientRect().top+scrollY-mast-(el.contains(top)?0:top.offsetHeight+8);
    window.scrollTo({top:Math.max(0,y),behavior:'instant'});
  }
  function show(i,full,move=true){
    page=Math.max(0,Math.min(i,leaves.length-1));
    continuous=full;
    leaves.forEach((leaf,index)=>leaf.forEach(el=>el.classList.toggle('off-page',!full&&index!==page)));
    const [prev,next,toggle]=$$('button',top);
    prev.disabled=page===0;
    next.disabled=page===leaves.length-1;
    toggle.textContent=full?'分页阅读':'阅读全文';
    toggle.setAttribute('aria-pressed',String(full));
    top.classList.toggle('all-pages',full);
    $('select',top).value=String(page);
    $('output',top).textContent=(page+1)+' / '+leaves.length;
    bottom.hidden=full||next.disabled;
    bottom.textContent='下一页　'+(page+2)+' / '+leaves.length+' →';
    if(move){
      top.focus({preventScroll:true});
      jump(copy);
    }
  }
  function clear(){
    blocks.forEach(el=>el.classList.remove('off-page'));
    top?.remove();bottom?.remove();
    leaves=[];
  }
  function arrange(){
    clear();
    if(!phone.matches||blocks.length<5)return;
    const intake=report.classList.contains('spring-article');
    const cap=Math.max(1120,Math.min(1560,innerHeight*1.6));
    const wx=copy.classList.contains('wx-copy');
    const sizes=blocks.map(el=>{
      let h=el.getBoundingClientRect().height;
      if(el.tagName==='FIGURE')h=Math.max(h,copy.clientWidth*.72);
      return h+Math.min(40,parseFloat(getComputedStyle(el).marginTop)||0)+4;
    });
    if(sizes.reduce((a,b)=>a+b,0)<cap*1.72)return;
    let leaf=[],size=0;
    const heading='h2,h3,.wx-number';
    blocks.forEach((el,i)=>{
      const attach=el.matches('.wx-caption')||blocks[i-1]?.matches(heading);
      const section=el.matches('h2,.wx-number')&&size>cap*.69;
      const next=el.matches(heading)?Math.min(sizes[i+1]||0,470):0;
      if(intake?leaf.length&&el.matches('h2'):!attach&&size>cap*.48&&(section||size+sizes[i]+next>cap)){
        leaves.push(leaf);leaf=[];size=0;
      }
      leaf.push(el);size+=sizes[i];
    });
    if(!intake&&size<cap*.22&&leaves.length)leaves[leaves.length-1].push(...leaf);
    else leaves.push(leaf);
    if(leaves.length<2)return;
    top=document.createElement('div');
    top.className='reading-tools';
    top.tabIndex=-1;
    top.setAttribute('role','group');
    top.setAttribute('aria-label','文章翻页');
    const options=leaves.map((group,i)=>{
      const title=group.find(el=>el.matches('h2,h3,p,.wx-line'))?.textContent.trim()||'';
      return '<option value="'+i+'">第 '+(i+1)+' 页　'+esc(title.slice(0,18))+'</option>';
    });
    top.innerHTML=`<button type="button">${icon('prev',16)}上页</button>
      <label><output aria-live="polite"></output>${icon('next',13)}<select aria-label="选择文章页码">${options.join('')}</select></label>
      <button type="button">下页${icon('next',16)}</button>
      <button type="button" class="read-mode">阅读全文</button>`;
    bottom=document.createElement('button');
    bottom.className='reading-next';
    bottom.type='button';
    if(wx){copy.before(top);copy.after(bottom)}
    else{copy.prepend(top);blocks[blocks.length-1].after(bottom)}
    const [prev,next,toggle]=$$('button',top);
    prev.onclick=()=>show(page-1,false);
    next.onclick=bottom.onclick=()=>show(page+1,false);
    $('select',top).onchange=e=>show(Number(e.target.value),false);
    toggle.onclick=()=>{
      if(continuous){
        const y=top.getBoundingClientRect().bottom+20;
        const i=leaves.findIndex(group=>group.some(el=>el.getBoundingClientRect().bottom>=y));
        show(i<0?leaves.length-1:i,false);
      }else{
        const current=leaves[page][0];
        show(page,true,false);
        if(page)window.scrollBy({top:current.getBoundingClientRect().top-top.getBoundingClientRect().bottom-12,behavior:'instant'});
      }
    };
    show(page,continuous,false);
  }
  arrange();
  phone.addEventListener?.('change',arrange);
  resetReading=()=>phone.removeEventListener?.('change',arrange);
}
function mountShortcuts(){
  const strip=$('.editions .news-topics');
  if(strip){
    const wrap=document.createElement('div');
    wrap.className='topic-strip';
    strip.before(wrap);
    const more=document.createElement('button');
    more.type='button';
    more.className='topic-more';
    more.innerHTML=icon('next',17);
    wrap.append(strip,more);
    function status(){
      const end=strip.scrollWidth-strip.scrollLeft-strip.clientWidth<2;
      more.classList.toggle('reverse',end);
      more.setAttribute('aria-label',end?'返回首个分类':'查看更多分类');
      more.hidden=strip.scrollWidth<=wrap.clientWidth+2;
    }
    more.onclick=()=>strip.scrollTo({left:more.classList.contains('reverse')?0:strip.scrollLeft+strip.clientWidth*.78,behavior:motion()});
    strip.addEventListener('scroll',status,{passive:true});
    status();
    if(typeof ResizeObserver==='function')new ResizeObserver(status).observe(wrap);
  }
  const areas=[
    ['.b-about~.inner',['学校简介','培养目标','学段衔接','基本信息','校外报道','校园影像']],
    ['.b-arts~.inner',['美术课','美术馆','美育影像','作品','社区美育']],
    ['.guide',['入学阶段','收费政策','常见问题','到校路线']]
  ];
  for(const [selector,labels] of areas){
    const area=$(selector);
    if(!area)continue;
    const headings=$$('h2',area).filter(el=>!el.closest('.spring-panel'));
    if(headings.length!==labels.length)continue;
    const jumps=document.createElement('div');
    jumps.className='section-jumps';
    jumps.setAttribute('role','navigation');
    jumps.setAttribute('aria-label','本页目录');
    labels.forEach((label,i)=>{
      const btn=document.createElement('button');
      btn.type='button';
      btn.innerHTML=esc(label)+icon('next',12);
      btn.onclick=()=>{
        const target=headings[i];
        target.tabIndex=-1;
        target.focus({preventScroll:true});
        target.scrollIntoView({behavior:motion(),block:'start'});
      };
      jumps.append(btn);
    });
    const contact=$('.spring-panel,.guide-head',area);
    if(contact)contact.after(jumps);
    else area.prepend(jumps);
  }
}

function enhanceContent(){
  mountCarousel();
  mountRecent();
  for(const picture of $$('.wx-photo picture')){
    const photo=$('img',picture), update=()=>{if(photo.currentSrc)picture.closest('a').href=photo.currentSrc};
    photo.addEventListener('load',update);
    update();
  }
  const filter=$('.wx-bar label');
  if(filter){filter.hidden=false;$('input',filter).addEventListener('input',wxFilter)}
  $$('.news-topics,.layouts,.report .toc').forEach(el=>el.hidden=false);
  const reader=$('.reader');
  if(reader)setLetterPage(reader,0,false,true);
  mountShortcuts();
  mountDirectory();
  mountReading();
  mountSchoolDirectory();
  if(!offline)openFamilyAnswer();
  const current=$('.trail .selected');
  if(current){
    const tabs=current.parentElement;
    tabs.scrollLeft=current.getBoundingClientRect().left-tabs.getBoundingClientRect().left-(tabs.clientWidth-current.offsetWidth)/2;
  }
  $$('.shelf').forEach(wrap=>{
    const rail=wrap.firstElementChild;
    rail.setAttribute('aria-label',wrap.getAttribute('aria-label'));
    if(rail.tagName!=='DL')rail.setAttribute('role','group');
    rail.addEventListener('scroll',()=>updateShelf(wrap),{passive:true});
    updateShelf(wrap);
  });
}

function content(key){
  switch(key){
  case 'about':
    return split('xinxing','学校简介',`<p>${intro}</p><p>${details}</p><p>校园建筑面积 21,538 平方米。小学部设 42 个教学班，初中部设 12 个教学班。</p>${filmButton('promo','观看学校宣传片')}`)+facts()
    +`<div class="ideals">${eyebrow('育人宗旨')}<h2>“六个一”培养目标</h2><div>${['一副好身体','一手好字','一副好口才','一项好特长','一份优异的成绩单','一双能发现美的眼睛'].map((v,i)=>`<span><i>0${i+1}</i>${v}</span>`).join('')}</div><p>校风　·　做最好的自己，做最真实的自己</p></div>`
    +row('study','从小学到初中','小学阶段，孩子从倾听、阅读、书写和表达练起。进入七年级，老师指导学生预习、整理笔记、制订复习计划。班主任也会留意孩子能否适应新的作息、融入班级，及时与家长沟通。',more('study','了解教育教学'),true)
    +schoolProfile()+schoolRecords()+sectionHead('我们的校园','Campus Films','campus','校园环境')+filmSelection(['promo','aerial','poetry'])+enrol();
  case 'group':
    return row('gate','新星教育集团','新星教育集团深耕学前教育与九年一贯制教育，办学足迹延伸至广东广州、东莞、湛江和湖南衡阳等地。广州市增城区新星学校是集团旗下的九年一贯制民办学校，设小学部与初中部。',more('about','了解新星学校'))
    +row('primary','让爱与尊重伴随孩子成长','在新星，老师关心孩子掌握了多少知识，也留意他从什么时候开始愿意开口、愿意为伙伴讲解一道题。每个孩子的步调不同，老师要做的是了解眼前的这个人。',more('chair','阅读董事长寄语'),true);
  case 'chair': return letter();
  case 'history':
    return `<div class="timeline">${[
      ['2006','扎根新塘','学校前身华英于 9 月开办，在东华村四望岗为来穗务工家庭的孩子提供教育。'],
      ['2016','更名新星','学校更名为新星，自 9 月起推进教学改革，加强教师队伍建设。'],
      ['2019','棒垒球进校园','学校从组建校队起步，将棒垒球逐步带进各年级。'],
      ['2023','全国软式棒垒球实验学校','3 月，学校举行授牌仪式，第二届“校长杯”软式棒垒球联赛开赛。'],
      ['2025','“星万象”儿童艺术馆建成','孩子们有了专门展出绘画、手作和学习成果的空间。'],
      ['2026','与华中师范大学教育学院开展合作','11 月，双方举行教育学院实习实践基地授牌仪式，围绕师范生培养与美育衔接开展交流。']
    ].map(([year,title,desc])=>`<div><time>${year}</time><div><h2>${title}</h2><p>${desc}</p></div></div>`).join('')}</div>`+postLink('ccnu','查看实习实践基地报道');
  case 'campus':
    return `<div class="air">${cover('aerial')}<div><h2>俯瞰新星</h2><p>从四望岗上空看校园，教学楼和操场依山而建。跟着镜头沿林荫道走进校园，再到书屋里坐一会儿。</p>${outside(map,'查询来校路线')}</div></div>`
    +sectionHead('校园掠影','Around Campus')+shelf('校园照片',`<div class="campus-grid">${[['aerial-32','林荫道'],['aerial-45','教室'],['aerial-85','校园书屋'],['courtyard','美术小院'],['museum','艺术空间'],['field','运动场']].map(([id,n])=>`<figure>${imageOf(id,n)}<figcaption>${n}</figcaption></figure>`).join('')}</div>`);
  case 'study':
    return row('teacher','从课堂学习到课后巩固','课堂上，老师围绕本节课的重点讲解知识和方法，再通过练习了解学生掌握得怎么样。对于容易混淆的知识点，老师会在课后辅导中进一步讲解，帮助学生巩固所学。',more('teachers','了解师资教研'))
    +points(teaching.slice(1).map(([name,,desc])=>[name,desc]))
    +sectionHead('两个学部，九年成长','Our Divisions')+stages()
    +sectionHead('学习的过程与成果','Student Work','outcomes','查看学习成果')+filmSelection(['learning','arts','poetry'])+enrol();
  case 'primary':
    return row('primary','小学部 · 一至六年级','从一年级的校园适应到六年级的学段衔接，小学部以倾听、表达、书写和阅读为起点。老师带孩子在课堂上试着提问，在练习中发现问题，再把自己的思路讲给同伴听。',more('admissions','小学入学指引'))
    +points([['入学适应','找到自己的座位，学会整理书包，认识可以求助的人。从一天的真实生活里建立安全感。'],['打好基础','读一段文字，说出自己读懂的意思。做一道数学题，画出数量关系，检查单位和每一步算式。'],['学会表达','六年级的英语小社里，学生自己试着准备内容、带领活动。一次尝试结束后，还可以为下一次修改做法。']])
    +row('dye','动手做，也开口讲','一块白布怎样染出不同的花纹？把布扎起来，浸进染料，打开后和同伴的作品比一比。美术课堂让孩子有时间尝试，也有机会介绍自己的发现。',more('arts','走进新星美育'),true)+postList('小学部')+enrol();
  case 'junior':
    return row('study','学会学习，学会生活','进入七年级，学科增多了，作息也有了变化。老师从课前预习、课堂笔记到课后复习，指导学生安排学习。住宿的同学还要学会整理床铺、保管个人物品，和室友一起维护宿舍卫生。',more('admissions','初中入学指引'))
    +points([['新星笔记','课堂上，学生记下重点和思路，标出疑问。课后再补充自己的理解，日积月累，笔记就成了自己的复习资料。'],['思维导图','一个单元学完后，学生把核心概念画成一张图，梳理知识之间的联系，把容易混淆的内容放在一起比较。'],['错题整理','找出错因，写清正确的方法，再做一次订正。复习时，学生还可以借助针对重点和易错内容编写的“打点式资料”查漏补缺。']])
    +row('parents','陪孩子适应七年级','新学期，班主任通过谈心和班级活动，了解孩子与同学相处的情况，留意情绪变化和学习压力。家长也可以在家长沙龙里与老师交流学习习惯、青春期沟通和手机使用等问题。',more('teachers','了解家校沟通'),true)+schoolDirectory()+postList('初中部')+enrol();
  case 'teachers':
    return row('principal','卢映晖校长','2026 年秋季，卢映晖校长到任新星学校。履职时，他已有 32 年一线教学经历、28 年班主任工作经历和 28 年广东民办教育经历，曾任黄广附属学校初中部负责人。卢校长倡导以德启智，重视学生品格、学习习惯和自主学习能力的培养。',more('about','了解新星学校'))
    +storyShelf('师资教研',row('tutor','跟进每个学生的学习','学生的基础各有不同。老师结合课堂表现和练习情况，了解学生遇到的困难。晚辅时，各科老师轮流进班，为仍有疑问的学生讲解，帮助他们巩固当天所学。',more('study','了解课堂教学'),true)
    +row('staff','教师教研与交流','老师们通过集体备课和教学研讨，交流学科重点的教法和学生学习中的难点。学校还与华中师范大学教育学院开展合作，围绕师范生培养和美育课程衔接开展交流。',postLink('ccnu','华中师范大学教育学院实习实践基地'))
    +row('parents',teaching[3][1],teaching[3][2],more('chair','阅读董事长家书'),true))+postList('教师风采');
  case 'outcomes':
    return storyShelf('学习成果',row('learning-103','一份作业如何走进展厅','作业里的一处修改、一张用来说明思路的图，都能讲出学习的过程。在学习成果展上，学生把自己做过的事讲给同伴、老师和家长听。',filmButton('learning','观看学习成果展'))
    +row('award','从口语表达到汉字书写','学校曾获广东省第六届汉字书写大会最佳组织奖、全国青少年英语口语大赛广东省赛区优秀组织单位。课堂上的朗读、书写和表达，在校外也有了展示的舞台。',filmButton('promo','观看学校宣传片'),true)
    +row('player','球场上的第一次出征','2021 年，新星棒垒球队首次参加广东省大中小学生棒垒球锦标赛，获小学组第三名。两年后，学校获授“全国软式棒垒球实验学校”称号。',postLink('softball','查看授牌报道')))
    +sectionHead('学生作品','Student Gallery','gallery','进入展厅')+gallery(3);


  case 'programs':
    return storyShelf('特色教育专题',features.map(([id,label,title,photo,desc],i)=>row(photo,label+' · '+title,desc+[
      '孩子自己落笔，自己选择颜色，也有机会从头再试一遍。',
      '从 2019 年的校队，到各年级的班级联赛，越来越多的孩子走上球场。',
      '队列和体能练习融入日常，七年级新生还会在集体任务中练习自我管理。',
      '老师、孩子和附近居民一起布展、做剪纸、画长卷。'
    ][i],more(id,'查看专题'),!!(i%2))).join(''));
  case 'arts':
    return row('ink','留给孩子的 90 分钟','同样是画放学路上的树，有人先画枝丫，有人记得树下的影子。在新星，一节美术课有 90 分钟。老师把第一笔留给孩子，给他时间去观察、动手，再换个办法试一次。',filmButton('beauty','观看《美的发生》'))
    +row('atelier','美术小院与“星万象”儿童艺术馆','2023 年，学校启动美育项目建设，建成美术小院。2025 年，“星万象”儿童艺术馆落成。水墨、陶艺和综合材料作品从美术小院走进展厅。面对一幅画，老师先听孩子介绍，他记住的是哪一段路，为什么用了这样的颜色。',more('gallery','走进美育展厅'),true)
    +sectionHead('美育影像','Arts in Motion')+filmSelection(['beauty','arts','poetry'])
    +sectionHead('作品选登','Selected Works','gallery','全部作品')+gallery(3)
    +row('neighbors','星无界 · 社区美育坊','把校园里的创作带到社区，一起完成一幅长卷、一场展览，让来往的邻居也加入进来。',more('community','了解星无界'));
  case 'gallery': return gallery()+ (by('美育作品').some(p=>!p.image)?list(by('美育作品').filter(p=>!p.image)):'')+sectionHead('从课堂到展厅','On Film')+filmSelection(['learning','beauty','arts']);
  case 'baseball':
    return row('player','每一个位置都重要','击球手盯着来球，跑垒员判断时机，防守队员寻找接应。同一个瞬间，场上的孩子要做出不同的选择，才能一起完成一次配合。',postLink('softball','查看校园报道'))
    +points([['2019 年 · 校队起步','学校引入棒垒球项目，从校队训练开始。'],['2021 年 · 走上赛场','举办首届新星杯 T-ball 垒球挑战赛。校队首次出征省大中小学生棒垒球锦标赛，获得小学组第三名。'],['2023 年 · 校园联赛','项目在各年级推广后，学校获授全国软式棒垒球实验学校称号，第二届“校长杯”联赛开赛。']])
    +row('diamond','从训练场到比赛日','比赛前，球员要熟悉自己的位置。比赛中，他们还要留意队友的跑动和信号。学校宣传片收录了校队在球场上的身影。',filmButton('promo','观看学校宣传片'),true);
  case 'defense':
    return row('formation','整齐的队伍，从关注身边的人开始','站好自己的位置，留意同伴的步幅，听清集体的指令。队列和体能训练融入日常，孩子们在一次次练习中学习自律与协作。',filmButton('defense'))
    +row('track','七年级的集体生活','在新生衔接活动中，队列、班级任务与生活自理练习相互配合。走出训练场，学生还要自己管理时间、整理物品，在班级里分担一份责任。',more('junior','走进初中部'),true)+postLink('visitors','老兵走进新星课堂');
  case 'community':
    return row('neighbors','从一张红纸开始','对折、再对折，剪去一个小角，打开后会变成怎样的图案？“星无界”社区美育坊把剪纸带到邻里之间，孩子、家长和老师围坐在一起，互相看看手中的花样。',filmButton('paper','观看非遗剪纸活动'))
    +row('space','把逸龙湾的长廊变成展厅','挂起图画，调整间距，退后几步再看一次。新星老师和社区伙伴一起布置逸龙湾的公共空间，让每天从这里经过的居民，看到孩子眼中的世界。',filmButton('space','观看布展记录'),true);
  case 'life':
    return storyShelf('校园生活',row('running','课间去哪里？','走出教室，沿林荫道到操场，和队友练习传接球。也可以拐进书屋，坐在窗边，读完上次没有读完的几页。',more('campus','漫步校园'))
    +row('court','球场上的伙伴','有些同学喜欢一遍遍练习运球，有人更喜欢和队友一起跑垒。从日常练习到班级联赛，操场给每个愿意尝试的孩子留了位置。',more('baseball','了解棒垒球'),true)
    +row('performance','从操场走上舞台','站在舞台中央，学生们要在同一个节拍里起势、出拳、收势。平日里练熟的动作，合到一起，就成了一场集体武术表演。',more('defense','了解国防教育'))
    +row('library','在书屋，读到自己的故事','翻开校刊《星坐标》，能读到同学们写下的日常，也能看到他们用画笔记住的校园。七期校刊，收录了 450 余份作品。',more('magazine','浏览校刊封面'),true))
    +sectionHead('校园影像','Campus Films','films','全部影片')+filmSelection(['poetry','defense','paper']);
  case 'magazine': return `<div class="journal"><h2>《星坐标》封面选登</h2><p>七期校刊，450 余份作品。这里选取其中六期封面，沿着一幅幅画，回看同学们的校园记忆。</p>${shelf('校刊封面',`<div class="covers">${[1,2,3,4,5,6].map(n=>imageOf('issue'+n,'《星坐标》校刊封面选登 '+n)).join('')}</div>`)}</div>`;
  case 'films':return filmsPage();
  case 'chronicles':return springHighlight()+wxCollection();
  case 'news':return springHighlight()+journal();
  case 'notices':return springHighlight()+list(by('通知公告'));
  case 'parents':
  case 'admissions':
    return `<section class="guide">${activeIntake()?springPanel(true):`<div class="guide-head"><div><small>小学部 · 初中部</small><h2>招生咨询</h2><p>欢迎致电了解学位、报名与来校参观安排。</p></div>${contactLinks()}</div>`}
      <h2>选择入学阶段</h2><div class="filter">${entryLabels.map((n,i)=>`<button data-entry="${i}" aria-pressed="${!i}">${n}</button>`).join('')}</div><div id="entry" aria-live="polite">${entry(0)}</div>
      <noscript>${entryLabels.slice(1).map((n,i)=>`<h3>${n}</h3>${entry(i+1)}`).join('')}</noscript>
      <h2 id="fees">招生政策与收费资料</h2><p>${tuition.text}</p><div class="links">${outside(tuition.url,'增城区发展和改革局收费批复')}</div><p>请按入学年份核对政策。以下历史计划不代表当前剩余学位。本站不收集学生个人信息，报名请使用教育部门公布的渠道。</p>
      <div class="links">${outside(district,'增城区教育局最新通知')}${policyLink}</div>
      ${list(posts.filter(p=>(p.category==='招生入学'&&p.id!==springIntake.slug)||p.id==='fee'))}
      <h2 id="faq">常见问题</h2>${familyPanel(answersFor(posts))}
      <h2>到校路线</h2><p>${address}</p><div class="links">${outside(map,'打开高德地图')}${more('parents','家长指南')}${more('films','先看校园影像')}</div></section>`;
  case 'contact':
    return split('xinxing','广州市增城区新星学校',`<div class="contact"><p>招生咨询</p>${contactLinks()}<p>校园地址</p><b>${address}</b><p>到校前请先致电确认来访安排。</p><div class="links">${outside(map,'打开高德地图')}${more('admissions','招生入学')}</div></div>`);
  }
}
const entryLabels=['小学一年级','初中七年级','转学咨询'];
function entry(i){
  const [label,rows,dest]=[
   ['小学部',['核对入学年龄、居住地及当年民办小学报名条件，按教育部门清单准备材料。','按当年方案，在广州市义务教育学校招生报名系统选择民办小学，核对学校全称并填报志愿。','按时查询结果、确认录取，按学校通知办理注册。'],'primary'],
   ['初中部',['本校学生申请直升，请先向班主任核对四至六年级的连续就读记录和毕业当年的办理条件。','按当年政策选择适用的升学途径。需填报民办初中志愿的家庭，请按时登录市招生报名系统办理。','查看录取结果并按要求确认、注册，留意七年级入学衔接通知。'],'junior'],
   ['学校',[activeIntake()?'2027 年春季招收一至八年级插班生。可先填写预登记表，也可致电招生办了解拟转入年级的学位情况。':'请先致电招生办确认拟转入年级的学位情况。','向招生老师了解审核条件、所需材料和办理时间，也可预约到校参观。','按学校与教育部门的通知办理相关手续，咨询不代表录取。'],'about']
  ][i];
  return `<ol>${rows.map(r=>`<li>${r}</li>`).join('')}</ol>${i===2&&activeIntake()?springLink('阅读春季插班招生详情'+icon('next',16),'more'):more(dest,'了解'+label)}`;
}

function paragraphs(value){
  return value.split(/\n{2,}/).map(para=>{
    const lines=para.trim().split('\n');
    return '<p>'+lines.map(line=>/^https?:\/\/[^\s]+$/i.test(line)?outside(line,'查看原文'):esc(line)).join('<br>')+'</p>';
  }).join('');
}
function article(p){
  if(isChronicle(p))return wxArticle(p);
  if(archivedStory(p)||/^## /m.test(p.body))return feature(p);
  const group=sections[p.category];
  return `<article class="wrap"><div class="trail">${link('home','首页')}<span>/</span>${link(group,p.category)}</div>
    <div class="story"><h1>${esc(p.title)}</h1><div class="meta">${p.category}<i></i><time datetime="${esc(p.date)}">${dateText(p)}</time></div>
    ${p.image?pic(p.image,p.title,true):''}${paragraphs(p.body)}
    ${p.id==='seeing'?playFilm+more('gallery','走进美育展厅'):''}<div class="end">${more(group,'返回'+p.category)}</div></div></article>`;
}
function pageFor(route){
  const [path,id]=route.split('/');
  let key=path||'home', html,title;
  const p=key==='post'&&posts.find(row=>row.id===id);
  if(p){key=sections[p.category];html=article(p);title=p.title}
  else if(key==='home'){html=home()}
  else if(Object.hasOwn(banners,key)){html=banner(key)+`<section class="wrap inner">${content(key)}</section>`;title=names[key]}
  else {html=`<section class="wrap block empty"><h1>暂未找到该内容</h1>${more('home','返回首页')}</section>`}
  return {html,key,title:(title?title+' · ':'')+school,description:p?.summary||banners[key]?.[2],image:p?.image||'/'+photoPath(banners[key]?.[1]||'xinxing')};
}

// Render the public pages synchronously from the current published rows.
export function publicPaths(rows){
  return [...allPages.map(([k])=>href(k)),...rows.map(p=>'/post/'+p.id)];
}
const descriptions={
  home:schoolSummary+ideaStatement+'了解课堂教学、美育、棒垒球、国防教育及招生入学。',
  about:schoolSummary+ideaStatement+'查阅校址、办学历程、师资、特色课程、实习实践基地及校外报道。',
  news:school+'校园动态，按教育教学、家校共育、校园生活、教师成长及招生入学查阅校园报道。',
  notices:school+'通知公告，查阅增城区教育局招生方案与学校收费批复，请留意适用学年。',
  group:'新星教育集团办学概况及其所属的广州市增城区新星学校。了解集团教育理念、办学区域和小学、初中教育。',
  history:school+'办学历程。前身华英于2006年9月在增城新塘开办，2016年更名为新星学校。了解学校课程建设和校园发展。',
  campus:school+'校园位于'+address+'，查看林荫道、教室、校园书屋、美术小院与运动场。',
  gallery:school+'美育展厅，展出学生的绘画、陶艺、剪纸和综合材料作品。',
  outcomes:school+'学习成果，查看学生讲题、作业改进、课堂表达和学习成果展的记录。',
  films:school+'校园影像，包括学校宣传片、校园航拍、学习成果展、美育作品和国防教育活动。',
  programs:school+'特色课程，包括美育、棒垒球和国防教育。了解学生如何在艺术馆、运动场和社区里学习。',
  chair:'新星教育集团董事长肖珊写给广州市增城区新星学校家长的2027年新年家书《岁月向前，孩子向上》。',
  magazine:school+'校刊《星坐标》，记录学生的观察、写作、绘画和校园生活。',
  study:'广州市增城区新星学校的课堂教学、课后答疑与家校沟通。小学部注重阅读和表达，初中部指导学生整理笔记和错题。',
  teachers:'了解广州市增城区新星学校的教师教研、课堂跟进与师范生培养，查阅华中师范大学教育学院实习实践基地授牌报道。',
  arts:'广州市增城区新星学校美育课程，从美术课堂、学生作品展到“星无界”社区美育坊。',
  baseball:'广州市增城区新星学校棒垒球课程与校队历程，2023 年获授全国软式棒垒球实验学校称号。',
  defense:'广州市增城区新星学校的国防教育、七年级学段衔接活动与退役军人进校园活动。',
  community:'新星学校“星无界”社区美育坊通过剪纸、空间布置等活动与社区共同开展美育。',
  life:'了解广州市增城区新星学校学生的阅读、运动、学习与在校生活，查看校刊、校园活动及影片。',
  junior:'新星学校初中部设七至九年级，介绍学习方法、家校沟通和初中毕业生去向，可按校名或届别查阅 2024 届、2025 届部分录取学校。',
  primary:'新星学校小学部设一至六年级，介绍入学适应、阅读表达、课堂学习与校园活动。',
  admissions:'广州市增城区新星学校小学一年级、初中七年级及转学咨询，解答小升初直升条件、电脑派位、初中教学质量及学费等常见问题。招生办 '+phone+'，'+teacher+' '+mobile+'。',
  parents:'广州市增城区新星学校家长指南，了解新塘校址、入学报名、转学插班、小升初直升、教学特色和收费标准。招生办 '+phone+'，'+teacher+' '+mobile+'。',
  contact:'广州市增城区新星学校招生办 '+phone+'，'+teacher+' '+mobile+'，学校地址为'+address+'。到校前请先致电确认。'
};
const scriptData=value=>JSON.stringify(value).replaceAll('<','\\u003c');
export function renderSite(template,path,rows,site,{directory=false,information}={}){
  posts=rows;
  const page=pageFor(path.slice(1));
  const layout=information?information(path.slice(1),{brand,school,address,phone,mobile,teacher,contactLinks,icon,link,more,outside,eyebrow,details,intro,brush,split,row,points,facts,entry,entryLabels,district,map,heading}):frame();
  const {head,foot}=layout;
  const questions=path==='/admissions'?answersFor(rows):layout.questions;
  const item=path.startsWith('/post/')&&rows.find(p=>p.id===path.slice(6));
  const promote=activeIntake()&&['/','/admissions'].includes(path);
  const description=item?articleSummary(item):(promote?springIntake.name+'面向一至八年级，提供预登记、招生咨询与到校预约。':'')+(descriptions[page.key]||page.description);
  const url=site+path+(directory&&path!=='/'?'/':'');
  if(path==='/parents')page.title='家长指南 · 招生咨询与到校路线 · '+school;
  const image=site+(information?'/images/xinxing.webp':page.image);
  const org={'@id':site+'/#school'};
  const website={'@id':site+'/#website'};
  const sources=item?.wx?[item.wx]:item?[...new Set(item.body.split('\n').map(line=>line.trim()).filter(line=>/^https:\/\/[^\s]+$/.test(line)))]:[];
  if(path==='/admissions'||path==='/parents')sources.push(tuition.url);
  if(questions)sources.push(educationPlan.url,policyPdf+'#page=10',policyPdf+'#page=25');
  if(path==='/about')sources.push(...references.map(r=>r.url));
  const structured={'@context':'https://schema.org','@graph':[
    {...org,'@type':'School',name:school,legalName:school,alternateName:['增城区新星学校','新星学校'],url:site+'/',foundingDate:'2006-09',
      description:schoolSummary+ideaStatement+'学校开设美育、棒垒球和国防教育特色课程。',mainEntityOfPage:{'@id':site+'/about'+(directory?'/':'')+'#content'},
      hasMap:map,contactPoint:[
        {'@type':'ContactPoint',contactType:'招生咨询',name:'招生办',telephone:'+86-20-82771593',availableLanguage:'zh-CN'},
        {'@type':'ContactPoint',contactType:'招生咨询',name:teacher,telephone:'+86-'+mobile,availableLanguage:'zh-CN'}
      ],
      ...(path==='/about'?{subjectOf:references.map(r=>({'@type':'Article',url:r.url,datePublished:r.date,publisher:{'@type':'Organization',name:r.name}}))}:{}),
      logo:site+'/images/school-logo.png',image:site+'/images/xinxing.webp',telephone:'+86-20-82771593',
      address:{'@type':'PostalAddress',addressCountry:'CN',addressRegion:'广东省',addressLocality:'广州市',streetAddress:'增城区新塘镇甘竹山路12号'},
      parentOrganization:{'@type':'Organization',name:'新星教育集团'}},
    {...website,'@type':'WebSite',url:site+'/',name:school,inLanguage:'zh-CN',publisher:org},
    {'@type':item?'Article':'WebPage','@id':url+'#content',url,name:page.title,description,image,
      inLanguage:'zh-CN',isPartOf:website,about:org,publisher:org,
      ...(sources.length?{citation:sources}:{}),
      ...(path==='/about'||path==='/'?{mainEntity:org}:{}),
      ...(promote?{significantLink:site+'/post/'+springIntake.slug+(directory?'/':'')}:{}),
      ...(questions?{mainEntity:questions.map(({q:name,a:text})=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}:{}),
      ...(item?{headline:item.title,datePublished:websitePostDate(item),articleSection:topicOf(item),author:org,mainEntityOfPage:url}:{} )}
  ]};
  const searchTitle=isChronicle(item)?'新星纪事 · '+item.title+' · '+school:item?.id==='ccnu'?'华中师范大学教育学院实习实践基地落户'+school:
    item?.id==='fee'?school+'学费及住宿费标准（2025年秋季起）':
    item?.id==='policy'?'2026年增城区招生方案 · '+school:
    item?.id==='plan'?'2026学年小学和初中招生计划 · '+school:
    item?.id==='transfer-spring'?'2027年春季插班生登记（一至八年级） · '+school:item?.id==='memorial-day'?'烈士纪念日，一朵亲手做的花 · '+school:page.title;
  const fields={title:esc(searchTitle),description:esc(description),structured:scriptData(structured),
    url:esc(url),type:item?'article':'website',image:esc(image),head,foot,body:layout.html??page.html,posts:scriptData(template.includes('data-search="search.json')?rows.map(p=>{
      if(isChronicle(p))return {id:p.id,title:p.title,category:p.category,topic:p.topic,summary:p.summary,eventDate:p.eventDate,image:p.eventDate?p.image:undefined};
      if(p.category==='美育作品')return p;
      const {body,...summary}=p;
      return summary;
    }):rows.map(({blocks,...row})=>row))};
  if(questions)template=template.replace('</head>','<style>'+familyStyles+'</style></head>');
  return template.replace('href="#main"','href="'+esc(new URL(url).pathname)+'#main"')
    .replace(/\{\{(\w+)\}\}/g,(_,key)=>fields[key]??'');
}
function route(){
  if(modal.open)modal.close();
  document.querySelectorAll('.subnav:focus-within').forEach(el=>el.classList.add('dismissed'));
  const {html,key,title}=pageFor(location.hash.slice(1));
  document.title=title;
  main.innerHTML=html;
  enhanceContent();
  $$('nav a').forEach(a=>{if(a.getAttribute('href')===href(parent(key)))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  main.focus({preventScroll:true});
  scrollTo(0,0);
}


function show(type, title, body){
  if(!modal.open)originFocus=document.activeElement;
  modal.setAttribute('aria-label',title);
  modal.className=type;
  modal.innerHTML=`<button class="close round" data-action="close" aria-label="关闭">${icon('exit')}</button>${body}`;
  if(!modal.open)modal.showModal();
  else $('.close',modal).focus({preventScroll:true});
  modal.scrollTop=0;
}
if(browser)modal.addEventListener('close',()=>{
  if(modal.open)return;
  modal.replaceChildren();
  if(originFocus?.isConnected)originFocus.focus({preventScroll:true});
});
function light(i){
  const data=works();
  lightIndex=(i+data.length)%data.length;
  const p=data[lightIndex];
  show('viewer',p.title,`<div class="stage" tabindex="0"><button data-action="zoom" class="zoomable" aria-label="放大作品">${pic(p.image,p.title,true)}</button></div>
    <div class="caption"><div><small>${pad(lightIndex+1)} / ${pad(data.length)}　 ${esc(p.summary)}</small>
     <h2>${esc(p.title)}</h2>${paragraphs(p.body)}${more('post/'+p.id,'查看作品详情')}</div><div class="arrows">${arrows('art')}</div></div>`);
}
function zoom(e){
  const stage=$('.stage',modal), button=$('.zoomable',stage),rect=button.getBoundingClientRect();
  const x=e.detail?(e.clientX-rect.left)/rect.width:.5,y=e.detail?(e.clientY-rect.top)/rect.height:.5;
  const large=stage.classList.toggle('zoom');
  button.setAttribute('aria-label',large?'还原作品':'放大作品');
  if(large){
    stage.scrollLeft=button.offsetWidth*x-stage.clientWidth/2;
    stage.scrollTop=button.offsetHeight*y-stage.clientHeight/2;
    stage.focus({preventScroll:true});
  }
}
let fullText;
function loadArticleText(){
  const path=$('#published')?.dataset.search;
  if(!path)return;
  if(!fullText)fullText=fetch(path,{credentials:'omit'}).then(res=>{
    if(!res.ok)throw Error('全文暂未加载');
    return res.json();
  }).then(index=>{
    for(const p of posts)if(typeof index[p.id]==='string')p.body=index[p.id];
  }).catch(()=>{fullText=null});
  return fullText;
}
function search(){
  show('find','站内搜索',`<h2>站内搜索</h2><label>${icon('search',25)}<input type="search" placeholder="搜索栏目、文章与作品" aria-label="输入搜索内容" maxlength="120"></label><div id="results" aria-live="polite"></div>`);
  const input=$('.find input'),out=$('#results');
  const keywords={
    home:'黑板上的《春》',about:ideaStatement+' 六个一 培养目标 学校简介',chair:'肖珊 岁月向前，孩子向上 2027年新年家书',study:'课堂教学 学习方法 晚辅 课后答疑 家校沟通',
    junior:'新星笔记 思维导图 错题整理 打点式资料 家长沙龙 小升初 小初衔接 住宿',
    teachers:'卢映晖 校长 教师 晚辅 家长会 进步清单',contact:address+phone+teacher+mobile+'电话地址',
    parents:'入学 插班 学费 交通 到校 导航 咨询 热线 电话 地址 转学',admissions:'报名 学费 咨询 招生简章 2027年春季插班生 转学 直升 摇号 教学质量 收费 性价比 常见问题',arts:'美的发生短片'
  };
  input.focus();
  function refresh(){
    const q=input.value.trim().toLowerCase();
    const aliases={
      direct:'小升初 一年级 二年级 三年级 四年级 1-4年级',
      transfer:'小升初 五年级 六年级 5年级 6年级 社会招生',
      quality:'中学部 排名 教学成绩 全区第10',destinations:'升学去向 考上 考入 录取高中 毕业去向 中考 高中录取',residence:'户口 外地户籍 非穗籍',boarding:'宿舍 饭堂 食堂'
    };
    const found=q.length>=2&&!offline?destinationSchools.filter(([name,,aliases])=>findSchool(name,aliases,q)):[];
    const schoolHit=found.length?`<a class="more" href="${href('junior')}${found.length===1?'?highschool='+encodeURIComponent(found[0][0]):''}#destinations">毕业生去向 · ${found.length===1?esc(found[0][0]):'查找录取学校'}${icon('next',17)}</a>`:'';
    const ask=q&&!offline?answersFor(posts).filter(({id,q:name,a})=>
      [name,a,aliases[id]].join(' ').toLowerCase().includes(q)):[];
    const pages=allPages.filter(([k,n])=>(n+(banners[k]?.[2]||'')+(keywords[k]||'')).includes(q));
    const clips=filmKeys.filter(k=>filmData[k].join(' ').includes(q));
    const matches=posts.filter(p=>[p.title,p.summary,briefText(p),p.body,p.category,topicOf(p),p.id===springIntake.slug?'招生 插班 转学 预登记 转入 一至八年级':''].join('\n').toLowerCase().includes(q));
    if(activeIntake())matches.sort((a,b)=>Number(b.id===springIntake.slug)-Number(a.id===springIntake.slug));
    out.innerHTML=!q?`<p>常用入口</p><div class="links">${['parents','admissions','primary','junior','arts','contact'].map(k=>link(k,names[k])).join('')}</div>`:
      `<p>找到 ${pages.length+matches.length+clips.length+ask.length+Number(!!schoolHit)} 条结果</p>${schoolHit}${ask.map(item=>'<a class="more" href="'+href('admissions')+'#faq-'+item.id+'">'+esc(item.q)+icon('next',17)+'</a>').join('')}${pages.map(([k,n])=>more(k,n)).join('')}${matches.map(p=>more('post/'+p.id,esc(p.title))).join('')}${clips.map(id=>filmButton(id,filmData[id][0],'search-film')).join('')}${!pages.length&&!matches.length&&!clips.length&&!ask.length&&!schoolHit?'<p>请换个关键词试试，例如「美育」或「招生」。</p>':''}`;
  }
  loadArticleText()?.then(()=>{if(input.isConnected&&input.value)refresh()});
  input.oninput=refresh;
  input.onkeydown=e=>{ if(e.key==='Enter'&&!e.isComposing && input.value.trim())$('a',out)?.click() };
  refresh();
}
function menu(){
  show('directory','全部栏目',`${brand}<div class="directory-grid">${nav.map(([k,n])=>`<div>${more(k,n)}${extra.filter(([key])=>parent(key)===k).map(([key,name])=>link(key,name)).join('')}</div>`).join('')}</div>
  <div class="hotline">${contactLinks()}</div>`);
}

const handlers={zoom,search,film,menu,close:()=>modal.close(),top:()=>{main.focus({preventScroll:true});scrollTo(0,0)},
  'slide-toggle':()=>carousel?.toggle(),
  'slide-next':()=>step(slide+1),'slide-prev':()=>step(slide-1),
  'art-next':()=>light(lightIndex+1),'art-prev':()=>light(lightIndex-1)};
function bindEvents(){
if(!offline)window.addEventListener('hashchange',openFamilyAnswer);
for(const item of document.querySelectorAll('.subnav')){
  const enable=()=>item.classList.remove('dismissed');
  item.addEventListener('mouseenter',enable);
  item.addEventListener('focusin',e=>{if(!item.contains(e.relatedTarget))enable()});
  item.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      item.classList.add('dismissed');
      item.firstElementChild.focus();
    }
  });
}
document.addEventListener('click',e=>{
  const el=e.target.closest('button,a');
  if(!el){
    if(e.target===modal&&e.target.getBoundingClientRect){
      const {top,bottom,left,right}=modal.getBoundingClientRect();
      if(e.clientY<top||e.clientY>bottom||e.clientX<left||e.clientX>right)modal.close();
    }
    return;
  }
  if(modal.open&&el.matches('a[href*="#faq-"]')&&!e.metaKey&&!e.ctrlKey){
    modal.close();
    if(el.href===location.href)openFamilyAnswer();
  }
  if(el.matches('.skip')){e.preventDefault();main.focus();return}
  if(el.matches('a[href^="#"]')&&!e.ctrlKey&&!e.metaKey){
    if(modal.open) modal.close();
    if(el.hash===(location.hash||'#home')){e.preventDefault();main.focus({preventScroll:true});scrollTo(0,0)}
  }
  const {action,slide:target,tab,art,read,shift,topic,chapter}=el.dataset;
  if(el.dataset.layout){
    const index=el.closest('.news-index');
    index.classList.toggle('as-list',el.dataset.layout==='list');
    $$('[data-layout]',index).forEach(btn=>btn.setAttribute('aria-pressed',String(btn===el)));
    directory?.reset();
    return;
  }
  if(topic){
    const root=el.closest('.editions');
    $$('[data-topic]',root).forEach(b=>b.setAttribute('aria-pressed',String(b===el)));
    const strip=el.parentElement;
    if(strip.scrollWidth>strip.clientWidth)strip.scrollLeft+=el.getBoundingClientRect().left-strip.getBoundingClientRect().left-(strip.clientWidth-el.offsetWidth)/2;
    if(root.classList.contains('wx-editions')){wxFilter();return}
    $$('[data-section]',root).forEach(card=>card.hidden=topic!=='全部'&&card.dataset.section!==topic);
    directory?.reset();
  }
  if(chapter){
    const heading=document.getElementById('chapter-'+chapter);
    if(heading){heading.focus({preventScroll:true});heading.scrollIntoView({block:'start'})}
  }
  if(read)turnLetter(el.closest('.reader'),read);
  if(shift)updateShelf(el.closest('.shelf'),Number(shift));
  if(action)handlers[action](e);
  const {kind,entry:stage,lesson:detail}=el.dataset;
  if(kind){
    $$('[data-kind]').forEach(btn=>btn.setAttribute('aria-pressed',btn===el));
    $('#collection').innerHTML=filmGrid(filmKeys.filter(k=>kind==='全部影片'||filmData[k][3]===kind));
    mountDirectory();
  }
  if(stage!=null){
    $$('[data-entry]').forEach(btn=>btn.setAttribute('aria-pressed',btn===el));
    $('#entry').innerHTML=entry(+stage);
  }
  if(detail!=null){
    $$('[data-lesson]').forEach(btn=>btn.setAttribute('aria-pressed',btn===el));
    $('#lesson-view').innerHTML=teachingDetail(+detail);
  }
  if(target!=null)step(+target);
  if(art!=null&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){e.preventDefault();light(+art)}
  if(tab){
    if(el.getAttribute('aria-pressed')==='true')return;
    $('.news-block').innerHTML=newsBlock(tab);
    mountRecent();
    $('[data-tab="'+tab+'"]').focus({preventScroll:true});
  }
});
document.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
  if(modal.open&&$('.stage.zoom',modal))return;
  const dir=e.key==='ArrowRight'?1:-1;
  if(modal.open){if(modal.matches('.viewer'))light(lightIndex+dir)}
  else if(e.target.closest('.reader')){e.preventDefault();turnLetter(e.target.closest('.reader'),dir===1?'next':'prev')}
  else if(e.target.closest('.shelf.active')){e.preventDefault();updateShelf(e.target.closest('.shelf'),dir)}
  else if(e.target.closest('.hero')){e.preventDefault();step(slide+dir)}
});
window.addEventListener('resize',()=>$$('.shelf').forEach(wrap=>updateShelf(wrap)));
let touch;
document.addEventListener('touchcancel',()=>{touch=null},{passive:true});
document.addEventListener('touchstart',e=>{
  const target=e.target.closest('.hero,.viewer,.reader:not(.continuous),#lesson-view');
  touch=e.touches.length===1&&target?{target,x:e.touches[0].clientX,y:e.touches[0].clientY}:null;
},{passive:true});
document.addEventListener('touchend',e=>{
  if(!touch||$('.stage.zoom',modal))return;
  const {target,x,y}=touch;
  const dx=x-e.changedTouches[0].clientX,dy=y-e.changedTouches[0].clientY;
  touch=null;
  if(Math.abs(dx)>55&&Math.abs(dx)>1.6*Math.abs(dy)){
    if(modal.open&&modal.matches('.viewer'))light(lightIndex+Math.sign(dx));
    else if(target.matches('.reader'))turnLetter(target,dx>0?'next':'prev');
    else if(target.matches('.hero'))step(slide+Math.sign(dx));
    else if(target.id==='lesson-view'){
      const tabs=$$('[data-lesson]');
      const active=tabs.findIndex(el=>el.getAttribute('aria-pressed')==='true');
      tabs[(active+Math.sign(dx)+tabs.length)%tabs.length]?.click();
    }
  }
},{passive:true});

}

function init(){
  bindEvents();
  if(offline){
    const {head,foot}=frame();
    $('header').innerHTML=head;
    $('footer').innerHTML=foot;
    posts=window.schoolSnapshot;
    window.addEventListener('hashchange',route);
    route();
  }else{
    posts=JSON.parse($('#published').textContent);
    enhanceContent();
    const path=location.pathname.slice(staticBase?staticBase.length:1).replace(/\/$/,'')||'home';
    const key=path.startsWith('post/')?sections[posts.find(p=>p.id===path.slice(5))?.category]:path;
    $$('nav a').find(a=>a.pathname===href(parent(key)))?.setAttribute('aria-current','page');
  }
}
if(browser)init();
