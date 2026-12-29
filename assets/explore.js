(()=>{
const $=s=>document.querySelector(s),root=document.documentElement,old=!!$('#root'),base=document.body.hasAttribute('data-study')?'../':'',key=location.pathname.split('/').pop().split('.')[0]||'index',bn=location.search.includes('lang=bn'),t=(a,b)=>bn?b:a
const names={index:['Home','মূল পাতা'],research:['Research','গবেষণা'],publications:['Publications','প্রকাশনা'],projects:['Projects','প্রকল্প'],certifications:['Certifications','সনদ'],experience:['Experience','অভিজ্ঞতা'],achievements:['Achievements','অর্জন'],leadership:['Leadership','নেতৃত্ব'],gallery:['Gallery','গ্যালারি'],blog:['Field notes','ব্লগ'],contact:['Contact','যোগাযোগ'],cv:['View CV','জীবনবৃত্তান্ত'],stats:['Local activity','স্থানীয় পরিসংখ্যান']}
const ids=['gradeeye','vision','floodsos','super-shop','menu','disease']
ids.forEach((id,i)=>names[id]=[projects[i].name,projects[i].name])
const title=k=>t(...names[k]),link=k=>base+(k==='index'&&bn?'bangla':k)+'.html'+(bn?'?lang=bn':''),btn=(k,label=title(k))=>'<a class="action" href="'+link(k)+'">'+label+' ↗</a>',mail='vowmick23105101303@diu.edu.bd',github='https://github.com/Ujjal1303',pdf=base+'Ujjal_Vowmick_CV.pdf'
let stats={}
try{stats=JSON.parse(localStorage.uvCounts||'{}');stats[key]=(stats[key]||0)+1;localStorage.uvCounts=JSON.stringify(stats);if(!old)root.classList.toggle('light',localStorage.theme==='light')}catch{}
const about=['চারটি ডেটাসেটের রেটিনার ছবি থেকে ডায়াবেটিক রেটিনোপ্যাথির মাত্রা নির্ধারণে ConvNeXt-Tiny, CBAM ও CORN ব্যবহার করেছি।','ফোনে বিভিন্ন আকারের লেখা পড়ার প্রতিক্রিয়া থেকে চোখের পাওয়ার অনুমান করার গবেষণা। এটি চিকিৎসার জন্য যাচাই করা হয়নি।','বন্যার সময় একাধিক ভাষায় জরুরি তথ্য পৌঁছে দেওয়ার কাঠামো। ২০২৬ সালে সহলেখকদের সঙ্গে ডিআইইউতে পোস্টারটি উপস্থাপন করেছি।','পাঁচজনের দলে MySQL দিয়ে মজুত, বিল ও বিক্রির হিসাব একই ব্যবস্থায় এনেছি।','শিক্ষার্থীদের জন্য Python ও Flask দিয়ে রেস্তোরাঁর মেনু দেখার ওয়েব অ্যাপ তৈরি করেছি।','Java দিয়ে নির্ধারিত নিয়ম অনুযায়ী উপসর্গ মেলানোর অনুশীলন। এটি চিকিৎসার কাজে ব্যবহারযোগ্য নয়।']
const lang='<a class="action" href="'+(old?base+'bangla.html?lang=bn':key==='bangla'?'index.html':bn?'?lang=en':'?lang=bn')+'">'+t('বাংলা','English')+'</a>'
document.body.insertAdjacentHTML('beforeend','<div id="readbar"></div><div class="uv dock"><button class="primary" id="pages">☰ '+t('Explore','পাতাসমূহ')+'</button><button id="find">'+t('Search','খুঁজুন')+'</button><button id="ask">'+t('Ask','জিজ্ঞাসা')+'</button></div><dialog class="uv" id="popup"></dialog>')
const popup=$('#popup'),show=(name,content)=>{popup.innerHTML='<div class="lineup"><h2 style="margin-right:auto">'+name+'</h2><button aria-label="Close" id="dismiss">✕</button></div>'+content;$('#dismiss').onclick=()=>popup.close();popup.showModal();popup.scrollTop=0}
popup.onclick=e=>{if(e.target===popup)popup.close()}
$('#pages').onclick=()=>show(t('Explore portfolio','পাতাসমূহ'),'<div class="options">'+Object.keys(names).slice(0,13).map(k=>btn(k)).join('')+lang+'</div>')
const repositories=[
  "CarryBee-Typography",
  "seed_Detection",
  "AI-Powered-Smartphone-System-for-Preliminary-Eye-Power-Estimation-Using-Adaptive-Font-Testing-",
  "FloodSOS",
  "Domain-Adaptive-Gated-Fusion-Network",
  "-Domain-Adaptive-Gated-Fusion-Network1",
  "animal_classifier",
  "Cross-Domain-Plant-Disease-Recognition",
  "BanglaMedNet",
  "readmission_reliability_study",
  "heart_disease_paper",
  "vision-screen",
  "AI-Powered_Smartphone_System-for_Preliminary_Eye-Power_Estimation",
  "Wild_Falcon",
  "Bangla-BERT",
  "hybrid-seed-net",
  "archer_ujjal",
  "Angry_Doyel-",
  "mongoose_honeybadger_vs_snake",
  "stick-man-fireball",
  "naruto-game",
  "Stickman.cpp",
  "Electricity_Billing_System",
  "Digital_Clock_System",
  "ATM-Management",
  "Symptom-Based-System"
].map((name,i)=>({name,url:github+'/'+name,access:[7,8,10,11,12,15].includes(i)?'Private':'Public'}))
const source=i=>{
 const repo=repositories[({1:2,2:3,5:25})[i]]
 return repo?'<a class="action" target="_blank" rel="noopener noreferrer" href="'+repo.url+'">GitHub ↗</a>':''
}
function directory(){
 return `<section id="repositories" style="scroll-margin-top:6rem">
 <h2>${t('GitHub repositories','গিটহাব রিপোজিটরি')}</h2>
 <p>${t('Private repositories require GitHub access.','প্রাইভেট রিপোজিটরি দেখতে গিটহাবের অনুমতি প্রয়োজন।')}</p>
 <div class="lineup"><input type="search" id="repoSearch" aria-label="Search repositories" placeholder="${t('Search repositories','রিপোজিটরি খুঁজুন')}">
 ${['All','Public','Private'].map((a,i)=>`<button data-access="${a}" aria-pressed="${i===0}">${t(a,['সব','পাবলিক','প্রাইভেট'][i])}</button>`).join('')}
 <span role="status" id="repoCount">26 / 26</span></div>
 <div class="repoGrid">${repositories.map(({name,access,url})=>`<a class="repoLink" data-kind="${access}" href="${url}" target="_blank" rel="noopener noreferrer"><small>${access} · GitHub ↗</small><strong>${name}</strong></a>`).join('')}</div></section>`
}
const searchIndex=Object.keys(names).map(k=>[title(k),link(k),names[k].join(' ')+' '+JSON.stringify(projects[ids.indexOf(k)]||'')+' '+(about[ids.indexOf(k)]||'')]).concat(certs.map(c=>[c.name,link('certifications')+'#'+c.id,c.issuer+' '+c.category+' '+c.date]),[['Education · Skills',base+'index.html#about','DIU Daffodil CGPA Python SQL Power BI'],['VisionScreen Pro · Case study',base+'visionscreen/index.html','CTGAN SHAP'],['Daffodil AI Club',link('leadership'),'organiser'],['Skill Chefs',link('experience'),'internship'],['Team Wild Falcon',link('achievements'),'hackathon'],['Model validation',link('blog'),'grouping ordinal regression']])
searchIndex.push(...repositories.map(r=>[r.name+' · '+r.access,r.url,'GitHub']))
$('#find').onclick=()=>{show(t('Search portfolio','খুঁজুন'),'<input type="search" id="query" placeholder="GradeEye, AWS, Python…" aria-label="Search"><div class="options" id="results"></div>');let q=$('#query');q.oninput=()=>{$('#results').innerHTML=searchIndex.filter(x=>x.join(' ').toLowerCase().includes(q.value.toLowerCase().trim())).map(x=>'<a href="'+x[1]+'">'+x[0]+'</a>').join('')||t('No results','ফলাফল নেই')};q.oninput();q.focus();$('#results').onclick=()=>popup.close()}
$('#ask').onclick=()=>{show(t('Portfolio Q&A','প্রশ্নোত্তর'),'<p>'+t('Quick answers from this portfolio. Choose a topic or type a question.','পোর্টফোলিও থেকে উত্তর পেতে একটি বিষয় বেছে নিন।')+'</p><div class="lineup">'+['Education','Research','Skills','Experience','Certificates','Contact'].map(x=>'<button>'+x+'</button>').join('')+'</div><form><input aria-label="Question" required placeholder="Ask about Ujjal…"><button>↵ '+t('Ask','জিজ্ঞাসা')+'</button></form><div aria-live="polite" id="answer"></div>')
let answer=q=>{const i=projects.findIndex(p=>q.toLowerCase().includes(p.name.toLowerCase().split(' ')[0])),k=i>=0?ids[i]:/educ|cgpa|univer|degree|শিক্ষা/i.test(q)?'index':/skill chef|intern|experience|অভিজ্ঞ/i.test(q)?'experience':/skill|python|দক্ষ/i.test(q)?'cv':/cert|aws|সনদ/i.test(q)?'certifications':/research|project|গবেষণা/i.test(q)?'research':/contact|email|যোগাযোগ/i.test(q)?'contact':'',a={index:'BSc in CSE · Daffodil International University · 3.57/4.00',experience:'Research Executive Intern · Skill Chefs · Sep–Nov 2026',cv:'Python, Java, C, SQL, Flask, Power BI, SHAP, CTGAN',research:'GradeEye · VisionScreen Pro · FloodSOS',contact:mail,certifications:'7 · AWS Academy, DIU, Simplilearn, CloudCamp Bangladesh'};$('#answer').innerHTML='<p>'+(i>=0?t(projects[i].summary,about[i]):a[k]||t('I don’t have that detail. Try contacting Ujjal.','এই তথ্য নেই। উজ্জলের সঙ্গে যোগাযোগ করুন।'))+'</p>'+btn(k||'contact')}
popup.querySelectorAll('.lineup button:not(#dismiss)').forEach(b=>b.onclick=()=>answer(b.textContent));popup.querySelector('form').onsubmit=e=>{e.preventDefault();answer(popup.querySelector('input').value)}}
function progress(){$('#readbar').style.width=100*scrollY/Math.max(1,root.scrollHeight-innerHeight)+'%'}addEventListener('scroll',progress,{passive:true});progress()
const hero=document.body
if(hero){let canvas=document.createElement('canvas');canvas.id='nodes';canvas.setAttribute('aria-hidden','true');hero.prepend(canvas);if(old)canvas.style.height='80vh';let ctx=canvas.getContext('2d'),mx=-500,my=0,pts=Array.from({length:45},()=>[Math.random(),Math.random()]);addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY+scrollY})
function frame(time){if(scrollY<1100&&!document.hidden){let w=canvas.width=canvas.clientWidth,h=canvas.height=canvas.clientHeight;ctx.strokeStyle='#9688ee66';ctx.fillStyle='#55dadd';let dots=pts.map(([x,y],i)=>[x*w+14*Math.sin(time/2600+i),y*h+14*Math.cos(time/3400+i)]);dots.push([mx,my]);dots.forEach(([x,y],i)=>{ctx.beginPath();ctx.arc(x,y,2,0,7);ctx.fill();dots.slice(i+1).forEach(([a,b])=>{if(Math.hypot(x-a,y-b)<145){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()}})})}if(!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(frame)}frame(0)}
if(old)return
root.lang=bn?'bn':'en'
let tile=(tag,h,p,extra='')=>'<article class="tile"><small>'+tag+'</small><h2>'+h+'</h2><p>'+p+'</p>'+extra+'</article>',grid=a=>'<div class="tiles">'+a.join('')+'</div>',list=n=>grid(projects.slice(0,n).map((p,i)=>tile(p.topic,p.name,t(p.summary,about[i]),'<div class="lineup">'+btn(ids[i],t('Open project','বিস্তারিত'))+source(i)+'</div>'))),details=(h,p)=>'<details class="tile"><summary>'+h+'</summary><p>'+p+'</p></details>'
let content='',heading=key==='bangla'?'উজ্জ্বল ভৌমিক':title(key)
const poster=tile('2026 · DIU Research Poster Competition','FloodSOS',t('A co-authored poster on sharing flood emergency information across languages.','বন্যার জরুরি তথ্য বিভিন্ন ভাষায় পৌঁছে দেওয়ার যৌথ গবেষণা পোস্টার।'),btn('floodsos'))
const gallery=[['image5.png','VisionScreen Pro · Data collection'],['image4.png','VisionScreen Pro · Model workflow'],['image10.png','UV1 & baselines'],['image11.png','Model architecture'],['club.webp','Daffodil AI Club'],['DIU.jpg','Power BI workshop'],['unicorn.jpg','Idea to Unicorn']]
const photo=c=>c.id+(c.id==='club'?'.webp':'.jpg')
switch(key){
case 'bangla':content=tile('ঢাকা, বাংলাদেশ','কৃত্রিম বুদ্ধিমত্তা গবেষক ও সফটওয়্যার ডেভেলপার','ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটি থেকে কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিংয়ে স্নাতক। সিজিপিএ ৩.৫৭/৪। রেটিনার ছবি ও স্মার্টফোনে লেখা পড়ার প্রতিক্রিয়া নিয়ে গবেষণা করি।','<div class="lineup">'+Object.keys(names).slice(1,12).map(k=>btn(k)).join('')+'</div>')+list(3);break
case 'research':content=list(3)+tile(t('Technical skills','দক্ষতা'),t('Tools used in these projects','প্রকল্পে ব্যবহৃত প্রযুক্তি'),t('Counts show projects using each tool.','প্রতিটি প্রযুক্তি কতটি প্রকল্পে ব্যবহৃত হয়েছে।'),['Python','Java','MySQL','Flask','SHAP'].map(x=>{let n=projects.filter(p=>p.tools.includes(x)).length;return x+' · '+n+'/6<div class="bargraph" style="width:'+100*n/6+'%"></div>'}).join(''));break
case 'publications':content=poster+'<p>'+t('For poster or manuscript enquiries, please get in touch.','পোস্টার বা পাণ্ডুলিপি সম্পর্কে জানতে যোগাযোগ করুন।')+'</p>'+btn('contact');break
case 'projects':content='<a class="action" href="#repositories">GitHub · 26 ↓</a>'+list(6)+directory();break
case 'experience':content=details('Sep – Nov 2026 · Skill Chefs',t('Research Executive Intern · Remote · 1 September to 30 November.','রিসার্চ এক্সিকিউটিভ ইন্টার্ন · অনলাইন · ১ সেপ্টেম্বর থেকে ৩০ নভেম্বর।'))+details('25 July 2026 · AI Innovation Hackathon',t('I reached the final with Team Wild Falcon at Daffodil International University.','টিম ওয়াইল্ড ফ্যালকনের সঙ্গে ফাইনালে অংশ নিই।'))+details('2026 · FloodSOS',t('My co-authors and I presented a research poster at DIU.','সহলেখকদের সঙ্গে ডিআইইউতে গবেষণা পোস্টার উপস্থাপন করেছি।'))+details('Spring 2023 · Take-OFF',t('Final round of the two-stage programming contest.','দুই ধাপের প্রোগ্রামিং প্রতিযোগিতার চূড়ান্ত পর্ব।'));break
case 'achievements':content=grid(['AI Innovation Hackathon','Take-OFF Programming Contest','Unlock the Algorithm'].map((x,i)=>tile(t('Finalist','ফাইনালিস্ট'),x,['Team Wild Falcon · July 2026','Spring 2023',t('Two-stage programming competition','দুই ধাপের প্রোগ্রামিং প্রতিযোগিতা')][i])));break
case 'leadership':content=grid([tile(t('Core organiser','মূল আয়োজক'),'Daffodil AI Club',t('I helped plan and run the club’s inauguration. The club recognised my contribution with a Certificate of Achievement.','ক্লাবের উদ্বোধনী অনুষ্ঠান পরিকল্পনা ও পরিচালনায় অবদানের জন্য সম্মাননা পেয়েছি।'),btn('certifications')),'<a class="tile" href="club.webp"><img src="club.webp" alt="Daffodil AI Club">Certificate of Achievement ↗</a>']);break
case 'gallery':content=grid(gallery.map(([src,name])=>'<a class="tile" href="'+src+'" data-photo><img alt="" src="'+src+'">'+name+' ↗</a>'));break
case 'certifications':content='<input id="filter" aria-label="Search certificates" placeholder="'+t('Search certificates','সনদ খুঁজুন')+'"><div class="lineup">'+['All',...new Set(certs.map(c=>c.category))].map(x=>'<button data-cat="'+x+'">'+x+'</button>').join('')+'</div><div class="tiles" id="cards"></div>';break
case 'blog':content=details(t('Why I group reading tests by participant','একই ব্যক্তির পরীক্ষাগুলো একসঙ্গে রাখি কেন'),t('Imagine two rows from the same person, one for each eye. A random split can place one row in training and the other in validation. The model then sees a familiar participant during evaluation. In VisionScreen Pro, I kept each participant’s records together so the evaluation better reflects a new person taking the test. That still leaves a separate question about performance on other devices.','একজনের দুই চোখের তথ্য আলাদা সারিতে থাকলে এলোমেলোভাবে ভাগ করার সময় এক চোখের তথ্য প্রশিক্ষণে আর অন্যটির তথ্য মূল্যায়নে চলে যেতে পারে। তাই VisionScreen Pro প্রকল্পে একই ব্যক্তির সব তথ্য একসঙ্গে রেখেছি। অন্য ডিভাইসে ফল কেমন হবে তা আলাদা প্রশ্ন।'))+details(t('Why severity grades have an order','রোগের মাত্রার ক্রম কেন গুরুত্বপূর্ণ'),t('In GradeEye, a prediction one grade away and a prediction three grades away both count as errors under simple accuracy. An ordered model can ask a series of questions about whether the image passes each severity threshold. I used CORN for those conditional comparisons. Comparing the size of mistakes across datasets is one way to see where the model struggles.','GradeEye প্রকল্পে এক ধাপ ও তিন ধাপ ভুলকে সাধারণ নির্ভুলতার হিসাবে সমান ধরা হয়। CORN পদ্ধতিতে রোগের মাত্রা ধাপে ধাপে নির্দিষ্ট সীমা পেরিয়েছে কি না দেখা যায়। বিভিন্ন ডেটাসেটে ভুলের মাত্রা তুলনা করলে দুর্বলতা বোঝা সহজ হয়।'))+btn('research');break
case 'contact':content=grid(['<form class="tile" id="compose"><label>'+t('Name','নাম')+'<input required name="sender" maxlength="80"></label><label>'+t('Your email','ইমেইল')+'<input required type="email" name="reply"></label><label>'+t('Message','বার্তা')+'<textarea required maxlength="1200" rows="5" name="note"></textarea></label><button class="primary">'+t('Open email draft','ইমেইল খসড়া খুলুন')+' ↗</button></form>',tile('Dhaka · Bangladesh','Ujjal Vowmick','<a style="overflow-wrap:anywhere" href="mailto:'+mail+'">'+mail+'</a>','<div class="lineup"><a class="action" href="'+github+'">GitHub ↗</a><a class="action" href="https://www.linkedin.com/in/ujjal-vowmick-b334703a4/">LinkedIn ↗</a></div>')]);break
case 'cv':content='<a class="action" href="'+pdf+'" download>'+t('Download CV','ডাউনলোড')+' ↓</a> <a class="action" href="'+pdf+'">PDF ↗</a><iframe title="CV" src="'+pdf+'"></iframe>';break
case 'stats':content=tile(t('This browser only','শুধু এই ব্রাউজার'),t('Page views','পৃষ্ঠা দর্শন'),t('Stored on this device. No visitor data is sent to a server.','শুধু এই ডিভাইসে সংরক্ষিত। সার্ভারে পাঠানো হয় না।'),Object.entries(stats).filter(([k])=>Object.hasOwn(names,k)||k==='bangla').sort((a,b)=>b[1]-a[1]).map(([k,v])=>(k==='bangla'?'বাংলা':title(k))+' · '+Number(v)+'<div class="bargraph" style="width:'+100*v/Math.max(...Object.values(stats))+'%"></div>').join('')+'<button id="clear">'+t('Reset counts','মুছুন')+'</button>');break
default:{let i=ids.indexOf(key),p=projects[i];content=tile(p.topic,t(p.question,p.name),t(p.method,about[i]),'<p>'+p.tools+'</p><div class="lineup">'+btn('projects')+(source(i)||'<a class="action" href="'+link('projects')+'#repositories">All repositories ↗</a>')+(i===1?'<a class="action primary" href="visionscreen/index.html">VisionScreen Pro ↗</a>':'')+'</div>')+grid(p.steps.map((x,j)=>tile('0'+(j+1),x,'')))
if(i===3||i===4)content+=tile(t('Illustrative demo','উদাহরণ'),i===3?t('Stock after sale','বিক্রির পর মজুত'):t('Student menu','শিক্ষার্থী মেনু'),i===3?t('Starting inventory · 50 units','শুরুর মজুত ৫০টি'):t('Sample lunch order','দুপুরের খাবারের নমুনা'),(i===4?'<select aria-label="Dish" id="dish"><option value="120">Rice bowl · ৳120</option><option value="80">Sandwich · ৳80</option></select>':'')+'<label>'+t(' Quantity',' পরিমাণ')+'<input id="qty" type="number" min="0" max="50" value="1"></label><output></output>')}}
document.title=heading+' | Ujjal Vowmick'
document.body.insertAdjacentHTML('afterbegin','<header><a href="'+link('index')+'"><img width="39" src="mark.svg" alt="">Ujjal Vowmick</a>'+btn('projects')+btn('contact')+lang+'<button id="mode" aria-label="Toggle theme">☀ / ☾</button></header><main><small>UJJAL VOWMICK &nbsp; / &nbsp; AI + ML</small><h1>'+heading+'</h1>'+content+'</main>')
if(key==='projects'){
 let filter='All'
 const query=$('#repoSearch'),buttons=document.querySelectorAll('[data-access]')
 function update(){
  let visible=0
  document.querySelectorAll('.repoLink').forEach((el,i)=>{
   el.hidden=(filter!=='All'&&el.dataset.kind!==filter)||!repositories[i].name.toLowerCase().includes(query.value.trim().toLowerCase())
   if(!el.hidden)visible++
  })
  $('#repoCount').textContent=visible+' / '+repositories.length
 }
 query.oninput=update
 buttons.forEach(b=>b.onclick=()=>{
  filter=b.dataset.access
  buttons.forEach(el=>el.setAttribute('aria-pressed',el===b))
  update()
 })
 if(location.hash==='#repositories')requestAnimationFrame(()=>$('#repositories').scrollIntoView())
}

$('#mode').onclick=()=>{let light=root.classList.toggle('light');try{localStorage.theme=light?'light':'dark'}catch{}}
if($('#compose'))$('#compose').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);location.href='mailto:'+mail+'?subject=Portfolio%20enquiry&body='+encodeURIComponent(f.get('note')+'\n\n'+f.get('sender')+'\n'+f.get('reply'))}
if($('#clear'))$('#clear').onclick=()=>{localStorage.removeItem('uvCounts');location.reload()}
if($('#qty')){let change=()=>{let n=+$('#qty').value;$('output').textContent=!$('#qty').checkValidity()?'0–50':$('#dish')?'৳ '+n*$('#dish').value:t('Remaining units · ','অবশিষ্ট · ')+(50-n)};document.oninput=change;change()}
if($('#cards')){let category='All';function filter(){let data=certs.filter(c=>(category==='All'||category===c.category)&&Object.values(c).join(' ').toLowerCase().includes($('#filter').value.trim().toLowerCase()));document.querySelectorAll('[data-cat]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cat===category));$('#cards').innerHTML=data.map(c=>'<a class="tile" data-photo id="'+c.id+'" href="'+photo(c)+'"><img src="'+photo(c)+'" alt=""><small>'+c.date+'</small><h2>'+c.name+'</h2><p>'+c.issuer+'</p></a>').join('')||t('No matches','কিছু পাওয়া যায়নি')}
document.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{category=b.dataset.cat;filter()});$('#filter').oninput=filter;filter();document.getElementById(location.hash.slice(1))?.scrollIntoView()}
document.addEventListener('click',e=>{let a=e.target.closest('[data-photo]');if(!a)return;e.preventDefault();let label=a.querySelector('h2')?.textContent||a.textContent;show(label,'<img alt="Preview" src="'+a.href+'"><a href="'+(a.id&&a.id!=='club'?a.id+'.pdf':a.href)+'" target="_blank" rel="noopener">'+t('Open full size','বড় করে দেখুন')+' ↗</a>')})
})()
