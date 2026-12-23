'use strict';
const nah2=(a,b,c,d,w,h)=>Math.abs(a-c)<w&&Math.abs(b-d)<h;
function lichter3(g,n,x=6,y=4){for(let i=0;i<3;i++)g.drawImage(i<n?S.lat():S.lat0(),x+i*15,y)}

/* ---------- Bühne der Zaubertiere: bewegte Bretter, der Vorhang steigt ---------- */
const TIERE=[['schlange','Ssservus!'],['eule','Schuhuper!'],['igel','Stachelig gut!']];
class Turm{
  constructor(nr){this.nr=nr;this.sg=SG();const br=je(10,0,-5),fv=je(.7,1,1.25);this.spiel=true;this.halb=true;this.B=212;this.pl=[];this.tier=[];this.kr=[];this.bes=[];this.mu=null;const q=rnd(2027);let y=0,x=106;this.pl.push({x:0,y:0,w:212,gross:1});
    for(let i=1;i<=54;i++){y-=i%12==0?46:38+Math.min(13,i*.3);if(i%12==0){this.pl.push({x:26,y,w:160,gross:1});x=106;continue}
      let nx;do{nx=24+q()*164}while(Math.abs(nx-x)<28||Math.abs(nx-x)>92);x=nx;const w=(i<12?46:i<24?42:38)+br,p={x:clamp(x-w/2,2,210-w),y,w};
      const ti=[9,27,46].indexOf(i),ruhig=ti>=0||i==30;
      if(!ruhig&&i>2&&q()<(i<12?.55:.75)){p.r=20+q()*(i<12?18:40);p.v=(.018+q()*.012+i*.0002)*fv;p.x0=clamp(p.x,p.r+2,210-w-p.r);p.ph=q()*6}
      if(!ruhig&&i>7&&i%5==3)p.br=1;if(!p.br&&!p.r&&!ruhig&&i>4||i==20||i==42)p.feder=1;if(p.feder)p.br=0;this.pl.push(p);
      if(ti>=0){const t=TIERE[ti];this.tier.push({n:t[0],s:t[1],x:x+(x<106?44:-44),y:y-28})}
      if(i==30)this.mu={x:p.x+w/2,y:y-10};if(i==14||i==37)this.bes.push({x:p.x+w/2,y:y-22,p});
      if(je([17,33,44],[17,22,33,40,44,51],[17,22,26,31,33,40,44,48,51]).includes(i))this.kr.push({x:q()*180+16,y:y-20,v:(q()<.5?-1:1)*(.6+i*.012)*fv})}
    this.top=y-52;this.pl.push({x:16,y:this.top,w:180,gross:1,ziel:1});this.p={x:101,y:-20,vx:0,vy:-6.2,dir:1,inv:0,flug:0};this.cy=0;this.cp=0;this.rast=0;this.gef=[];this.noten=0;this.leben=3;
    this.no=this.pl.filter((p,i)=>i%2&&!p.gross).map(p=>({p,x:0,y:p.y-24}))}
  get unten(){return 44-VH}
  minus(){if(this.sg<2)return 0;if(--this.leben>0)return 0;scheitern(this,`Der Vorhang ist gefallen. Du hast ${clamp(Math.round(this.p.y/this.top*100),1,99)} % geschafft.`);return 1}
  schritt(){pSchritt();const p=this.p;for(const b of this.pl){if(b.r)b.x=b.x0+Math.sin(T*b.v+b.ph)*b.r;if(b.d)b.d--;if(b.weg>0)b.weg++}
    if(this.ende){if(++this.ende>110){this.ende=-1;fertigStufe(this.nr,this.gef.length,this.noten)}p.vy+=.3;p.y+=p.vy;if(p.y>this.top-20){p.y=this.top-20;p.vy=-3}return}
    const ax=K.r-K.l;p.vx=clamp(p.vx+ax*.26,-2.7,2.7);if(ax)p.dir=ax;else p.vx*=.86;p.x+=p.vx;if(p.x<-10)p.x=this.B;if(p.x>this.B)p.x=-10;if(p.inv)p.inv--;if(p.kl&&!--p.kl)Ton.fx('gross');
    if(p.flug){p.flug--;p.vy=-6.4;if(T%2)puff(p.x+5,p.y+20,T%4?'#ffd76a':'#fff',1,1)}
    if(p.y<this.top-34)this.drueber=1;if(this.geist&&!this.drueber){p.x+=clamp((p.y<this.top+90?106:p.x)-p.x,-2,2);p.vy=-2.6;const z=[...this.tier,...(this.mu&&!this.mu.da?[this.mu]:[])].filter(t=>t.y<p.y+20).sort((a,b)=>b.y-a.y)[0];if(z&&p.y-z.y<120)p.x+=clamp(z.x-p.x-5,-3,3)}
    const vor=p.y+20;p.vy=Math.min(6,p.vy+.28);p.y+=p.vy;
    for(const b of this.pl){if(b.weg||p.vy<=0||vor>b.y+1||p.y+20<b.y||p.x+10<=b.x||p.x>=b.x+b.w)continue;p.y=b.y-20;p.vy=b.feder?-8.8:-6.15;b.d=8;Ton.fx(b.feder?'feder':'sprung');puff(p.x+5,b.y,'#ffffffa0',3,.8);if(b.br){b.weg=1;Ton.fx('kiste');puff(b.x+b.w/2,b.y,'#e0a864',8,1.4)}
      if(b.gross&&b.y<this.cp){this.cp=b.y;this.rast=170;if(!b.ziel){wort('Gespeichert',106,b.y-30);Ton.fx('reihe')}}
      if(b.ziel){this.ende=1;Ton.spiel('');Ton.fx('sieg');for(let i=0;i<6;i++)puff(30+i*30,b.y-40,['#ffc94a','#ff5470','#8fe3ff'][i%3],12,3)}break}
    for(let i=this.no.length;i--;){const n=this.no[i],nx=n.p.x+n.p.w/2;if(nah2(nx,n.y,p.x+5,p.y+10,12,16)){this.noten++;Ton.sing();puff(nx,n.y,'#ffd76a',5);this.no.splice(i,1)}}
    for(let i=this.tier.length;i--;){const t=this.tier[i];if(nah2(t.x,t.y,p.x+5,p.y+10,18,20)){this.gef.push(t);this.tier.splice(i,1);Ton.fx('lat');puff(t.x,t.y,'#ffd76a',18,2);wort(t.s,clamp(t.x,45,165),t.y-14,'#ffd76a')}}
    if(this.mu&&!this.mu.da&&nah2(this.mu.x,this.mu.y,p.x+5,p.y+10,18,20)){this.mu.da=1;wort(muckiDa(this.nr),106,this.mu.y-22,'#ffb27a')}
    for(const b of this.bes)if(!b.da&&nah2(b.p.x+b.p.w/2,b.y,p.x+5,p.y+10,18,18)){b.da=1;p.flug=56;Ton.fx('dash');wort('Besenflug!',106,p.y-20,'#8fe3ff')}
    for(const k of this.kr){if(k.weg)continue;k.x+=k.v;if(k.x<8||k.x>this.B-8)k.v*=-1;if(!nah2(k.x,k.y,p.x+5,p.y+10,15,17))continue;
      if(p.flug||this.geist||(p.vy>0&&p.y+14<k.y)){k.weg=1;puff(k.x,k.y,'#566090',10,2);if(!p.flug)p.vy=-7;Ton.fx('stampf');wort('Kräh!',k.x,k.y-12)}else if(!p.inv){if(p.kl&&this.sg==2)this.minus();p.inv=70;p.kl=420;p.vy=Math.max(p.vy,2);p.vx=p.x<k.x?-2.4:2.4;Ton.fx('klein');wort('Huch, klein!',clamp(p.x,45,165),p.y-14,'#8fe3ff');brumm()}}
    // Kamera: folgt nach oben und steigt von selbst weiter
    const f=clamp(p.y/this.top,0,1);if(this.rast)this.rast--;else if(p.y<-70||this.cy<this.unten-20)this.cy-=(.26+f*.34)*[.6,1,1.35][this.sg];
    const zy=p.y-VH*.5;if(zy<this.cy)this.cy+=(zy-this.cy)*.13;this.cy=clamp(this.cy,this.top-VH*.55,this.unten);
    if(p.y>this.cy+VH+16){if(this.minus())return;p.x=101;p.y=this.cp-22;p.vx=0;p.vy=-6;p.inv=60;this.rast=150;this.cy=Math.min(this.unten,this.cp-VH*.75);for(const b of this.pl)b.weg=0;Ton.fx('aua');wort(['Hoppala!','Der Vorhang war schneller!','Nochmal, Juli!'][T%3],106,this.cp-50,'#ff9fb0')}}
  male(g){const cy=Math.round(this.cy),ox=Math.round((VW-this.B)/2),p=this.p,fort=clamp((this.cy-this.unten)/(this.top-VH*.55-this.unten),0,1);
    R(g,'#1b1230',0,0,VW,VH);const b=BILD.turm;if(b){const k=Math.max(1,VW/480),w=b.width*k,h=b.height*k;g.drawImage(b,Math.round((VW-w)/2),Math.round((VH-h)*(1-fort)),w,h)}
    g.fillStyle='#0f0a2459';g.fillRect(0,0,VW,VH);
    for(const[x,d]of[[ox-60,0],[ox+this.B-2,1]]){R(g,'#7d1a30',x,0,62,VH);for(let i=0;i<8;i++)R(g,i%2?'#a32440':'#5c0f22',x+i*8,0,4,VH);R(g,'#ffc94a',d?x:x+60,0,2,VH)}
    for(const b of this.pl){const x=Math.round(b.x+ox),y=Math.round(b.y-cy)+(b.d?2:0)+(b.weg?b.weg*b.weg*.12:0);if(y<-20||y>VH+10)continue;R(g,'#1a1430',x-1,y-1,b.w+2,b.gross?12:9);const[c,h]=b.gross?['#c98f55','#efc48a']:b.br?['#8a6a58','#b8937c']:b.r?['#6fb7d9','#c2ecff']:['#e0a864','#ffdba0'];R(g,c,x,y,b.w,b.gross?10:7);R(g,h,x,y,b.w,2);
      if(b.gross)for(let i=6;i<b.w;i+=12)R(g,'#8a5a30',x+i,y+3,1,7);else if(b.br){for(const i of[.25,.55,.8])for(let j=0;j<5;j++)R(g,'#2a1c2e',x+b.w*i+(j%2),y+1+j)}else{R(g,'#1a1430',x+3,y+8,2,3);R(g,'#1a1430',x+b.w-5,y+8,2,3)}if(b.feder)blit(g,S.feder(b.d?0:1),x+b.w/2-9,y-14)}
    for(const n of this.no)blit(g,S.note(n.y&1),n.p.x+n.p.w/2-7+ox,n.y-cy-7+Math.sin(T*.08+n.y)*2);
    for(const b of this.bes)if(!b.da){licht(g,b.p.x+b.p.w/2+ox,b.y-cy,16,.25);blit(g,S.besen(),b.p.x+b.p.w/2-15+ox,b.y-cy-6+Math.sin(T*.08)*2)}
    if(this.mu)blit(g,S.mucki(this.mu.da?'sitz':'schlaf'),this.mu.x-13+ox,this.mu.y-cy-11);
    for(const t of this.tier){const s=S[t.n]();licht(g,t.x+ox,t.y-cy,18,.3);blit(g,s,t.x+ox-s.width/2,t.y-cy-s.height/2+Math.sin(T*.07)*2)}
    for(const k of this.kr)if(!k.weg)blit(g,S.kraehe(T>>3&1,0),k.x-12+ox,k.y-cy-9,k.v<0);
    if(this.top-cy>-60){const y=this.top-cy;licht(g,ox+106,y-24,30,.25);if(!this.ende)blit(g,S.zacke(),ox+98,y-36+Math.sin(T*.07)*3)}
    if(this.ende)this.gef.forEach((t,i)=>blit(g,S[t.n](),ox+36+i*52+(i>0?20:0),this.top-cy-18-Math.abs(Math.sin(T*.12+i))*6));
    if(!(p.inv&&T%8<3)){const h=hero('julian',this.ende?'cheer':p.vy<1?'jump':'idle','mus',p.kl?0:1);if(p.flug)blit(g,S.besen(),p.x+ox-10,p.y-cy+12,p.dir<0);blit(g,h,p.x+ox-8,p.y-cy-12,p.dir<0);if(p.x<8)blit(g,h,p.x+ox-8+this.B+10,p.y-cy-12,p.dir<0)}
    // steigender Vorhangsaum
    if(!this.ende){for(let i=0;i<this.B;i+=14){const h=7+Math.sin(T*.06+i)*2;R(g,i%28?'#a32440':'#7d1a30',ox+i,VH-h,14,h+1);R(g,'#ffc94a',ox+i,VH-h,14,1)}}
    g.save();g.translate(ox,0);pMale(g,0,cy);g.restore();
    R(g,'#1a1430b0',0,0,VW,24);TIERE.forEach((t,i)=>{const da=this.gef.some(a=>a.n==t[0]);g.globalAlpha=da?1:.35;g.drawImage(S[t[0]](),6+i*27,3);g.globalAlpha=1});g.drawImage(S.note(0),90,5);ptxt(g,this.noten,107,9,'#fff');R(g,'#4b4070',134,10,52,4);R(g,'#ffc94a',134,10,52*clamp(p.y/this.top,0,1),4);if(this.sg==2)for(let i=0;i<3;i++)g.drawImage(i<this.leben?S.herz():S.herz0(),5+i*14,28)}
}

