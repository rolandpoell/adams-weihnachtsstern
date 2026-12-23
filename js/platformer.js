'use strict';
/* ---------- Weltenbau ---------- Höhenangaben zählen in Kacheln über dem Boden (Zeile 13). */
class Bau{
  constructor(w){this.w=w;this.g=new Uint8Array(w*16);this.e=[]}
  set(x,y,t){const r=13-y;if(x>=0&&x<this.w&&r>=0&&r<16)this.g[r*this.w+x]=t}
  boden(a,b,h=0){for(let x=a;x<b;x++)for(let y=-2;y<=h;y++)this.set(x,y,1);return this}
  brett(x,h,n){for(let i=0;i<n;i++)this.set(x+i,h,3);return this}
  stein(x,h,n=1,v=1){for(let i=0;i<n;i++)for(let j=0;j<v;j++)this.set(x+i,h+j,2);return this}
  packerl(h,...xs){for(const x of xs)this.set(x,h,4);return this}
  kiste(x,h,n=1,v=1){for(let i=0;i<n;i++)for(let j=0;j<v;j++)this.set(x+i,h+j,6);return this}
  kekse(x,h,n,bogen=0){for(let i=0;i<n;i++)this.e.push({t:'keks',x:(x+i)*16+1,y:(13-h)*16+1-(bogen?Math.sin((i+.5)/n*Math.PI)*bogen*16:0),w:14,h:14});return this}
  ding(t,x,h,o={}){const m={lat:[14,20],lauf:[14,14],flieg:[18,12],saege:[20,20],feuer:[12,18],fahne:[20,32],mucki:[24,20],tafel:[20,23],zacke:[16,26],feder:[16,12],lift:[48,8]}[t];this.e.push({t,x:x*16+(16-m[0])/2,y:(14-h)*16-m[1],w:m[0],h:m[1],x0:x*16,y0:(14-h)*16-m[1],...o});return this}
}
const LEVEL={
 stadt(){const b=new Bau(152);b.boden(0,24).boden(27,45).boden(48,62).boden(62,70,2).boden(73,92).boden(95,110,1).boden(113,152);
  b.kekse(5,1,4).brett(10,3,3).kekse(10,4,3).packerl(4,15,17,19).ding('lauf',18,1).kekse(23,2,5,1.5);
  b.brett(30,3,3).brett(34,6,3).brett(38,9,3).kekse(34,7,3).ding('lat',39,10).ding('lauf',32,1).ding('lauf',41,1).kekse(44,2,5,1.5);
  b.stein(51,1).stein(52,1,1,2).ding('lauf',55,1).ding('flieg',58,4).ding('lauf',66,3).kekse(63,3,5).kekse(69,4,5,1);
  b.ding('fahne',75,1).packerl(4,80,81).set(83,4,4);b.inhalt={83:'lat',15:'knoedel',19:'herz',80:'socken',81:'punsch',102:'suppe'};b.ding('tafel',12,1,{s:'Klein geworden? Schnitzel hilft!'});
  b.ding('lauf',81,1).ding('lauf',87,1).ding('flieg',90,4).kekse(91,2,5,1.5).brett(98,4,4).kekse(98,5,4).packerl(5,102).ding('lauf',100,2).ding('lauf',106,2).kekse(109,3,5,1.2);
  b.ding('feder',118,1).kekse(118,5,1).brett(120,7,5).kekse(120,8,2).ding('lat',123,8).ding('lauf',122,1).ding('lauf',127,1);
  b.boden(132,134,1).boden(134,136,2).boden(136,139,3).kekse(136,4,3).ding('flieg',141,3).ding('zacke',147,1).ding('mucki',52,3).ding('tafel',7,1,{s:'Vöcklabruck. Grantln verboten!'}).ding('tafel',65,3,{s:'Parkplatz nur für Rentiere'}).ding('tafel',141,1,{s:'Zacke: 100 Meter. Oder so.'});return b},
 holz(){const b=new Bau(162);b.boden(0,20).boden(25,42).boden(48,66).boden(80,100).boden(105,125).boden(131,162);
  b.kekse(4,1,4).ding('lauf',10,1).kiste(14,1,1,4).kekse(16,1,3).kekse(19,3,7,2).ding('saege',29,1,{r:36}).stein(35,1,2,4).kekse(35,5,2).packerl(4,31).ding('lauf',39,1).kekse(41,3,8,2);
  b.stein(54,3,6).kiste(54,1,1,2).stein(59,1,1,2).ding('lat',57,1).kekse(54,4,6).ding('lauf',50,1).ding('lauf',63,1);
  b.ding('lift',67,1,{r:30,ax:'x'}).ding('lift',74,2,{r:28,ax:'y'}).ding('lat',72,7).kekse(76,4,4).kekse(68,4,3);
  b.ding('fahne',82,1).packerl(4,85).brett(88,4,3).brett(92,8,3).kekse(88,5,3).ding('lat',93,9).ding('lauf',86,1).ding('lauf',95,1).ding('saege',90,1,{r:30}).kekse(99,3,7,2);
  b.kiste(108,1,2,3).ding('saege',114,1,{r:44}).stein(118,1,1,3).ding('lauf',121,1).packerl(4,112).kekse(124,3,8,2);
  b.kiste(136,1,1,5).kekse(138,1,4).ding('lauf',141,1).ding('saege',147,1,{r:36}).stein(151,1,2,3).kekse(151,4,2).ding('zacke',157,1);b.packerl(4,6,27,132);b.inhalt={6:'knoedel',27:'socken',31:'herz',85:'suppe',112:'herz',132:'punsch'};b.ding('mucki',36,5).ding('tafel',7,1,{s:'Büro. Bitte anklopfen, ist eh alles Holz.'}).ding('tafel',82,1,{s:'Vorsicht, frisch gehobelt!'}).ding('tafel',133,1,{s:'Heute schon Sägespäne gezählt?'});return b},
 dach(){const b=new Bau(162);b.boden(0,20).boden(23,36,1).boden(39,52,3).boden(55,70,1).boden(73,90).boden(93,104,2).boden(107,122,4).boden(125,138,2).boden(141,162);
  b.kekse(4,1,4).ding('feuer',10,1).ding('feuer',16,1).packerl(4,13).kekse(19,3,5,1.2).ding('lauf',28,2).ding('feuer',31,2).ding('feuer',32,2).kekse(35,4,5,1);
  b.brett(41,6,3).brett(45,9,3).ding('lat',46,10).kekse(41,7,3).ding('lauf',45,4).ding('feuer',49,4).ding('flieg',54,6).ding('lauf',60,2).stein(63,2,1,2).ding('feuer',66,2).kekse(69,3,5,1);
  b.ding('fahne',75,1).packerl(4,79).stein(82,4,5).stein(86,1,1,3).ding('feuer',82,1,{hp:14}).ding('feuer',83,1,{hp:14}).ding('lat',85,1).kekse(82,5,5).ding('lauf',78,1).kekse(89,3,5,1.2);
  b.ding('lauf',97,3).ding('feuer',100,3).ding('flieg',105,6).kekse(103,5,5,1).ding('lauf',112,5).ding('feder',115,5).kekse(115,9,1).brett(117,10,3).ding('lat',118,11).ding('feuer',119,5).kekse(121,5,5,1);
  b.ding('lauf',129,3).ding('lauf',133,3).ding('feuer',135,3).packerl(6,131).kekse(137,3,5,1);
  b.ding('feuer',147,1).ding('feuer',149,1).ding('feuer',151,1).ding('zacke',157,1);b.packerl(4,8).packerl(5,26).packerl(6,95);b.inhalt={8:'knoedel',13:'herz',26:'punsch',79:'herz',95:'socken',131:'suppe'};b.ding('mucki',84,5).ding('tafel',6,1,{s:'Rauchfangkehrer hat heute frei'}).ding('tafel',57,2,{s:'Löschwasser bitte nicht trinken'}).ding('tafel',143,1,{s:'Nur noch drei Funken, Juli!'});return b},
 heim(){const b=new Bau(120);b.boden(0,18).boden(21,34,1).boden(37,50).boden(53,60,2).boden(63,120);
  b.kekse(4,1,4).ding('lauf',11,1).packerl(4,8).kekse(17,3,5,1.2).ding('feuer',27,2).ding('lauf',30,2);
  b.stein(24,5,5).kekse(33,3,5,1);
  b.stein(41,3,6).kiste(41,1,1,2).stein(46,1,1,2).ding('lat',44,1).kekse(41,4,6).ding('lauf',39,1).kekse(49,3,5,1);
  b.ding('lauf',56,3).brett(55,6,3).brett(59,9,3).ding('lat',60,10).ding('flieg',62,5);
  b.packerl(4,69).stein(72,4,4).stein(75,1,1,3).ding('feuer',72,1).ding('lat',74,1).kekse(72,5,4).ding('lauf',68,1).ding('lauf',80,1).ding('feuer',84,1);
  b.ding('fahne',90,1).packerl(4,100,108);b.packerl(4,14,78,87);b.inhalt={8:'herz',14:'knoedel',69:'reh',78:'socken',87:'punsch',100:'herz',108:'knoedel'};b.arena=[95,115];b.ding('mucki',56,7).ding('tafel',6,1,{s:'Bei den Adams. Schuhe ausziehen!'}).ding('tafel',66,1,{s:'Rechts: Grantler. Links: Griller.'});return b}
};

