'use strict';
/* Chiptune mit Web Audio. Gemeinfreie Weihnachtslieder, dazu ein eigenes Lied für die Theaterbühne. */
const LIEDER={
 deck:{bpm:150,m:'G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4:1 B3:1 C4:2 G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4:1 B3:1 C4:2 D4:1.5 E4:.5 F4:1 D4:1 E4:1.5 F4:.5 G4:1 D4:1 E4:.5 F#4:.5 G4:1 A4:.5 B4:.5 C5:1 B4:1 A4:1 G4:2',b:'C C C C G C G C C C C C G C G C G G C G C G D G'},
 jingle:{bpm:190,m:'E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 E4:1 D4:1 D4:1 E4:1 D4:2 G4:2 E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 G4:1 G4:1 F4:1 D4:1 C4:4',b:'C C C C C C C C F F C C D D G G C C C C C C C C F F C C G G C C'},
 tanne:{bpm:118,m:'G3:.5 C4:.75 C4:.25 C4:1 D4:.5 E4:.75 E4:.25 E4:1.5 E4:.5 D4:.5 E4:.5 F4:1 B3:1 D4:1 C4:1.5 G3:.5 C4:.75 C4:.25 C4:1 D4:.5 E4:.75 E4:.25 E4:1.5 E4:.5 D4:.5 E4:.5 F4:1 B3:1 D4:1 C4:1.5',b:'C C C C G G C C C C C G G C'},
 wish:{bpm:176,m:'G4:1 C5:1 C5:.5 D5:.5 C5:.5 B4:.5 A4:1 A4:1 A4:1 D5:1 D5:.5 E5:.5 D5:.5 C5:.5 B4:1 G4:1 G4:1 E5:1 E5:.5 F5:.5 E5:.5 D5:.5 C5:1 A4:1 G4:.5 G4:.5 A4:1 D5:1 B4:1 C5:2',b:'C C F F D D G G E E F F G C'},
 gott:{bpm:184,m:'E4:1 E4:1 B4:1 B4:1 A4:1 G4:1 F#4:1 E4:1 D4:1 E4:1 F#4:1 G4:1 A4:1 B4:3 E4:1 E4:1 B4:1 B4:1 A4:1 G4:1 F#4:1 E4:1 D4:1 E4:1 F#4:1 G4:1 A4:1 B4:3',b:'E E E E E D D E E D G D D B E E E E E D D E E D G D B B'},
 buehne:{bpm:152,m:'E4:.5 G4:.5 C5:1 B4:.5 G4:1.5 D4:.5 G4:.5 B4:1 A4:.5 G4:1.5 C4:.5 E4:.5 A4:1 G4:.5 E4:1.5 F4:.5 A4:.5 C5:1 D5:1 B4:1 E5:.5 D5:.5 C5:1 G4:.5 E4:1.5 D5:.5 C5:.5 B4:1 G4:.5 D4:1.5 C5:.5 B4:.5 A4:1 E4:.5 C4:1.5 F4:.5 G4:.5 A4:.5 B4:.5 C5:2',b:'C C C C G G G G A A A A F F G G C C C C G G G G A A A A F G C C'},
 stille:{bpm:92,m:'G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 C5:1 G4:1 E4:1 G4:1.5 F4:.5 D4:1 C4:6',b:'C C C C C C C C C C C C G G G G G G C C C C C C F F F F F F C C C C C C F F F F F F C C C C C C G G G G G G C C C C C C C C C G G G C C C C C C',soft:1}
};
const NT={C:0,'C#':1,D:2,'D#':3,E:4,F:5,'F#':6,G:7,'G#':8,A:9,'A#':10,B:11};
const hz=n=>{const m=/^([A-G]#?)(\d)$/.exec(n);return 440*Math.pow(2,(NT[m[1]]+12*(+m[2]+1)-69)/12)};
const Ton={ac:null,an:true,lied:null,i:0,t:0,bi:0,bt:0,
 /* iPhone: Als Medienwiedergabe anmelden, damit der Stummschalter das Spiel nicht verstummen lässt */
 laut(){try{if(navigator.audioSession){navigator.audioSession.type='playback';return}}catch(e){}
  if(!/iP(hone|ad|od)/.test(navigator.userAgent))return;if(!this.leise){const n=4000,b=new Uint8Array(44+n).fill(128),v=new DataView(b.buffer),t=(o,x)=>[...x].forEach((c,i)=>b[o+i]=c.charCodeAt(0));t(0,'RIFF');v.setUint32(4,36+n,true);t(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);t(36,'data');v.setUint32(40,n,true);
   this.leise=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));this.leise.loop=true;this.leise.setAttribute('playsinline','')}if(this.leise.paused)this.leise.play().catch(()=>{})},
 init(){if(!document.hidden)this.laut();if(!this.ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;this.ac=new A();this.mg=this.ac.createGain();this.mg.gain.value=.5;this.mg.connect(this.ac.destination);
   setInterval(()=>this.tick(),60)}if(this.ac.state!='running'&&!document.hidden)this.ac.resume()},
 piep(f,d,typ='square',v=.12,t=0,f2){if(!this.ac||!this.an||this.ac.state!='running')return;t=t||this.ac.currentTime;const o=this.ac.createOscillator(),g=this.ac.createGain();o.type=typ;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(this.mg);o.start(t);o.stop(t+d+.02)},
 spiel(n){if(this.name==n)return;this.name=n;const L=LIEDER[n];if(!L){this.lied=null;return}this.lied={...L,m:L.m.split(' ').map(x=>{const[a,b]=x.split(':');return[hz(a),+b]}),b:L.b.split(' ')};this.i=this.bi=0;this.t=this.bt=0},
 tick(){const a=this.ac,L=this.lied;if(!a||!L||!this.an||a.state!='running'||this.still)return;const s=60/L.bpm,now=a.currentTime;if(this.t<now){this.t=this.bt=now+.08;this.i=this.bi=0}
  while(this.t<now+.25){const[f,d]=L.m[this.i];this.piep(f,d*s*(L.soft?1.2:.85),L.soft?'triangle':'square',L.soft?.2:.055,this.t);if(L.soft)this.piep(f*2,d*s*.8,'sine',.04,this.t);this.t+=d*s;this.i=(this.i+1)%L.m.length;if(!this.i)break}
  while(this.bt<this.t-.001){const n=L.b[this.bi%L.b.length];this.piep(hz(n+(this.bi%2&&!L.soft?'3':'2')),s*.7,'triangle',.15,this.bt);this.bt+=s;this.bi++;}
  if(!this.i){this.bt=this.t;this.bi=0}},
 fx(n){const a=this.ac;if(!a)return;const t=a.currentTime,p=(f,d,ty,v,o=0,f2)=>this.piep(f,d,ty,v,t+o,f2);
  if(n=='aus'){[523,494,440,392,330,262].forEach((f,i)=>p(f,.16,'square',.09,i*.15));return p(196,.5,'triangle',.16,.92,98)}
  ({sprung:()=>p(260,.16,'square',.07,0,620),muenze:()=>{p(988,.07,'square',.07);p(1319,.2,'square',.07,.07)},stampf:()=>p(300,.14,'square',.12,0,90),aua:()=>p(320,.35,'sawtooth',.12,0,80),
   lat:()=>[659,784,988,1319].forEach((f,i)=>p(f,.16,'square',.08,i*.07)),klick:()=>p(700,.05,'square',.06),dreh:()=>p(420,.07,'triangle',.2,0,640),zu:()=>p(170,.1,'square',.1,0,110),wasser:()=>p(900+Math.random()*500,.05,'sine',.05,0,400),zisch:()=>p(1400,.25,'sawtooth',.04,0,200),kiste:()=>{p(180,.12,'sawtooth',.13,0,60);p(520,.06,'square',.05)},dash:()=>p(200,.2,'sawtooth',.07,0,900),gross:()=>[392,523,659,784,1047].forEach((f,i)=>p(f,.12,'square',.09,i*.055,f*1.12)),klein:()=>[659,494,370,247].forEach((f,i)=>p(f,.11,'square',.11,i*.06,f*.8)),extra:()=>[523,784,659,988,1319].forEach((f,i)=>p(f,.12,'triangle',.2,i*.06)),
   feder:()=>p(220,.3,'square',.09,0,1100),
   miau:()=>{p(620,.16,'triangle',.22,0,980);p(980,.32,'triangle',.2,.15,520)},platsch:()=>p(700,.25,'sine',.16,0,120),reihe:()=>[523,659,784,1047].forEach((f,i)=>p(f,.14,'square',.08,i*.06)),sieg:()=>[523,523,523,698,880,784,698,880,1047].forEach((f,i)=>p(f,i==8?.6:.14,'square',.09,i*.12)),bumm:()=>p(150,.5,'triangle',.25,0,40)})[n]?.()},
 // Joni singt bei jedem Druck den nächsten Ton von „Jingle Bells“
 si:0,sing(){const n='E5 E5 E5 E5 E5 E5 E5 G5 C5 D5 E5 F5 F5 F5 F5 E5 E5 E5 D5 D5 E5 D5 G5'.split(' ');const f=hz(n[this.si++%n.length]);this.piep(f,.3,'triangle',.25);this.piep(f*1.005,.25,'sine',.1)}
};
