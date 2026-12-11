/* Archive search and public status. No management credentials are used. */
let archiveState, archivePending=false, archiveCode='', archiveExpiry, archiveGeneration=0;
const archiveText = v => typeof v==='string'?v:(v?.[lang]||v?.ar||v?.en||'');
function archiveNormalize(v){return v.trim().replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776));}
function archiveAvailable(x){const now=Date.now();return x.active!==false&&(!x.showAt||Date.parse(x.showAt)<=now)&&(!x.hideAt||Date.parse(x.hideAt)>now);}
function archiveNode(tag,text,cls){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e;}
function archiveImage(src,alt){const img=archiveNode('img');img.src=src;img.alt=alt||'';img.loading='lazy';return img;}
function archiveLink(b,cls='archive-link'){const a=archiveNode('a',archiveText(b.title||b),cls);a.href=b.url;if(b.download)a.download='';return a;}
const archiveStatusPresets={
  'overwatch':'assets/archive/presets/overwatch.svg',
  'him-songs':'assets/archive/presets/him-songs.svg',
  'roblox':'assets/archive/presets/roblox.svg',
  'adobe-design':'assets/archive/presets/adobe-design.svg',
  'vscode':'assets/archive/presets/vscode.svg'
};
function archiveRender(){
 const result=$('#archive-result'),msg=$('#archive-message');result.replaceChildren();result.hidden=true;msg.textContent='';if(!archiveCode)return;
 const x=ARCHIVE_CONTENT.find(x=>x.code===archiveCode&&archiveAvailable(x));if(!x){msg.textContent=tr('ما لقينا محتوى بهذا الرمز.','No content found for this code.');return;}
 result.hidden=false;result.dataset.type=x.type;
 const header=archiveNode('div','','archive-entry-head');header.append(archiveNode('small',tr('الرمز','Code')+' '+x.code+(Number(x.code)>=9000?' · '+tr('تجريبي','Demo'):''),'archive-kicker'));
 const intro=archiveNode('div','','archive-intro');if(x.icon)intro.append(archiveImage(x.icon,archiveText(x.title)));const details=archiveNode('div');details.append(archiveNode('h2',archiveText(x.title)),archiveNode('p',archiveText(x.description)));if(x.category)details.append(archiveNode('small',archiveText(x.category)+' · '+(x.version||''),'archive-kicker'));intro.append(details);header.append(intro);result.append(header);
 if(x.file){const f=archiveNode('div','','archive-file');f.append(archiveNode('span',x.file.format,'file-format'),archiveNode('strong',x.file.name));result.append(f);}
 if(x.cover&&!x.video)result.append(archiveImage(x.cover,archiveText(x.title)));
 for(const block of x.blocks||[]){if(block.text)result.append(archiveNode('p',archiveText(block.text),'article-text'));if(block.heading)result.append(archiveNode('h3',archiveText(block.heading)));if(block.image){const f=archiveNode('figure');f.append(archiveImage(block.image,archiveText(block.caption)));if(block.caption)f.append(archiveNode('figcaption',archiveText(block.caption)));result.append(f);}}
 if(x.features){const ul=archiveNode('ul','','archive-features');for(const text of x.features[lang]||[])ul.append(archiveNode('li',text));result.append(ul);}
 if(x.images){const g=archiveNode('div','','archive-images');x.images.forEach((src,i)=>{const b=archiveNode('button');b.type='button';b.append(archiveImage(src,archiveText(x.title)));b.onclick=()=>{openDesign({title:x.title,description:x.description,categories:{ar:[],en:[]},year:'',images:x.images.map(src=>({src,thumb:src}))},b);if(i)setDesignImage(i);};g.append(b);});result.append(g);}
 if(x.video){const v=archiveNode('video');v.src=x.video;v.poster=x.cover||'';v.controls=true;v.playsInline=true;v.preload='none';result.append(v);}
 if(x.resources){const list=archiveNode('div','','archive-resources');for(const r of x.resources){const a=archiveLink(r,'archive-resource');a.append(archiveNode('small',r.meta));list.append(a);}result.append(list);}
 if(x.tool==='color'){const box=archiveNode('div','','archive-color-tool'),swatch=archiveNode('div','','color-swatch'),input=archiveNode('input'),out=archiveNode('output','#3159DB'),b=archiveNode('button',tr('نسخ اللون','Copy color'),'archive-link');input.type='color';input.value='#3159db';input.setAttribute('aria-label',tr('اختر لونًا','Pick color'));input.oninput=()=>{swatch.style.background=input.value;out.textContent=input.value.toUpperCase();};b.onclick=()=>copy(out.textContent);input.oninput();box.append(swatch,input,out,b);result.append(box);}
 for(const b of x.buttons||[])result.append(archiveLink(b));const share=archiveNode('button',tr('نسخ رابط المحتوى','Copy content link'),'archive-copy');share.type='button';share.onclick=()=>copy('https://razhran.cv/?code='+encodeURIComponent(x.code)+'#archive');result.append(share);
}
function archiveEligible(){return activeMode()==='personal'&&document.documentElement.dataset.page==='archive'&&!document.hidden;}

