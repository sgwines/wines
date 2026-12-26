/*女神的陽光酒共用托盤程式（原各頁內嵌，2026-12-25瘦身抽出，功能不變）*/
(function(){var KEY='sgw-tray-v1',ID=location.pathname.split('/').pop(),btn=document.querySelector('.add6'),img=document.querySelector('.hero-grid img:not([alt*="logo"])'),sel=[];if(!btn||!document.getElementById('tray'))return;
try{sel=JSON.parse(localStorage.getItem(KEY)||'[]').filter(function(w){return w&&w.id&&w.q>0})}catch(e){}
var tray=document.getElementById('tray'),slots=tray.querySelector('.slots'),go=document.getElementById('trayGo'),hint=document.getElementById('trayHint'),thumbsLoading=false;
function loadThumbs(){if(window.QUIZ_THUMBS||thumbsLoading||!sel.some(function(w){return w.id!==ID}))return;thumbsLoading=true;var sc=document.createElement('script');sc.src='quiz-thumbs.js';sc.onload=function(){render()};document.head.appendChild(sc)}
function total(){return sel.reduce(function(a,w){return a+w.q},0)}
function isStarter(){var ids=['fritz-haag-riesling-qba-2023.html','de-bortoli-the-astronomer-cabernet-sauvignon-2024.html','otello-ceci-brut.html'];return sel.length===3&&ids.every(function(id){var w=null;sel.forEach(function(x){if(x.id===id)w=x});return w&&w.q===2})}
function render(){loadThumbs();try{localStorage.setItem(KEY,JSON.stringify(sel.map(function(w){return{id:w.id,name:w.name,q:w.q}})))}catch(e){}
var n=total(),me=null;document.getElementById('trayN').textContent=n+'/6';slots.innerHTML='';
sel.forEach(function(w){if(w.id===ID)me=w;var c=document.createElement('span');c.className='chip';c.title=w.name+'，點一下減少一瓶';c.setAttribute('role','button');
var src=(w.id===ID&&img)?img.src:((window.QUIZ_THUMBS||{})[w.id]||'');c.innerHTML=(src?'<img src="'+src+'" alt="">':'')+'<span class="nm">'+w.name+'</span><b>×'+w.q+'</b><i>−</i>';
c.onclick=function(){w.q--;if(w.q<1)sel.splice(sel.indexOf(w),1);render()};slots.appendChild(c)});
btn.classList.toggle('on',!!me);btn.textContent=me?'♥＋ 已加入托盤 ×'+me.q:'♡＋ 加入托盤';
tray.className=n>0?('show'+(n===6?' ready':' can')):'';document.body.classList.toggle('tray-on',n>0);
if(n===0)tray.hidden=true;else if(tray.hidden){tray.classList.remove('show');tray.hidden=false;void tray.offsetWidth;tray.classList.add('show')}
tray.setAttribute('aria-hidden',n>0?'false':'true');
if(n>0){go.href='https://line.me/R/oaMessage/@787avnji/?'+encodeURIComponent(isStarter()?'新手組合':((n===6?'您好！我想詢問這六瓶組合：\n':'您好！我想詢問這幾支酒：\n')+sel.map(function(w,i){return(i+1)+'. '+w.name+' ×'+w.q}).join('\n')+'\n共 '+n+' 瓶，請問這樣搭配可以嗎？'));
go.textContent=n===6?'回 LINE 詢問 →':'回 LINE 詢問 →';hint.textContent=n===6?'✓ 已選滿一箱含運費：'+sel.map(function(w){return w.name+'×'+w.q}).join('、'):'問價格不用下單，慢慢挑'}}
btn.addEventListener('click',function(){if(total()>=6){tray.animate([{transform:'translateX(0)'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'translateX(0)'}],{duration:260});return}
var w=null;sel.forEach(function(x){if(x.id===ID)w=x});if(!w){w={id:ID,name:btn.dataset.name,q:0};sel.push(w)}w.q++;render()});
addEventListener('storage',function(e){if(e.key!==KEY)return;try{sel=JSON.parse(e.newValue||'[]')}catch(x){sel=[]}render()});
render()})();
/*警語帶空白處小連結：酒頁與星座頁回到主目錄（主頁本身是目錄、心情頁答題中不加，避免誤觸離開）*/
(function(){var page=location.pathname.split('/').pop();if(!page||page==='index.html'||page==='quiz.html')return;
var band=document.querySelector('.legal')||document.querySelector('footer[aria-label="法定警語"]');
if(!band||band.querySelector('.legalHome'))return;
var home=document.createElement('a');home.className='legalHome';home.href='index.html';home.textContent='← 主目錄';home.setAttribute('aria-label','回到主目錄看全部酒款');band.appendChild(home)})();
/*tray-v3 小托盤+放大購物車*/
(function(){var tray=document.getElementById('tray');if(!tray||tray.dataset.v3)return;tray.dataset.v3='1';
var big=false,zoom=document.createElement('button');zoom.type='button';zoom.className='zoom';zoom.textContent='放大 ⤢';zoom.setAttribute('aria-expanded','false');zoom.setAttribute('aria-label','放大托盤看酒名與瓶數');
tray.insertBefore(zoom,tray.querySelector('.goWrap'));
function measure(){if(!tray.hidden&&tray.offsetHeight>0)document.documentElement.style.setProperty('--tray-h',tray.offsetHeight+'px')}
function apply(){tray.classList.toggle('big',big);document.body.classList.toggle('tray-big',big);zoom.textContent=big?'縮小 ⤡':'放大 ⤢';zoom.setAttribute('aria-expanded',big?'true':'false');zoom.setAttribute('aria-label',big?'縮小托盤':'放大托盤看酒名與瓶數');requestAnimationFrame(measure);setTimeout(measure,60)}
zoom.addEventListener('click',function(e){e.stopPropagation();big=!big;apply()});
function enhance(){tray.querySelectorAll('.chip').forEach(function(c){if(c.querySelector('.qctl'))return;var nm=c.querySelector('.nm'),b=c.querySelector('b');var q=b?parseInt(b.textContent.replace(/[^0-9]/g,''),10)||1:1;var ctl=document.createElement('span');ctl.className='qctl';ctl.innerHTML='<button type="button" data-d="-1" aria-label="減少一瓶">−</button><span class="qv">'+q+' 瓶</span><button type="button" data-d="1" aria-label="增加一瓶">＋</button>';c.appendChild(ctl);if(nm)c.title=nm.textContent})}
function change(name,d){var sel=[];try{sel=JSON.parse(localStorage.getItem('sgw-tray-v1')||'[]')}catch(e){sel=[]}
var tot=sel.reduce(function(a,w){return a+(w.q||0)},0);
if(d>0&&tot>=6){if(tray.animate)tray.animate([{transform:'translateX(0)'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'translateX(0)'}],{duration:260});return}
var w=null;sel.forEach(function(x){if(x.name===name)w=x});if(!w)return;w.q+=d;if(w.q<1)sel.splice(sel.indexOf(w),1);
var v=JSON.stringify(sel.map(function(x){return{id:x.id,name:x.name,q:x.q}}));
try{localStorage.setItem('sgw-tray-v1',v)}catch(e){}
var ev;try{ev=new StorageEvent('storage',{key:'sgw-tray-v1',newValue:v})}catch(e){ev=document.createEvent('Event');ev.initEvent('storage',false,false);ev.key='sgw-tray-v1';ev.newValue=v}
window.dispatchEvent(ev);
if(!sel.length){big=false;apply()}}
tray.addEventListener('click',function(e){
var btn=e.target.closest?e.target.closest('.qctl button'):null;
if(btn){e.preventDefault();e.stopPropagation();var c=btn.closest('.chip'),nm=c?c.querySelector('.nm'):null;if(nm)change(nm.textContent,parseInt(btn.getAttribute('data-d'),10));return}
var chip=e.target.closest?e.target.closest('.chip'):null;
if(chip){e.preventDefault();e.stopPropagation();if(!big){big=true;apply()}}
},true);
var mo=new MutationObserver(function(){enhance();
if(big&&!tray.classList.contains('big'))tray.classList.add('big');
if(tray.hidden&&big){big=false;apply()}
measure()});
mo.observe(tray,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden']});
enhance();apply();window.addEventListener('resize',measure);
})();