/* ---------- Petri Heil, Harry! ---------- */
const FISCHE={rein:['Reinanke',1,12],saib:['Saibling',2,12],hecht:['Hecht',4,17],gold:['Goldfisch',6,12],stiefel:['Gummistiefel',0,10],hose:['Wichtel-Unterhose',0,11],herbert:['HERBERT!',22,24]};
class Fischen{
  constructor(nr){this.nr=nr;this.sg=SG();this.fl=je(.7,1,1.3);this.spiel=true;this.halb=true;this.B=240;this.wurf=0;this.lat=0;this.kg=0;this.cy=-VH*.62;this.neu()}
  neu(){const q=rnd(501+this.wurf*77);this.D=[620,1000,1400][this.wurf];this.h={x:120,y:-10,vx:0};this.fang=[];this.ph='start';this.t=0;this.f=[];
    for(let y=80;y<this.D-20;y+=[33,29,26][this.wurf]*[1.3,1,.92][this.sg]){const r=q();let a=y>850&&r<.16?'gold':y>560&&r<.42?'hecht':y>260&&r<.68?'saib':'rein';if(q()<.07)a=q()<.5?'stiefel':'hose';this.f.push({a,x:20+q()*200,y:y+q()*8,v:(q()<.5?-1:1)*(a=='stiefel'||a=='hose'?.12:.35+q()*.5+this.wurf*.12)*this.fl})}
    const l=[400,780,1200][this.wurf];this.f=this.f.filter(f=>Math.abs(f.y-l)>16);this.lt={x:50+q()*140,y:l};if(this.wurf==2)this.f.push({a:'herbert',x:70,y:1345,v:.5})}
  sag(t){this.sp=t;this.spT=130}
  schritt(){pSchritt();const h=this.h;this.t++;if(this.spT)this.spT--;
    for(const f of this.f)if(!f.da){f.x+=f.v;const w=FISCHE[f.a][2];if(f.x<w||f.x>this.B-w){f.v*=-1;f.x=clamp(f.x,w,this.B-w)}}
    if(this.ph=='start'){if(this.t==1)this.sag(['Ruhig jetzt …','Tiefer hinunter!','Jetzt hol ich mir Herbert!'][this.wurf]);if(this.t>75){this.ph='ab';h.y=2;Ton.fx('platsch');puff(h.x,0,'#cfeeff',12,2)}}
    else if(this.ph=='ab'||this.ph=='auf'){const ax=K.r-K.l;h.vx=clamp(h.vx+ax*.28,-2.9,2.9);if(!ax)h.vx*=.84;h.x=clamp(h.x+h.vx,6,this.B-6);
      h.y+=this.ph=='ab'?(K.a||K.d?3.2:2)*[.85,1,1.2][this.sg]:-(K.a||K.u?2.6:1.7);if(T%9==0)PT.push({x:h.x,y:h.y,vx:0,vy:-.7,g:0,c:'#bfe8ff90',t:26});
      if(this.lt&&nah2(this.lt.x,this.lt.y,h.x,h.y,[19,15,14][this.sg],16)){this.lat++;Ton.fx('lat');puff(h.x,h.y,'#ffd76a',18,2.2);wort('Laterne '+this.lat+'/3',clamp(h.x,50,190),h.y-16,'#ffd76a');this.lt=null}
      for(const f of this.f){if(f.da||!nah2(f.x,f.y,h.x,h.y,FISCHE[f.a][2]+1,f.a=='herbert'?14:9))continue;if(this.ph=='ab'&&this.geist)continue;if(this.fang.length>=12)continue;
        f.da=1;this.fang.push(f);const N=FISCHE[f.a];wort(N[0],clamp(h.x,60,180),h.y-12,N[1]>3?'#ffd76a':'#fff');Ton.fx(f.a=='herbert'?'sieg':N[1]?'muenze':'bumm');if(f.a=='herbert'){puff(h.x,h.y,'#ffd76a',40,3);brumm()}
        if(this.ph=='ab'){this.ph='auf';this.sag('Angebissen! Rauf damit!')}}
      if(this.ph=='ab'&&h.y>=this.D){this.ph='auf';this.sag('Ganz unten! Jetzt alles mitnehmen!')}
      if(this.ph=='auf'&&h.y<=0){this.ph='oben';this.t=0;Ton.fx('platsch');puff(h.x,0,'#cfeeff',16,2.4);this.z=0}}
    else if(this.ph=='oben'){if(this.t%12==0&&this.z<this.fang.length){const f=this.fang[this.z++],N=FISCHE[f.a];this.kg+=N[1];wort(N[1]?'+'+N[1]+' kg':'Pfui!',60+Math.random()*120,-40-Math.random()*40,N[1]?'#ffd76a':'#ff9fb0');Ton.fx(N[1]?'muenze':'bumm')}
      if(this.z>=this.fang.length&&!this.fz){this.fz=this.t;const a=this.fang.map(f=>f.a);this.sag(a.includes('herbert')?'Herbert! Sooo groß war er wirklich!':a.includes('hose')?'Wem gehört die Unterhose?':a.includes('stiefel')?'Fehlt nur noch der zweite Stiefel.':a.length>8?'Das gibt ein Festessen!':a.length?'Na bitte, ein paar hab ich.':'Die Fische waren heut nicht hungrig.')}
      if(this.fz&&this.t>this.fz+130){this.fz=0;if(++this.wurf>=3&&this.sg==2&&this.kg<40)scheitern(this,`Nur ${this.kg} kg im Kübel. Für ein Festessen braucht Harry 40 kg.`);else if(this.wurf>=3){this.ph='aus';Ton.fx('sieg');fertigStufe(this.nr,Math.max(1,this.lat),this.kg)}else this.neu()}}
    const zy=this.ph=='ab'?h.y-VH*.34:this.ph=='auf'?h.y-VH*.6:-VH*.62;this.cy+=(Math.max(-VH*.62,zy)-this.cy)*.09}
  male(g){const cy=Math.round(this.cy),ox=Math.round((VW-this.B)/2),wy=-cy,h=this.h;
    if(wy>0){himmel(g,['#3b4a8a','#f0a860'],VW,VH);if(BILD.see)para(g,BILD.see,60,wy-186,VW)}
    const A=[62,150,176],Z=[9,14,46];for(let y=Math.max(0,Math.floor(wy/8)*8);y<VH;y+=8){const d=clamp((y+cy)/1300,0,1)**.6;g.fillStyle='rgb('+A.map((v,i)=>Math.round(v+(Z[i]-v)*d))+')';g.fillRect(0,Math.max(y,wy),VW,8)}
    if(wy>-4&&wy<VH)for(let x=-(T>>2)%16;x<VW;x+=16){R(g,'#d5f2ff',x,wy,9,1);R(g,'#8fd0e6',x+6,wy+3,7,1)}
    for(let i=0;i<14;i++){const x=(i*71)%VW,y=((i*97-T*.4-cy*.6)%VH+VH)%VH;if(y>wy+6)R(g,'#ffffff22',x,y,2,2)}
    const by=this.D+24-cy;if(by<VH){R(g,'#5a4a3a',0,by,VW,VH);R(g,'#7d6a50',0,by,VW,3);for(let i=0;i<9;i++){const x=(i*47+9)%VW;R(g,'#2f7d5f',x,by-12-i%3*5,2,14+i%3*5);R(g,'#3fa66b',x+3+Math.sin(T*.04+i)*1.5,by-8,2,9)}}
    // Steg und Harry
    const sx=ox+92,sy=-cy-6;if(sy>-60){R(g,'#6a4632',0,sy,sx,5);R(g,'#c08a58',0,sy-2,sx,3);for(let x=sx-8;x>-10;x-=34)R(g,'#5a3a28',x,sy+4,4,26);const oben=this.ph=='oben'||this.ph=='aus';blit(g,hero('harald',oben&&this.fang.length?'cheer':'act','xm'),sx-34,sy-33);blit(g,S.mucki('sitz'),sx-70,sy-22);
      if(oben)this.fang.slice(0,this.z).forEach((f,i)=>{const s=S.fisch(f.a,0);blit(g,s,ox-4+(i%4)*17,sy-14-(i>>2)*8)})}
    const rx=sx+18,ry=sy-34,hx=h.x+ox,hy=h.y-cy;g.strokeStyle='#5a3a28';g.lineWidth=2;g.beginPath();g.moveTo(sx-13,sy-13);g.lineTo(rx,ry);g.stroke();g.strokeStyle='#ffffffb0';g.lineWidth=1;g.beginPath();g.moveTo(rx,ry);g.lineTo(hx,Math.max(ry,hy-6));g.stroke();
    if(this.lt){const x=this.lt.x+ox,y=this.lt.y-cy+Math.sin(T*.06)*3;licht(g,x,y,24+Math.sin(T*.1)*2,.35);blit(g,S.lat(),x-7,y-10)}
    for(const f of this.f){if(f.da)continue;const y=f.y-cy;if(y<-20||y>VH+20)continue;const s=S.fisch(f.a,f.a=='stiefel'||f.a=='hose'?0:T>>3&1);blit(g,s,f.x+ox-s.width/2,y-s.height/2,f.v<0)}
    if(this.ph!='oben'&&this.ph!='aus'){this.fang.forEach((f,i)=>{const s=S.fisch(f.a,0);g.save();g.translate(Math.round(hx+(i%3-1)*6),Math.round(hy+7+i*4));g.rotate(-Math.PI/2+(i%3-1)*.3+Math.sin(T*.2+i)*.1);g.drawImage(s,-s.width/2,-s.height/2);g.restore()});
      R(g,'#eef4ff',hx-1,hy-7,2,10);R(g,'#eef4ff',hx-4,hy+3,5,2);R(g,'#eef4ff',hx-5,hy,2,4);ell(g,'#ff5470',hx,hy-8,1,1)}
    g.save();g.translate(ox,0);pMale(g,0,cy);g.restore();
    if(this.spT&&sy>30&&sy<VH+40)sprechblase(g,this.sp,sx-10,sy-40);else if(this.spT)sprechblase(g,this.sp,VW/2,52);
    R(g,'#0f1638a0',0,0,VW,26);lichter3(g,this.lat);ptxt(g,'Wurf '+Math.min(3,this.wurf+1)+'/3',58,5,'#fff');ptxt(g,Math.max(0,h.y/20|0)+' m tief',58,15,'#8fe3ff');ptxt(g,this.kg+(this.sg==2?'/40':'')+' kg',128,5,'#ffd76a');ptxt(g,this.fang.length+'/12 Fang',128,15,this.fang.length>11?'#ff9fb0':'#fff')}
}

