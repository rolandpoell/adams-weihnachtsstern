'use strict';
/* ---------- Schwauna-Omas Keksblech (Klötzchen stapeln) ---------- */
const FORM=[[[0,1],[1,1],[2,1],[3,1]],[[0,0],[1,0],[0,1],[1,1]],[[1,0],[0,1],[1,1],[2,1]],[[0,0],[0,1],[1,1],[2,1]],[[2,0],[0,1],[1,1],[2,1]],[[1,0],[2,0],[0,1],[1,1]],[[0,0],[1,0],[1,1],[2,1]]];
const KFARB=[['#f2d08a','#d9a552'],['#b9713c','#8a4c22'],['#ff8fa6','#d9566f'],['#a8d98a','#6fa855'],['#8fc7ff','#5590cc'],['#fff1d6','#dcc39a'],['#c79ae8','#9464ba']];
const stueck=(f,s)=>spr('st'+f+'_'+s,s,s,g=>{const[a,b]=KFARB[f];R(g,b,0,0,s,s);R(g,a,1,1,s-2,s-3);R(g,'#ffffff80',2,2,s-5,1);const m=s>>1;
  if(f%3==0){ell(g,'#d9364a',m,m,1+(s>12),1+(s>12))}else if(f%3==1){R(g,'#fff',m-2,m-1,2,2);R(g,'#ffe08a',m+1,m+1,2,2)}else{R(g,b,m-2,m-2,1,4);R(g,b,m+1,m-2,1,4)}},false);
