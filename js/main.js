'use strict';
const LIED=['deck','tanne','wish','tanne','jingle','gott','buehne','jingle','wish','tanne','deck'];
const ALLE_L=STUFEN.length*3,BONUS=STUFEN.filter(s=>s.bonus).length;
const FAM=['harald','tina','jonas','julian','oma'];

/* ---------- Startseite ---------- */
class Titel{
  schritt(){pSchritt();if(this.spT)this.spT--}
  /* Antippen: jede Figur hat etwas zu sagen */
  tipp(x,y){for(const f of this.fig||[])if(Math.abs(x-f.x)<f.r&&y>f.y-8&&y<f.y+42){const z=this.z=this.z||{},n=z[f.w]=(z[f.w]||0)+1;this.wer=f.w;this.sp=TIPPS[f.w][(n-1)%TIPPS[f.w].length];this.spT=170;Ton.fx(f.w=='mucki'?'miau':'klick');puff(f.x,f.y,'#ffd76a',8);
      if(f.w=='oma'&&n%5==0){SCHNITZEL=!SCHNITZEL;this.sp=SCHNITZEL?'Na gut: Schnitzel für ALLE!':'So, jetzt gibts wieder Kekse.';this.regen=240;Ton.fx('sieg')}return 1}}
  male(g){cover(g,'titel',VW,VH,VW>VH?.62:1);const quer=VW>VH,mx=quer?VW*.27:VW/2;let y=quer?14:Math.max(VH<400?12:26,VH*.075);const kn=document.querySelector('.titel');if(kn)this.kn=kn.getBoundingClientRect().top*VW/innerWidth;
    const st=S.stern(0),z=quer||VH<300?0:1;if(z){const d=VH<400?44:64;g.save();g.translate(mx,y+d*.4);g.rotate(Math.sin(T*.01)*.12);g.drawImage(st,-d/2,-d/2);g.restore();y+=d+2}
    ptxt(g,'Familie',mx,y,'#fff',2,'c','#8e1c33');y+=20;
    ptxt(g,'Adam',mx+1,y+4,'#8e1c33',quer?5:7,'c');ptxt(g,'Adam',mx,y+2,'#e89a1c',quer?5:7,'c');ptxt(g,'Adam',mx,y,'#ffc94a',quer?5:7,'c');y+=quer?44:60;
    ptxt(g,'und der verlorene',mx,y,'#fff',1,'c','#1a1430');ptxt(g,'Weihnachtsstern',mx,y+13,'#fff',quer?1:2,'c','#8e1c33');
    const by=quer?VH-52:Math.round(Math.min(VH*(ST.vorspann?.655:.735),(this.kn||VH)-46)),n=FAM.length,b=quer?VW*.5:VW-26,x0=quer?VW*.48:13;
    FAM.forEach((w,i)=>{const x=x0+(i+.5)*b/n-13,h=(T+i*37)%240<14?-Math.sin((T+i*37)%240/14*Math.PI)*8:0;licht(g,x+(i==2?16:22),by+22+h,15+Math.sin(T*.07+i)*1.5,.24);blit(g,hero(w,i==2?'zock':'idle'),x,by+h);if(i!=2)g.drawImage(S.lat(),Math.round(x+15),Math.round(by+17+h))});
    const mt=T%900,mxx=x0+b*(mt<450?mt/450:1-(mt-450)/450);const my=by+38,ruht=this.spT&&this.wer=='mucki';if(!ruht)this.mxp=mxx;blit(g,S.mucki(ruht?'sitz':T>>3&1?'geh1':'geh0'),this.mxp-13,my-10,mt>=450);
    this.fig=FAM.map((w,i)=>({w,x:x0+(i+.5)*b/n,y:by,r:b/n/2}));if(quer?1:1)this.fig.unshift({w:'mucki',x:this.mxp,y:my-4,r:13});
    if(this.regen){this.regen--;if(T%3==0)PT.push({x:Math.random()*VW,y:-5,vx:0,vy:1,g:.03,c:['#e3a04a','#f6c877','#fff27a'][T%9/3|0],t:120})}
    if(this.spT){const f=this.fig.find(f=>f.w==this.wer);sprechblase(g,this.sp,f.x,f.y-(this.wer=='mucki'?8:4))}
    schnee(g,T,VW,VH,0,60);pMale(g,0,0)}
}
function titel(){setze(new Titel());modus('full');Ton.spiel('jingle');const neu=!ST.vorspann;
  const e=el('<div class="titel"></div>'),b=el(`<button class="btn">${neu?'Abenteuer starten':'Weiterspielen'}</button>`);b.onclick=()=>{Ton.init();Ton.fx('lat');leer();if(ST.vorspann)karte();else stufenwahl(()=>dialog(VORSPANN,()=>{ST.vorspann=1;sichern();karte()}),'',1)};e.append(b);
  const alsApp=matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches||navigator.standalone;if(!alsApp){const v=el('<button class="btn klein zwei skip voll">Vollbild</button>');v.onclick=vollbild;e.voll=v}
  if(!neu){const c=el('<button class="btn klein zwei">Von vorne beginnen</button>');c.onclick=()=>fenster({titel:'Wirklich von vorne?',text:'Alle Zacken, Lichter und Mucki-Funde werden gelöscht.',knoepfe:[['Ja, löschen',()=>{ST={...LEER,lichter:{},mucki:{},stufe:SG()};sichern();titel()}],['Nein',titel,1]]});e.append(c)}
  zeige(e);if(e.voll)ui.append(e.voll)}
