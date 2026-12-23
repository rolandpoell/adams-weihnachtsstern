'use strict';
/* Testmodus: Adresse mit ?test öffnen. Das Spiel spielt sich selbst, alle Stationen sind offen, der echte Spielstand bleibt unberührt. */
if(TEST)(()=>{
  let auto=1,alle=null,plan=null,warte=0;const REIHE=[0,1,8,2,3,9,4,5,6,10,7],TE=[1,3,8];
  const drueck=o=>{for(const k of'lrudab')druck(k,o[k]?1:0)};
  const guete=f=>{let h=0,l=0,lo=0,bu=0,v=null;for(let x=0;x<8;x++){let t=14;for(let y=0;y<14;y++)if(f[y][x]>=0){t=y;break}for(let y=t;y<14;y++)if(f[y][x]<0)lo++;h+=14-t;if(v!=null)bu+=Math.abs(v-t);v=t}for(const r of f)if(r.every(c=>c>=0))l++;return h*.5+lo*4+bu*.4-l*6};
  function keks(L){if(L.ende||L.blitz.length){plan=null;return drueck({})}
    if(!plan||plan.z0!==L.nx){const s=[L.z,L.x,L.y];let be=null,an=Ton.an;Ton.an=false;for(let d=0;d<4;d++){for(let x=-2;x<8;x++){if(!L.passt(x,L.y,L.z))continue;let y=L.y;while(L.passt(x,y+1,L.z))y++;const f=L.f.map(r=>[...r]);L.z.forEach(([a,b])=>{if(y+b>=0)f[y+b][x+a]=1});const g=guete(f);if(!be||g<be.g)be={g,d,x}}L.dreh()}[L.z,L.x,L.y]=s;Ton.an=an;plan={...be,z0:L.nx,n:0}}
    if(++plan.n%6)return drueck({});if(plan.d>0){plan.d--;drueck({a:1})}else if(L.x<plan.x&&plan.n<150)drueck({r:1});else if(L.x>plan.x&&plan.n<150)drueck({l:1});else{drueck({b:1});plan=null}}
  function eis(L){if(L.ende||L.sturz||L.qu.length||L.t!=1&&!L.start)return;const b=(x,y)=>x<0||y<0||x>=L.n||y>=L.m||L.stein.some(a=>a[0]==x&&a[1]==y)||L.spur.slice(0,L.s.length).some(a=>a[0]==x&&a[1]==y),D=[['r',1,0],['l',-1,0],['d',0,1],['u',0,-1]];
    const raum=(x,y)=>{const s=new Set([x+','+y]),q=[[x,y]];while(q.length&&s.size<70){const[a,c]=q.pop();for(const[,dx,dy]of D){const k=(a+dx)+','+(c+dy);if(!s.has(k)&&!b(a+dx,c+dy)){s.add(k);q.push([a+dx,c+dy])}}}return s.size};
    const q=[[...L.k,null]],s=new Set([L.k+'']);let w=null;while(q.length){const[x,y,e]=q.shift();if(x==L.z[0]&&y==L.z[1]){w=e;break}for(const[k,dx,dy]of D){if(!e&&dx==-L.d[0]&&dy==-L.d[1])continue;const u=x+dx,v=y+dy;if(s.has(u+','+v)||b(u,v))continue;s.add(u+','+v);q.push([u,v,e||k])}}
    const m=D.filter(([,dx,dy])=>!(dx==-L.d[0]&&dy==-L.d[1])&&!b(L.k[0]+dx,L.k[1]+dy)).map(([k,dx,dy])=>[k,raum(L.k[0]+dx,L.k[1]+dy)]).sort((a,b)=>b[1]-a[1]);if(!w||(m.find(a=>a[0]==w)||[0,0])[1]<L.s.length+3)w=m[0]&&m[0][0];if(w)H[w]=1}
  function fisch(L){const h=L.h;let z=null;if(L.ph=='auf')z=L.f.filter(f=>!f.da&&FISCHE[f.a][1]&&f.y<h.y-4&&f.y>h.y-150).map(f=>({f,k:Math.abs(f.x-h.x)*1.4+(h.y-f.y)-FISCHE[f.a][1]*22})).sort((a,b)=>a.k-b.k).map(a=>a.f)[0];if(L.lt&&(L.ph=='ab'||Math.abs(L.lt.y-h.y)<120))z=L.lt;const d=z?z.x-h.x:0;drueck({l:d<-5,r:d>5})}
  function muckiD(L){const f=L.f.slice().sort((a,b)=>b.y-a.y)[0],m=L.m,leck=L.hunger>65,wol=L.fad>65;let z=f?f.x:leck||wol?m.x:m.x+m.d*20;const d=z-L.px,wurf=!L.cd&&Math.abs(m.x-L.px)<16;drueck({l:d<-4,r:d>4,a:wurf&&leck,b:wurf&&!leck&&wol})}
  function rennen(L){const o=L.o.find(o=>o.x+o.w>L.x),d=o?o.x-L.x:999,k=L.k.filter(k=>(k.lat||k.mucki)&&k.x>L.x).sort((a,b)=>a.x-b.x)[0],dk=k?k.x-L.x:999,ast=o&&o.a=='ast'&&d<45;drueck({a:(!ast&&o&&o.a!='ast'&&d<48)||dk<42||L.y>0&&L.vy>0,b:ast})}
  function rohr(L){if(L.fluss)return;if(!L.mf){const[x,y]=L.muo();L.tipp(x+10,y+10)}if(T%16)return;for(let y=0;y<L.m;y++)for(let x=0;x<L.n;x++)if(L.z[y][x]!=L.loes[y][x])return L.drehe(x,y)}
  window.AUTO=L=>{if(!L||!L.spiel)return;L.geist=auto&&(L instanceof Lauf||L instanceof Turm||L instanceof Fischen||L instanceof Rennen);if(!auto)return;
    if(L instanceof Keks){keks(L);if(L.mz&&L.mx)L.tipp(L.mx+5,VH-20)}else if(L instanceof Eis)eis(L);else if(L instanceof Fischen)fisch(L);else if(L instanceof MuckiDienst)muckiD(L);else if(L instanceof Rennen)rennen(L);else if(L instanceof Rohr)rohr(L)};
  const bar=el('<div id="test"><button></button><button></button><button>Geschafft ✓</button><button></button></div>'),[a,t,g,b]=bar.children;document.body.append(bar);
  const zeig=()=>{a.textContent=auto?'Auto an':'Auto aus';a.classList.toggle('an',!!auto);t.textContent='×'+TEMPO;b.textContent=alle?'Stopp':'Alle spielen';b.classList.toggle('an',!!alle)};
  a.onclick=()=>{auto=auto?0:1;los();zeig()};t.onclick=()=>{TEMPO=TE[(TE.indexOf(TEMPO)+1)%3];zeig()};
  g.onclick=()=>{const L=szene;if(L&&L.spiel&&!L.weg&&(!pause||!ui.children.length)){L.weg=1;L.ende=-1;fertigStufe(L.nr,3,10)}};
  b.onclick=()=>{if(alle)alle=null;else{alle=[...REIHE];auto=1;leer();starte(alle.shift())}zeig()};zeig();
  // „Alle abspielen“ klickt Gespräche und Fenster selbst weiter
  setInterval(()=>{bar.classList.toggle('karte-an',szene instanceof Karte);bar.classList.toggle('ende',szene instanceof Ende);if(!alle)return;const e=ui.firstElementChild;if(szene instanceof Karte){if(alle.length)starte(alle.shift());else{alle=null;zeig();finale()}return}if(!e){warte=0;return}if(++warte<(TEMPO>1?2:7))return;warte=0;if(e.weiter){e.weiter();if(e.isConnected&&e.weiter&&TEMPO>1)e.weiter()}else{const k=e.querySelector('.karte .btn');if(k)k.click()}},300);
})();