const POR2=(()=>{const c={};return w=>BILD.leute?c[w]||(c[w]=POR(w)):POR(w)})();
class Keks{
  tipp(x,y){if(this.mz&&x>this.mx-6&&x<this.mx+32&&y>VH-50){this.mz=0;this.mf=1;this.sag(muckiDa(this.nr));return 1}}
  constructor(nr){this.nr=nr;this.s=STUFEN[nr];this.spiel=true;this.sg=SG();this.soll=je(4,6,8);this.f=Array.from({length:14},()=>Array(8).fill(-1));if(this.sg==2)for(const[r,l]of[[12,5],[13,2]])for(let i=0;i<8;i++)if(i!=l&&i!=l+1)this.f[r][i]=(i*3+r)%7;this.reihen=0;this.chaos=0;this.sack=[];this.nx=this.zieh();this.neu();this.blitz=[];this.sp='Los geht’s!';this.spT=120;this.rep=0}
  zieh(){if(!this.sack.length)this.sack=[0,1,2,3,4,5,6].sort(()=>Math.random()-.5);return this.sack.pop()}
  neu(){this.k=this.nx;this.nx=this.zieh();this.z=FORM[this.k].map(a=>[...a]);this.x=this.k==1?3:2;this.y=this.k==0?-1:0;this.t=0;this.sperr=1;
    if(!this.passt(this.x,this.y,this.z)){this.chaos++;if(this.sg==2&&this.chaos>1)return scheitern(this,`Das Blech ist übergegangen. ${this.reihen} von ${this.soll} Reihen waren schon fertig.`);this.f.splice(6,8);while(this.f.length<14)this.f.unshift(Array(8).fill(-1));for(let r=0;r<14;r++)if(r<6)this.f[r].fill(-1);this.sag(this.sg==2?'Hoppla! Aber nur einmal!':'Hoppla! Ich räum auf.');Ton.fx('bumm')}}
  sag(t){this.sp=t;this.spT=140}
  passt(x,y,z){return z.every(([a,b])=>x+a>=0&&x+a<8&&y+b<14&&(y+b<0||this.f[y+b][x+a]<0))}
  dreh(){if(this.k==1)return;const n=this.k==0?4:3,z=this.z.map(([a,b])=>[n-1-b,a]);for(const[d,e]of[[0,0],[-1,0],[1,0],[0,-1],[-2,0],[2,0]])if(this.passt(this.x+d,this.y+e,z)){this.x+=d;this.y+=e;this.z=z;Ton.fx('dreh');return}}
  fest(){for(const[a,b]of this.z)if(this.y+b>=0)this.f[this.y+b][this.x+a]=this.k;Ton.fx('zu');const v=[];this.f.forEach((r,i)=>r.every(c=>c>=0)&&v.push(i));
    if(v.length){this.blitz=v;this.bt=22;Ton.fx('reihe');this.sag(v.length>1?['Zwei! Dafür gibts Schnitzel!','Drei! Extra Kuchen!','Vier! Supperl für alle!'][v.length-2]:['Fein!','Brav schlichten!','Nimm dir einen Kuchen mit!','Magst ein Schnitzel?','Wie bei der Tischlerei!'][this.reihen%5])}else this.neu()}
  schritt(){pSchritt();if(this.spT)this.spT--;if(!this.mf)this.mz=T%1100>500&&T%1100<900;else this.mz=0;
    if(this.ende){if(++this.ende>80){this.ende=-1;fertigStufe(this.nr,Math.max(1,3-this.chaos),this.reihen*5)}return}
    if(this.blitz.length){if(--this.bt<=0){for(const i of this.blitz){this.f.splice(i,1);this.f.unshift(Array(8).fill(-1))}this.reihen+=this.blitz.length;this.blitz=[];if(this.reihen>=this.soll){this.ende=1;Ton.spiel('');Ton.fx('sieg')}else this.neu()}return}
    const ax=K.r-K.l;if(H.l||H.r){this.rep=0;this.rueck(H.r?1:-1)}else if(ax){if(++this.rep>11&&this.rep%4==0)this.rueck(ax)}
    if(H.a||H.u)this.dreh();if(!K.d)this.sperr=0;
    if(H.b){while(this.passt(this.x,this.y+1,this.z))this.y++;this.fest();return}
    const tempo=K.d&&!this.sperr?3:[64,46,30][this.sg]-this.reihen*[2,3,2][this.sg];if(++this.t>=tempo){this.t=0;if(this.passt(this.x,this.y+1,this.z))this.y++;else this.fest()}}
  rueck(d){if(this.passt(this.x+d,this.y,this.z)){this.x+=d;Ton.fx('klick')}}
  male(g){const s=Math.min(16,Math.floor((VH-14)/14)),w=8*s,h=14*s,x0=Math.max(6,Math.round((VW-w-84)/2)),y0=Math.round((VH-h)/2);cover(g,'keks',VW,VH,.5);
    R(g,'#1a1430',x0-5,y0-5,w+10,h+10);R(g,'#aab6d4',x0-3,y0-3,w+6,h+6);R(g,'#2b2440',x0,y0,w,h);for(let i=1;i<8;i++)R(g,'#352d4e',x0+i*s,y0,1,h);for(let i=1;i<14;i++)R(g,'#352d4e',x0,y0+i*s,w,1);
    this.f.forEach((r,j)=>r.forEach((c,i)=>{if(c>=0)g.drawImage(stueck(c,s),x0+i*s,y0+j*s);if(this.blitz.includes(j)&&this.bt%6<3)R(g,'#fff',x0+i*s,y0+j*s,s,s)}));
    if(!this.blitz.length&&!this.ende){let y=this.y;while(this.passt(this.x,y+1,this.z))y++;g.globalAlpha=.28;for(const[a,b]of this.z)if(y+b>=0)g.drawImage(stueck(this.k,s),x0+(this.x+a)*s,y0+(y+b)*s);g.globalAlpha=1;for(const[a,b]of this.z)if(this.y+b>=0)g.drawImage(stueck(this.k,s),x0+(this.x+a)*s,y0+(this.y+b)*s)}
    const px=x0+w+12,q=11;R(g,'#1a1430d0',px,y0+30,66,50);ptxt(g,'Nächstes',px+33,y0+37,'#ffe3b0',1,'c');for(const[a,b]of FORM[this.nx])g.drawImage(stueck(this.nx,q),px+14+a*q-(this.nx==0?3:0),y0+51+b*q);
    R(g,'#1a1430d0',px,y0+86,66,34);ptxt(g,'Reihen',px+33,y0+92,'#ffe3b0',1,'c');ptxt(g,this.reihen+'/'+this.soll,px+33,y0+105,'#ffc94a',1,'c');
    if(this.mz){const x=this.mx=Math.min(VW-28,px+50),y=VH-30;blit(g,S.mucki('sitz'),x,y)}const o=POR2('oma');g.drawImage(o,px+4,VH-52+(this.spT&&T%12<6?-1:0),52,52);if(this.spT)px+134<VW?this.blase(g,px+101,VH-68):this.blase(g,px+33,VH-60);pMale(g,0,0)}
  blase(g,x,y){const w=this.sp.split(' '),z=[''];for(const a of w){if((z[z.length-1]+a).length>10)z.push('');z[z.length-1]+=a+' '}const h=z.length*10+4;R(g,'#1a1430',x-34,y-h-1,68,h+2);R(g,'#fff',x-33,y-h,66,h);z.forEach((t,i)=>ptxt(g,t.trim(),x,y-h+4+i*10,'#1a1430',1,'c'))}
}