/* Vollbild: am Android-Handy direkt, am iPhone über das Symbol am Home-Bildschirm */
let INSTALL=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();INSTALL=e});
function vollbild(){Ton.init();const apfel=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform),geht=!apfel&&document.fullscreenEnabled,k=[];
  if(geht)k.push(document.fullscreenElement?['Vollbild beenden',()=>{document.exitFullscreen();titel()}]:['Jetzt Vollbild',()=>{document.documentElement.requestFullscreen({navigationUI:'hide'}).catch(()=>{});titel()}]);
  if(INSTALL)k.push(['Als App speichern',()=>{INSTALL.prompt();INSTALL=null;titel()},1]);k.push(['Zurück',titel,1]);
  const li=apfel?['Unten oder oben auf „Teilen“ tippen','„Zum Home-Bildschirm“ wählen','Spiel über das neue Symbol starten']:['Browser-Menü (drei Punkte) öffnen','„Zum Startbildschirm hinzufügen“ wählen','Spiel über das neue Symbol starten'];
  fenster({titel:'Spielen wie eine App',text:'Ohne Browserleiste, mit eigenem Symbol:',extra:`<ul class="hilfe">${li.map((t,i)=>`<li><kbd>${i+1}</kbd><span>${t}</span></li>`).join('')}</ul><p class="kuchen">Am besten gleich am Anfang. Der Spielstand aus dem Browser kommt nicht immer mit.</p>`,knoepfe:k})}

