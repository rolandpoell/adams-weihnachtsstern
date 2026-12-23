'use strict';
/* Pixelgrafik: alles wird im Code gezeichnet, es gibt keine Bilddateien. */
const cache={};
function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function outline(c,col=[26,20,48]){
  const g=c.getContext('2d'),w=c.width,h=c.height,im=g.getImageData(0,0,w,h),s=new Uint8ClampedArray(im.data),d=im.data;
  const op=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&s[(y*w+x)*4+3]>0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!op(x,y)&&(op(x-1,y)||op(x+1,y)||op(x,y-1)||op(x,y+1))){const i=(y*w+x)*4;d[i]=col[0];d[i+1]=col[1];d[i+2]=col[2];d[i+3]=255}
  g.putImageData(im,0,0)}
function spr(key,w,h,fn,ol=true){if(cache[key])return cache[key];const c=mk(w,h),g=c.getContext('2d',{willReadFrequently:true});fn(g);if(ol)outline(c);return cache[key]=c}
const R=(g,c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
function ell(g,c,cx,cy,rx,ry=rx){g.fillStyle=c;for(let y=Math.ceil(-ry);y<=ry;y++){const k=Math.floor(rx*Math.sqrt(Math.max(0,1-(y*y)/((ry+.3)*(ry+.3)))));g.fillRect(Math.round(cx-k),Math.round(cy+y),2*k+1,1)}}
function tri(g,c,cx,y,h,k){g.fillStyle=c;for(let i=0;i<h;i++){const w=Math.floor(i*k);g.fillRect(Math.round(cx-w),Math.round(y+i),2*w+1,1)}}
function blit(g,s,x,y,flip){x=Math.round(x);y=Math.round(y);if(!flip)return g.drawImage(s,x,y);g.save();g.translate(x+s.width,y);g.scale(-1,1);g.drawImage(s,0,0);g.restore()}

/* 5×7-Pixelschrift, spaltenweise */
const GL={A:'7C1211127C',B:'7F49494936',C:'3E41414122',D:'7F4141413E',E:'7F49494941',F:'7F09090901',G:'3E41415173',H:'7F0808087F',I:'00417F4100',J:'2040413F01',K:'7F08142241',L:'7F40404040',M:'7F021C027F',N:'7F0408107F',O:'3E4141413E',P:'7F09090906',Q:'3E4151215E',R:'7F09192946',S:'2649494932',T:'03017F0103',U:'3F4040403F',V:'1F2040201F',W:'3F4038403F',X:'6314081463',Y:'0304780403',Z:'6159494D43',
0:'3E5149453E',1:'00427F4000',2:'7249494946',3:'2141494D33',4:'1814127F10',5:'2745454539',6:'3C4A494931',7:'4121110907',8:'3649494936',9:'464949291E','!':'00005F0000','.':'0060600000',',':'0080703000','-':'0808080808',':':'0000360000','/':'2010080402','+':'08083E0808','?':'0201590906','&':'3649562050',"'":'0000070000','♥':'0C1E3C1E0C','★':'043C1F3C04','▶':'7F3E1C0800'};
function ptxt(g,s,x,y,c='#fff',k=1,al='l',sh){
  s=String(s).toUpperCase().replace(/ß/g,'SS').replace(/[’‘]/g,"'").replace(/…/g,'...');const w=s.length*6*k-k;x=Math.round(al=='c'?x-w/2:al=='r'?x-w:x);y=Math.round(y);
  if(sh)ptxt(g,s,x+k,y+k,sh,k);g.fillStyle=c;
  for(const ch of s){let b={Ä:'A',Ö:'O',Ü:'U'}[ch];if(b){g.fillRect(x+k,y-2*k,k,k);g.fillRect(x+3*k,y-2*k,k,k)}else b=ch;const m=GL[b];
    if(m)for(let i=0;i<5;i++){const v=parseInt(m.substr(i*2,2),16);for(let j=0;j<8;j++)if(v>>j&1)g.fillRect(x+i*k,y+j*k,k,k)}
    x+=6*k}
  return w}

/* Figuren */
const LOOK={
 jonas:{dy:1,skin:'#f6cba8',sh:'#e3a987',hair:'#5a4136',hair2:'#7a5c4c',top:'#454452',top2:'#33323e',leg:'#4a4658',shoe:'#e9e4f5'},
 julian:{dy:3,skin:'#f8cfae',sh:'#ea9f8d',hair:'#5f473b',hair2:'#806353',top:'#2f4a80',top2:'#22365f',leg:'#33313f',shoe:'#d9364a'},
 tina:{dy:0,skin:'#f8d2b4',sh:'#e8ab90',hair:'#f0e6cf',hair2:'#cbbb9c',top:'#34303f',top2:'#24202d',leg:'#565b7a',shoe:'#ff6fa3'},
 harald:{dy:0,skin:'#f2c4a0',sh:'#d99c7a',hair:'#7d6f66',hair2:'#b3aaa3',top:'#d1a628',top2:'#a9831b',leg:'#3f4a66',shoe:'#7ed957'},
 oma:{dy:1,skin:'#f6cdb0',sh:'#e6a58c',hair:'#85745c',hair2:'#c2b291',top:'#8ec0ea',top2:'#6a9dcb',leg:'#2b3a66',shoe:'#3a2a2a'},
 roland:{dy:0,skin:'#f0c29e',sh:'#d99c7a',hair:'#6f6156',hair2:'#9a8c80',top:'#f4f6fc',top2:'#cfd6e6',leg:'#4c6a5c',shoe:'#fff'},
 daniela:{dy:0,skin:'#f6cdb0',sh:'#e3a588',hair:'#2c1f20',hair2:'#47322f',top:'#ff7a5c',top2:'#e0583e',leg:'#a9b8c4',shoe:'#fff'},
 emil:{dy:2,skin:'#f6cba8',sh:'#e3a987',hair:'#2f2220',hair2:'#4d3a33',top:'#8e2347',top2:'#24407f',leg:'#1f2440',shoe:'#fff'},
 marlena:{dy:4,skin:'#f8d2b4',sh:'#e8ab90',hair:'#6b4a34',hair2:'#8f6848',top:'#a9e0d0',top2:'#e8a0d4',leg:'#e8d9cf',shoe:'#ff6fa3'}
};
/* gr: 0 klein, 1 normal, 2 riesig */
function hero(who,pose='idle',opt='',gr=1){
 if(gr==2){const k='R'+who+pose+opt;if(cache[k])return cache[k];const a=hero(who,pose,opt),c=mk(35,45),g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(a,0,0,35,45);return cache[k]=c}
 const kl=gr===0;
 return spr('h'+who+pose+opt+(kl?'k':''),26,34,g=>{
  const L=LOOK[who],P=(c,x,y,w,h)=>R(g,c,x,y+2,w,h),fw=opt=='fw',mus=opt=='mus',duck=pose=='duck'||kl,tief=kl&&pose=='duck'?2:0,dy=duck?0:L.dy;
  const b=pose=='r1'||pose=='r3'?-1:0;const top=fw?'#2b3557':mus?'#3a3f5c':L.top,top2=fw?'#1f2742':mus?'#2a2e47':L.top2,leg=fw?'#2b3557':mus?'#75705a':L.leg,shoe=fw?'#1c1a26':mus?'#fff':L.shoe;
  const lg=(x,y0,h0)=>{const h=Math.max(1,h0-dy),y=y0+h0-h;P(leg,x,y,3,h);P(shoe,x,y+h,4,2);if(fw)P('#ffe14a',x,y+h-2,3,1)};
  if(kl){if(pose=='r0'){lg(6,27,2);lg(15,26,2)}else if(pose=='r1'||pose=='r3'){lg(10,27,2);lg(12,27,2)}else if(pose=='r2'){lg(15,27,2);lg(7,26,2)}else if(pose=='jump'){lg(7,26,2);lg(15,25,2)}else{lg(8,27,2);lg(14,27,2)}}
  else if(duck){lg(8,26,3);lg(14,26,3)}
  else if(pose=='r0'){lg(6,24,3);lg(15,24,4)}else if(pose=='r1'){lg(11,24,4);lg(12,24,5)}
  else if(pose=='r2'){lg(15,23,4);lg(7,24,4)}else if(pose=='r3'){lg(12,24,4);lg(10,24,5)}
  else if(pose=='jump'){lg(7,24,3);lg(15,22,3)}else{lg(8,24,5);lg(14,24,5)}
  const ty=kl?24+b+tief:duck?21:17+b+dy,th=kl?4-tief/2:duck?6:8,hy=kl?9+b+tief:duck?6:b+dy;
  if(who=='tina'||who=='daniela'||who=='marlena'){const la=who=='tina'&&!duck?6:0;P(L.hair2,3,hy+7,6,9+la);P(L.hair,4,hy+6,5,8+la);if(la)P('#fff3c9',5,hy+8,1,11)}
  P(top2,8,ty,9,th);P(top,9,ty,8,th-1);
  if(who=='oma'){P(top2,6,ty+1,13,th-1);P(top,7,ty+1,12,th-2);P('#b9dcf7',12,ty,4,1);P(top2,14,ty+1,1,3)}
  if(who=='harald'&&!fw){P(top2,11,ty,5,1);P('#6e5410',13,ty+1,1,3)}
  if(who=='tina')P('#ffd76a',13,ty+1);
  if(who=='jonas'&&!duck){P('#d9364a',11,ty+2,4,2);P('#fff',11,ty+4,5,1)}
  if(who=='julian'&&!fw&&!mus){P('#63b36a',12,ty+3,3,2)}
  if(mus){for(let i=0;i<(kl?3:9);i+=3){P('#d9b98a',8+i,ty,1,th-1);P('#b5603c',8,ty+1+i,9,1)}}
  if(who=='emil'){for(let i=0;i<8;i+=4)P('#24407f',9+i,ty,2,th-1);P('#ffd23c',12,ty+3,2,2)}
  if(who=='marlena'){P('#ff9fc0',10,ty+3,5,2);P('#ffc27a',12,ty+4,3,2);P('#c79ae8',9,ty+5,4,2)}
  if(fw){P('#ffe14a',8,ty+3,9,1);P('#dfe6f5',8,ty+4,9,1)}
  const hand=L.skin;
  if(kl){if(pose=='cheer'||pose=='jump'){P(top2,17,ty-1,2,3);P(hand,18,ty-3,2,2);P(top2,6,ty-1,2,3);P(hand,5,ty-3,2,2)}else if(pose=='act'){P(top2,15,ty+1,4,2);P(hand,19,ty+1,2,2)}else{P(top2,6,ty+1,2,2);P(hand,6,ty+3,2,1);P(top2,17,ty+1,2,2);P(hand,17,ty+3,2,1)}}
  else if(pose=='cheer'||pose=='jump'){P(top2,17,ty-4,2,6);P(hand,17,ty-6,2,2);P(top2,6,ty+(pose=='jump'?0:-4),2,5);P(hand,6,ty+(pose=='jump'?5:-6),2,2)}
  else if(pose=='act'){P(top2,15,ty+1,5,2);P(hand,20,ty+1,2,2)}
  else if(pose=='r0'){P(top2,16,ty+2,3,2);P(hand,19,ty+1,2,2);P(top2,6,ty+2,2,3)}
  else if(pose=='r2'){P(top2,10,ty+2,3,4);P(hand,9,ty+5,2,2)}
  else{P(top2,7,ty+1,2,5);P(hand,7,ty+6,2,2);P(top2,16,ty+1,2,5);P(hand,16,ty+6,2,2)}
  // Kopf
  P(L.skin,7,hy+6,11,10);P(L.skin,8,hy+5,9,12);P(L.sh,8,hy+16,8,1);
  P(L.sh,8,hy+11,1,2);P('#2a1c2e',13,hy+10,1,3);P('#2a1c2e',16,hy+10,1,3);P('#f49a94',12,hy+13,1,1);P('#f49a94',17,hy+13,1,1);P('#a8433f',14,hy+14,2,1);
  if(who=='jonas'){P(L.hair,7,hy+4,10,2);P(L.hair,8,hy+3,8,1);P(L.hair,6,hy+5,2,5);P(L.hair2,10,hy+3,5,1)}
  if(who=='roland'){P(L.hair,7,hy+3,11,3);P(L.hair,6,hy+4,3,5);P(L.hair2,10,hy+2,6,2);P(L.hair,9,hy+14,9,3);P(L.hair,8,hy+12,2,3);P('#fff',14,hy+14,3,1)}
  if(who=='daniela'){P(L.hair,7,hy+3,11,4);P(L.hair,5,hy+5,4,11);P(L.hair,16,hy+5,2,3);P(L.hair2,9,hy+4,5,1)}
  if(who=='emil'){P(L.hair,6,hy+2,12,5);P(L.hair,5,hy+4,4,5);P(L.hair2,8,hy+2,2,2);P(L.hair2,13,hy+3,2,2);P(L.hair,11,hy+7,3,1)}
  if(who=='marlena'){P(L.hair,7,hy+3,10,3);P(L.hair,5,hy+4,4,12);P(L.hair,16,hy+4,2,4);P(L.hair2,5,hy+8,2,2);P(L.hair2,6,hy+12,2,2);P(L.hair2,9,hy+4,4,1)}
  if(who=='julian'){P(L.hair,7,hy+4,10,2);P(L.hair,8,hy+3,8,1);P(L.hair,6,hy+5,2,5);P(L.hair2,9,hy+3,4,1);P('#f6a79c',15,hy+12,2,1)}
  if(who=='tina'){P(L.hair,7,hy+2,10,5);P(L.hair,4,hy+4,6,9);P(L.hair,15,hy+5,3,2);P('#fff3c9',9,hy+4,5,1)}
  if(who=='harald'){P(L.skin,8,hy+4,9,2);P('#ffe3cc',10,hy+4,3,1);P(L.hair,9,hy+13,9,3);P(L.hair,10,hy+16,7,2);P(L.hair2,12,hy+16,4,1);P(L.hair,13,hy+12,5,1);P('#a8433f',14,hy+14,2,1);P(L.hair,8,hy+12,2,3)}
  if(who=='oma'){P(L.hair,7,hy+1,10,5);P(L.hair,5,hy+3,4,6);P(L.hair,16,hy+3,2,3);P(L.hair2,8,hy+2,5,1);P(L.hair2,11,hy+4,5,1);P(L.hair2,6,hy+5,1,3);P(L.skin,8,hy+15,10,2)}
  if(mus||who=='emil'||who=='daniela'||who=='oma'){const c=mus?'#1a1430':who=='emil'?'#dfe8f5':who=='oma'?'#8a8a98':'#c07a5a';P(c,12,hy+9,3,1);P(c,16,hy+9,3,1);P(c,12,hy+13,2,1);P(c,16,hy+13,2,1);P(c,9,hy+10,3,1);P(c,15,hy+10,1,1)}
  if(pose=='zock'){P('#262038',14,ty+3,8,5);P('#8fe3ff',16,ty+4,4,3);P('#ff4d5e',13,ty+3,2,5);P('#35b6ff',21,ty+3,2,5);P(hand,13,ty+6,2,2);P(hand,20,ty+7,2,2)}
  if(mus&&(pose=='idle'||pose=='cheer')){P('#7a4a2c',20,ty-6,1,16);P('#f2d060',18,ty+9,5,3)}
  if(fw){P('#d9364a',6,hy+2,12,4);P('#d9364a',8,hy+1,8,2);P('#ffe14a',5,hy+6,15,1);P('#ffe14a',11,hy+1,2,4);P('#fff',14,hy+3,2,1)}
  if(opt=='xm'){P('#d9364a',8,hy+1,9,3);P('#d9364a',6,hy-1,8,3);P('#d9364a',4,hy+1,3,3);P('#fff',3,hy+4,3,3);P('#fff',7,hy+4,11,2)}
 })}
function wichtel(mood='grant',f=0){return spr('w'+mood+f,28,36,g=>{const P=(c,x,y,w,h)=>R(g,c,x,y,w,h);
  P('#3a2a2a',7,31,6,3);P('#3a2a2a',15+f,31,6,3);P('#6a4632',7,20,14,12);P('#8a5f42',9,20,10,11);P('#d8a23a',7,27,14,2);P('#6a4632',4-0,21+f,4,7);P('#6a4632',20,21-f,4,7);
  P('#e9a987',4,27+f,3,3);P('#e9a987',21,27-f,3,3);
  P('#e9b595',7,13,14,7);P('#c9cfe0',7,18,14,6);P('#dfe4f0',9,19,10,7);P('#dfe4f0',12,26,4,2);
  P('#f08a78',12,15,5,4);P('#2a1c2e',9,14,2,2);P('#2a1c2e',18,14,2,2);
  P('#2f7d4f',5,9,18,4);P('#2f7d4f',8,5,12,4);P('#2f7d4f',11,2,8,3);P('#2f7d4f',17,1,6,3);P('#ffc94a',22,2,3,3);P('#1f5c39',5,11,18,2);
  if(mood=='grant'){P('#55606f',8,12,4,1);P('#55606f',11,13,2,1);P('#55606f',17,12,4,1);P('#55606f',16,13,2,1);P('#5a2a30',13,22,3,1)}else{P('#a8433f',12,21,5,1);P('#a8433f',13,22,3,1);P('#f49a94',7,17,2,1);P('#f49a94',20,17,2,1)}
 })}
/* Dialogporträts 44×44 */
function portrait(who){return spr('p'+who,44,44,g=>{
  const E=(c,x,y,rx,ry)=>ell(g,c,x,y,rx,ry),P=(c,x,y,w,h)=>R(g,c,x,y,w,h);
  if(who=='wichtel'){g.save();g.imageSmoothingEnabled=false;g.drawImage(wichtel(),2,0,24,28,0,0,44,51);g.restore();return}
  const L=LOOK[who];
  if(who=='tina'){E(L.hair2,22,22,15,16);P(L.hair,7,20,7,14);P(L.hair,31,20,6,12)}
  if(who=='oma')E(L.hair,22,17,15,13);
  E(L.top,22,46,18,11);P(L.sh,18,31,9,6);
  if(who=='oma'){P('#ff5fa8',15,37,15,8);P('#ff93c4',18,37,9,1)}
  if(who=='harald'){P(L.top2,12,36,21,3);P('#6e5410',18,38,1,5);P('#6e5410',26,38,1,5)}
  if(who=='tina'){P('#ffd76a',18,37,2,1);P('#ffd76a',25,37,2,1);P('#ffd76a',20,38,5,1)}
  if(who=='julian'){P('#4a4654',17,36,11,8);P('#d8f23c',18,40,9,2)}
  if(who=='jonas'){P('#1f3550',20,40,5,4);P('#1f3550',24,37,1,5)}
  E(L.sh,8,22,3,4);E(L.sh,36,22,3,4);E(L.skin,22,21,13,14);
  for(const x of[15,26]){P('#fff',x,20,4,4);P('#2a1c2e',x+1,20,2,4);P('#fff',x+1,20,1,1)}
  const br={tina:'#a98a52',harald:'#7a6a5f',oma:L.hair}[who]||L.hair;P(br,14,17,5,1);P(br,26,17,5,1);
  P(L.sh,21,25,3,1);E('#f7a59d',13,27,2,1);E('#f7a59d',31,27,2,1);
  if(who=='jonas'){E(L.hair,22,9,13,6);P(L.hair,8,10,4,9);P(L.hair,33,10,4,8);E(L.hair2,18,6,5,2);E(L.hair2,27,7,4,2);P(L.hair,13,13,6,2);P(L.hair,24,13,5,1)}
  if(who=='julian'){E(L.hair,22,9,13,6);P(L.hair,8,10,4,10);P(L.hair,33,10,4,8);P(L.hair,12,13,14,2);P(L.hair,15,15,6,1);E(L.hair2,20,6,6,1)}
  if(who=='tina'){E(L.hair,20,9,13,5);P(L.hair,7,11,5,14);P(L.hair,32,9,5,13);P(L.hair,12,13,9,2);P('#fff3c9',12,8,12,1);P('#fff3c9',9,14,1,10)}
  if(who=='oma'){E(L.hair,22,8,14,6);P(L.hair,8,10,4,11);P(L.hair,33,10,4,11);P(L.hair,12,13,7,2);P(L.hair,23,13,9,1);E(L.hair2,18,6,8,1);E(L.hair2,27,9,4,1);P(L.hair2,12,9,5,1);const b='#4a4a58';for(const x of[14,25]){P(b,x,23,7,1);P(b,x,26,7,1);P(b,x,23,1,4);P(b,x+6,23,1,4)}P(b,21,23,4,1);P(b,9,22,5,1);P(b,32,22,4,1)}
  if(who=='harald'){E('#ffe3cc',17,11,4,2);E(L.hair,22,32,9,5);P(L.hair,10,24,3,8);P(L.hair,32,24,3,8);P(L.hair,15,27,15,3);E(L.hair2,22,34,4,2);P(L.skin,18,30,9,1)}
  P('#8c2f35',18,30,9,1);P('#fff',19,30,7,1);P('#8c2f35',19,31,7,1);P('#8c2f35',17,29,1,1);P('#8c2f35',27,29,1,1);
 })}
/* Große Porträts aus bilder/leute.png, sonst die gezeichneten */
const LEUTE=['tina','oma','harald','jonas','julian','wichtel','mucki','hecht'];
const POR=who=>{const i=LEUTE.indexOf(who);if(i>=0&&BILD.leute){const c=mk(100,100);c.getContext('2d').drawImage(BILD.leute,i*100,0,100,100,0,0,100,100);return c}
  const c=mk(44,44),g=c.getContext('2d');if(S[who]){g.imageSmoothingEnabled=false;const s=S[who]();g.drawImage(s,(44-s.width*1.7)/2,(44-s.height*1.7)/2,s.width*1.7,s.height*1.7)}else g.drawImage(portrait(who),0,0);return c};
const figur=(w,pose,opt)=>w=='mucki'?S.mucki(pose=='cheer'?'sitz':(T>>4)%2?'geh1':'geh0'):hero(w,pose,opt);
let SCHNITZEL=false;

/* Gegenstände */
const S={
 schnitzel:()=>spr('schnitzel',16,14,g=>{ell(g,'#b9742c',7,7,6,4);ell(g,'#e3a04a',7,6,5,3);R(g,'#f6c877',4,5,2,1);R(g,'#f6c877',8,7,2,1);R(g,'#fff27a',9,3,4,3);R(g,'#f2d23c',10,4,2,2)}),
 reh:()=>spr('reh',22,16,g=>{ell(g,'#dfe6f5',10,12,9,2);ell(g,'#6e3420',10,8,7,4);ell(g,'#93492c',9,7,5,2);R(g,'#c97a52',6,6,3,1);R(g,'#fff',17,5,3,2);R(g,'#fff',19,4,2,4);R(g,'#2f9e5f',4,11,2,1);R(g,'#d9364a',14,11,2,2)}),
 suppe:()=>spr('suppe',24,20,g=>{R(g,'#fff',8,0,1,2);R(g,'#fff',9,2,1,2);R(g,'#fff',14,1,1,2);R(g,'#fff',13,3,1,1);ell(g,'#1a1430',11,11,11,8);ell(g,'#3f6fc4',11,11,10,7);ell(g,'#6f9bea',9,12,6,4);R(g,'#fff',5,14,12,1);ell(g,'#1a1430',11,8,11,4);ell(g,'#fff',11,8,10,3);ell(g,'#d98a1e',11,8,8,2);for(const[x,y,w]of[[5,7,4],[8,9,5],[11,6,4],[14,8,4]])R(g,'#ffe9a8',x,y,w,1);R(g,'#3f8f3a',10,8,2,1);R(g,'#3f8f3a',15,7,1,1)}),
 knoedel:()=>spr('knoedel',18,16,g=>{ell(g,'#cfae72',8,8,7,6);ell(g,'#f3dfae',8,7,6,5);ell(g,'#fff6da',6,5,3,2);for(const[x,y,c]of[[5,8,'#4f9a4a'],[10,5,'#4f9a4a'],[11,10,'#4f9a4a'],[8,10,'#b9803e'],[12,7,'#b9803e'],[7,6,'#b9803e']])R(g,c,x,y,2,1)}),
 punsch:()=>spr('punsch',18,18,g=>{R(g,'#fff',4,1,1,2);R(g,'#fff',8,1,1,2);R(g,'#d9364a',2,5,10,11);R(g,'#ff6b7e',2,5,2,11);R(g,'#8e1c33',3,5,8,2);R(g,'#ffb52e',5,5,3,1);R(g,'#d9364a',12,7,3,2);R(g,'#d9364a',14,8,2,5);R(g,'#d9364a',12,12,3,2);R(g,'#fff',5,9,5,1);R(g,'#fff',7,8,1,4)}),
 socken:()=>spr('socken',18,18,g=>{R(g,'#fff',6,1,7,4);R(g,'#dfe6f5',6,3,7,1);for(let i=0;i<3;i++){R(g,i%2?'#fff':'#2f9e5f',7,5+i*2,6,2)}R(g,'#2f9e5f',4,11,9,4);R(g,'#fff',2,11,4,4);R(g,'#1f7a46',5,14,8,1)}),
 kuchen:()=>spr('kuchen',18,16,g=>{R(g,'#8a4c22',2,7,13,7);R(g,'#b9713c',2,7,13,2);R(g,'#fff',2,4,13,3);R(g,'#ffd0dc',2,10,13,1);ell(g,'#d9364a',8,3,2,2)}),
 mucki:p=>spr('mucki'+p,26,22,g=>{const o='#ee8133',d='#c05a1e',w='#fff8ee',P=(c,x,y,a,b)=>R(g,c,x,y,a,b);
   const kopf=(x,y,zu)=>{P(o,x,y+2,11,6);P(o,x+1,y+1,9,8);P(o,x,y,3,2);P(o,x+8,y,3,2);P(o,x,y-1,2,1);P(o,x+9,y-1,2,1);P('#ffb3a6',x+1,y,1,1);P('#ffb3a6',x+9,y,1,1);
     P(d,x+3,y+1,1,2);P(d,x+7,y+1,1,2);P(d,x,y+4,1,1);P(d,x+10,y+4,1,1);P(d,x,y+6,1,1);P(d,x+10,y+6,1,1);P(w,x+5,y+1,1,4);P(w,x+3,y+6,5,3);P(w,x+2,y+7,7,1);
     if(zu){P('#2a1c2e',x+2,y+5,2,1);P('#2a1c2e',x+7,y+5,2,1)}else{P('#1a1430',x+2,y+4,2,2);P('#1a1430',x+7,y+4,2,2);P('#8fe08a',x+2,y+4,1,1);P('#8fe08a',x+8,y+4,1,1)}P('#ff7d8a',x+5,y+6,1,1);P(d,x+4,y+7,1,1);P(d,x+6,y+7,1,1)};
   if(p=='schlaf'){ell(g,o,11,16,9,4);for(let i=0;i<3;i++)P(d,5+i*4,12,1,3);P(o,3,18,14,2);P(w,15,18,3,2);P(d,7,18,1,2);P(d,11,18,1,2);kopf(13,10,1);return}
   if(p=='sitz'){P(o,2,18,7,2);P(d,4,18,1,2);P(w,1,17,2,2);ell(g,o,11,15,5,5);P(d,6,13,3,1);P(d,6,16,3,1);P(w,12,12,4,8);P(o,11,18,2,1);P(w,10,19,3,1);P(w,14,19,3,1);kopf(9,3);return}
   const f=p=='geh1'?1:0;P(o,2,7,2,5);P(w,1+f,5,2,2);P(o,2,11,4,2);P(o,4,11,13,5);P(d,7,11,1,3);P(d,10,11,1,3);P(d,13,11,1,3);P(w,6,15,9,1);for(const[x,h]of[[4+f,1],[7-f,0],[12+f,1],[15-f,0]]){P(h?d:o,x,16,2,3);P(w,x,19,2,1)}kopf(12,5)}),
 fisch:(k,f)=>spr('fisch'+k+f,k=='herbert'?54:k=='hecht'?34:24,k=='herbert'?26:16,g=>{const P=(c,x,y,a,b)=>R(g,c,x,y,a,b);
   if(k=='stiefel'){P('#3f6b4a',8,2,7,10);P('#3f6b4a',8,9,13,5);P('#26422e',8,13,13,1);P('#6fa07b',8,2,7,2);return}
   if(k=='hose'){P('#fff',4,3,16,4);P('#fff',4,6,6,7);P('#fff',14,6,6,7);P('#d9364a',6,4,2,2);P('#d9364a',12,4,2,2);P('#d9364a',16,8,2,2);P('#d9364a',6,9,2,2);return}
   const c={rein:['#c9d8ea','#8fa6c4','#fff'],saib:['#e8703c','#a8432a','#ffd9b0'],hecht:['#6f9a4a','#48682e','#d6e3a8'],gold:['#ffc94a','#d9902a','#fff3c0'],herbert:['#5d8a3c','#38561f','#d6e3a8']}[k];
   if(k=='herbert'){ell(g,c[0],25,13,18,7);ell(g,c[2],27,17,13,3);P(c[0],38,10,13,6);P(c[2],40,14,11,2);P('#fff',42,13,1,1);P('#fff',46,13,1,1);tri(g,c[1],23,2,6,.8);P(c[1],3,6+f*2,5,14-f*4);P(c[0],7,10,4,6);for(let i=0;i<5;i++)P(c[2],14+i*5,9+i%2*3,2,1);P('#fff',37,8,4,4);P('#1a1430',39,9,2,2);P('#8a8a94',44,16,3,1);P('#8a8a94',48,16,3,1);return}
   const L=k=='hecht'?1.5:1;ell(g,c[0],12*L,8,7*L,4);ell(g,c[2],12*L,10,5*L,1);P(c[1],2,4+f,3,8-f*2);P(c[1],4,7,3,2);P(c[1],11*L,3,5,2);P('#fff',17*L-1,6,2,2);P('#1a1430',17*L,6,1,2);if(k=='hecht')P(c[0],28,8,4,2)}),
 wolle:()=>spr('wolle',12,12,g=>{ell(g,'#e0486a',5,5,4,4);R(g,'#ff93ac',3,3,5,1);R(g,'#ff93ac',4,6,4,1);R(g,'#a82a48',2,5,2,1)}),
 leckerli:()=>spr('leckerli',12,10,g=>{ell(g,'#d99a5a',5,4,3,3);R(g,'#d99a5a',8,2,2,5);R(g,'#7a4a2c',4,3,1,1)}),
 korb:()=>spr('korb',30,16,g=>{R(g,'#b9803e',2,3,26,3);R(g,'#8a5a28',4,6,22,8);for(let i=0;i<6;i++)R(g,'#c99350',5+i*4,7,2,6);R(g,'#c99350',4,9,22,1)}),
 besen:()=>spr('besen',30,12,g=>{R(g,'#8a5a30',10,5,18,2);R(g,'#f2d060',2,2,9,8);R(g,'#c9a030',2,4,8,1);R(g,'#c9a030',2,7,8,1);R(g,'#d9364a',10,3,2,6)}),
 tafel:()=>spr('tafel',22,24,g=>{R(g,'#7a4f30',9,10,4,13);R(g,'#c08a58',1,1,20,11);R(g,'#e0b07a',1,1,20,2);R(g,'#6a4028',4,5,14,1);R(g,'#6a4028',4,8,10,1)}),
 fall:k=>spr('fall'+k,16,18,g=>{const P=(c,x,y,a,b)=>R(g,c,x,y,a,b);if(k<3){const c=['#ff5470','#ffc94a','#8fe3ff'][k];ell(g,c,7,9,5,5);P('#fff',4,6,2,3);P('#c9a030',6,2,3,3)}else if(k==3){P('#5590cc',5,2,6,3);P('#8fc7ff',3,6,10,9);P('#fff',4,9,8,2);P('#5590cc',6,4,4,3)}else{P('#a8433f',2,4,12,10);P('#fff',4,5,9,8);P('#a8433f',3,4,2,10)}}),
 keks:f=>SCHNITZEL?S.schnitzel():spr('keks'+f,14,14,g=>{const w=[6,4,1,4][f];ell(g,'#d9903f',7,7,w,5);ell(g,'#f2b765',7,6,Math.max(0,w-1),4);if(w>3){R(g,'#d9364a',5,5,2,2);R(g,'#1f8a5a',8,7,2,2)}}),
 note:f=>spr('note'+f,14,14,g=>{const c=['#ffd76a','#ff9fc0','#8fe3ff'][f%3];ell(g,c,4,10,2,2);R(g,c,6,2,2,9);R(g,c,8,2,4,2);R(g,c,10,4,2,2)}),
 herz:()=>spr('herz',13,12,g=>{ell(g,'#ff5470',4,4,2,2);ell(g,'#ff5470',8,4,2,2);for(let i=0;i<5;i++)R(g,'#ff5470',2+i,5+i,9-2*i,1);R(g,'#ffc2cc',3,3,2,1)}),
 herz0:()=>spr('herz0',13,12,g=>{ell(g,'#41486e',4,4,2,2);ell(g,'#41486e',8,4,2,2);for(let i=0;i<5;i++)R(g,'#41486e',2+i,5+i,9-2*i,1)}),
 lat:()=>spr('lat',14,20,g=>{R(g,'#5a5570',5,1,4,1);R(g,'#5a5570',4,2,1,3);R(g,'#5a5570',9,2,1,3);R(g,'#2c2840',3,5,8,2);R(g,'#ffb52e',3,7,8,8);R(g,'#fff2b8',5,8,4,6);R(g,'#2c2840',3,7,1,8);R(g,'#2c2840',10,7,1,8);R(g,'#2c2840',2,15,10,3)}),
 lat0:()=>spr('lat0',14,20,g=>{R(g,'#41486e',5,1,4,1);R(g,'#41486e',4,2,1,3);R(g,'#41486e',9,2,1,3);R(g,'#41486e',3,5,8,2);R(g,'#2b335c',3,7,8,8);R(g,'#41486e',2,15,10,3)}),
 zacke:()=>spr('zacke',16,26,g=>{for(let i=0;i<16;i++){const w=Math.floor(i/2.7);R(g,'#ffc94a',8-w,2+i,2*w+1,1);R(g,'#fff0b0',8-w,2+i,Math.max(1,w),1)}for(let i=0;i<6;i++)R(g,'#e89a1c',3+i,18+i,11-2*i,1)}),
 stern:(n=8)=>spr('stern'+n,64,64,g=>{for(let k=0;k<8;k++){const a=k*Math.PI/4-Math.PI/2,on=k<n,len=k%2?21:29;for(let r=0;r<=len;r+=.5){const w=(1-r/len)*8;for(let s=-w;s<=w;s+=.5){R(g,on?(s<0?'#ffe08a':'#f0a52a'):(s<0?'#46538f':'#36427a'),32+Math.cos(a)*r-Math.sin(a)*s,32+Math.sin(a)*r+Math.cos(a)*s)}}}ell(g,n>=8?'#fff6d0':'#5b69a8',32,32,5,5)}),
 grant:(f,h)=>spr('grant'+f+h,20,18,g=>{ell(g,'#c9d9f5',10,9,8,7);ell(g,'#fff',9,8,7,6);R(g,'#2a1c2e',6,8,2,2);R(g,'#2a1c2e',12,8,2,2);if(h){R(g,'#d9364a',8,11,4,1);R(g,'#ff9fb0',4,10,2,1);R(g,'#ff9fb0',14,10,2,1)}else{R(g,'#2a1c2e',5,6,2,1);R(g,'#2a1c2e',7,7);R(g,'#2a1c2e',13,6,2,1);R(g,'#2a1c2e',12,7);R(g,'#2a1c2e',8,12,4,1)}R(g,'#ff8a3c',9,9,3,2);R(g,'#6a4632',4+f*2,16,4,1);R(g,'#6a4632',12-f*2,16,4,1)}),
 wurm:(f,h)=>spr('wurm'+f+h,22,16,g=>{for(let i=0;i<4;i++){const y=10-(i%2==f?2:0);ell(g,i%2?'#e8a35c':'#f2bd7c',5+i*4,y,3,3)}ell(g,'#f2bd7c',17,7,3,4);R(g,'#2a1c2e',16,5,1,2);R(g,'#2a1c2e',19,5,1,2);R(g,h?'#d9364a':'#fff',16,9,4,1);R(g,'#ffc94a',14,2,6,2)}),
 funke:(f,h)=>spr('funke'+f+h,18,20,g=>{const s=f?1:-1;ell(g,'#ff6a2b',9,12,6,6);R(g,'#ff6a2b',6+s,3,4,6);R(g,'#ff6a2b',11,5+f,3,4);ell(g,'#ffc23c',9,14,4,4);R(g,'#2a1c2e',6,11,2,2);R(g,'#2a1c2e',11,11,2,2);R(g,'#2a1c2e',8,15,3,1)}),
 kraehe:(f,h)=>spr('kraehe'+f+h,24,18,g=>{ell(g,'#39405f',12,10,6,4);ell(g,'#39405f',18,7,3,3);R(g,'#ffb52e',21,7,3,2);R(g,'#fff',18,6,2,2);R(g,'#2a1c2e',19,6);if(f){R(g,'#566090',7,2,6,7);R(g,'#566090',5,1,5,4)}else{R(g,'#566090',7,10,6,6);R(g,'#566090',5,13,5,4)}R(g,'#39405f',2,9,5,3)}),
 feuer:f=>spr('feuer'+f,18,22,g=>{const o=[0,2,-1][f];ell(g,'#e8432b',9,15,7,5);tri(g,'#e8432b',9+o,1,13,.5);tri(g,'#e8432b',4,8,7,.4);tri(g,'#e8432b',14,7,8,.4);ell(g,'#ff9a2b',9,16,5,4);tri(g,'#ff9a2b',9-o/2,7,8,.5);ell(g,'#fff0a0',9,18,3,2)}),
 saege:f=>spr('saege'+f,26,26,g=>{for(let k=0;k<12;k++){const a=(k+f*.5)*Math.PI/6;R(g,'#eef4ff',12+Math.cos(a)*10,12+Math.sin(a)*10,3,3)}ell(g,'#b9c4dd',13,13,9,9);ell(g,'#8b97b8',13,13,6,6);ell(g,'#d9364a',13,13,2,2)}),
 feder:f=>spr('feder'+f,18,16,g=>{const y=f?8:2;R(g,'#fff',1,y,16,2);R(g,'#d9364a',1,y+2,16,12-y);for(let i=0;i<4;i++)R(g,'#ffc94a',2+i*4,y+3,1,10-y)}),
 zahnrad:f=>spr('zahnrad'+f,14,14,g=>{for(let k=0;k<6;k++){const a=(k+f*.5)*Math.PI/3;R(g,'#dfe6f5',6+Math.cos(a)*4.5,6+Math.sin(a)*4.500,3,3)}ell(g,'#aab6d4',7,7,4,4);ell(g,'#3d4870',7,7,1,1)}),
 ball:()=>spr('ball',12,12,g=>{ell(g,'#c9d9f5',6,6,4,4);ell(g,'#fff',5,5,3,3)}),
 fahne:on=>spr('fahne'+on,20,34,g=>{R(g,'#7a5a3c',3,2,2,31);if(on){R(g,'#d9364a',5,3,12,10);R(g,'#fff',5,6,12,4)}else{R(g,'#5b6694',5,14,12,10)}}),
 fuchs:()=>spr('fuchs',22,18,g=>{R(g,'#f08a3c',5,8,10,6);R(g,'#f08a3c',12,4,7,7);R(g,'#f08a3c',12,2,2,3);R(g,'#f08a3c',17,2,2,3);R(g,'#fff',14,8,6,3);R(g,'#2a1c2e',14,6,1,2);R(g,'#2a1c2e',17,6,1,2);R(g,'#2a1c2e',19,8);R(g,'#f08a3c',1,5,5,4);R(g,'#fff',1,4,3,3);R(g,'#5a2f1a',6,14,2,2);R(g,'#5a2f1a',12,14,2,2)}),
 eule:()=>spr('eule',18,20,g=>{ell(g,'#8a6a9e',9,11,6,7);ell(g,'#d9c4e8',9,13,3,4);R(g,'#8a6a9e',3,2,3,4);R(g,'#8a6a9e',12,2,3,4);ell(g,'#fff',6,8,2,2);ell(g,'#fff',12,8,2,2);R(g,'#2a1c2e',6,8,2,2);R(g,'#2a1c2e',11,8,2,2);R(g,'#ffb52e',8,10,2,2)}),
 kroete:()=>spr('kroete',24,16,g=>{ell(g,'#3fa66b',10,8,8,5);R(g,'#2b7a4d',6,6,3,3);R(g,'#2b7a4d',11,5,3,3);R(g,'#9ad17c',2,12,17,2);R(g,'#9ad17c',17,5,5,6);R(g,'#2a1c2e',19,6,1,2);R(g,'#9ad17c',4,13,3,2);R(g,'#9ad17c',14,13,3,2)}),
 schlange:()=>spr('schlange',24,16,g=>{const c='#e8d3a0',d='#8a5a30';R(g,c,2,11,17,3);R(g,c,4,7,12,3);R(g,c,14,3,3,6);R(g,c,14,2,7,5);for(let i=0;i<4;i++){R(g,d,4+i*4,11,2,2);R(g,d,5+i*3,7,1,2)}R(g,'#2a1c2e',18,3,1,2);R(g,'#d9364a',21,5,2,1)}),
 igel:()=>spr('igel',22,16,g=>{ell(g,'#6a4a34',9,8,7,5);for(let i=0;i<6;i++)R(g,'#a98260',3+i*2,4+(i%2)*3,1,4);R(g,'#f2cfa6',13,7,6,5);R(g,'#2a1c2e',15,8,1,2);R(g,'#2a1c2e',19,9,1,2);R(g,'#f2cfa6',6,13,2,1);R(g,'#f2cfa6',13,13,2,1)}),
 schneemann:c=>spr('sm'+c,20,34,g=>{ell(g,'#dbe6fa',10,25,7,7);ell(g,'#fff',9,24,6,6);ell(g,'#dbe6fa',10,12,5,5);ell(g,'#fff',9,11,4,4);R(g,c,5,16,11,2);R(g,c,13,17,3,6);R(g,'#2a1c2e',7,10,1,2);R(g,'#2a1c2e',12,10,1,2);R(g,'#ff8a3c',9,12,5,2);R(g,'#3a3350',6,2,8,5);R(g,'#3a3350',4,6,12,2);R(g,c,6,5,8,1)}),
 baum:()=>spr('baum',90,130,g=>{R(g,'#6a4632',40,112,10,16);for(let k=0;k<4;k++){tri(g,'#1a5a45',45,6+k*24,34,.62+k*.18);tri(g,'#2a8060',43,6+k*24,30,.5+k*.16)}const c=['#ffc94a','#ff5470','#8fe3ff','#ff9fc0'];let q=7;for(let i=0;i<34;i++){q=(q*73+41)%997;const y=24+q%84,k=(q*31)%100/100-.5;const w=((y-6)%24+10)*(.6+Math.floor((y-6)/24)*.17);ell(g,c[i%4],45+k*2*w,y,1+i%2,1+i%2)}})
};
const licht=(g,x,y,r,a=.22)=>{g.save();g.globalAlpha=a;ell(g,'#ffd76a',x,y,r,r);g.globalAlpha=a*.8;ell(g,'#ffe9a8',x,y,r*.6,r*.6);g.restore()};

/* Kacheln & Hintergründe je Welt */
const WELT={
 stadt:{sky:['#141c4a','#3a3f86','#8a6aa8'],erde:['#5d5a86','#4a4772'],kap:'#f4f8ff',stein:['#a0587a','#7d4262'],brett:'#b98452',koin:'note',feind:'grant',flocken:1},
 holz:{sky:['#6b4329','#7d5033','#7d5033'],erde:['#a86f3f','#8a5730'],kap:'#e7b878',stein:['#c48a50','#a36f3b'],brett:'#e0a864',koin:'keks',feind:'wurm'},
 dach:{sky:['#2a1c4a','#7a3560','#f08a4c'],erde:['#a8453f','#8a3436'],kap:'#f4f8ff',stein:['#8b6a78','#6f525f'],brett:'#c08a58',koin:'keks',feind:'funke',flocken:1},
 heim:{sky:['#0d1436','#1f2f6a','#3f5fa0'],erde:['#4a5f8a','#3b4d74'],kap:'#ffffff',stein:['#5a86a8','#456a8a'],brett:'#a8744a',koin:'keks',feind:'grant',flocken:1}
};
function tile(w,t,v){return spr('t'+w+t+v,16,16,g=>{const W=WELT[w],P=(c,x,y,a,b)=>R(g,c,x,y,a,b);
  if(t==1){P(W.erde[0],0,0,16,16);if(w=='dach'){for(let y=0;y<4;y++)for(let x=0;x<3;x++)P(W.erde[1],(x*8+(y%2)*4)%16,y*4+3,7,1)}else if(w=='holz'){P(W.erde[1],0,7,16,1);P(W.erde[1],0,15,16,1);P(W.erde[1],v*5+2,0,1,7);P(W.erde[1],12-v*3,8,1,7)}else{P(W.erde[1],0,7,16,1);P(W.erde[1],0,15,16,1);P(W.erde[1],4,0,1,7);P(W.erde[1],11,8,1,7)}}
  if(t==10){g.drawImage(tile(w,1,v),0,0);P(W.kap,0,0,16,4);P(W.kap,1+v,4,4,2);P(W.kap,9,4,5,1+v);if(w!='holz')P('#c5d6f5',0,3,2,1)}
  if(t==2){P(W.stein[0],0,0,16,16);P(W.stein[1],0,7,16,1);P(W.stein[1],0,15,16,1);P(W.stein[1],7,0,1,7);P(W.stein[1],2,8,1,7);P(W.stein[1],12,8,1,7);if(w!='holz')P(W.kap,0,0,16,2)}
  if(t==3){P(W.brett,0,0,16,6);P('#00000030',0,4,16,2);P(w=='holz'?'#f4cf92':W.kap,0,0,16,2);P('#00000025',7,2,1,4)}
  if(t==4){P('#d9364a',0,0,16,16);P('#ff6b7e',0,0,16,2);P('#8e1c33',0,14,16,2);P('#ffc94a',6,0,4,16);P('#ffc94a',0,6,16,4);P('#fff0b0',7,7,2,2);P('#ffc94a',3,1,4,3);P('#ffc94a',9,1,4,3)}
  if(t==5){P('#5b567a',0,0,16,16);P('#7d779e',0,0,16,2);P('#453f61',0,14,16,2);P('#453f61',7,2,2,12)}
  if(t==6){P('#b87a3e',0,0,16,16);P('#8a5626',0,0,16,2);P('#8a5626',0,14,16,2);P('#8a5626',0,0,2,16);P('#8a5626',14,0,2,16);for(let i=0;i<12;i++)P('#8a5626',2+i,2+i,2,1);P('#e2a862',3,3,3,1)}
 },false)}
function himmel(g,w,VW,VH){const s=WELT[w]?WELT[w].sky:w;const k=8,n=Math.ceil(VH/k);const h=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));
  for(let i=0;i<n;i++){const t=i/(n-1)*(s.length-1),j=Math.min(s.length-2,Math.floor(t)),f=t-j,a=h(s[j]),b=h(s[j+1]);g.fillStyle='rgb('+a.map((v,q)=>Math.round(v+(b[q]-v)*f))+')';g.fillRect(0,i*k,VW,k)}}