/* ---------- Adam-Schlange am Eis ---------- */
const FOLGE=['julian','tina','harald','oma','mucki','emil','marlena','roland','daniela','schlange','eule','igel'];
const RUFE={julian:'Juhuuu!',tina:'Rücken gerade!',harald:'Schneller!',oma:'Vorsichtig, Kinder!',mucki:'Miau?!',emil:'Hallo Joni!',marlena:'Huiii!',roland:'Grüß euch!',daniela:'Alle festhalten!',schlange:'Ssssehr glatt!',eule:'Schuhu!',igel:'Achtung, spitz!'};
class Eis{
  constructor(nr){this.nr=nr;this.sg=SG();this.spiel=true;this.wisch=true;this.n=14;this.m=clamp(Math.floor((VH-40)/16),9,14);this.s=[];this.stein=[];this.crash=0;this.t=0;this.takt=je(16,13,10);this.kekse=0;this.reset();this.neu();this.sp='Los geht’s!';this.spT=90}
  reset(){this.k=[3,this.m>>1];this.d=[1,0];this.qu=[];this.spur=Array.from({length:16},()=>[...this.k]);this.schutz=this.s.length+3;this.start=45;this.t=0}
  belegt(x,y){return this.stein.some(a=>a[0]==x&&a[1]==y)||this.spur.slice(0,this.s.length+2).some(a=>a[0]==x&&a[1]==y)}
  frei(rand=1){let x,y,v=0;do{x=rand+Math.random()*(this.n-2*rand)|0;y=rand+Math.random()*(this.m-2*rand)|0}while(++v<300&&(this.belegt(x,y)||this.z&&this.z[0]==x&&this.z[1]==y||Math.abs(x-this.k[0])+Math.abs(y-this.k[1])<4||y==this.m>>1&&x<8&&rand>1));return[x,y]}
  neu(){this.z=this.frei()}
  schritt(){pSchritt();if(this.spT)this.spT--;if(this.ende){this.t=Math.min(this.takt,this.t+1);if(++this.ende>140){this.ende=-1;fertigStufe(this.nr,this.licht(),this.s.length*2)}return}
    const l=this.qu[this.qu.length-1]||this.d;for(const[k,d]of[['l',[-1,0]],['r',[1,0]],['u',[0,-1]],['d',[0,1]]])if(H[k]&&this.qu.length<2&&!(d[0]==-l[0]&&d[1]==-l[1])&&!(d[0]==l[0]&&d[1]==l[1])){this.qu.push(d);this.start=0;break}
    if(this.sturz){if(--this.sturz==0){this.reset();this.neu()}return}if(this.start){this.start--;return}
    if(++this.t<this.takt)return;this.t=0;if(this.qu.length)this.d=this.qu.shift();const x=this.k[0]+this.d[0],y=this.k[1]+this.d[1];
    if(x<0||y<0||x>=this.n||y>=this.m||this.stein.some(a=>a[0]==x&&a[1]==y)||!this.schutz&&this.spur.slice(0,this.s.length).some(a=>a[0]==x&&a[1]==y)){this.crash++;this.sturz=60;this.s.splice(-2);this.takt=this.tempo();Ton.fx('bumm');brumm();puff(this.k[0]*16+8,this.k[1]*16+8,'#fff',26,2.6);this.sp=['Rumms!','Bremsen, bremsen!','Wer hat da gestreut?','Aua, mein Popo!'][this.crash%4];this.spT=90;if(this.sg==2&&this.crash>2)scheitern(this,`Dreimal hingefallen! ${this.s.length} von 12 waren noch am Eis.`);return}
    if(this.schutz)this.schutz--;this.k=[x,y];this.spur.unshift([x,y]);this.spur.length=18;
    if(x==this.z[0]&&y==this.z[1]){const w=FOLGE[this.s.length];this.s.push(w);this.sp=RUFE[w];this.spT=80;Ton.fx(w=='mucki'?'miau':'lat');puff(x*16+8,y*16+8,'#ffd76a',14,2);this.takt=this.tempo();
      if(this.s.length>=12){this.ende=1;this.z=[-9,-9];Ton.spiel('');Ton.fx('sieg');return}this.neu();if([[5,9],[3,6,9],[2,4,6,8,10]][this.sg].includes(this.s.length)&&this.stein.length<this.s.length/[4.5,3,2][this.sg])this.stein.push(this.frei(2))}}
  tempo(){return Math.max([11,8,6][this.sg],[16,13,10][this.sg]-Math.floor(this.s.length*.42))}
  licht(){return this.crash<2?3:this.crash<4?2:1}
  male(g){const w=this.n*16,h=this.m*16,k=Math.min(1,(VH-36)/(h+6),VW/(w+12));cover(g,'titel',VW,VH,VW>VH?.62:.8);g.fillStyle='#0f163880';g.fillRect(0,0,VW,VH);
    g.save();g.translate(Math.round((VW-w*k)/2),Math.round(28+(VH-28-h*k)/2));g.scale(k,k);
    R(g,'#1a1430',-6,-6,w+12,h+12);for(let i=-5;i<w+5;i+=12){R(g,(i+5)/12%2?'#fff':'#d9364a',i,-5,Math.min(12,w+5-i),h+10)}R(g,'#d8eefb',0,0,w,h);for(let i=0;i<this.n;i++)for(let j=0;j<this.m;j++)if((i+j)%2)R(g,'#cbe6f7',i*16,j*16,16,16);
    g.strokeStyle='#ffffffa0';g.lineWidth=1;for(let i=0;i<9;i++){g.beginPath();g.arc((i*53)%w,(i*89)%h,14+i*2,i,i+1.6);g.stroke()}
    for(let i=0;i<w;i+=14)ell(g,['#ffc94a','#ff5470','#8fe3ff','#a8d98a'][(i/14+(T>>4))%4|0],i+7,-9+Math.sin(i*.09)*2,1,1);
    const L=[];const[zx,zy]=this.z,zi=FOLGE[this.s.length];if(zi&&!this.ende){licht(g,zx*16+8,zy*16+8,15+Math.sin(T*.12)*2,.4);L.push({w:zi,x:zx*16+8,y:zy*16+8+Math.sin(T*.12)*2,p:'cheer',f:0})}
    for(const[x,y]of this.stein)L.push({w:'sm',x:x*16+8,y:y*16+8});
    const q=this.ende?1:this.start||this.sturz?0:this.t/this.takt;[...(['jonas',...this.s])].forEach((w,i)=>{const a=this.spur[i+1]||this.spur[i],b=this.spur[i],vx=b[0]-a[0];
      // Zwischenschritte: vom jetzigen Feld zum nächsten gleiten
      let x,y;if(i==0){let d=this.qu[0]||this.d;x=b[0]+(this.ende?0:d[0]*q*.999);y=b[1]+(this.ende?0:d[1]*q*.999);x=clamp(x,-.3,this.n-.7);y=clamp(y,-.3,this.m-.7)}else{const v=this.spur[i-1];x=b[0]+(v[0]-b[0])*(this.ende?0:q);y=b[1]+(v[1]-b[1])*(this.ende?0:q)}
      const st=this.sturz?Math.sin(T*.5+i)*3:0;L.push({w,x:x*16+8+st,y:y*16+8-(this.ende?Math.abs(Math.sin(T*.12+i))*5:0),p:this.ende?'cheer':this.sturz?'jump':(T/14+i|0)%2?'r0':'r2',f:(i?this.spur[i-1][0]-b[0]:this.d[0])<0})});
    L.sort((a,b)=>a.y-b.y);for(const o of L){g.fillStyle='#4a7a9a40';g.fillRect(Math.round(o.x-7),Math.round(o.y+6),14,3);if(o.w=='sm')blit(g,S.schneemann('#d9364a'),o.x-10,o.y-25);else if(LOOK[o.w])blit(g,hero(o.w,o.p,'xm'),o.x-12,o.y-24,o.f);else{const s=o.w=='mucki'?S.mucki('sitz'):S[o.w]();blit(g,s,o.x-s.width/2,o.y-s.height+8,o.f)}}
    pMale(g,0,0);if(this.spT)sprechblaseIn(g,this.sp,this.k[0]*16+8,this.k[1]*16-18,w);g.restore();
    schnee(g,T,VW,VH,0,26);R(g,'#0f1638b0',0,0,VW,26);lichter3(g,this.licht());ptxt(g,this.s.length+'/12 am Eis',58,5,'#fff');ptxt(g,'Stürze: '+this.crash+(this.sg==2?'/3':''),58,15,'#8fe3ff')}
}
function sprechblaseIn(g,t,x,y,w){const a=VW;VW=w;sprechblase(g,t,x,y);VW=a}

