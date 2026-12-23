'use strict';
const $=s=>document.querySelector(s),app=$('#app'),cv=$('#c'),ui=$('#ui');
const G=cv.getContext('2d');
let VW=240,VH=256,szene=null,pause=false,T=0;
const K={l:0,r:0,u:0,d:0,a:0,b:0},H={l:0,r:0,u:0,d:0,a:0,b:0};
const clamp=(v,a,b)=>v<a?a:v>b?b:v;

/* Spielstand */
const LEER={frei:0,lichter:{},kekse:0,vorspann:0,mucki:{}};
let ST={...LEER,lichter:{},mucki:{}};
try{ST=Object.assign(ST,JSON.parse(localStorage.getItem('adam-stern')||'{}'));Ton.an=localStorage.getItem('adam-ton')!='0'}catch(e){}
const TEST=new URLSearchParams(location.search).has('test');
if(TEST)ST={...LEER,lichter:{},mucki:{},frei:8,vorspann:1};
const sichern=()=>{if(!TEST)try{localStorage.setItem('adam-stern',JSON.stringify(ST));localStorage.setItem('adam-ton',Ton.an?'1':'0')}catch(e){}};
/* Schwierigkeit: 0 einfach, 1 mittel, 2 schwer */
const SG=()=>ST.stufe??1,je=(...w)=>w[SG()],stufig=t=>t.replace(/\{([^|}]*)\|([^|}]*)\|([^}]*)\}/g,(_,...a)=>a[SG()]);
const muckis=()=>Object.keys(ST.mucki).length;
function muckiDa(nr){const neu=!ST.mucki[nr];ST.mucki[nr]=1;sichern();Ton.fx('miau');return neu?'Mucki '+muckis()+'/8 gefunden!':'Miau!'}
const alleLichter=()=>Object.values(ST.lichter).reduce((a,b)=>a+b,0);

/* Bildschirm */
function groesse(){
  const w=innerWidth,h=innerHeight,sc=$('#screen'),quer=w>h;sc.style.flex='';sc.style.height='';
  if(app.classList.contains('play')&&!quer){const p=Math.min(h-215,w*256/240);sc.style.flex='none';sc.style.height=p+'px';VW=240;VH=Math.round(240*p/w)}
  else if(quer){VH=208;VW=clamp(Math.round(208*w/h),260,480);if(w/h<1.25)VH=Math.min(256,Math.round(260*h/w))}
  else{VW=240;VH=clamp(Math.round(240*h/w),256,573)}
  cv.width=VW;cv.height=VH;G.imageSmoothingEnabled=false;szene&&szene.groesse&&szene.groesse()}
/* Blendet der Hoster unten ein Abzeichen ein, rückt die Bedienung darüber */
function freihalten(){const f=document.getElementById('nl-badge-frame'),da=f&&getComputedStyle(f).display!='none'&&f.offsetHeight>0;const v=da?'56px':'0px',st=document.documentElement.style;if(st.getPropertyValue('--frei')!=v){st.setProperty('--frei',v);groesse()}}
setInterval(freihalten,700);
addEventListener('resize',groesse);addEventListener('orientationchange',()=>setTimeout(groesse,200));
function modus(m,o={}){app.className=m+(o.sw?' sw':'')+(o.pad?' p-'+o.pad:'');$('#lblA').textContent=o.a||'';$('#lblB').textContent=o.b||'';
  $('#btnA').parentNode.classList.toggle('off',!o.a);$('#btnB').parentNode.classList.toggle('off',!o.b);los();groesse()}
function setze(s){szene=s;pause=false}

