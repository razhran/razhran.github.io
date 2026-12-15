/* Archive search and public status. No management credentials are used. */
let archiveState, archivePending=false, archiveCode='', archiveExpiry, archiveGeneration=0;
const archiveText = v => typeof v==='string'?v:(v?.[lang]||v?.ar||v?.en||'');
function archiveNormalize(v){return v.trim().replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776));}
function archiveAvailable(x){const now=Date.now();return x.active!==false&&(!x.showAt||Date.parse(x.showAt)<=now)&&(!x.hideAt||Date.parse(x.hideAt)>now);}
function archiveNode(tag,text,cls){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e;}
function archiveImage(src,alt){const img=archiveNode('img');img.src=src;img.alt=alt||'';img.loading='lazy';return img;}
function archiveLink(b,cls='archive-link'){const a=archiveNode('a',archiveText(b.title||b),cls);a.href=b.url;if(b.download)a.download='';return a;}
const archiveStatusPresets={
  'overwatch':'assets/archive/presets/overwatch.webp',
  'him-songs':'assets/archive/presets/him-songs.webp',
  'roblox':'assets/archive/presets/roblox.webp',
  'adobe-design':'assets/archive/presets/adobe-design.webp',
  'vscode':'assets/archive/presets/vscode.webp'
};
function archiveRender(){
 const result=$('#archive-result'),msg=$('#archive-message');result.replaceChildren();result.hidden=true;$('#archive-guide').hidden=false;msg.textContent='';if(!archiveCode)return;
 const x=ARCHIVE_CONTENT.find(x=>x.code===archiveCode&&archiveAvailable(x));if(!x){msg.textContent=tr('ما لقينا محتوى بهذا الرمز.','No content found for this code.');return;}
 result.hidden=false;$('#archive-guide').hidden=true;result.dataset.type=x.type;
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
function archiveEligible(){return activeMode()==='personal'&&document.documentElement.dataset.page==='home'&&!document.hidden;}

const presenceText=v=>typeof v==='string'?v:(v?.en||v?.ar||'');
function archiveTrackTime(ms){const sec=Math.floor(Math.max(0,Number(ms)||0)/1000);return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');}
function archiveStatusRender(){
 clearTimeout(archiveExpiry);const box=$('#archive-status'),state=archiveState,poster=$('#status-poster'),art=poster.parentElement;
 const spotify=state?.source==='spotify',expires=state?.expiresAt?Date.parse(state.expiresAt):Infinity;
 box.hidden=!(archiveEligible()&&state?.visible===true&&expires>Date.now()&&(!spotify||state.isPlaying===true));if(box.hidden)return;
 const ended=Date.parse(state.endedAt),started=Date.parse(state.startedAt||state.updatedAt),isEnded=Number.isFinite(ended);
 const presets={overwatch:'PLAYING NOW',roblox:'PLAYING NOW','him-songs':'LISTENING TO','adobe-design':'DESIGNING IN',vscode:'WORKING IN'},kinds={song:'LISTENING TO',game:'PLAYING',movie:'WATCHING',series:'WATCHING',general:'CURRENT ACTIVITY'};
 box.dataset.ended=String(isEnded);box.dataset.source=spotify?'spotify':'custom';
 $('#status-kind').textContent=spotify?'LISTENING NOW':isEnded?'LAST ACTIVITY':(Object.hasOwn(presets,state.posterPreset)?presets[state.posterPreset]:Object.hasOwn(kinds,state.kind)?kinds[state.kind]:'CURRENT ACTIVITY');
 $('#status-text').textContent=presenceText(state.title)||presenceText(state);
 $('#status-platform').textContent=spotify?presenceText(state.artist):presenceText(state.platform);
 $('#status-comment').textContent=spotify?presenceText(state.album):presenceText(state.comment);
 for(const id of ['status-platform','status-comment'])$('#'+id).hidden=!$('#'+id).textContent;
 const spotifyImage=spotify&&/^https:\/\/i\.scdn\.co\/image\/[A-Za-z0-9]+$/i.test(state.imageUrl||'')?state.imageUrl:'';
 const src=spotifyImage||(/^https:\/\/i\.postimg\.cc\//i.test(state.imageUrl||'')?state.imageUrl:(Object.hasOwn(archiveStatusPresets,state.posterPreset)?archiveStatusPresets[state.posterPreset]:''));
 if(poster.dataset.source!==src){poster.dataset.source=src;poster.hidden=!src;art.hidden=!src;poster.onload=()=>{art.hidden=false;};poster.onerror=()=>{art.hidden=true;};if(src)poster.src=src;else poster.removeAttribute('src');}
 else{art.hidden=!src;poster.hidden=!src;}
 art.dataset.shape=spotify?'square':(['adobe-design','vscode'].includes(state.posterPreset)&&!state.imageUrl?'square':'portrait');
 const trackUrl=spotify&&/^https:\/\/open\.spotify\.com\/track\/[A-Za-z0-9]+$/.test(state.url||'')?state.url:'';
 if(trackUrl){art.href=trackUrl;art.target='_blank';art.rel='noopener noreferrer';art.removeAttribute('aria-disabled');art.tabIndex=0;}else{art.removeAttribute('href');art.removeAttribute('target');art.removeAttribute('rel');art.setAttribute('aria-disabled','true');art.tabIndex=-1;}
 const brand=$('#status-spotify-brand');brand.hidden=!trackUrl;if(trackUrl)brand.href=trackUrl;else brand.removeAttribute('href');
 const progress=$('#status-progress');progress.hidden=!(spotify&&state.isPlaying===true&&Number(state.durationMs)>0);
 if(!progress.hidden){const duration=Math.max(0,Number(state.durationMs)||0),base=Math.max(0,Number(state.progressMs)||0),observed=Number(state.observedAt)||Date.now(),elapsed=Math.min(duration,base+Math.max(0,Date.now()-observed));$('#status-progress-fill').style.width=(duration?Math.min(100,elapsed/duration*100):0)+'%';$('#status-progress-current').textContent=archiveTrackTime(elapsed);$('#status-progress-duration').textContent=archiveTrackTime(duration);}
 const clock=$('.presence-clock');clock.hidden=spotify;
 const secs=Math.max(0,Math.floor((Date.now()-(isEnded?ended:started))/1000));$('#status-live').hidden=isEnded;
 $('#status-time').textContent=!Number.isFinite(secs)?'':isEnded?(secs<60?'Just now':secs<3600?Math.floor(secs/60)+'m ago':secs<86400?Math.floor(secs/3600)+'h ago':Math.floor(secs/86400)+'d ago'):[Math.floor(secs/3600),Math.floor(secs/60)%60,secs%60].map(n=>String(n).padStart(2,'0')).join(':');
 archiveExpiry=setTimeout(archiveStatusRender,1000);
}
async function archiveRefresh(){if(!archiveEligible()||archivePending)return;archivePending=true;const generation=archiveGeneration;try{const r=await fetch(ARCHIVE_ENDPOINT,{credentials:'omit',cache:'no-store',redirect:'error',signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(8000):undefined});const state=r.ok?await r.json():null;if(generation===archiveGeneration&&archiveEligible())archiveState=state;}catch{if(generation===archiveGeneration)archiveState=null;}finally{archivePending=false;archiveStatusRender();if(generation!==archiveGeneration&&archiveEligible())archiveRefresh();}}
function archiveSync(){archiveRender();if(!archiveEligible()){archiveGeneration++;archiveState=null;}archiveStatusRender();archiveRefresh();}
function archiveRoute(page,direct){if(page==='archive'&&direct){archiveCode=archiveNormalize(direct);$('#archive-code').value=archiveCode;}archiveSync();}
document.querySelector('#archive-search').addEventListener('submit',e=>{e.preventDefault();archiveCode=archiveNormalize(document.querySelector('#archive-code').value);const u=new URL(location.href);if(archiveCode)u.searchParams.set('code',archiveCode);else u.searchParams.delete('code');u.hash='archive';try{history.replaceState(null,'',u);}catch{}archiveRender();});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)archiveRefresh();else archiveStatusRender();});
setInterval(()=>{archiveRefresh();if(document.documentElement.dataset.page==='archive'&&archiveCode) {const x=ARCHIVE_CONTENT.find(x=>x.code===archiveCode);if(x&&archiveAvailable(x)===$('#archive-result').hidden)archiveRender();}},30000);