/* ---------- Landkarte ---------- */
const offen=i=>STUFEN[i].bonus?ST.frei>=STUFEN[i].ab:i<=ST.frei;
const SYM={mucki:()=>S.mucki('sitz'),fisch:()=>S.fisch('rein',0),eis:()=>S.schneemann('#d9364a')};
class Karte{
  constructor(w){this.w=w;this.groesse()}
  /* Hohe Schirme zeigen einen geschwungenen Weg, breite eine Reihe. Dazwischen (Klapphandys, kurze Schirme) stehen die Punkte im Raster, damit sich nichts überdeckt. */
  groesse(){const q=VW>VH,e=VW/innerWidth,H=[],L=this.mass==innerWidth+'x'+innerHeight?this.leiste:VH-(innerWidth>430?98:128)*e;this.eng=q&&VW<330&&L>=160;this.flach=q&&!this.eng;this.an=this.flach?[1,3,5]:[1,3,6];
    if(this.flach){const u=Math.min(128,L-25),y=Math.min(74,u-46);for(let i=0;i<8;i++)H.push([24+i*(VW-48)/7,y+(i%2?-3:3)]);this.an.forEach(i=>H.push([H[i][0]+(VW-48)/14,u]))}
    else if(!q&&VH>=470){for(let i=0;i<8;i++)H.push([VW/2+Math.sin(i*1.25+.5)*78,Math.min(VH-128,L-29)-i*(Math.min(VH-128,L-29)-94)/7]);this.an.forEach(i=>H.push([VW-H[i][0],H[i][1]-(i==3?8:0)]))}
    else{const x=[0,1,2,3].map(i=>30+i*(VW-60)/3),o=this.eng?60:Math.max(88,(ST.frei>=8?112:66)*e+20),u=Math.max(o+76,L-29),w=Math.min(8,(u-o-80)/8),y=(r,i)=>u-(u-o)*r/2+(r==1?0:(i%2?-w:w)*(r?-.5:.5)),P=[[0,0],[1,0],[2,0],[3,0],[3,2],[2,2],[1,2],[0,2],[0,1],[2,1],[1,1]];for(const[c,r]of P)H.push([x[c],y(r,c)])}
    this.o=H;if(ui.querySelector('.ort'))karteUI(this)}
  schritt(){}
  male(g){cover(g,'titel',VW,VH,VW>VH?.62:1);g.fillStyle='#0f163899';g.fillRect(0,0,VW,VH);
    for(let i=0;i<7;i++){const[a,b]=this.o[i],[c,d]=this.o[i+1];for(let k=1;k<9;k++)R(g,i<ST.frei?'#ffc94a':'#5b69a8',a+(c-a)*k/9-1,b+(d-b)*k/9-1,3,3)}
    this.an.forEach((s,j)=>{const[a,b]=this.o[s],[c,d]=this.o[8+j];for(let k=2;k<7;k++)R(g,offen(8+j)?'#8fe3ff':'#5b69a8',a+(c-a)*k/8-1,b+(d-b)*k/8-1,2,2)});
    this.o.forEach(([x,y],i)=>{const bo=STUFEN[i].bonus,an=offen(i),l=ST.lichter[i],f=bo?l!=null:i<ST.frei;if(i==this.w)ell(g,'#fff',x,y,17+(T%40<20?1:0));ell(g,'#1a1430',x,y,15);
      ell(g,!an?'#41486e':bo?'#2f7fae':f?'#ffc94a':'#d9364a',x,y,13);ell(g,!an?'#4f5785':bo?'#7fd0f2':f?'#ffe08a':'#ef5a6e',x-1,y-2,10);
      if(bo){if(an){const q=SYM[STUFEN[i].art]();blit(g,q,x-q.width/2,y-q.height/2-1)}else ptxt(g,'?',x+1,y-6,'#9aa5d0',2,'c')}else ptxt(g,i+1,x+1,y-6,an?f?'#6b3d00':'#fff':'#9aa5d0',2,'c');
      if(l!=null)for(let k=0;k<3;k++){R(g,'#1a1430',x-12+k*9,y+16,7,7);R(g,k<l?'#ffd76a':'#41486e',x-11+k*9,y+17,5,5)}if((ST.stern||{})[i]==2)ptxt(g,'★',x-12,y-19,'#ff5470',1,'c','#1a1430');if(ST.mucki[i]){R(g,'#1a1430',x+9,y-16,8,8);R(g,'#e8772e',x+10,y-15,6,6);R(g,'#fff',x+12,y-12,2,3)}});
    const[x,y]=this.o[this.w],fw=STUFEN[this.w];if(fw.held!='mucki')blit(g,hero(fw.held,T%60<8?'cheer':'idle',fw.art=='dach'?'fw':fw.art=='turm'?'mus':''),this.flach&&this.w<8?x-12:x+(x>VW/2?-42:16),this.flach&&this.w<8?y+24:y-20,x>VW/2?0:1);
    const q=VW>VH,tx=q?40:74;if(q)g.drawImage(S.stern(Math.min(8,ST.frei)),3,6,34,34);else g.drawImage(S.stern(Math.min(8,ST.frei)),6,4);ptxt(g,Math.min(8,ST.frei)+'/8 Zacken',tx,q?4:18,'#ffc94a',1,'l','#1a1430');ptxt(g,alleLichter()+'/'+ALLE_L+' Lichter',tx,q?16:32,'#fff',1,'l','#1a1430');ptxt(g,'Mucki '+muckis()+'/8',tx,q?28:46,'#ffb27a',1,'l','#1a1430');schnee(g,T,VW,VH,0,34)}
}
function karteUI(k){leer();const r=cv.getBoundingClientRect(),f=r.width/VW,fy=r.height/VH;const wrap=el('<div style="position:absolute;inset:0"></div>');
  k.o.forEach(([x,y],i)=>{const s=STUFEN[i],b=el(`<button class="ort" aria-label="${s.bonus?'Zusatzspiel':'Station '+(i+1)}: ${s.titel}"></button>`);b.style.left=r.left+x*f+'px';b.style.top=r.top+y*fy+'px';b.onclick=()=>{Ton.fx('klick');if(offen(i)){k.w=i;karteUI(k)}else wortInfo(s.bonus?`Öffnet sich nach Station ${s.ab}.`:'Zuerst die Station davor schaffen!')};wrap.append(b)});
  const s=STUFEN[k.w],i=el(`<div class="info"><div><h2>${s.bonus?'':k.w+1+'. '}${s.titel}</h2><p>${s.ort} · ${STUFE[SG()].n}</p></div><button class="btn klein">Spielen</button></div>`);i.prepend(POR(s.held));i.querySelector('button').onclick=()=>{Ton.fx('lat');starte(k.w)};wrap.append(i);
  function wortInfo(t){i.querySelector('p').textContent=t}
  const me=el('<button class="menue" aria-label="Menü"><i></i><i></i><i></i></button>');me.onclick=()=>{Ton.fx('klick');menue([['Weiterspielen',()=>karteUI(k)]],()=>karteUI(k),()=>karteUI(k),'Gilt ab der nächsten Station.')};wrap.append(me);
  if(ST.frei>=8){const e=el('<button class="btn klein skip ab">Zum Abschluss</button>');e.onclick=()=>finale();wrap.append(e)}
  zeige(wrap);
  // Einmal je Bildschirmgröße: wie weit reicht die Leiste beim längsten Titel hinauf? Danach rücken die Punkte darüber.
  const m=innerWidth+'x'+innerHeight;if(k.mass!=m){const h=i.querySelector('h2'),p=i.querySelector('p'),a=[h.textContent,p.textContent];let t=1e9;for(const[n,z]of STUFEN.entries()){h.textContent=(z.bonus?'':n+1+'. ')+z.titel;p.textContent=z.ort+' · '+STUFE[1].n;t=Math.min(t,i.getBoundingClientRect().top)}[h.textContent,p.textContent]=a;
    const ab=wrap.querySelector('.skip.ab');if(ab&&VW>VH)t=Math.min(t,ab.getBoundingClientRect().top);k.mass=m;k.leiste=(t-r.top)/fy;k.groesse()}}