const rnd=s=>{let a=s;return()=>{a=(a*16807)%2147483647;return(a&0xffff)/0x10000}};
function haus(g,x,y,w,h,c,d,r,fen='#ffd76a',seed=1){const q=rnd(seed*97+3);R(g,c,x,y-h,w,h);tri(g,d,x+w/2,y-h-w*.42,Math.ceil(w*.42)+1,1.24);tri(g,'#e6eeff',x+w/2,y-h-w*.42,Math.ceil(w*.2),1.2);
  for(let i=6;i<h-8;i+=13)for(let j=5;j<w-7;j+=11){R(g,q()<.68?fen:'#2a2f5c',x+j,y-h+i,5,7);R(g,c,x+j+2,y-h+i,1,7)}}
function turm(g,x,y,c,d){R(g,c,x,y-92,26,92);R(g,d,x-2,y-94,30,4);tri(g,d,x+13,y-122,29,.52);R(g,'#ffc94a',x+12,y-128,2,7);ell(g,'#fff3cf',x+13,y-78,6,6);R(g,'#2a1c2e',x+13,y-83,1,6);R(g,'#2a1c2e',x+13,y-78,4,1);R(g,'#ffd76a',x+5,y-60,5,8);R(g,'#ffd76a',x+16,y-60,5,8);R(g,'#1b1d42',x+7,y-22,12,22);ell(g,'#1b1d42',x+13,y-22,6,6)}
/* Hintergrundbilder: gespiegelt aneinandergehängt laufen sie nahtlos weiter */
const BILD={};
function ladeBilder(){return Promise.all(['stadt','holz','dach','heim','lauf','turm','titel','ende','rohr','keks','leute','see','stube'].map(n=>new Promise(ok=>{const i=new Image();i.onload=()=>{if(i.width>i.height&&n!='leute'){const c=mk(i.width*2,i.height),g=c.getContext('2d');g.drawImage(i,0,0);g.translate(i.width*2,0);g.scale(-1,1);g.drawImage(i,0,0);BILD[n]=c}else BILD[n]=i;ok()};i.onerror=ok;i.src='bilder/'+n+'.png'})))}
function cover(g,n,VW,VH,ay=1){const i=BILD[n];if(!i)return himmel(g,['#0d1436','#3f5fa0'],VW,VH);const k=Math.max(VW/i.width,VH/i.height),w=i.width*k,h=i.height*k;g.imageSmoothingEnabled=false;g.drawImage(i,Math.round((VW-w)/2),Math.round((VH-h)*ay),Math.round(w),Math.round(h))}
function para(g,img,off,y,VW){let x=-((off%img.width)+img.width)%img.width;for(;x<VW;x+=img.width)g.drawImage(img,Math.round(x),Math.round(y))}
const FL=Array.from({length:70},(_,i)=>[(i*97)%500,(i*61)%600,.3+(i%5)*.14,i%4==0?2:1]);
function schnee(g,t,VW,VH,cx=0,n=50){g.fillStyle='#ffffffd0';for(let i=0;i<n;i++){const f=FL[i];const x=((f[0]+Math.sin(t*.01+i)*9-cx*(.3+f[2]*.6))%VW+VW)%VW,y=(f[1]+t*f[2])%VH;g.fillRect(x|0,y|0,f[3],f[3])}}
function sterne(g,t,VW,VH){for(let i=0;i<46;i++){const x=(i*131)%480%VW,y=(i*67)%Math.round(VH*.5);R(g,(t/20+i|0)%9?'#cfdcff':'#fff',x,y)}}