/* ---------- Rohr-Rätsel ---------- */
const DR=[[0,-1,1,4],[1,0,2,8],[0,1,4,1],[-1,0,8,2]];
class Rohr{
  constructor(nr){this.nr=nr;this.spiel=true;this.sg=SG();this.limit=je(90,60,45);this.runde=0;this.licht=0;this.neu();this.cur=null}
  muo(){const{s,x0,y0}=this.mass();return VH>VW?[VW-40,VH-30]:[Math.min(VW-34,x0+s*this.n+26),VH-26]}
  neu(){[this.n,this.m]=[[[3,3],[4,4],[4,5]],[[4,4],[5,5],[5,6]],[[5,5],[5,6],[6,6]]][this.sg][this.runde];const{n,m}=this;this.zeit=0;this.fluss=0;let weg;const lang=n+m+(this.runde?1:0);
    for(let v=0;v<400;v++){weg=[[0,0]];const seen=new Set(['0,0']);while(1){const[x,y]=weg[weg.length-1];if(x==n-1&&y==m-1)break;const o=DR.map(([a,b])=>[x+a,y+b]).filter(([a,b])=>a>=0&&b>=0&&a<n&&b<m&&!seen.has(a+','+b));if(!o.length)break;const q=o[Math.random()*o.length|0];weg.push(q);seen.add(q+'')}const e=weg[weg.length-1];if(e[0]==n-1&&e[1]==m-1&&weg.length>=lang&&weg.length<=lang+7)break;weg=null}
    if(!weg){weg=[];for(let x=0;x<n;x++)weg.push([x,0]);for(let y=1;y<m;y++)weg.push([n-1,y])}
    this.z=Array.from({length:m},()=>Array.from({length:n},()=>[5,3,3,10,7][Math.random()*5|0]));
    weg.forEach(([x,y],i)=>{let k=0;const v=i?weg[i-1]:[-1,0],q=i<weg.length-1?weg[i+1]:[n,m-1];for(const[a,b]of[v,q])for(const[dx,dy,bit]of DR)if(x+dx==a&&y+dy==b)k|=bit;this.z[y][x]=k});
    this.loes=this.z.map(r=>[...r]);do{for(const r of this.z)for(let i=0;i<n;i++)for(let k=Math.random()*4|0;k--;)r[i]=this.dr(r[i])}while(this.pruef());this.w=this.z.map(r=>r.map(()=>0));this.nass=this.netz()}
  dr(b){return((b<<1)|(b>>3))&15}
  netz(){const s=new Set();if(!(this.z[0][0]&8))return s;const q=[[0,0]];s.add('0,0');while(q.length){const[x,y]=q.shift();for(const[a,b,o,i]of DR){const u=x+a,v=y+b;if(this.z[y][x]&o&&this.z[v]&&this.z[v][u]&i&&!s.has(u+','+v)){s.add(u+','+v);q.push([u,v])}}}return s}
  pruef(){const e=(this.n-1)+','+(this.m-1);return this.netz().has(e)&&!!(this.z[this.m-1][this.n-1]&2)}
  mass(){const s=Math.floor(Math.min((VW-44)/this.n,(VH-96)/this.m,46));return{s,x0:Math.round((VW-s*this.n)/2),y0:Math.round((VH-s*this.m)/2)+8}}
  tipp(px,py){const[mx,my]=this.muo();if(!this.mf&&px>mx-8&&px<mx+34&&py>my-10){this.mf=100;this.mw=muckiDa(this.nr);return 1}if(this.fluss)return;const{s,x0,y0}=this.mass(),x=Math.floor((px-x0)/s),y=Math.floor((py-y0)/s);if(x<0||y<0||x>=this.n||y>=this.m)return;this.drehe(x,y)}
  drehe(x,y){this.z[y][x]=this.dr(this.z[y][x]);this.w[y][x]=8;Ton.fx('dreh');this.nass=this.netz();if(this.pruef()){this.fluss=1;Ton.fx('sieg');if(this.zeit<this.limit*60)this.licht++}}
  schritt(){pSchritt();if(this.ende)return;if(!this.fluss){this.zeit++;if(this.sg==2&&this.zeit>=5400)return scheitern(this,`Das Rohr ist geplatzt. ${this.runde} von 3 Leitungen waren schon dicht.`)}for(const r of this.w)for(let i=0;i<r.length;i++)if(r[i])r[i]--;
    if(!this.fluss&&(H.l||H.r||H.u||H.d||H.a)){if(!this.cur)this.cur=[0,0];else{this.cur[0]=clamp(this.cur[0]+H.r-H.l,0,this.n-1);this.cur[1]=clamp(this.cur[1]+H.d-H.u,0,this.m-1);if(H.a)this.drehe(...this.cur)}}
    if(this.fluss&&++this.fluss>95){if(this.runde>=2){this.ende=1;fertigStufe(this.nr,this.licht,20)}else{this.runde++;this.neu()}}}
  male(g){cover(g,'rohr',VW,VH,.6);g.fillStyle='#0b1c2455';g.fillRect(0,0,VW,VH);const{s,x0,y0}=this.mass(),d=Math.max(7,s*.26|0);
    ptxt(g,'Leitung '+(this.runde+1)+'/3',VW/2-10,14,'#ffc94a',2,'c','#1a1430');const sec=Math.max(0,this.limit-(this.zeit/60|0));ptxt(g,sec?'Licht noch '+sec+' s':this.sg==2?'Rohr hält noch '+Math.max(0,90-(this.zeit/60|0))+' s!':'Lass dir ruhig Zeit',VW/2,36,sec>15||!sec&&this.sg<2?'#d5f2ea':'#ff9fb0',1,'c','#1a1430');
    const f=this.fluss?['#fff','#cfeee4']:['#7fe0c4','#48b096'];
    const rohr=(x,y,b,on,w)=>{const c=s/2;g.save();g.translate(x+c,y+c);if(w)g.rotate(-w/8*Math.PI/2);for(const[q,e]of[['#0c1a22',d+4],['#8793a8',d],['#c9d3e4',d-4],[on?f[0]:'#3d4a5e',d-6]]){g.fillStyle=q;const h=e/2;if(b&1)g.fillRect(-h,-c+1,e,c+h-1);if(b&4)g.fillRect(-h,-h,e,c+h-1);if(b&8)g.fillRect(-c+1,-h,c+h-1,e);if(b&2)g.fillRect(-h,-h,c+h-1,e)}g.restore()};
    R(g,'#1a1430',x0-4,y0-4,s*this.n+8,s*this.m+8);
    for(let y=0;y<this.m;y++)for(let x=0;x<this.n;x++){R(g,(x+y)%2?'#24485a':'#2a5163',x0+x*s,y0+y*s,s,s)}
    rohr(x0-s,y0,10,1,0);rohr(x0+s*this.n,y0+s*(this.m-1),10,this.fluss>1,0);
    for(let y=0;y<this.m;y++)for(let x=0;x<this.n;x++)rohr(x0+x*s,y0+y*s,this.z[y][x],this.nass.has(x+','+y),this.w[y][x]);
    if(this.cur){g.strokeStyle='#ffc94a';g.lineWidth=2;g.strokeRect(x0+this.cur[0]*s+1,y0+this.cur[1]*s+1,s-2,s-2)}
    const hy=VH-40;if(VH>VW){blit(g,hero('harald',this.fluss?'cheer':'idle'),24,hy);ptxt(g,this.fluss?'Passt perfekt!':'Tippen zum Drehen',58,hy+14,'#fff',1,'l','#1a1430');blit(g,hero(this.runde%2?'emil':'tina','idle'),-40,hy)}else blit(g,hero('harald',this.fluss?'cheer':'idle'),Math.max(4,x0-78),hy);
    if(this.fluss&&T%5==0)puff(x0+s*this.n+4,y0+s*(this.m-.5),'#fff',5,2);pMale(g,0,0);
    for(let i=0;i<3;i++)g.drawImage(i<this.licht?S.lat():S.lat0(),6+i*15,VW>VH?6:50);const[mx,my]=this.muo();blit(g,S.mucki(this.mf?'sitz':'schlaf'),mx,my);if(this.mf>1){this.mf--;sprechblase(g,this.mw,mx+10,my-4)}}
}