function karte(w){const k=new Karte(clamp(w??ST.frei,0,w==null?7:STUFEN.length-1));setze(k);modus('full');k.groesse();Ton.spiel('deck');karteUI(k)}

/* ---------- Ablauf einer Station ---------- */
function starte(nr,direkt){const s=STUFEN[nr],A={keks:Keks,rohr:Rohr,lauf:Rennen,turm:Turm,mucki:MuckiDienst,fisch:Fischen,eis:Eis}[s.art]||Lauf;PT.length=0;leer();
  modus(s.art=='rohr'?'tap':'play',{a:s.a,b:s.b,sw:s.art=='heim',pad:{keks:'kreuz',lauf:'ab',turm:'breit',fisch:'breit',eis:'mitte'}[s.art]||'lr'});wachBleiben();const sz=new A(nr);sz.nr=nr;setze(sz);Ton.spiel(LIED[nr]);if(sz.cx===0&&sz.schritt&&sz.at)sz.cy=clamp(sz.p.y-VH*.55,-40,256-VH);
  const los2=()=>{leer();pause=false;los()};if(direkt)return los2();
  dialog(s.intro,()=>{pause=true;fenster({bild:POR(s.held),titel:s.titel,text:stufig(s.ziel)+(SG()==2?`<br><strong class="heikel">${s.schwer}</strong>`:''),extra:`<ul class="hilfe">${s.hilfe.map(([a,b])=>`<li><kbd>${a}</kbd><span>${b}</span></li>`).join('')}</ul>`,knoepfe:[['Los geht’s',los2]]})})}