/* Eingabe: Tasten, Steuerkreuz und A/B mit Mehrfingerbedienung */
const druck=(k,v)=>{if(v&&!K[k])H[k]=1;K[k]=v?1:0};
function los(){for(const k in K){K[k]=0;H[k]=0}FI.clear();tk={};document.querySelectorAll('#pad .on').forEach(e=>e.classList.remove('on'))}
const TASTE={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d',KeyA:'l',KeyD:'r',KeyW:'u',KeyS:'d',Space:'a',KeyX:'b',KeyB:'b',ShiftLeft:'b',ShiftRight:'b'};
addEventListener('keydown',e=>{Ton.init();if(e.code=='KeyC'&&szene&&szene.wechsel)szene.wechsel();if(e.code=='Escape'||e.code=='KeyP')pausieren();const k=TASTE[e.code];if(k&&!ui.children.length){e.preventDefault();if(!e.repeat)druck(k,1)}
  if(ui.firstElementChild&&ui.firstElementChild.weiter&&(e.code=='Space'||e.code=='Enter')&&!e.repeat){e.preventDefault();ui.firstElementChild.weiter()}});
addEventListener('keyup',e=>{const k=TASTE[e.code];if(k)druck(k,0)});
/* Tastenfeld: Jeder Finger wird der nächsten Taste zugeordnet. So darf man danebentippen und von Taste zu Taste rutschen. */
const pad=$('#pad'),dp=$('#dpad'),FI=new Map();let tk={};
function kreuz(e){const r=dp.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;if(Math.hypot(x,y)<.07)return'';return Math.abs(x)*1.2>Math.abs(y)?(x<0?'l':'r'):(y<0?'u':'d')}
function taste(e){let k=null,d=innerWidth>innerHeight?46:130;for(const b of pad.querySelectorAll('[data-k]')){const r=b.getBoundingClientRect();if(!r.width||getComputedStyle(b).visibility=='hidden')continue;const q=Math.hypot(Math.max(r.left-e.clientX,0,e.clientX-r.right),Math.max(r.top-e.clientY,0,e.clientY-r.bottom));if(q<d){d=q;k=b.dataset.k}}return k=='+'?kreuz(e):k}
function finger(){const n={};for(const k of FI.values())if(k)n[k]=1;for(const k of'lrudab')if(!!n[k]!=!!tk[k])druck(k,n[k]);tk=n;
  for(const b of pad.querySelectorAll('[data-k]'))if(b!=dp)b.classList.toggle('on',!!n[b.dataset.k]);for(const k of'lrud')dp.querySelector('.'+k).classList.toggle('on',!!n[k])}
pad.addEventListener('pointerdown',e=>{if(e.target.closest('#swBtn'))return;e.preventDefault();Ton.init();const k=taste(e);if(k===null)return leinwand(e);try{pad.setPointerCapture(e.pointerId)}catch(_){}FI.set(e.pointerId,k);finger()});
pad.addEventListener('pointermove',e=>{if(!FI.has(e.pointerId))return;const k=taste(e);if(k!==null&&k!==FI.get(e.pointerId)){FI.set(e.pointerId,k);finger()}});
for(const t of['pointerup','pointercancel','lostpointercapture'])addEventListener(t,e=>{if(FI.delete(e.pointerId))finger();WI.delete(e.pointerId)},true);
for(const e of[pad,cv])e.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
$('#swBtn').addEventListener('pointerdown',e=>{e.preventDefault();szene&&szene.wechsel&&!pause&&szene.wechsel()});
/* Antippen, Wischen und Halten direkt im Bild */
const WI=new Map();
function leinwand(e){Ton.init();if(pause||!szene)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*VW,y=(e.clientY-r.top)/r.height*VH;
  if(szene.tipp&&szene.tipp(x,y))return;if(szene.halb){FI.set(e.pointerId,x<VW/2?'l':'r');finger()}else if(szene.wisch)WI.set(e.pointerId,[e.clientX,e.clientY])}
cv.addEventListener('pointerdown',leinwand);
addEventListener('pointermove',e=>{const w=WI.get(e.pointerId);if(!w)return;const x=e.clientX-w[0],y=e.clientY-w[1];if(Math.hypot(x,y)<22)return;H[Math.abs(x)>Math.abs(y)?(x<0?'l':'r'):(y<0?'u':'d')]=1;WI.set(e.pointerId,[e.clientX,e.clientY])});
document.addEventListener('click',()=>Ton.init());
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('gesturestart',e=>e.preventDefault());
let wach=null;const wachBleiben=()=>{try{navigator.wakeLock?.request('screen').then(w=>wach=w).catch(()=>{})}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&wach)wachBleiben();if(document.hidden){if(Ton.ac)Ton.ac.suspend();pausieren()}else Ton.init()});

