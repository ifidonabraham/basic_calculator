import {T,nz,V,cl,lerp,pr,eo,eio,rnd,mat,glow,mesh,canvasTex,sprite,points,draw,look,lv,studio,cam3,label,rrShape,rings,headphones,waveBeads} from './kit3d.js';
const wt=(l,i)=>WORDS.filter(w=>w[3]==l)[i][1],L=LINES;
const ORG='#ff8a3c',CY='#35e0ff',Y0=1.0;
const shots=[];const shot=(a,f)=>shots.push({a,f});
const cam=cam3(44);
const bump=(t,t0,k=9)=>t<t0?0:Math.exp(-(t-t0)*k);
const colO=new T.Color(ORG),colC=new T.Color(CY),tmp=new T.Color();
// ---------- bus interior (world violet outside the windows) ----------
function bus(skip){const s=studio({world:'violet',floor:false,keyP:[1,8,4],keyI:1.5,hemi:1.1,far:70,near:18});const M=(c,o)=>mat(c,{roughness:.6,...o});
 s.add(mesh(new T.BoxGeometry(5,.2,52),M('#3d3a57'),[0,-.1,-14]));s.add(mesh(new T.BoxGeometry(5,.2,52),M('#ebe8f8'),[0,3.4,-14]));
 for(const x of[-2.5,2.5]){s.add(mesh(new T.BoxGeometry(.2,1.2,52),M('#7b4fc4'),[x,.6,-14]));s.add(mesh(new T.BoxGeometry(.2,.4,52),M('#ebe8f8'),[x,3.2,-14]));for(let i=0;i<22;i++)s.add(mesh(new T.BoxGeometry(.24,2,.24),M('#ebe8f8'),[x,2.2,3-i*2.4]))}
 const SC=['#ff7a59','#ffb03b'];
 for(let r=0;r<11;r++){const z=1-r*2.4;for(const sx of[-1,1]){if(!(skip&&sx==1&&r==3)){s.add(mesh(new T.BoxGeometry(1.5,.4,1.1),M(SC[0]),[sx*1.62,.8,z]));s.add(mesh(new T.BoxGeometry(1.5,1.35,.22),M(SC[r%2]),[sx*1.62,1.5,z+.5]));s.add(mesh(new T.BoxGeometry(1.3,.6,.9),M('#2a2740'),[sx*1.62,.3,z]))}
  if(!(skip&&sx==1&&(r==2||r==3)))s.add(mesh(new T.CylinderGeometry(.04,.04,3.3,10),M('#dcdce8',{metalness:.7,roughness:.3}),[sx*.78,1.65,z-1.2]))}}
 for(const x of[-.78,.78]){const r=mesh(new T.CylinderGeometry(.035,.035,52,8),M('#dcdce8',{metalness:.7,roughness:.3}),[x,3.1,-14]);r.rotation.x=Math.PI/2;s.add(r)}
 for(let i=0;i<14;i++)s.add(mesh(new T.BoxGeometry(.7,.04,1.4),glow('#fff4e0',1.1),[0,3.27,2-i*3.4],false));
 const LP=[];for(let i=0;i<12;i++)for(const x of[-4.2,4.2]){const m=mesh(new T.BoxGeometry(.16,2.6,.16),glow('#ffd9a0',1.2),[x,1.6,0],false);s.add(m);LP.push([m,i])}
 s.userData.lp=t=>LP.forEach(([m,i])=>{m.position.z=(((i*6+t*26)%72)+72)%72-40});
 return s}