/* ---------- Mucki-Dienst ---------- */
class MuckiDienst{
  constructor(nr){this.nr=nr;this.sg=SG();this.fl=je(.78,1,1.25);this.spiel=true;this.B=Math.min(VW,300);this.zeit=3600;this.px=this.B/2;this.vx=0;this.dir=1;this.f=[];this.w=[];this.m={x:60,z:150,s:'geh',t:0,d:1};this.hunger=25;this.fad=0;this.kaputt=0;this.gef=0;this.cd=0;this.sp='Miau!';this.spT=80}
  groesse(){const b=Math.min(VW,300);if(this.B&&b!=this.B){const k=b/this.B;this.B=b;this.px*=k;this.m.x*=k;this.m.z*=k;for(const f of this.f)f.x*=k}}
  get ry(){return Math.round(VH*.32)}get by(){return VH-12}
  licht(){return this.kaputt<=2?3:this.kaputt<=6?2:1}
  schubs(x){this.f.push({x,y:this.ry-14,vy:.1,k:Math.random()*5|0,d:0});Ton.fx('klick')}
  neuZiel(){const m=this.m;let z;do z=18+Math.random()*(this.B-36);while(Math.abs(z-m.x)<34||Math.abs(z-m.x)>120);m.z=z;m.s='geh'}
  schritt(){pSchritt();const m=this.m,fo=1-this.zeit/3600;if(this.spT)this.spT--;
    if(this.ende){if(++this.ende>150){this.ende=-1;fertigStufe(this.nr,this.licht(),this.gef)}return}
    const ax=K.r-K.l;this.vx=clamp(this.vx+ax*.4,-3,3);if(!ax)this.vx*=.7;else this.dir=ax;this.px=clamp(this.px+this.vx,14,this.B-14);
    this.hunger=Math.min(100,this.hunger+.085*this.fl);this.fad=Math.min(100,this.fad+.06*this.fl);if(this.cd)this.cd--;
    if(!this.cd&&(H.a||H.b)){this.w.push({x:this.px,y:this.by-30,vy:-6.2,k:H.a?'leckerli':'wolle'});this.cd=26;Ton.fx('sprung')}
    for(let i=this.w.length;i--;){const w=this.w[i];w.y+=w.vy;w.vy=Math.max(-6.2,w.vy);if(w.y<this.ry-4){this.w.splice(i,1);if(Math.abs(w.x-m.x)<30){const a=w.k=='leckerli';if(this[a?'hunger':'fad']>40){this[a?'hunger':'fad']=0;m.s=a?'friss':'spiel';m.t=a?120:170;this.sag(a?'Schmatz!':'Schnurrrr!');Ton.fx('miau');puff(m.x,this.ry-18,'#ff9fb0',12,1.6)}else this.sag(a?'Bin satt!':'Später!')}else puff(w.x,this.ry,'#fff',5)}}
    if(m.s=='geh'){const v=this.fl*(1+fo*.8)*(this.hunger>=100||this.fad>=100?1.5:1);m.d=Math.sign(m.z-m.x)||1;m.x+=m.d*v;if(Math.abs(m.z-m.x)<2){m.s='schubs';m.t=0}}
    else if(m.s=='schubs'){m.t++;if(m.t==20){this.schubs(clamp(m.x+m.d*12,14,this.B-14));if(this.hunger>=100||this.fad>=100){this.schubs(clamp(m.x-m.d*26,14,this.B-14));this.sag('MIAUUU!')}}if(m.t>34-fo*10)this.neuZiel()}
    else if(--m.t<=0)this.neuZiel();
    for(let i=this.f.length;i--;){const f=this.f[i];f.vy=Math.min((1.75+fo*.8)*this.fl,f.vy+.035);f.y+=f.vy;f.d+=.05;
      if(f.y>this.by-34&&f.y<this.by-18&&Math.abs(f.x-this.px)<21){this.f.splice(i,1);this.gef++;Ton.fx('muenze');puff(f.x,f.y,'#ffd76a',7);if(this.gef%10==0)wort('Super, Juli!',f.x,f.y-14,'#ffd76a')}
      else if(f.y>this.by-6){this.f.splice(i,1);if(!this.geist&&++this.kaputt>6&&this.sg==2)scheitern(this,`Oje, 7 Sachen kaputt! Die Oma wäre in ${Math.ceil(this.zeit/60)} Sekunden heimgekommen.`);Ton.fx('kiste');puff(f.x,this.by-4,['#ff5470','#ffc94a','#8fe3ff','#8fc7ff','#fff'][f.k],14,2.2);wort(['Klirr!','Ups!','Oje, die Vase!','Schnell wegkehren!'][Math.random()*4|0],f.x,this.by-30,'#ff9fb0');brumm()}}
    if(--this.zeit<=0){this.ende=1;this.f=[];m.s='brav';Ton.spiel('');Ton.fx('sieg')}}
  sag(t){this.sp=t;this.spT=90}
  male(g){const ox=Math.round((VW-this.B)/2),ry=this.ry,by=this.by,m=this.m;cover(g,'stube',VW,VH,1);g.fillStyle='#1a143040';g.fillRect(0,0,VW,VH);
    R(g,'#1a1430',ox,ry-1,this.B,9);R(g,'#a8703c',ox+1,ry,this.B-2,6);R(g,'#dca566',ox+1,ry,this.B-2,2);for(const x of[.15,.5,.85])R(g,'#6a4028',ox+this.B*x-2,ry+7,5,9);
    for(let i=0;i<9;i++){const x=ox+14+i*(this.B-28)/8;if(Math.abs(x-ox-m.x)>16||m.s!='schubs')blit(g,S.fall(i%5),x-8,ry-17)}
    for(const f of this.f){g.save();g.translate(Math.round(f.x+ox),Math.round(f.y));g.rotate(f.d);g.drawImage(S.fall(f.k),-8,-9);g.restore();R(g,'#00000040',f.x+ox-7,by-2,14,2)}
    for(const w of this.w){const s=S[w.k]();blit(g,s,w.x+ox-s.width/2,w.y-6)}
    const mp=m.s=='geh'?(T>>3&1?'geh1':'geh0'):'sitz';blit(g,S.mucki(mp),m.x+ox-13+(m.s=='schubs'&&m.t<20&&m.t%6<3?m.d*2:0),ry-21,m.d<0);if(m.s=='spiel')blit(g,S.wolle(),m.x+ox+(m.d<0?-22:11)+Math.sin(T*.2)*3,ry-11);if(m.s=='friss')blit(g,S.leckerli(),m.x+ox+(m.d<0?-20:9),ry-10);
    const br=this.hunger>60&&this.hunger>=this.fad?'leckerli':this.fad>60?'wolle':0;if(br&&!this.spT&&T%40<32){const x=m.x+ox,s=S[br]();ell(g,'#1a1430',x,ry-34,11,10);ell(g,'#fff',x,ry-34,10,9);R(g,'#fff',x-2,ry-25,3,3);blit(g,s,x-s.width/2,ry-39)}
    const po=this.ende?'cheer':Math.abs(this.vx)>.4?'r'+((T>>3)%4):'idle';blit(g,hero('julian',po),this.px+ox-13,by-32,this.dir<0);if(!this.ende)blit(g,S.korb(),this.px+ox-15,by-31);
    if(this.ende){const x=Math.max(this.B*.55,this.B+20-this.ende*1.6);blit(g,hero('oma',x>this.B*.55?'r'+((T>>3)%4):'cheer'),x+ox,by-32,1);R(g,'#c08a58',x+ox+20,by-14,11,12);R(g,'#3fa66b',x+ox+22,by-18,3,5);R(g,'#f2d060',x+ox+27,by-20,2,7)}
    g.save();g.translate(ox,0);pMale(g,0,0);g.restore();if(this.spT)sprechblase(g,this.sp,m.x+ox,ry-26);
    R(g,'#0f1638b0',0,0,VW,28);lichter3(g,this.licht());const bal=(t,v,y)=>{ptxt(g,t,56,y,v>60?'#ff9fb0':'#fff');R(g,'#4b4070',96,y+1,40,5);R(g,v>60?'#ff5470':'#a8d98a',96,y+1,40*v/100,5)};bal('Hunger',this.hunger,5);bal('Fad',this.fad,16);ptxt(g,Math.ceil(this.zeit/60)+' s',146,5,'#ffd76a');ptxt(g,this.kaputt+(this.sg==2?'/7':'')+' hin',146,16,'#fff')}
}