/* Schleife mit festem Takt */
function schritt(){T++;if(szene&&szene.aus)return ausklang(szene);if(window.AUTO)AUTO(szene);if(szene&&szene.schritt)szene.schritt();for(const k in H)H[k]=0}
/* Scheitern gibt es nur auf Schwer: Die Figur purzelt aus dem Bild, dann kommt das Fenster zum Neuversuch */
function scheitern(L,text){if(L.aus||L.ende)return;L.aus=1;L.grund=text;los();Ton.spiel('');Ton.fx('aus');brumm();if(L.at){L.p.vy=-6.5;L.p.inv=L.p.stark=0}}
function ausklang(L){pSchritt();for(const k in H)H[k]=0;if(L.at){L.p.vy+=.3;L.p.y+=L.p.vy}if(++L.aus!=80)return;pause=true;
  const neu=()=>starte(L.nr,true);fenster({bild:POR('wichtel'),titel:VERLOREN[Math.random()*VERLOREN.length|0],text:L.grund,knoepfe:[['Nochmal',neu],['Stufe ändern',()=>stufenwahl(neu,'Die Station beginnt dann von vorne.'),1],['Zur Karte',()=>karte(L.nr),1]]}).firstChild.classList.add('verloren')}
let alt=0,rest=0,TEMPO=1;
function bild(t){requestAnimationFrame(bild);const d=Math.min(60,t-alt);alt=t;if(!szene)return;if(!pause){rest+=d*TEMPO;while(rest>=16.6){rest-=16.667;schritt();if(pause){rest=0;break}}}szene.male(G)}

/* Fenster und Dialoge */
const leer=()=>{ui.innerHTML=''};
function el(html){const d=document.createElement('div');d.innerHTML=html.trim();return d.firstChild}
function zeige(e){leer();ui.appendChild(e);return e}
function fenster({bild:b,titel,text,extra='',knoepfe}){const f=el(`<div class="schleier"><div class="karte" role="dialog"><h2>${titel}</h2>${text?`<p>${text}</p>`:''}${extra}<div class="reihe"></div></div></div>`);
  if(b)f.firstChild.prepend(b);for(const[n,fn,z]of knoepfe){const k=el(`<button class="btn ${z?'zwei':''}">${n}</button>`);k.onclick=()=>{Ton.fx('klick');fn(k)};f.querySelector('.reihe').append(k)}return zeige(f)}
function dialog(zeilen,fertig){let i=-1,txt='',n=0,uhr;pause=true;los();
  const d=el('<div class="dialog"><button class="btn klein zwei skip">Überspringen</button><div class="sprech"><i></i><div><strong></strong><p></p></div><button class="btn weiter">Weiter ▸</button></div></div>');
  const p=d.querySelector('p'),ende=()=>{clearInterval(uhr);leer();pause=false;fertig()};
  const next=()=>{if(n<txt.length&&i>=0){n=txt.length;p.textContent=txt;return}if(++i>=zeilen.length)return ende();const[w,t]=zeilen[i];txt=stufig(t);n=0;d.querySelector('.sprech').firstChild.replaceWith(POR(w));
    d.querySelector('strong').textContent=NAMEN[w];Ton.fx('klick');clearInterval(uhr);uhr=setInterval(()=>{n=Math.min(txt.length,n+1);p.textContent=txt.slice(0,n);if(n>=txt.length)clearInterval(uhr)},22)};
  d.weiter=next;d.onclick=e=>{e.target.closest('.skip')?ende():next()};zeige(d);next()}