/* ---------- Harrys 20-km-Lauf ---------- */
const KM=560;
class Rennen{
  constructor(nr){this.nr=nr;this.sg=SG();this.fl=je(.85,1,1.2);this.spiel=true;this.x=0;this.y=0;this.vy=0;this.v=2.35;this.herz=3;this.gr=1;this.inv=0;this.lat=0;this.kekse=0;this.cpKm=0;this.o=[];this.k=[];const q=rnd(4711);
    let x=420,vor='';while(x<KM*19.4){const km=x/KM;let a=['schnee','holz','ast','schnee','eis'][q()*5|0];if(km<1.6)a=km<.95?'schnee':'ast';if(a==vor&&q()<.5)a='holz';vor=a;this.o.push({a,x,w:{schnee:20,holz:26,ast:22,eis:34}[a]});if(a!='ast')for(let i=0;i<3;i++)this.k.push({x:x-8+i*18,y:a=='holz'?56:50});else for(let i=0;i<3;i++)this.k.push({x:x-4+i*16,y:8});x+=[250,190,175][this.sg]+q()*[150,130,110][this.sg]+km*2}
    for(const km of[5.25,10.6,15.4]){const lx=km*KM;this.o=this.o.filter(o=>Math.abs(o.x-lx)>110);this.k.push({x:lx,y:58,lat:1})}const m=this.o.find(o=>o.a=='schnee'&&o.x>KM*7.3);this.k=this.k.filter(k=>Math.abs(k.x-m.x-10)>30);this.k.push({x:m.x+10,y:56,mucki:1})}
  schritt(){pSchritt();if(this.ende){if(++this.ende>100){this.ende=-1;fertigStufe(this.nr,this.lat,this.kekse)}this.boden();return}
    const km=this.x/KM;this.v+=((this.brems?1.2:(2.35+km*.035)*this.fl)-this.v)*.05;if(this.brems)this.brems--;this.x+=this.v;const rk=Math.floor(this.x/KM);if(rk!=this.rk){this.rk=rk;const t={2:'Noch 18? Ein Klacks!',4:'Wer braucht schon ein Auto?',7:'Mucki? Was machst du da?',13:'Schnitzel wartet im Ziel!',16:'Meine Uhr sagt: Bravo!',18:'Ich riech schon die Suppe!'}[rk];if(t){this.sp=t;this.spT=130}}if(this.spT)this.spT--;
    this.duck=(K.b||K.d)&&this.y<=0;if(H.a)this.puf=8;else if(this.puf)this.puf--;if(this.puf&&this.y<=0){this.vy=6.3;this.y=.1;this.puf=0;Ton.fx('sprung')}this.boden();if(this.inv)this.inv--;
    const c=Math.floor(km/5)*5;if(c>this.cpKm&&c<20){this.cpKm=c;wort(c+' km! '+['','Weiter so!','Halbzeit!','Endspurt!'][c/5],this.x+90,this.bo-100,'#ffc94a');Ton.fx('reihe');if(this.sg<2||c==10)this.herz=this.sg?Math.min(3,this.herz+1):3;if(!this.gr&&(this.sg<2||c==10)){this.gr=1;Ton.fx('gross')}}
    const h=this.duck?12:this.gr?22:15;for(const o of this.o){if(this.inv||this.geist||o.x>this.x+20||o.x+o.w<this.x-4)continue;const hit=o.a=='ast'?this.y+h>16&&this.y<48:o.a=='eis'?this.y<2:this.y<(o.a=='holz'?18:12);if(hit&&this.x+9>o.x+3&&this.x+1<o.x+o.w-3){this.inv=[140,90,75][this.sg];this.brems=30;brumm();if(this.gr){this.gr=0;Ton.fx('klein');wort('Huch, klein!',this.x+20,this.bo-50,'#d9364a')}else{this.herz--;Ton.fx('aua')}if(this.herz<=0&&this.sg==2)scheitern(this,`Harry ist die Luft ausgegangen, nach ${Math.floor(km)} von 20 km.`);else if(this.herz<=0){this.herz=3;this.gr=1;this.x=Math.max(0,this.cpKm*KM-60);this.v=1;for(const q of this.o)if(q.x>this.x&&q.x<this.x+260)q.x=-999;wort('Kurz verschnaufen!',this.x+80,this.bo-90,'#ffc94a')}}}
    for(let i=this.k.length;i--;){const k=this.k[i];if(Math.abs(k.x-this.x-5)<13&&Math.abs(k.y-this.y-12)<(k.mucki?36:18)){if(k.lat){this.lat++;Ton.fx('lat');wort('Laterne '+this.lat+'/3',k.x,this.bo-k.y-20,'#ffd76a')}else if(k.mucki)wort(muckiDa(this.nr),k.x+40,this.bo-k.y-20,'#ffb27a');else{this.kekse++;Ton.fx('muenze')}puff(k.x,this.bo-k.y,'#ffd76a',k.lat?16:4);this.k.splice(i,1)}}
    if(this.x>=20*KM){this.ende=1;Ton.spiel('');Ton.fx('sieg');for(let i=0;i<4;i++)puff(this.x+i*30-20,this.bo-60,['#ffc94a','#ff5470','#8fe3ff'][i%3],16,3)}}
  boden(){if(this.y>0){this.y+=this.vy;this.vy-=this.vy>0&&K.a?.28:.5;if(this.y<=0){this.y=0;this.vy=0}}}
  get bo(){return VH-46}
  male(g){const cx=Math.round(this.x-VW*.24),bo=this.bo;himmel(g,['#9fdcea','#d9f3f7'],VW,VH);if(BILD.lauf)para(g,BILD.lauf,cx*.2,VH-256-6,VW);
    R(g,'#fff',0,bo,VW,46);R(g,'#c5dcef',0,bo+5,VW,2);for(let x=-(cx%32);x<VW;x+=32){R(g,'#dbe9f7',x,bo+14,14,2);R(g,'#dbe9f7',x+18,bo+27,10,2)}
    // Tina am Laufband auf dem Anhänger
    const tx=KM*10+140-cx*1+Math.max(0,(this.x-KM*9.7))*.72;if(this.x>KM*9.3&&tx>-150&&tx<VW+20){const y=bo-4,f=T>>2;R(g,'#1a1430',tx+62,y-25,40,20);R(g,'#2f9e5f',tx+63,y-24,38,18);R(g,'#1a1430',tx+64,y-42,20,18);R(g,'#bfe8ff',tx+66,y-40,16,14);ell(g,'#1a1430',tx+70,y-4,8,8);ell(g,'#8b97b8',tx+70,y-4,3,3);ell(g,'#1a1430',tx+94,y-2,5,5);R(g,'#6a4632',tx,y-9,58,5);ell(g,'#1a1430',tx+14,y-2,4,4);ell(g,'#1a1430',tx+42,y-2,4,4);R(g,'#262038',tx+8,y-14,34,4);R(g,'#262038',tx+40,y-34,3,22);R(g,'#8fe3ff',tx+36,y-36,8,4);blit(g,hero('tina','r'+(f%4)),tx+8,y-45);ptxt(g,'Hopp, Harry!',tx+22,y-58,'#fff',1,'c','#1a1430')}
    for(const o of this.o){const x=Math.round(o.x-cx);if(x<-60||x>VW+10)continue;
      if(o.a=='schnee'){ell(g,'#1a1430',x+10,bo,11,13);ell(g,'#cfe0f5',x+10,bo,10,12);ell(g,'#fff',x+8,bo-2,7,8);R(g,'#fff',x-4,bo+1,30,12)}
      if(o.a=='holz'){for(const[a,b]of[[4,5],[20,5],[12,15]]){ell(g,'#1a1430',x+a,bo-b,7,7);ell(g,'#9a6236',x+a,bo-b,6,6);ell(g,'#e0b07a',x+a,bo-b,4,4);ell(g,'#b97f4a',x+a,bo-b,1,1)}}
      if(o.a=='eis'){R(g,'#1a1430',x-1,bo-1,o.w+2,7);R(g,'#8fd8f5',x,bo,o.w,5);R(g,'#fff',x+5,bo+1,9,1);R(g,'#fff',x+19,bo+2,7,1)}
      if(o.a=='ast'){R(g,'#1a1430',x+24,bo-86,8,87);R(g,'#7a4f30',x+25,bo-85,6,85);R(g,'#1a1430',x-3,bo-50,30,11);R(g,'#7a4f30',x-2,bo-49,28,9);R(g,'#fff',x-3,bo-52,30,4);for(let i=0;i<6;i++){R(g,'#2a7a55',x-2+i*5,bo-40,4,20-(i%3)*3);R(g,'#17543a',x-1+i*5,bo-26,2,5)}tri(g,'#2a7a55',x+28,bo-124,44,.6);tri(g,'#fff',x+28,bo-124,14,.6)}}
    for(let k=Math.ceil(cx/KM);k*KM<cx+VW;k++)if(k>0&&k<20){const x=k*KM-cx;R(g,'#1a1430',x,bo-30,3,30);R(g,'#2f7d4f',x-19,bo-42,42,14);ptxt(g,k+' km',x+2,bo-38,'#fff',1,'c')}
    const z=20*KM-cx+16;if(z<VW+60){R(g,'#d9364a',z,bo-90,6,90);R(g,'#d9364a',z+64,bo-90,6,90);R(g,'#fff',z-2,bo-104,74,22);R(g,'#d9364a',z-2,bo-104,74,2);ptxt(g,'Ziel',z+35,bo-97,'#d9364a',2,'c');blit(g,S.zacke(),z+27,bo-30+Math.sin(T*.08)*3);blit(g,hero('oma','cheer'),z-34,bo-31)}
    for(const k of this.k){const x=k.x-cx;if(x<-20||x>VW+20)continue;if(k.lat){licht(g,x,bo-k.y,18);blit(g,S.lat(),x-7,bo-k.y-10)}else if(k.mucki)blit(g,S.mucki('sitz'),x-13,bo-k.y+22);else blit(g,S.keks((T>>3)%4),x-7,bo-k.y-7)}
    if(!(this.inv&&T%8<3)){const pose=this.ende?'cheer':this.duck?'duck':this.y>0?'jump':'r'+((this.x/13|0)%4);blit(g,hero('harald',pose,'',this.gr),this.x-cx-8,bo-31-this.y)}
    if(this.spT)sprechblase(g,this.sp,this.x-cx+20,bo-this.y-42);schnee(g,T,VW,VH,cx,22);pMale(g,cx,0);hud(g,{herz:this.herz,lat:this.lat,kekse:this.kekse});
    const w=VW-90,p=clamp(this.x/KM/20,0,1);R(g,'#1a1430',8,28,w+4,8);R(g,'#dfe9f7',10,30,w,4);R(g,'#ff8a3c',10,30,w*p,4);for(const c of[5,10,15])R(g,'#1a1430',10+w*c/20,28,1,8);ptxt(g,(p*20).toFixed(1).replace('.',',')+' km',VW-74,29,'#1a1430')}
}