function fertigStufe(nr,l,kekse){const s=STUFEN[nr],neu=!s.bonus&&nr>=ST.frei,alt=ST.frei;ST.lichter[nr]=Math.max(ST.lichter[nr]||0,l);ST.kekse+=kekse;ST.stern=ST.stern||{};ST.stern[nr]=Math.max(ST.stern[nr]||0,szene.sg??SG());if(!s.bonus)ST.frei=Math.max(ST.frei,nr+1);sichern();
  const auf=STUFEN.find(b=>b.bonus&&b.ab>alt&&b.ab<=ST.frei);
  dialog(s.outro,()=>{if(nr==7&&neu)return finale();pause=true;const c=mk(150,92),g=c.getContext('2d');if(s.bonus){g.imageSmoothingEnabled=false;const q=SYM[s.art]();g.drawImage(q,75-q.width*1.3,58-q.height*2.4,q.width*2.6,q.height*2.6)}else g.drawImage(S.stern(Math.min(8,ST.frei)),43,0);for(let i=0;i<3;i++)g.drawImage(i<l?S.lat():S.lat0(),50+i*18,70);c.style.width='225px';
    const tx=(szene.sg==2?'Auf Schwer geschafft! ':'')+(l>=3?'Alle 3 Lichter brennen. Perfekt!':`${l} von 3 Lichtern. Beim nächsten Mal findest du alle!`),mu=s.bonus?'':ST.mucki[nr]?' Und Mucki hast du auch entdeckt.':' Mucki hat sich noch wo versteckt …';
    fenster({bild:c,titel:neu?`Zacke ${nr+1} von 8 gefunden!`:s.bonus?'Zusatzspiel geschafft!':'Wieder geschafft!',text:tx+mu,extra:`<p class="kuchen">${KUCHEN[Math.random()*KUCHEN.length|0]}</p>`+(auf?`<p class="kuchen"><strong>Neu auf der Karte: ${auf.titel}</strong></p>`:''),knoepfe:[['Weiter',()=>karte(auf?STUFEN.indexOf(auf):s.bonus?Math.min(ST.frei,7):null)],['Nochmal',()=>starte(nr,true),1]]})})}