function pausieren(){if(!szene||!szene.spiel||szene.aus||pause||ui.children.length)return;pause=true;los();
  menue([['Weiterspielen',()=>{leer();pause=false}],['Neu starten',()=>starte(szene.nr,true),1],['Zur Karte',()=>karte(),1]],()=>starte(szene.nr,true),()=>{leer();pause=false},'Die Station beginnt dann von vorne.')}
/* Menü: im Spiel und auf der Landkarte gleich aufgebaut */
function menue(oben,neu,zurueck,hinweis){const ton=()=>Ton.an?'Ton: an':'Ton: aus';
  fenster({titel:'Menü',text:PAUSE[Math.random()*PAUSE.length|0],knoepfe:[...oben,[ton(),k=>{Ton.an=!Ton.an;sichern();k.textContent=ton()},1],['Zum Start',()=>titel(),1],['Stufe: '+STUFE[SG()].n,()=>stufenwahl(a=>a?neu():zurueck(),hinweis),1]]}).firstChild.classList.add('menuefenster')}
/* Auswahl Einfach, Mittel, Schwer. Meldet, ob sich etwas geändert hat. */
function stufenwahl(fertig,hinweis,erst){const f=fenster({titel:erst?'Wie schwer soll’s sein?':'Schwierigkeit',text:hinweis||'Im Menü kannst du das jederzeit ändern.',knoepfe:STUFE.map((s,i)=>[`<b>${s.n}${!erst&&i==SG()?' ✓':''}</b><small>${s.t}</small>`,()=>{const alt=SG();ST.stufe=i;sichern();fertig(alt!=i)}])});f.firstChild.classList.add('wahl')}
$('#pauseBtn').onclick=pausieren;

/* Partikel */
const PT=[];
function puff(x,y,c,n=8,v=1.6){for(let i=0;i<n;i++){const a=Math.random()*6.28,s=v*(.4+Math.random()*.7);PT.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-.6,c,t:20+Math.random()*16,g:.08})}}
function pSchritt(){for(let i=PT.length;i--;){const p=PT[i];p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;if(--p.t<0)PT.splice(i,1)}}
function pMale(g,cx,cy){for(const p of PT)if(p.txt)ptxt(g,p.txt,p.x-cx,p.y-cy,p.c,1,'c','#1a1430');else R(g,p.c,p.x-cx,p.y-cy,2,2)}
const wort=(t,x,y,c='#fff')=>PT.push({txt:t,x,y,vx:0,vy:-.6,g:0,c,t:50});
function sprechblase(g,t,x,y){t=t.replace(/ ?…/g,'...');const z=[''];for(const a of t.split(' ')){if((z[z.length-1]+a).length>24)z.push('');z[z.length-1]+=a+' '}const w=Math.max(...z.map(a=>a.trim().length))*6+9,h=z.length*10+6;x=clamp(x,w/2+4,VW-w/2-4);y=Math.max(h+4,y);R(g,'#1a1430',x-w/2-1,y-h-1,w+2,h+2);R(g,'#fff',x-w/2,y-h,w,h);R(g,'#fff',x-2,y,5,2);R(g,'#fff',x-1,y+2,3,1);z.forEach((a,i)=>ptxt(g,a.trim(),x,y-h+4+i*10,'#1a1430',1,'c'))}
function hud(g,{herz,lat,kekse,koin}){
  for(let i=0;i<3;i++)g.drawImage(i<herz?S.herz():S.herz0(),5+i*14,6);
  if(kekse!=null){g.drawImage(koin=='note'?S.note(0):S.keks(0),52,4);ptxt(g,kekse,69,8,'#fff',1,'l','#1a1430')}
  for(let i=0;i<3;i++)g.drawImage(i<lat?S.lat():S.lat0(),104+i*15,3)}
const brumm=()=>{if(navigator.vibrate&&navigator.userActivation?.hasBeenActive)navigator.vibrate(60)};