const GROESSE=[[10,14],[10,20],[12,27]];
const EXTRA={herz:['Mhm, Schnitzel!','#ff9fb0'],reh:['Wildrehbraten! Unbesiegbar!','#ffd76a'],suppe:['Palatschinkensuppe! Stark!','#ffd76a'],knoedel:['Riesenknödel! Riesig!','#ffe9a8'],punsch:['Kinderpunsch! Schneller!','#ff8a98'],socken:['Omas Wollsocken! Höher!','#8be0a8']};
/* Einfach lichtet die Reihen, Schwer stellt an freien Stellen Grantler und Krähen dazu */
function besetzen(b,sg){if(sg==1)return;const z={};if(sg==0){b.e=b.e.filter(e=>{if(!'lauf flieg feuer'.includes(e.t)||e.hp)return 1;z[e.t]=(z[e.t]||0)+1;return z[e.t]%(e.t=='flieg'?2:3)});return}
  const at=(c,r)=>b.g[r*b.w+c],top=c=>{for(let r=3;r<14;r++)if(at(c,r))return at(c,r)==1?r:0;return 0},stoert=c=>b.e.some(e=>'lauf flieg feuer saege feder fahne lift zacke'.includes(e.t)&&Math.abs(e.x/16-c)<2.6);let zuletzt=6,n=0;const ende=b.arena?b.arena[0]-4:b.w-14;
  for(let c=16;c<ende;c++){const r=top(c);if(!r||c-zuletzt<8||stoert(c)||![-1,1].every(d=>top(c+d)==r))continue;zuletzt=c;b.ding(++n%3?'lauf':'flieg',c,14-r+(n%3?0:3))}}