/* ---------- Finale ---------- */
class Ende{
  constructor(){this.t=0;this.voll=alleLichter()>=ALLE_L}
  schritt(){this.t++;pSchritt();if(this.t==150){Ton.fx('sieg');puff(this.tx,this.ty,'#ffc94a',60,3.5)}if(this.t==200)this.brief();if(this.t>200&&this.t%(this.voll?34:70)==0){const x=20+Math.random()*(VW-40),y=VH*(.06+Math.random()*.3);for(const c of[['#ffc94a','#fff'],['#ff5470','#ffc94a'],['#8fe3ff','#fff'],['#a8d98a','#ffc94a']][Math.random()*4|0])puff(x,y,c,20,2.4)}}
  /* Aufstellung am Schluss: vier beschriftete Gruppen */
  plan(){const quer=VW>VH,x0=quer?Math.round(VW*.49):2,b=VW-x0-2,namen=b>=226,rh=namen?60:48,y2=VH-rh-1,w=Math.round(b*.66);return{quer,x0,b,namen,y1:y2-rh-6,y2,w,xr:x0+w+4,wr:b-w-4}}
  brief(){const m=muckis(),l=alleLichter(),meister=this.voll&&m>=8,a=ABSCHLUSS,[h1,h2]=a.titel.split(/, (?=l)/),lieb=a.lieb.split(/ (?=sehr, )/);
    const e=el(`<div class="brief"><div class="innen"><div class="kopf"></div><h1 aria-label="${a.titel}"></h1><p>${a.text}</p><div class="lieb" role="img" aria-label="${a.lieb}"></div><p class="von"><strong>${a.absender}</strong><br>${a.mit}</p><div class="punkte"></div><button class="btn arc" aria-label="Zur Karte"></button></div></div>`),q=k=>e.querySelector(k);
    q('.kopf').append(pixel([0,1,2,3,4,5,6,7].every(i=>(ST.stern||{})[i]==2)?'★ Profi-Familie ★':meister?'★ Weihnachtsmeister ★':'★ Stern gerettet ★','#8fe3ff'));q('h1').append(pixel(h1+',','#ffc94a','#a3203a'),pixel(h2,'#ffc94a','#a3203a'));
    q('.lieb').append(pixel('♥ '+lieb[0],'#ff8fa3'),pixel((lieb[1]||'')+' ♥','#ff8fa3'));
    for(const[n,v,z]of[['Zacken',Math.min(8,ST.frei),8],['Lichter',l,ALLE_L],['Mucki',m,8]]){const d=el('<div></div>');d.append(pixel(n,'#9fb0e6'),pixel(v+'/'+z,v>=z?'#ffc94a':'#fff'));q('.punkte').append(d)}
    q('.btn').append(pixel('▶ Zur Karte','#4a2a00'));q('.btn').onclick=()=>karte();this.e=e;zeige(e);this.groesse()}
  /* Der Brief darf die Figuren nie verdecken */
  groesse(){if(!this.e||!this.e.isConnected)return;const r=cv.getBoundingClientRect(),p=this.plan();this.e.style.maxHeight=p.quer?'':Math.floor(r.top+(p.y1-9)/VH*r.height-this.e.offsetTop)+'px'}
  male(g){const p=this.plan(),quer=p.quer,i=BILD.ende;let k=1,ox=(VW-320)/2,oy=Math.min(74,p.y1-262);if(quer){k=2.1;ox=Math.min(0,VW*.74-159*k);oy=34-236*k}
    R(g,'#0d0a2e',0,0,VW,VH);if(i)g.drawImage(i,Math.round(ox),Math.round(oy),320*k,573*k);this.tx=ox+159*k;this.ty=oy+232*k;
    if(quer){R(g,'#8fa3d8',0,p.y1+20,VW,VH);R(g,'#c5d3f5',0,p.y1+20,VW,3)}
    const q=clamp(this.t/150,0,1),e=1-(1-q)**3,sx=-30+(this.tx+30)*e,sy=VH*.75+(this.ty-VH*.75)*e-Math.sin(q*Math.PI)*70,gr=quer?64:52;licht(g,sx,sy,34+Math.sin(this.t*.06)*3,.3);if(q<1&&this.t%2==0)puff(sx,sy,'#ffd76a',1,.6);
    g.save();g.translate(Math.round(sx),Math.round(sy));g.rotate((1-q)*7);g.drawImage(S.stern(8),-gr/2,-gr/2,gr,gr);g.restore();
    const da=this.t>150,gruppe=(x,y,w,titel,farbe,wer)=>{const br=wer.map(([a,n])=>p.namen?n.length*6-1:26),luft=(w-br.reduce((a,b)=>a+b,0))/wer.length;let cx=x;wer.forEach(([a,n,o],i)=>{const m=cx+luft/2+br[i]/2,h=da?-Math.abs(Math.sin(this.t*.09+(m+y)*.05))*6:0;cx+=br[i]+luft;
        g.fillStyle='#2a3a7a60';g.fillRect(Math.round(m-8),y+33,16,2);
        if(a=='mucki')blit(g,S.mucki(da&&(this.t>>4)%2?'geh0':'sitz'),Math.round(m-13),y+13);else if(a=='schlange')blit(g,S.schlange(),Math.round(m-12),y+19+(da?Math.round(h/3):0));else blit(g,a=='wichtel'?wichtel('froh'):hero(a,da&&(this.t/30+i|0)%3?'cheer':'idle',o||''),Math.round(m-13),Math.round(y+1+(a=='wichtel'?h/3+1:h)));
        if(p.namen)ptxt(g,n,m,y+38,i%2?'#ffe9a8':'#fff',1,'c','#1a1430')});
      const ty=y+(p.namen?47:36);R(g,'#1a1430',x,ty,w,12);R(g,farbe,x+1,ty+1,w-2,10);ptxt(g,titel,x+w/2,ty+3,'#fff',1,'c','#1a1430')};
    gruppe(p.x0,p.y1,p.w,'Familie Adam','#b3263e',[['harald','Harry','xm'],['tina','Tina','xm'],['jonas','Joni','xm'],['julian','Juli','xm']]);
    gruppe(p.xr,p.y1,p.wr,p.wr<74?'Oma+Mucki':'Schwauna-Oma','#c4621c',[['oma','Oma','xm'],['mucki','Mucki']]);
    gruppe(p.x0,p.y2,p.w,'Familie Pöll','#1f7a56',[['roland','Roland'],['daniela','Daniela'],['emil','Emil'],['marlena','Marlena']]);
    gruppe(p.xr,p.y2,p.wr,'Auch dabei','#4a57a8',[['wichtel','Wichtel'],['schlange','Sissi']]);
    schnee(g,T,VW,VH,0,60);pMale(g,0,0)}
}
/* Pixelschrift des Spiels als Bild für Fenster */
function pixel(t,farbe,schatten){const n=t.length*6,c=mk(n*4,(schatten?10:9)*4+4),g=c.getContext('2d');ptxt(g,t,0,8,farbe,4,'l',schatten);c.className='px';c.style.setProperty('--n',n);c.setAttribute('aria-hidden','true');return c}
function finale(){leer();PT.length=0;setze(new Ende());modus('full');Ton.spiel('stille')}

window.SPIEL={get szene(){return szene},starte,karte,finale,titel,fertigStufe,K,H,takt(n){for(let i=0;i<n;i++)schritt()},get pause(){return pause},set pause(v){pause=v},leer};
ladeBilder().then(()=>{groesse();titel();requestAnimationFrame(bild)});