// two noise waves meet head-on along the aisle (local x of the beads = -z): returns update(t)
function pair(s,{xh,hit,A=.85,w=2.2,k=2.5,vo=14,vc=10}){const len=26,o=waveBeads(260,ORG,.085,len,1.35),c=waveBeads(260,'#22b8ea',.085,len,1.35),sm=waveBeads(200,'#ffffff',.1,len,1.7);
 for(const q of[o,c,sm]){q.rotation.y=Math.PI/2;s.add(q)}
 const fl=sprite('#ffffff',6,0);fl.position.set(0,Y0+.3,-xh);s.add(fl);const rg=rings('#ffffff',3,.05);rg.rotation.x=Math.PI/2;rg.position.set(0,Y0,-xh);s.add(rg);
 return t=>{const d=Math.max(0,hit-t),xo=xh+vo*d,xc=xh-vc*d,f=1-eo(pr(t,hit,hit+.2));o.visible=c.visible=t>hit-1.8&&t<hit+.3;sm.visible=t>hit-.02&&t<hit+1.6;
  const F=(x0,sg)=>x=>{const dd=x-x0,e=Math.exp(-Math.pow(dd/w,2));return e<.01?[Y0,0,0]:[Y0,sg*A*f*e*Math.sin(k*dd),(.5+1.1*e)*(.35+.65*f)]};o.set(F(xo,1));c.set(F(xc,-1));
  sm.set(x=>{const dd=x-xh,e=Math.exp(-Math.pow(dd/3,2)),q=Math.max(0,1-(t-hit)/1.4);return[Y0,.03*Math.sin(9*dd-t*20),1.1*e*q]});
  fl.material.opacity=.7*bump(t,hit,6);rg.run(t,hit,1.0,3.4)}}
// ---------- a seated person, faces -z ----------
function person(){const g=new T.Group(),sk=mat('#e9b48a',{roughness:.6}),sh=mat('#2a8fd4',{roughness:.7}),dk=mat('#222233',{roughness:.7});
 g.add(mesh(new T.CapsuleGeometry(.4,.55,8,16),sh,[0,0,0]));g.add(mesh(new T.SphereGeometry(.33,24,18),sk,[0,.82,0]));
 const hair=mesh(new T.SphereGeometry(.345,24,18,0,Math.PI*2,0,Math.PI*.5),mat('#241711'),[0,.84,.01]);g.add(hair);
 for(const s of[-1,1]){g.add(mesh(new T.SphereGeometry(.035,8,8),dk,[s*.12,.82,-.3],false));const th=mesh(new T.CapsuleGeometry(.16,.5,6,12),dk,[s*.2,-.35,-.4]);th.rotation.x=Math.PI/2;g.add(th);g.add(mesh(new T.CapsuleGeometry(.14,.5,6,12),dk,[s*.2,-.65,-.72]))}
 const hp=headphones();hp.scale.setScalar(.34);hp.position.set(0,.82,0);g.add(hp);g.userData.hp=hp;return g}