function archiveStatusRender(){
 clearTimeout(archiveExpiry);const box=$('#archive-status'),state=archiveState;const expires=state?.expiresAt?Date.parse(state.expiresAt):Infinity;
 const visible=archiveEligible()&&state?.visible===true&&expires>Date.now();box.hidden=!visible;if(!visible){$('#status-poster').removeAttribute('src');return;}
 const kinds={song:['أستمع الآن','Listening now'],movie:['أشاهد الآن','Watching now'],series:['أتابع الآن','Watching now'],game:['ألعب الآن','Playing now'],general:['حالتي الآن','Right now']};
 const kind=Object.prototype.hasOwnProperty.call(kinds,state.kind)?state.kind:'general';
 const ended=Date.parse(state.endedAt);const started=Date.parse(state.startedAt||state.updatedAt);const isEnded=Number.isFinite(ended);
 $('#status-kind').textContent=isEnded?tr('آخر نشاط','Last activity'):tr(...kinds[kind]);
 box.style.setProperty('--status-color', isEnded ? '#8A8FA3' : '#24c26a');
 $('#status-text').textContent=archiveText(state.title)||archiveText(state);
 $('#status-platform').textContent=state.platform||'';
 $('#status-platform').hidden=!state.platform;
 $('#status-comment').textContent=archiveText(state.comment);
 $('#status-comment').hidden=!archiveText(state.comment);
 const poster=$('#status-poster');
 const presetSrc=archiveStatusPresets[state.posterPreset||'']||'';
 const src=/^https:\/\/i\.postimg\.cc\//i.test(state.imageUrl||'')?state.imageUrl:presetSrc;
 if(src){poster.hidden=false;if(poster.getAttribute('src')!==src)poster.src=src;} else {poster.hidden=true;poster.removeAttribute('src');}
 poster.onerror=()=>{poster.hidden=true;poster.removeAttribute('src');};
 const secs=Math.max(0,Math.floor((Date.now()-(isEnded?ended:started))/1000));
 if(isEnded){
   const n=secs<60?0:secs<3600?Math.floor(secs/60):secs<86400?Math.floor(secs/3600):Math.floor(secs/86400);
   $('#status-time').textContent=n===0?tr('منذ لحظات','Just now'):tr('منذ حوالي '+n+' '+(secs<3600?'دقيقة':secs<86400?'ساعة':'يوم'),'About '+n+' '+(secs<3600?'min':secs<86400?'hr':'day')+' ago');
 } else {
   const clock=[Math.floor(secs/3600),Math.floor(secs/60)%60,secs%60].map(n=>String(n).padStart(2,'0')).join(':');
   $('#status-time').textContent=clock;
 }
 archiveExpiry=setTimeout(archiveStatusRender,1000);
}

async function archiveRefresh(){if(!archiveEligible()||archivePending)return;archivePending=true;const generation=archiveGeneration;try{const r=await fetch(ARCHIVE_ENDPOINT,{credentials:'omit',cache:'no-store',redirect:'error',signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(8000):undefined});const state=r.ok?await r.json():null;if(generation===archiveGeneration&&archiveEligible())archiveState=state;}catch{if(generation===archiveGeneration)archiveState=null;}finally{archivePending=false;archiveStatusRender();if(generation!==archiveGeneration&&archiveEligible())archiveRefresh();}}
function archiveSync(){archiveRender();if(!archiveEligible()){archiveGeneration++;archiveState=null;}archiveStatusRender();archiveRefresh();}
function archiveRoute(page,direct){if(page==='archive'&&direct){archiveCode=archiveNormalize(direct);$('#archive-code').value=archiveCode;}archiveSync();}
document.querySelector('#archive-search').addEventListener('submit',e=>{e.preventDefault();archiveCode=archiveNormalize(document.querySelector('#archive-code').value);const u=new URL(location.href);if(archiveCode)u.searchParams.set('code',archiveCode);else u.searchParams.delete('code');u.hash='archive';try{history.replaceState(null,'',u);}catch{}archiveRender();});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)archiveRefresh();else archiveStatusRender();});
setInterval(()=>{archiveRefresh();if(document.documentElement.dataset.page==='archive'&&archiveCode) {const x=ARCHIVE_CONTENT.find(x=>x.code===archiveCode);if(x&&archiveAvailable(x)===$('#archive-result').hidden)archiveRender();}},30000);