class Lauf{
  constructor(nr){const s=STUFEN[nr];this.nr=nr;this.s=s;this.welt=s.art;this.W=WELT[s.art];this.spiel=true;
    this.sg=SG();this.fl=je(.7,1,1.4);const b=LEVEL[s.art]();besetzen(b,this.sg);this.b=b;this.g=b.g;this.w=b.w;this.e=b.e;this.sch=[];
    this.wer=s.held;this.opt=s.art=='dach'?'fw':s.art=='heim'?'xm':'';this.p={x:36,y:13*16-20,w:10,h:20,vx:0,vy:0,dir:1,boden:0,coy:0,puf:0,inv:0,dop:0,dash:0,dcd:0,akt:0,anim:0,herz:3,gr:1,soll:1,wandel:0,flott:0,hopp:0};
    /* cp und sicher merken sich die Fußhöhe, weil die Figur verschieden groß sein kann */if(this.sg==2){[this.p.w,this.p.h]=GROESSE[0];this.p.y=13*16-14;this.p.gr=this.p.soll=0}this.bonus=this.eh=this.sg==2?50:25;this.cp={x:36,y:13*16};this.sicher={...this.cp};this.lat=0;this.kekse=0;this.cx=0;this.cy=0;this.ruck=0;this.chef=null;this.ende=0;this.tode=0}
  at(c,r){if(c<0||c>=this.w)return 2;if(r<0||r>15)return 0;return this.g[r*this.w+c]}
  fest(t){return t==1||t==2||t==4||t==5||t==6}
  wechsel(){const r=['jonas','tina','julian','harald'];this.wer=r[(r.indexOf(this.wer)+1)%4];Ton.fx('dreh');puff(this.p.x+5,this.p.y+10,'#ffc94a',10);wort(NAMEN[this.wer],this.p.x+5,this.p.y-12,'#ffc94a');this.p.dash=0}
  schiebX(o,dx){o.x+=dx;const a=Math.floor(o.y/16),b=Math.floor((o.y+o.h-1)/16);if(dx>0){const c=Math.floor((o.x+o.w-1)/16);for(let r=a;r<=b;r++)if(this.fest(this.at(c,r))){o.x=c*16-o.w;return c*1000+r+1}}
    else if(dx<0){const c=Math.floor(o.x/16);for(let r=a;r<=b;r++)if(this.fest(this.at(c,r))){o.x=(c+1)*16;return c*1000+r+1}}return 0}
  schiebY(o,dy){const vor=o.y+o.h;o.y+=dy;const a=Math.floor(o.x/16),b=Math.floor((o.x+o.w-.01)/16);if(dy>=0){const r=Math.floor((o.y+o.h)/16);for(let c=a;c<=b;c++){const t=this.at(c,r);if(this.fest(t)||(t==3&&vor<=r*16+.01)){o.y=r*16-o.h;return 1}}}
    else{const r=Math.floor(o.y/16);let tr=null,d=99;for(let c=a;c<=b;c++)if(this.fest(this.at(c,r))){const q=Math.abs(c*16+8-o.x-o.w/2);if(q<d){d=q;tr=c}}if(tr!==null){o.y=(r+1)*16;this.kopf=[tr,r];return -1}}return 0}
  stoss(c,r){const i=r*this.w+c;if(this.g[i]==4){this.g[i]=5;const was=(this.b.inhalt||{})[c]||'keks',x=c*16+1,y=r*16-20;Ton.fx('kiste');
      if(EXTRA[was]){Ton.fx('feder');this.e.push({t:was,x,y:r*16-15,w:14,h:14,vx:.55,vy:-2.8,r0:r,n:0})}else if(was=='lat')this.e.push({t:'lat',x,y,y0:y,w:14,h:20});else{this.kekse++;Ton.fx('muenze');wort('+1',x+7,r*16-8,'#ffd76a')}}
    else if(this.g[i]==6&&(this.p.dash>0||this.p.gr==2))this.bruch(c,r)}
  bruch(c,r){this.g[r*this.w+c]=0;puff(c*16+8,r*16+8,'#b87a3e',9,2);Ton.fx('kiste')}
  /* Größe: 0 klein, 1 normal, 2 riesig. Gewachsen wird erst, wenn über dem Kopf Platz ist. */
  wachse(n){const p=this.p,[w,h]=GROESSE[n];const x=p.x+(p.w-w)/2,y=p.y+p.h-h;p.soll=n;if(n==p.gr)return;
    if(n>p.gr)for(let c=Math.floor(x/16);c<=Math.floor((x+w-.01)/16);c++)for(let r=Math.floor(y/16);r<=Math.floor((y+h-1)/16);r++)if(this.fest(this.at(c,r)))return;
    p.alt=p.gr;p.gr=n;p.x=x;p.y=y;p.w=w;p.h=h;p.wandel=26;Ton.fx(p.alt<n?'gross':'klein')}
  aua(dir){const p=this.p;if(p.inv||this.ende||p.stark||this.geist)return;p.inv=[160,100,85][this.sg];p.vy=-3.6;p.vx=dir*2.4;p.dash=0;this.ruck=8;brumm();
    if(p.gr>0){this.wachse(p.gr-1);wort(p.gr?'Uff!':['Huch, klein!','Geschrumpft!','Mini-'+NAMEN[this.wer]+'!'][T%3],p.x+5,p.y-10,'#8fe3ff');return}
    p.herz--;Ton.fx('aua');if(p.herz<=0)this.zurueck()}
  zurueck(){const p=this.p;if(this.sg==2)return scheitern(this,'Alle Herzen weg! Du hast '+clamp(Math.round(p.x/(this.w*16)*100),1,99)+' % geschafft.');const n=1;p.herz=3;[p.w,p.h]=GROESSE[n];p.gr=p.soll=n;p.wandel=p.flott=p.hopp=0;p.x=this.cp.x;p.y=this.cp.y-p.h;p.vx=p.vy=0;p.inv=100;this.tode++;if(!this.sg){p.stark=480;p.kraft='suppe'}wort(this.sg?'Nochmal!':'Omas Suppe hilft!',p.x+5,p.y-10,'#ffc94a')}
  gut(e){e.weg=40;puff(e.x+e.w/2,e.y+e.h/2,'#ffd76a',7);this.kekse++}
  schritt(){const p=this.p;
    if(this.ende){if(++this.ende>90){this.ende=-1;fertigStufe(this.nr,this.lat,this.kekse)}pSchritt();p.vy=Math.min(6,p.vy+.4);if(this.schiebY(p,p.vy))p.vy=0;return}
    if(p.wandel){p.wandel--;pSchritt();this.kamera();return}if(p.soll!=p.gr&&T%6==0)this.wachse(p.soll);
    if(this.geist)return this.flug();if(p.stark)p.stark--;if(p.flott)p.flott--;if(p.hopp)p.hopp--;
    if(this.kekse>=this.bonus){const zahl=this.bonus;this.bonus+=this.eh;const n=this.W.koin=='note'?'Noten':'Kekse';if(p.herz<3){p.herz++;wort(zahl+' '+n+': + Herz',p.x+5,p.y-14,'#ff9fb0');Ton.fx('lat')}else if(!p.gr){this.wachse(1);wort(zahl+' '+n+'!',p.x+5,p.y-14,'#ffd76a')}}
    // Beim Herumstehen wird es lustig
    if(K.l||K.r||K.a||K.b||!p.boden||p.inv){p.still=0}else if(++p.still>280&&p.still%420==290){const L={jonas:['Nur noch ein Level …','Hab ich gespeichert?'],tina:['Stillstehen? Nie!','Noch 20 Kniebeugen!'],julian:['Wo brennt’s?','Warum gehen wir nicht weiter?'],harald:['Ich lauf mich warm.','Beißt heut was an?']}[this.wer];this.sp=L[(p.still/420|0)%2];this.spT=170}if(this.spT&&(--this.spT,p.still<200))this.spT=0;
    // Laufen
    const mx=(this.wer=='tina'?2.05:1.85)*(p.flott?1.4:1),ax=K.r-K.l,hoch=p.hopp?1.17:1;if(p.flott&&Math.abs(p.vx)>1&&T%3==0)PT.push({x:p.x+4,y:p.y+4+Math.random()*(p.h-6),vx:0,vy:0,g:0,c:'#ff8a98',t:12});
    if(p.dash>0){p.dash--;p.vx=p.dir*4.6;p.vy=0;if(p.dash%2==0)PT.push({x:p.x+4,y:p.y+6+Math.random()*10,vx:0,vy:0,g:0,c:'#ff9fc0',t:12})}
    else if(ax){p.vx=clamp(p.vx+ax*(p.boden?.16:.13),-mx,mx);if(Math.sign(p.vx)!=ax)p.vx+=ax*.12;p.dir=ax}
    else p.vx*=p.boden?.78:.94;
    if(Math.abs(p.vx)<.05)p.vx=0;
    // Springen
    if(H.a)p.puf=8;else if(p.puf)p.puf--;
    if(p.puf&&p.coy>0){p.vy=-6.2*hoch;p.puf=p.coy=0;p.boden=0;Ton.fx('sprung')}
    else if(H.a&&this.wer=='tina'&&!p.dop&&p.coy<=0){p.vy=-5.7*hoch;p.dop=1;p.puf=0;Ton.fx('sprung');puff(p.x+5,p.y+p.h,'#fff',6,1)}
    if(p.dash<=0)p.vy=Math.min(5.8,p.vy+(p.vy<0&&(K.a||p.hoch)?.3:.52));if(p.vy>=0)p.hoch=0;
    // Können
    if(p.dcd)p.dcd--;if(p.akt)p.akt--;
    if(this.wer=='julian'){if(K.b){p.akt=6;if(T%2==0)this.sch.push({t:'w',x:p.x+5+p.dir*10,y:p.y+7,vx:p.dir*(3.7+Math.random()*.5)+p.vx*.5,vy:-1.1-Math.random()*.4,z:34});if(T%7==0)Ton.fx('wasser')}}
    else if(H.b&&!p.dcd){p.akt=14;
      if(this.wer=='jonas'){p.dcd=16;Ton.sing();this.sch.push({t:'n',x:p.x+5+p.dir*10,y:p.y+4,vx:p.dir*3.1,vy:0,z:52,y0:p.y+4,f:T%3})}
      if(this.wer=='harald'){p.dcd=22;Ton.fx('dash');this.sch.push({t:'z',x:p.x+5+p.dir*8,y:p.y,vx:p.dir*3+p.vx*.4,vy:-3,z:80})}
      if(this.wer=='tina'){p.dcd=34;p.dash=14;Ton.fx('dash')}}
    // Bewegen
    const wand=this.schiebX(p,p.vx);
    if(wand){if(p.dash>0||p.gr==2){let hat=0;const c=Math.floor(wand/1000);for(let r=Math.floor(p.y/16);r<=Math.floor((p.y+p.h-1)/16);r++)if(this.at(c,r)==6){this.bruch(c,r);hat=1}if(!hat){p.dash=0;p.vx=0}else if(!p.dash)p.vx*=.4}else p.vx=0}
    const war=p.boden;p.boden=0;const auf=this.schiebY(p,p.vy);
    if(auf==1){p.vy=0;p.boden=1}else if(auf==-1){p.vy=.5;this.stoss(...this.kopf)}
    for(const e of this.e)if(e.t=='lift'){const alt=[e.x,e.y],a=T*.022;if(e.ax=='x')e.x=e.x0+16+Math.sin(a)*e.r;else e.y=e.y0+Math.sin(a)*e.r;
      const dx=e.x-alt[0];if(p.vy>=0&&p.x+p.w>e.x&&p.x<e.x+e.w&&p.y+p.h>=e.y-1&&p.y+p.h-p.vy<=alt[1]+4){p.y=e.y-p.h;p.vy=0;p.boden=2;this.schiebX(p,dx)}}
    if(p.boden){p.coy=7;p.dop=0;if(!war){puff(p.x+5,p.y+p.h,'#ffffffb0',p.gr==2?8:3,p.gr==2?1.5:.8);if(p.gr==2)this.ruck=Math.max(this.ruck,3)}
      if(p.boden==1&&T%8==0){const r=Math.floor((p.y+p.h)/16),c0=Math.floor(p.x/16),c1=Math.floor((p.x+p.w-1)/16);if([c0-1,c0,c1,c1+1].every(c=>this.at(c,r)))this.sicher={x:p.x,y:p.y+p.h}}}
    else if(p.coy>0)p.coy--;
    p.anim+=Math.abs(p.vx)*.11;if(p.inv)p.inv--;
    if(p.y>272){if(this.sg)p.herz--;Ton.fx('aua');if(p.herz<=0)this.zurueck();else{p.x=this.sicher.x;p.y=this.sicher.y-p.h-2;p.vx=p.vy=0;p.inv=100}}
    this.dinge();this.schuesse();if(this.b.arena)this.arena();pSchritt();this.kamera()}
  /* Testmodus: schwebt von selbst zu allen Laternen und zur Zacke */
  flug(){const p=this.p,k=this.chef,boss=this.b.arena&&!(k&&k.hp<=0),gr=this.b.arena?this.b.arena[0]*16:1e9;let z=this.e.filter(e=>!e.weg&&!e.da&&(e.t=='lat'||e.t=='mucki')).sort((a,b)=>a.x-b.x)[0];
    for(const c in this.b.inhalt||{})if(this.b.inhalt[c]=='lat')for(let r=0;r<16;r++)if(this.at(+c,r)==4&&(!z||c*16<z.x))z={x:c*16+3,y:r*16+16,kiste:[+c,r]};
    if(!z||z.x>gr)z=boss?(k?{x:k.x+5,y:k.y-14}:{x:gr+60,y:180}):this.e.find(e=>e.t=='zacke')||{x:p.x,y:p.y};
    const dx=z.x-p.x,dy=z.y-p.y;p.vx=clamp(dx*.12,-3.2,3.2);p.vy=clamp(dy*.1,-3,3);p.x+=p.vx;p.y+=p.vy;if(Math.abs(p.vx)>.3)p.dir=Math.sign(p.vx);p.boden=0;p.coy=0;p.inv=0;if(z.kiste&&Math.hypot(dx,dy)<4)this.stoss(...z.kiste);
    if(k&&k.an&&k.hp>0&&Math.hypot(dx,dy)<30&&!k.inv){this.treffer();this.wechsel()}this.dinge();this.schuesse();if(this.b.arena)this.arena();pSchritt();this.kamera()}
  kamera(){const p=this.p;
    const zx=clamp(p.x-VW*.42+p.dir*18,0,Math.max(0,this.w*16-VW));this.cx+=(zx-this.cx)*.1;
    if(this.chef&&this.chef.an){const[a,b]=this.b.arena;const m=(b-a)*16-VW;this.cx=m>0?clamp(this.cx,a*16,b*16-VW):a*16+m/2}
    const zy=clamp(p.y-VH*.55,-40,256-VH);this.cy+=(zy-this.cy)*.12;if(this.ruck)this.ruck--}
  nah(e){const p=this.p;return p.x<e.x+e.w&&p.x+p.w>e.x&&p.y<e.y+e.h&&p.y+p.h>e.y}
  dinge(){const p=this.p;for(let i=this.e.length;i--;){const e=this.e[i];if(e.weg){if(--e.weg<=0)this.e.splice(i,1);else e.y-=.6;continue}
    if(Math.abs(e.x-p.x)>VW*1.3)continue;const n=this.nah(e);
    switch(e.t){
     case'keks':if(n){this.kekse++;Ton.fx('muenze');puff(e.x+7,e.y+7,'#ffd76a',4,1);this.e.splice(i,1)}break;
     case'herz':case'reh':case'suppe':case'knoedel':case'punsch':case'socken':this.rollt(e);if(e.y>300){this.e.splice(i,1);break}if(!n||e.n<12)break;this.e.splice(i,1);puff(e.x+7,e.y+7,EXTRA[e.t][1],10,2);wort(EXTRA[e.t][0],e.x+8,e.y-8,EXTRA[e.t][1]);
      if(e.t=='herz'){p.herz=Math.min(3,p.herz+1);Ton.fx('lat');if(!p.gr)this.wachse(1)}else if(e.t=='reh'||e.t=='suppe'){p.stark=480;p.kraft=e.t;if(this.sg<2)p.herz=3;Ton.fx('sieg');if(!p.gr)this.wachse(1)}else if(e.t=='knoedel'){if(p.gr==2&&this.sg<2)p.herz=Math.min(3,p.herz+1);this.wachse(2)}else{p[e.t=='punsch'?'flott':'hopp']=600;Ton.fx('extra')}break;
     case'lat':e.y=e.y0+Math.sin(T*.06)*2;if(n){this.lat++;Ton.fx('lat');puff(e.x+7,e.y+8,'#ffd76a',18,2.2);wort('Laterne '+this.lat+'/3',e.x+7,e.y-6,'#ffd76a');this.e.splice(i,1)}break;
     case'mucki':if(n&&!e.da){e.da=1;wort(muckiDa(this.nr),e.x+12,e.y-10,'#ffb27a');puff(e.x+12,e.y+8,'#ffb27a',14,2)}break;
     case'fahne':if(n&&!e.an){e.an=1;this.cp={x:e.x+4,y:e.y+e.h};if(this.sg<2){p.herz=this.sg?Math.min(3,p.herz+1):3;if(!p.gr)this.wachse(1)}Ton.fx('reihe');wort('Gespeichert',e.x+10,e.y-6)}break;
     case'zacke':if(n){Ton.spiel('');Ton.fx('sieg');this.ende=1;this.e.splice(i,1);puff(e.x+8,e.y+12,'#ffc94a',40,3)}break;
     case'feder':if(e.d)e.d--;if(n&&p.vy>=0){p.vy=-9;p.hoch=1;p.coy=0;p.boden=0;p.dop=0;e.d=12;Ton.fx('feder')}break;
     case'saege':e.x=e.x0-2+Math.sin(T*.03*this.fl+e.x0)*e.r;if(n)this.aua(p.x<e.x?-1:1);break;
     case'feuer':if(n)this.aua(p.x+5<e.x+6?-1:1);break;
     case'lauf':case'flieg':this.feind(e,n);break}}}
  /* Extras purzeln aus dem Packerl, rollen weiter und drehen an Kanten um */
  rollt(e){e.n++;if(this.schiebX(e,e.vx))e.vx*=-1;e.vy=Math.min(5,e.vy+.25);if(this.schiebY(e,e.vy)){e.vy=0;const c=Math.floor((e.vx>0?e.x+e.w:e.x)/16),r=Math.floor((e.y+e.h+2)/16);if(r>e.r0&&!this.at(c,r)&&this.at(Math.floor((e.x+e.w/2)/16),r))e.vx*=-1}}
  feind(e,n){const p=this.p,fly=e.t=='flieg';if(e.vx==null)e.vx=(fly?-.8:-.45)*this.fl;
    if(fly){e.x+=e.vx;if(Math.abs(e.x-e.x0)>56)e.vx=(e.x>e.x0?-.8:.8)*this.fl;e.y=e.y0+Math.sin(T*.05+e.x0)*14}
    else{if(this.schiebX(e,e.vx))e.vx*=-1;e.vy=Math.min(5,(e.vy||0)+.4);if(this.schiebY(e,e.vy)){e.vy=0;const c=Math.floor((e.vx>0?e.x+e.w:e.x)/16),r=Math.floor((e.y+e.h+2)/16);if(!this.at(c,r)&&this.at(Math.floor((e.x+e.w/2)/16),r))e.vx*=-1}if(e.y>300)e.weg=1}
    if(!n)return;const heiss=!fly&&this.W.feind=='funke';
    if(p.dash>0||p.stark||this.geist){this.gut(e);Ton.fx('stampf');return}
    if(p.vy>0&&p.y+p.h<e.y+e.h*.75&&!heiss){this.gut(e);p.vy=K.a?-6:-4.2;p.dop=0;Ton.fx('stampf')}else this.aua(p.x<e.x?-1:1)}
  schuesse(){for(let i=this.sch.length;i--;){const s=this.sch[i];if(!s)break;s.x+=s.vx;if(s.t=='n')s.y=s.y0+Math.sin(s.z*.3)*5;else{s.y+=s.vy;s.vy+=s.t=='w'?.11:.2}
     let tot=--s.z<0;const c=Math.floor(s.x/16),r=Math.floor(s.y/16);
     if(this.fest(this.at(c,r))){if(s.t=='z'&&s.vy>0){s.vy=-2.6;s.y-=3;if(this.fest(this.at(c,Math.floor(s.y/16))))tot=1}else{if(s.t=='w')puff(s.x,s.y,'#8fd8ff',1,.8);tot=1}}
     if(s.t=='b'){if(!tot&&Math.abs(s.x-this.p.x-this.p.w/2)<this.p.w/2+4&&Math.abs(s.y-this.p.y-this.p.h/2)<this.p.h/2+3){this.aua(Math.sign(s.vx)||1);tot=1}if(tot)puff(s.x,s.y,'#fff',6)}
     else if(!tot){for(const e of this.e){if(e.weg||!'lauf flieg feuer'.includes(e.t)||s.x<e.x-5||s.x>e.x+e.w+5||s.y<e.y-5||s.y>e.y+e.h+5)continue;
        if(e.t=='feuer'){if(s.t=='w'){e.hp=(e.hp??[5,9,13][this.sg])-1;tot=1;if(e.hp<=0){Ton.fx('zisch');puff(e.x+6,e.y+8,'#dfe6f5',12);e.weg=1;this.kekse++}break}}
        else{if(s.t=='w'){e.nass=(e.nass||0)+1;tot=1;if(e.nass<3)break}this.gut(e);Ton.fx(s.t=='n'?'reihe':'stampf');tot=1;break}}
       const k=this.chef;if(!tot&&k&&k.an&&k.hp>0&&s.x>k.x-3&&s.x<k.x+k.w+3&&s.y>k.y-3&&s.y<k.y+k.h){tot=1;if(s.t=='w'){k.nass=(k.nass||0)+1;if(k.nass>=10){k.nass=0;this.treffer()}}else this.treffer()}}
     if(tot)this.sch.splice(i,1)}}
  /* Der Grantlwichtel */
  arena(){const p=this.p,[a,b]=this.b.arena;let k=this.chef;
    if(!k)k=this.chef={x:(b-4)*16,y:13*16-30,w:20,h:30,vx:0,vy:0,hp:[4,6,8][this.sg],max:[4,6,8][this.sg],inv:0,z:'warten',t:60,dir:-1};
    if(!k.an){if(p.x>(a+2)*16){k.an=1;this.cp={x:(a+3)*16,y:13*16};this.sicher={...this.cp};Ton.spiel('gott');wort('Hehehe!',k.x+10,k.y-10,'#ff9fb0')}else return}
    if(k.hp<=0){k.t++;if(k.t==70)this.e.push({t:'zacke',x:(a+b)/2*16,y:13*16-26,w:16,h:26});p.x=clamp(p.x,a*16,b*16-p.w);return}
    p.x=clamp(p.x,a*16,b*16-p.w);if(k.inv)k.inv--;k.vy=Math.min(6,k.vy+.32);k.x=clamp(k.x+k.vx,a*16,b*16-k.w);k.y+=k.vy;let unten=0;if(k.y>13*16-k.h){k.y=13*16-k.h;unten=1;if(k.vy>4){this.ruck=8;Ton.fx('bumm');puff(k.x+10,k.y+30,'#fff',12,2)}k.vy=0}
    k.t--;const wut=k.hp<=k.max/2,takt=[1.35,1,.7][this.sg],wurf=[30,23,17][this.sg];if(k.z!='sprung')k.dir=p.x<k.x?-1:1;
    if(k.z=='warten'){k.vx=0;if(k.t<0){k.z='gehen';k.t=(wut?55:80)*takt}}
    else if(k.z=='gehen'){k.vx=k.dir*(wut?.95:.65)*this.fl;if(k.t<0){k.z=Math.random()<.55?'werfen':'anlauf';k.t=k.z=='werfen'?(wut?70:50):26;k.vx=0}}
    else if(k.z=='werfen'){if((k.t|0)%wurf==12){const d=p.x-k.x;this.sch.push({t:'b',x:k.x+10,y:k.y+8,vx:clamp(d/46,-2.7,2.7),vy:-3.6,z:140});Ton.fx('sprung')}if(k.t<0){k.z='warten';k.t=(wut?30:50)*takt}}
    else if(k.z=='anlauf'){if(k.t<0){k.z='sprung';k.vy=-6.8;k.vx=clamp((p.x-k.x)/42,-2.6,2.6);k.t=20}}
    else if(k.z=='sprung'&&unten&&k.t<0){k.vx=0;k.z='warten';k.t=70*takt}
    if(k.inv<40&&this.nah(k)){if(p.vy>0&&p.y+p.h<k.y+14){p.vy=-5.4;p.dop=0;this.treffer()}else if(p.dash>0){p.dash=0;p.vx=-p.dir*3;p.vy=-3;p.inv=Math.max(p.inv,30);this.treffer()}else if(!k.inv)this.aua(p.x<k.x?-1:1)}}
  treffer(){const k=this.chef;if(k.inv)return;k.hp--;k.inv=70;Ton.fx('stampf');puff(k.x+10,k.y+10,'#ff9fb0',14,2);this.ruck=5;wort(['Na geh!','Ui, schön!','Oida!','Hihi!','Das kitzelt!','Schnief …'][Math.min(5,k.hp)],k.x+10,k.y-8,'#ff9fb0');k.z='warten';k.t=40;if(k.hp<=0){k.t=0;this.sch=[];Ton.spiel('');Ton.fx('sieg')}}
  /* Zeichnen */
  male(g){const p=this.p;let cx=Math.round(this.cx),cy=Math.round(this.cy)+(this.ruck?(T%4<2?2:-2):0);
    himmel(g,this.welt,VW,VH);const B=BILD[this.welt];if(B)para(g,B,cx*.25,Math.round(-cy*.5+(VH-256)*.5),VW);
    if(this.W.flocken)schnee(g,T,VW,VH,cx,36);
    for(let c=Math.floor(cx/16);c<=(cx+VW)/16;c++)for(let r=0;r<16;r++){const t=this.at(c,r);if(c<0||c>=this.w||!t)continue;const oben=t==1&&this.at(c,r-1)!=1;g.drawImage(tile(this.welt,oben?10:t,(c*7+r*3)%3),c*16-cx,r*16-cy)}
    for(const e of this.e){const x=e.x-cx,y=e.y-cy;if(x<-60||x>VW+60)continue;const f=T>>3;
      switch(e.t){
       case'keks':g.drawImage(this.W.koin=='note'?S.note((e.x/16|0)%3):S.keks((f+(e.x/16|0))%4),Math.round(x),Math.round(y+(this.W.koin=='note'?Math.sin(T*.08+e.x)*1.5:0)));break;
       case'herz':licht(g,x+7,y+7,13,.25);blit(g,S.schnitzel(),x-1,y);break;
       case'knoedel':case'punsch':case'socken':licht(g,x+7,y+7,15+Math.sin(T*.2)*2,.3);blit(g,S[e.t](),x-2,y+15-S[e.t]().height);break;
       case'reh':case'suppe':licht(g,x+8,y+7,18+Math.sin(T*.2)*3,.4);blit(g,S[e.t](),x-3,y-2);break;
       case'mucki':blit(g,S.mucki(e.da?'sitz':(T>>6)%5?'schlaf':'sitz'),x-1,y-2);break;
       case'tafel':blit(g,S.tafel(),x-1,y-1);break;
       case'lat':licht(g,x+7,y+10,17+Math.sin(T*.1));blit(g,S.lat(),x,y);break;
       case'fahne':blit(g,S.fahne(e.an?1:0),x,y-1);break;
       case'zacke':licht(g,x+8,y+13,24+Math.sin(T*.08)*2,.3);blit(g,S.zacke(),x,y+Math.sin(T*.07)*3-3);break;
       case'feder':blit(g,S.feder(e.d?0:1),x-1,y-3);break;
       case'saege':blit(g,S.saege(T>>1&1),x-3,y-3);break;
       case'feuer':licht(g,x+6,y+8,18,.16);blit(g,S.feuer((f+(e.x/16|0))%3),x-3,y-3);if(e.hp!=null)puff(e.x+6,e.y,'#dfe6f5',T%6?0:1,.8);break;
       case'lift':R(g,'#1a1430',x-1,y-1,e.w+2,10);R(g,'#c9d3e8',x,y,e.w,8);R(g,'#8b97b8',x,y+5,e.w,3);R(g,'#d9364a',x+4,y+2,3,3);R(g,'#d9364a',x+e.w-7,y+2,3,3);break;
       case'lauf':case'flieg':{const k=e.t=='flieg'?'kraehe':this.W.feind,s=S[k](f&1,e.weg?1:0);if(e.weg)g.globalAlpha=e.weg/40;blit(g,s,x+e.w/2-s.width/2,y+e.h-s.height+1,k=='grant'?0:e.vx<0);g.globalAlpha=1;if(e.weg)blit(g,S.note(e.x&1),x+Math.sin(T*.2)*6,y-14)}}}
    for(const s of this.sch){const x=s.x-cx,y=s.y-cy;if(s.t=='w'){R(g,'#4aa8f0',x-2,y-1,5,4);R(g,'#d6f3ff',x-1,y-1,2,2)}else blit(g,s.t=='n'?S.note(s.f):s.t=='z'?S.zahnrad(T>>2&1):S.ball(),x-7,y-7)}
    const k=this.chef;if(k&&(k.an||k.x-cx<VW+20)){if(!(k.inv&&T%6<2)||k.hp<=0){const s=wichtel(k.hp<=0?'froh':'grant',k.vx&&T>>3&1);const sq=k.z=='anlauf'?3:0;g.save();blit(g,s,k.x-cx-4,k.y-cy-5+sq+(k.hp<=0?Math.abs(Math.sin(T*.12))*-5:0),k.dir<0);g.restore()}
      if(k.an&&k.hp>0){const w=96,x=(VW-w)/2|0;ptxt(g,'Grant-Meter',VW/2,30,'#fff',1,'c','#1a1430');R(g,'#1a1430',x-2,39,w+4,9);R(g,'#5a2a40',x,41,w,5);R(g,'#ff5470',x,41,w*k.hp/k.max,5)}}
    if(p.wandel||!(p.inv&&T%8<3)||this.ende){if(p.stark){licht(g,p.x-cx+p.w/2,p.y-cy+p.h/2,p.h+T%4,.4);if(T%3==0)puff(p.x+5,p.y+10,['#ffc94a','#ff5470','#8fe3ff','#fff'][T%4],1,1.4)}const faul=p.still>280;const pose=faul?(this.wer=='jonas'?'zock':this.wer=='julian'?'cheer':'r'+(T>>3)%4):this.ende?'cheer':p.akt&&this.wer!='tina'?'act':!p.boden&&p.coy<5?'jump':Math.abs(p.vx)>.3?'r'+(Math.floor(p.anim)%4):'idle';const h=hero(this.wer,pose,this.opt,p.wandel&&(p.wandel>>2)%2?p.alt:p.gr);blit(g,h,p.x-cx+p.w/2-h.width/2,p.y-cy+p.h+(h.height>34?3:2)-h.height,p.dir<0)}
    for(const e of this.e)if(e.t=='tafel'&&Math.abs(e.x-p.x)<34&&Math.abs(e.y-p.y)<50)sprechblase(g,e.s,e.x-cx+10,e.y-cy-26);if(this.spT)sprechblase(g,this.sp,p.x-cx+5,p.y-cy-20);
    pMale(g,cx,cy);[[p.stark,480,p.kraft||'suppe'],[p.flott,600,'punsch'],[p.hopp,600,'socken']].filter(a=>a[0]).forEach(([v,m,t],i)=>{const y=24+i*18;if(v>90||T%16<10)g.drawImage(S[t](),4,y);R(g,'#1a1430',26,y+6,34,6);R(g,EXTRA[t][1],27,y+7,32*v/m,4)});hud(g,{herz:p.herz,lat:this.lat,kekse:this.kekse,koin:this.W.koin})}
}