const note=(col)=>{const g=new T.Group(),m=glow(col,1.6);g.add(mesh(new T.SphereGeometry(.2,14,10),m,[0,0,0],false));g.children[0].scale.set(1.2,.85,.8);g.add(mesh(new T.BoxGeometry(.06,.75,.06),m,[.2,.4,0],false));const f=mesh(new T.BoxGeometry(.3,.08,.06),m,[.33,.75,0],false);f.rotation.z=-.5;g.add(f);return g};
// ---------- 1 HOOK: two waves smash in a bus aisle ----------
shot(0,()=>{const s=bus();const u1=pair(s,{xh:-1.6,hit:.9,A:.66,k:2.3,vo:15,vc:9}),u2=pair(s,{xh:-3.4,hit:1.95,A:.72,w:2.6,k:2.0,vo:13,vc:9});
 return t=>{s.userData.lp(t);u1(t);u2(t);const e=bump(t,.9,8)*Math.sin(t*75)+1.4*bump(t,1.95,6)*Math.sin(t*62);
  const z=12.2-2.8*eo(pr(t,0,2.9));look(cam,[.1+.05*Math.sin(t*1.2),2.75+.05*e,z],[0,1.0,-8],.03*(1-pr(t,0,2.9))+.01*e);draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 2 microphone listens ----------
shot(L[1][0],()=>{const s=studio({world:'teal',floorY:-2.2,keyP:[-3,7,5],keyI:1.6,hemi:1.0});const a=L[1][0];
 s.add(mesh(new T.CylinderGeometry(.34,.4,1.7,24),mat('#e8e4f0',{roughness:.5}),[0,-1.45,0]));s.add(mesh(new T.SphereGeometry(.86,36,24),mat('#ece8f4',{roughness:.45}),[0,0,0]));
 const H=headphones();s.add(H);const mic=H.userData.mics[0];
 const rg=[...Array(7)].map(()=>{const m=new T.Mesh(new T.TorusGeometry(1.15,.06,10,56),glow(ORG,1.8,{transparent:true,opacity:0,depthWrite:false}));m.rotation.y=Math.PI/2;s.add(m);return m});
 const lb=label('MIC',1.25,{k:.36,color:'#fff',bg:'#1b1140',stroke:'#05301a'});lb.position.set(-1.8,.8,.9);s.add(lb);const hl=sprite(CY,1.4,0);hl.position.set(-1.28,.32,.2);s.add(hl);
 return t=>{rg.forEach((m,i)=>{const u=((t*.8+i/7)%1);m.position.x=lerp(-10,-1.5,u);const sc=lerp(1.8,1,eo(u));m.scale.setScalar(sc);m.material.opacity=u<.93?.9:Math.max(0,.9*(1-(u-.93)/.07))});
  const q=pr(t,wt(1,2)-.05,wt(1,2)+.15);lb.visible=q>0;lb.scale.setScalar(Math.max(.01,eo(q)*(1+.25*Math.sin(Math.PI*q))));lb.position.y=.8+.05*Math.sin(t*4);hl.material.opacity=.5+.4*Math.sin(t*16);hl.scale.setScalar(1.1+.4*Math.sin(t*9));
  const k=pr(t,a,L[2][0]);look(cam,[lerp(-4.8,-3.2,eio(k)),lerp(1.1,.6,k),lerp(5.4,2.9,eio(k))],[lerp(-.6,-1.2,k),.25,.1],lerp(.1,-.05,k));H.rotation.y=.1*Math.sin(t*1.5);draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 3 flipped upside down ----------
shot(L[2][0],()=>{const s=studio({bg:'#0b0636',floorC:'#1a0f5c',grid:'#8a6bff',floorY:-1.6,hemi:.9,keyI:1.2,keyP:[2,7,6],fog:.02});s.fog=new T.Fog('#0b0636',14,46);const a=L[2][0];
 const w=waveBeads(230,ORG,.085,6.6);w.position.y=.15;s.add(w);const gate=new T.Mesh(new T.TorusGeometry(1.6,.06,12,64),glow('#ffffff',1.7));gate.rotation.y=Math.PI/2;s.add(gate);const g2=gate.clone();g2.scale.setScalar(1.25);g2.material=glow('#a98bff',1.2);s.add(g2);
 const lb=label('FLIP',2.0,{k:.36,color:'#fff',bg:'#5a2bb0',stroke:'#1b1140'});lb.position.set(0,2.5,0);s.add(lb);const d=points(120,[10,6,8],.06,'#cbb8ff',.6);d.position.y=.5;s.add(d);
 return t=>{const am=1.2*Math.min(1,(t-a)*3+.4);w.set(x=>{const th=Math.PI*eo(pr(x,-.6,.6)),y=am*Math.sin(3.1*x-7*(t-a));return[y*Math.cos(th),y*Math.sin(th),1]},x=>colO.clone().lerp(colC,eo(pr(x,-.4,.4))));
  gate.scale.setScalar(1+.06*Math.sin(t*10));g2.rotation.z=t*1.5;const q=pr(t,wt(2,6)-.1,wt(2,6)+.15);lb.visible=q>0;lb.scale.setScalar(Math.max(.01,eo(q)*(1+.25*Math.sin(Math.PI*q))));
  const k=pr(t,a,L[3][0]);const an=lerp(-.9,.55,eio(k));look(cam,[Math.sin(an)*8.6,lerp(1.9,.5,k),Math.cos(an)*8.6],[0,.2,0],lerp(.06,-.06,k));draw(s,cam,[.6,.5,.75],1.05)}});
// ---------- 4 oscilloscope: both go flat ----------
shot(L[3][0],()=>{const s=studio({world:'violet',floorY:-1.7,keyP:[-3,7,6],keyI:1.5,hemi:1.0});const a=L[3][0],fz=wt(3,8)+.05;
 s.add(mesh(new T.BoxGeometry(16,.5,9),mat('#c98b4a',{roughness:.5}),[0,-1.96,1]));s.add(mesh(new T.BoxGeometry(3.6,2.9,1.8),mat('#2d3140',{metalness:.5,roughness:.4}),[0,-.2,0]));
 const cv=document.createElement('canvas');cv.width=1024;cv.height=680;const x=cv.getContext('2d'),tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;const scr=new T.Mesh(new T.PlaneGeometry(3.0,1.99),new T.MeshBasicMaterial({map:tx,toneMapped:false}));scr.position.set(0,.4,.91);s.add(scr);
 for(let i=0;i<5;i++){const kb=mesh(new T.CylinderGeometry(.19,.19,.2,20),mat(['#ff8a3c','#35e0ff','#f4f4f8','#f4f4f8','#ffc928'][i],{metalness:.4}),[-1.2+i*.6,-1.15,.95]);kb.rotation.x=Math.PI/2;s.add(kb)}
 const rg=rings('#ffffff',3,.05);rg.position.set(0,.4,1.0);rg.rotation.x=Math.PI/2;s.add(rg);const fl=sprite('#ffffff',5,0);fl.position.set(0,.4,1.3);s.add(fl);
 return t=>{const dl=1.9*(1-eo(pr(t,a+.2,fz))),ph=5*t;x.fillStyle='#0b3347';x.fillRect(0,0,1024,680);x.strokeStyle='rgba(80,200,230,.18)';x.lineWidth=2;for(let i=0;i<=10;i++){x.beginPath();x.moveTo(i*102.4,0);x.lineTo(i*102.4,680);x.stroke()}for(let j=0;j<=6;j++){x.beginPath();x.moveTo(0,j*113.3);x.lineTo(1024,j*113.3);x.stroke()}
  const tr=(f,col,lw)=>{x.strokeStyle=col;x.lineWidth=lw;x.shadowColor=col;x.shadowBlur=22;x.beginPath();for(let i=0;i<=200;i++){const u=i/200,X=u*1024,Y=340-f(u*Math.PI*6)*190;i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();x.shadowBlur=0};
  tr(q=>.85*Math.sin(q-ph),ORG,10);tr(q=>-.85*Math.sin(q-ph-dl),CY,10);tr(q=>.85*Math.sin(q-ph)-.85*Math.sin(q-ph-dl),'#ffffff',t>=fz?14:7);tx.needsUpdate=true;
  fl.material.opacity=.9*bump(t,fz,7);rg.run(t,fz,1,2.4);const k=pr(t,a,L[4][0]);look(cam,[lerp(3.2,-.6,eio(k)),lerp(1.8,.6,k),lerp(10.5,7.6,eio(k))],[0,.35,.8],lerp(-.08,.04,k));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 5 loud bus goes quiet ----------
shot(L[4][0],()=>{const s=bus(1);const a=L[4][0],q=wt(4,5);const P=person();P.position.set(1.62,1.3,-3.4);s.add(P);
 const rg=rings(ORG,4,.07);rg.position.set(1.62,.1,-3.4);s.add(rg);const rc=rings(CY,3,.05);rc.position.set(1.62,2.1,-3.4);s.add(rc);
 const lo=label('LOUD',1.6,{k:.4,color:'#fff',bg:'#d9381e',stroke:'#3a0510'});lo.position.set(1.6,2.8,-3.4);s.add(lo);const qu=label('quiet',1.6,{k:.4,color:'#fff',bg:'#1c9a77',stroke:'#05301a'});qu.position.set(1.6,2.8,-3.4);qu.visible=false;qu.rotation.y=Math.PI;s.add(qu);
 return t=>{const ld=t<q,sh=ld?.035*Math.sin(t*80):0;P.position.y=1.3+sh;P.position.x=1.62+sh*.5;rg.run(t,a,.7,3.2);rg.visible=ld;rc.run(t,q,1.1,2);rc.visible=!ld;
  lo.visible=ld;lo.position.y=2.8+.04*Math.sin(t*50);lo.rotation.set(0,Math.PI,.05*Math.sin(t*37));qu.visible=!ld;const u=pr(t,q,q+.2);qu.scale.setScalar(Math.max(.01,eo(u)*(1+.3*Math.sin(Math.PI*u))));
  const k=pr(t,a,L[5][0]);look(cam,[lerp(-.55,-.2,k),lerp(2.3,2.2,k),lerp(-9.6,-8.4,eio(k))],[1.45,1.85,-3.5],lerp(.06,-.03,k));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 6 steady low rumbles: easy to cancel ----------
function rows(s,rowsY=[1.35,-.05,-1.45]){const o=waveBeads(200,ORG,.08,7,1.4),c=waveBeads(200,'#22b8ea',.08,7,1.3),w=waveBeads(200,'#ffffff',.085,7,1.5);o.position.y=rowsY[0];c.position.y=rowsY[1];w.position.y=rowsY[2];s.add(o,c,w);return{o,c,w}}
shot(L[5][0],()=>{const s=studio({world:'dusk',floorY:-2.5,keyP:[-3,7,5],keyI:1.6,hemi:1.0});const R=rows(s),a=L[5][0],d=points(120,[12,6,8],.07,'#ffe0b0',.5);d.position.y=1;s.add(d);const dot=sprite('#ffffff',.9,.95);s.add(dot);
 return t=>{const ph=2.2*t;R.o.set(x=>[.6*Math.sin(1.0*x-ph),0,1]);R.c.set(x=>[-.6*Math.sin(1.0*x-ph),0,1]);R.w.set(x=>[.012*Math.sin(5*x-ph*3),0,1]);dot.position.set(((t*2.5)%7)-3.5,-1.4,0);
  const k=pr(t,a,wt(5,8));look(cam,[lerp(-1.6,1.5,eio(k)),lerp(1.2,.6,k),lerp(10.5,9,k)],[0,.1,0],lerp(.05,-.05,k));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 7 engines (jet fan) ----------
shot(wt(5,8)-.1,()=>{const s=studio({world:'day',floor:false,keyP:[-3,6,8],keyI:1.7,hemi:1.0,far:60});const a=wt(5,8)-.1;
 const cs=mesh(new T.TorusGeometry(2.7,.45,24,72),mat('#9aa3ae',{metalness:.85,roughness:.28}),[0,0,0]);s.add(cs);const ins=mesh(new T.CylinderGeometry(2.55,2.55,1.4,64,1,true),mat('#59616c',{metalness:.7,roughness:.4,side:2}),[0,0,-.6]);ins.rotation.x=Math.PI/2;s.add(ins);
 const F=new T.Group();s.add(F);const cone=mesh(new T.ConeGeometry(.75,1.3,32),mat('#dfe3ea',{metalness:.8,roughness:.25}),[0,0,.55]);cone.rotation.x=Math.PI/2;F.add(cone);for(let i=0;i<22;i++){const b=mesh(new T.BoxGeometry(.5,1.9,.07),mat('#cfd6de',{metalness:.85,roughness:.3}));const g=new T.Group();b.position.y=1.5;b.rotation.y=.5;g.add(b);g.rotation.z=i/22*Math.PI*2;F.add(g)}
 const rg=rings(ORG,4,.07);rg.rotation.x=0;rg.children.forEach(m=>m.rotation.x=0);rg.position.z=.3;s.add(rg);
 return t=>{F.rotation.z=-t*34;rg.children.forEach((m,i)=>{const u=((t*1.4+i/4)%1);m.position.z=u*7;m.scale.setScalar(2.6+u*1.4);m.material.opacity=.9*(1-u)});
  const k=pr(t,a,L[6][0]);look(cam,[lerp(2.6,.8,k),lerp(1.2,.2,k),lerp(9.5,6.2,eio(k))],[0,0,0],lerp(.15,0,k));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 8 bang and talking slip through ----------
shot(L[6][0],()=>{const s=studio({bg:'#0b0636',floorC:'#1a0f5c',grid:'#8a6bff',floorY:-2.5,hemi:.9,keyI:1.2,keyP:[2,7,6],fog:.02});s.fog=new T.Fog('#0b0636',14,46);const R=rows(s),a=L[6][0],tb=wt(6,2),ts=wt(6,4);
 const bg=label('BANG!',2.1,{k:.4,color:'#fff',bg:'#d9381e',stroke:'#3a0510'});bg.position.set(0,2.55,.5);s.add(bg);const fl=sprite('#fff1d0',5,0);fl.position.set(0,1.3,.5);s.add(fl);const sd=label('hey!',1.5,{k:.4,color:'#fff',bg:'#5a2bb0',stroke:'#1b1140'});sd.position.set(-.8,2.55,.5);s.add(sd);
 return t=>{const xs=lerp(-4,4.5,pr(t,tb,tb+1.1)),sp=x=>2.1*Math.exp(-Math.pow((x-xs)/.32,2))*Math.sin(16*(x-xs));const talk=pr(t,ts,ts+.3)*(1-pr(t,ts+1.5,ts+1.9));
  const orf=x=>(t>tb?sp(x):0)+talk*.5*Math.sin(5.3*x-t*14)*Math.sin(2.1*x+t*3.3)+.12*Math.sin(x-t*2);R.o.set(x=>[orf(x),0,1]);
  const lag=x=>(t>tb+.5?-sp(x-1.7):0)-talk*.5*Math.sin(5.3*(x-.9)-t*14)*Math.sin(2.1*(x-.9)+t*3.3)-.12*Math.sin(x-t*2);R.c.set(x=>[lag(x),0,1]);R.w.set(x=>[orf(x)+lag(x),0,1]);
  fl.material.opacity=.55*bump(t,tb,8);const q=pr(t,tb,tb+.12);bg.visible=q>0&&t<ts-.1;bg.scale.setScalar(Math.max(.01,eo(q)*(1+.3*Math.sin(Math.PI*q))));const h=pr(t,ts,ts+.15);sd.visible=h>0&&t<ts+1.6;sd.scale.setScalar(Math.max(.01,eo(h)));
  const e=bump(t,tb,7)*Math.sin(t*80)*.12;const k=pr(t,a,L[7][0]);look(cam,[lerp(2.4,-1.8,eio(k))+e,lerp(.2,1.5,k)+e,lerp(9.4,8.4,k)],[0,.1,0],lerp(-.1,.07,k));draw(s,cam,[.6,.5,.75],1.05)}});
// ---------- 9 a 1936 patent ----------
shot(L[7][0],()=>{const s=studio({world:'warm',floorY:-.5,keyP:[-3,8,4],keyI:1.7,hemi:1.0});const a=L[7][0],hit=wt(7,5);
 s.add(mesh(new T.BoxGeometry(18,.5,12),mat('#8a5428',{roughness:.55}),[0,-.25,0]));
 const tex=canvasTex(1024,1400,(c,w,h)=>{c.fillStyle='#ecdfba';c.fillRect(0,0,w,h);for(let i=0;i<500;i++){c.fillStyle=`rgba(120,90,40,${.03+rnd(i)*.05})`;c.fillRect(rnd(i+1)*w,rnd(i+2)*h,2+rnd(i+3)*6,2+rnd(i+4)*6)}c.strokeStyle='#5a4326';c.lineWidth=6;c.strokeRect(50,50,w-100,h-100);c.fillStyle='#3a2a14';c.font='900 120px Georgia, serif';c.textAlign='center';c.fillText('PATENT',w/2,230);c.font='700 46px Georgia, serif';c.fillText('Method of silencing sound',w/2,310);
  c.lineWidth=5;c.strokeStyle='#7a2a12';c.beginPath();for(let i=0;i<=100;i++){const X=140+i*7.4,Y=560-110*Math.sin(i*.2);i?c.lineTo(X,Y):c.moveTo(X,Y)}c.stroke();c.strokeStyle='#124a6a';c.beginPath();for(let i=0;i<=100;i++){const X=140+i*7.4,Y=790+110*Math.sin(i*.2);i?c.lineTo(X,Y):c.moveTo(X,Y)}c.stroke();c.strokeStyle='#3a2a14';c.beginPath();c.moveTo(140,1020);c.lineTo(880,1020);c.stroke();
  c.fillStyle='rgba(60,45,20,.55)';for(let i=0;i<9;i++)c.fillRect(140,1120+i*18*1.6,i%3==2?380:740,10)});
 const paper=new T.Mesh(new T.PlaneGeometry(3.4,4.6),new T.MeshStandardMaterial({map:tex,roughness:.8}));paper.rotation.x=-Math.PI/2;paper.rotation.z=.12;paper.position.set(0,.02,0);paper.receiveShadow=true;s.add(paper);
 const stx=canvasTex(512,300,(c,w,h)=>{c.strokeStyle='#c4251f';c.fillStyle='#c4251f';c.lineWidth=14;c.beginPath();c.roundRect(14,14,w-28,h-28,24);c.stroke();c.font='900 190px Montserrat, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('1936',w/2,h/2+6)});
 const st=new T.Mesh(new T.PlaneGeometry(2.0,1.17),new T.MeshBasicMaterial({map:stx,transparent:true,opacity:0,depthWrite:false}));st.rotation.x=-Math.PI/2;st.rotation.z=.12-.28;s.add(st);const rg=rings('#ffd9a0',2,.04);rg.position.set(.5,.05,1.2);s.add(rg);const d=points(100,[10,6,8],.06,'#fff3dd',.5);d.position.y=2;s.add(d);
 return t=>{const u=pr(t,hit-.35,hit),yy=lerp(2.4,.06,u*u);st.position.set(.5,yy,1.2);st.material.opacity=t<hit-.35?0:t<hit?.55:1;st.scale.setScalar(lerp(1.7,1,u*u)*(1+.05*bump(t,hit,14)));rg.run(t,hit,.7,1.8);rg.visible=t>=hit;
  const k=pr(t,a,L[8][0]);look(cam,[lerp(-3.4,2.2,eio(k)),lerp(5.4,6.2,k),lerp(3.2,5.5,k)],[.3,0,.6],lerp(.15,-.08,k));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 10 cabin window, 1978 ----------
shot(L[8][0],()=>{const s=studio({world:'day',floor:false,keyP:[-3,6,6],keyI:1.4,hemi:1.0,far:60});const a=L[8][0],yr=wt(8,1);
 const sh=rrShape(7,6,.2);sh.holes.push(rrShape(1.5,2.1,.7));const wall=mesh(new T.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:false,curveSegments:16}),mat('#e9e6f2',{roughness:.7}),[0,0,0]);s.add(wall);
 const sky=new T.Mesh(new T.PlaneGeometry(40,26),new T.MeshBasicMaterial({map:canvasTex(8,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2d7fd0');g.addColorStop(.55,'#8cc2ee');g.addColorStop(1,'#eaf6ff');c.fillStyle=g;c.fillRect(0,0,w,h)}),fog:false}));sky.position.z=-6;s.add(sky);
 const wing=mesh(new T.BoxGeometry(11,.14,3),mat('#dfe5ee',{metalness:.5,roughness:.4}),[3.2,-1.3,-3]);wing.rotation.set(.05,-.2,-.14);s.add(wing);for(let i=0;i<7;i++){const c=sprite('#ffffff',5+rnd(i)*4,.8);c.position.set(-6+i*2.2,-3-rnd(i+4)*1.5,-5);s.add(c)}
 const tray=mesh(new T.BoxGeometry(5,.14,2.4),mat('#bfc4d2',{roughness:.5}),[0,-2.4,1.4]);s.add(tray);const H=headphones();H.scale.setScalar(.7);H.rotation.x=Math.PI/2;H.position.set(0,-2.1,1.4);s.add(H);
 const yl=label('1978',1.9,{k:.4,color:'#fff',bg:'#1b1140',stroke:'#05301a'});yl.position.set(0,1.0,.9);s.add(yl);
 return t=>{const q=pr(t,yr-.1,yr+.15);yl.visible=q>0;yl.scale.setScalar(Math.max(.01,eo(q)*(1+.3*Math.sin(Math.PI*q))));wing.rotation.z=-.14+.02*Math.sin(t*3);
  const k=pr(t,a,wt(8,6));look(cam,[lerp(-2.4,.3,eio(k))+.02*Math.sin(t*40),lerp(.9,.2,k),lerp(7.2,4.4,eio(k))],[0,-.2,0],lerp(.1,-.04,k));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 11 plane in flight ----------
function plane(){const g=new T.Group(),wh=mat('#e6ebf4',{roughness:.5,metalness:.1});const f=mesh(new T.CapsuleGeometry(.45,3.4,10,20),wh);f.rotation.z=Math.PI/2;g.add(f);{const nc=mesh(new T.ConeGeometry(.45,.9,20),mat('#ff7a59'),[2.4,0,0]);nc.rotation.z=-Math.PI/2;g.add(nc)}
 const w=mesh(new T.BoxGeometry(1.3,.08,6.4),mat('#c8d0de',{roughness:.5}),[.2,-.1,0]);w.rotation.y=.0;g.add(w);g.add(mesh(new T.BoxGeometry(.7,1,.08),mat('#ff7a59'),[-1.9,.65,0]));g.add(mesh(new T.BoxGeometry(.6,.06,2.2),wh,[-1.9,.2,0]));
 for(const z of[-1.7,1.7]){const en=mesh(new T.CylinderGeometry(.22,.22,.9,20),mat('#c9ced6',{metalness:.8}),[.5,-.4,z]);en.rotation.z=Math.PI/2;g.add(en)}return g}
shot(wt(8,6),()=>{const s=studio({world:'day',floor:false,keyP:[-3,8,6],keyI:1.3,hemi:.7,far:80,near:25});const a=wt(8,6),P=plane();P.scale.setScalar(1);s.add(P);for(let i=0;i<8;i++){const c=mesh(new T.SphereGeometry(1.6+rnd(i)*1.2,18,12),mat('#f2f7ff',{roughness:1}),[-9+i*3.2,-4.6-rnd(i+3),-3-rnd(i+9)*3],false);c.scale.set(2,.7,1.4);s.add(c)}
 const rg=[0,1].map(i=>{const r=rings(ORG,3,.05);r.rotation.z=Math.PI/2;r.children.forEach(m=>m.rotation.set(0,Math.PI/2,0));s.add(r);return r});
 return t=>{const k=pr(t,a,L[9][0]);P.position.set(lerp(-5,3,k),Math.sin(t*2)*.1,0);P.rotation.set(.15*Math.sin(t*1.5)+.1,0,.12*Math.sin(t*1.1));rg.forEach((r,i)=>{r.position.set(P.position.x+.6,P.position.y-.4,(i?1:-1)*1.7);r.run(t,a,.5,1.2)});
  look(cam,[P.position.x+lerp(-4.5,-2.5,eio(k)),lerp(1.8,.6,k),lerp(10.5,8.8,k)],[P.position.x,0,0],lerp(.08,-.06,k));draw(s,cam,[.4,.5,.9],.95)}});
// ---------- 12 the roar spoils the music ----------
shot(L[9][0],()=>{const s=studio({world:'dusk',floorY:-2.4,keyP:[-3,7,5],keyI:1.6,hemi:1.0});const a=L[9][0],tr=wt(9,1);
 const H=headphones();H.scale.setScalar(1.2);s.add(H);s.add(mesh(new T.SphereGeometry(1.02,32,20),mat('#ece8f4',{roughness:.45}),[0,0,0]));const N=[...Array(7)].map((_,i)=>{const n=note(i%2?'#7dffb2':CY);s.add(n);return n});
 const rn=[...Array(4)].map(()=>{const m=new T.Mesh(new T.TorusGeometry(1,.09,10,56),glow(ORG,1.9,{transparent:true,opacity:0,depthWrite:false}));s.add(m);return m});const fl=sprite('#ffffff',9,0);fl.position.set(0,.5,2);s.add(fl);
 return t=>{N.forEach((n,i)=>{const u=((t*.55+i/7)%1),crush=t>tr?cl((t-tr)*3):0;n.position.set(Math.sin(i*2.1)*1.2+(i%2?1:-1)*u*.5,lerp(.3,2.6,u)*(1-.4*crush),lerp(.8,3.6,u));n.rotation.z=Math.sin(t*3+i)*.3+crush*2;n.scale.setScalar(1.7*(1-.6*crush)*(.8+.4*(1-u)))});
  rn.forEach((m,i)=>{const u=pr(t,tr+i*.1,tr+i*.1+.9);m.visible=u>0&&u<1;m.position.set(0,.3,lerp(6,1,u));m.scale.setScalar(lerp(.6,3.2,u));m.material.opacity=.95*(1-u*u)});fl.material.opacity=.8*bump(t,tr+.1,7);
  const e=bump(t,tr+.3,6)*Math.sin(t*80)*.1;look(cam,[.4+e,.9+e,lerp(7.6,6,pr(t,a,L[10][0]))],[0,.1,0],lerp(.08,-.03,pr(t,a,L[10][0])));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 13 loop: silence = two sounds cancelling ----------
shot(L[10][0],()=>{const s=bus();const a=L[10][0],hit=wt(10,8)+.3;const u=pair(s,{xh:-1.6,hit,A:.66,k:2.3,vo:9,vc:8});
 return t=>{s.userData.lp(t);u(t);const k=pr(t,a,TOTAL-.05);look(cam,[lerp(-1.1,.1,eio(k)),lerp(2.0,2.75,eio(k)),lerp(3,9.4,eio(k))],[0,lerp(1.4,1.0,k),-8],lerp(-.1,.0,k));draw(s,cam,[.55,.5,.75],1.05)}});
shots.sort((a,b)=>a.a-b.a);window.SHOTS=shots.map(s=>s.a);
window.render3d=t=>{window.HUD=null;let i=shots.findIndex((s,k)=>t<(shots[k+1]?shots[k+1].a:1e9));const s=shots[Math.max(0,i)];s.r??=s.f();s.r(t);return i};
