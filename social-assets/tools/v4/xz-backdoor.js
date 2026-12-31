import * as K from './kit.js';import apt from '@pmndrs/assets/hdri/apartment.exr.js';import lob from '@pmndrs/assets/hdri/lobby.exr.js';
const{T,V,lerp,cl,pr,eo,ei,eio,ss,rnd,wt,look,film,person,flare,glow,mat,mesh,grade,canvasTex,RoundedBoxGeometry:RB}=K;
const L=LINES,shots=[];const shot=(a,f)=>shots.push({a,f});const G0={...grade,tint:[...grade.tint],lift:[...grade.lift]};
const RED='#ff3347';const bump=(t,t0,k=8)=>t<t0?0:Math.exp(-(t-t0)*k);const wob=(t,a=1)=>[Math.sin(t*1.7)*.02*a+Math.sin(t*3.1+1)*.012*a,Math.sin(t*2.3+2)*.016*a];
const back=k=>1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2);
// ---------- lit world: key + rim + bokeh (same rig as faceid, new colours) ----------
function room(o={}){const s=K.world(o.env||'apt',{env:o.e??.38,bg:o.bg??.55,blur:o.blur??.12,rot:o.rot??.6});const P=o.at||V(0,7,1);
 const D=(c,i,p,sh)=>{const l=new T.DirectionalLight(c,i);l.position.copy(P).add(V(...p));l.target.position.copy(P);if(sh){l.castShadow=true;l.shadow.mapSize.set(1536,1536);Object.assign(l.shadow.camera,{left:-o.sh||-6,right:o.sh||6,top:o.sh||6,bottom:-o.sh||-6,near:.5,far:60});l.shadow.normalBias=.03;l.userData.soft=.9}s.add(l,l.target);return l};
 s.userData={key:D(o.kc||'#ffe3c4',o.k??2.4,o.kp||[5,6,7],1),rim:D(o.rc||'#5fd0c8',o.r??2.6,[-7,3,-6]),fill:D(o.fc||'#ff9f7a',o.f??.35,[-5,-1,6])};
 s.userData.bokeh=[...Array(o.nb??9)].map((_,i)=>{const b=flare(['#ffb870','#ff8f6a','#7fe0d6','#ffd9a0'][i%4],1.1+rnd(i)*1.6,.5);b.position.set(P.x+(rnd(i+20)-.5)*16,P.y+(rnd(i+40)-.35)*11,P.z-13-rnd(i)*6);s.add(b);return b});return s}
const eyeOf=n=>{const e=K.cast[n].d.eyes[0].c;return V(0,e[1],e[2])};
const blinkAt=(t,...ts)=>Math.max(0,...ts.map(a=>{const d=t-a;return d<0||d>.26?0:d<.07?d/.07:d<.12?1:1-(d-.12)/.14}));
// ---------- objects ----------
const desk=(s,y,z,w=18,d=9,c='#8a5a3a')=>{const m=mesh(new RB(w,.5,d,4,.12),mat(c,{roughness:.42,clearcoat:.25}),[0,y,z]);s.add(m);return m};
function laptop(){const g=new T.Group(),al=mat('#c9ced8',{metalness:.9,roughness:.3});g.add(mesh(new RB(3.4,.14,2.3,4,.05),al,[0,.07,0]));
 const lid=new T.Group();lid.position.set(0,.14,-1.1);lid.rotation.x=-.3;g.add(lid);lid.add(mesh(new RB(3.4,2.2,.1,4,.04),al,[0,1.1,0]));
 const tx=canvasTex(1024,680);const sc=new T.Mesh(new T.PlaneGeometry(3.2,2.0),new T.MeshBasicMaterial({map:tx}));sc.position.set(0,1.1,.06);lid.add(sc);g.userData={tx,lid};return g}
const term=(c,w,h,o={})=>{c.fillStyle='#08101e';c.fillRect(0,0,w,h);c.fillStyle='#16233f';c.fillRect(0,0,w,60);for(let i=0;i<3;i++){c.fillStyle=['#ff5f56','#ffbd2e','#27c93f'][i];c.beginPath();c.arc(40+i*44,30,13,0,7);c.fill()}
 c.font='700 64px monospace';c.textAlign='left';const ln=(y,a,b,col)=>{c.fillStyle='#7fd6ff';c.fillText('$ time ssh login',40,y);if(a){c.fillStyle=col;c.fillText(b,40,y+66)}};
 ln(170,o.a,'real  0m0.299s','#56f08a');ln(390,o.b,'real  0m0.807s',RED);if(o.b){c.strokeStyle=RED;c.lineWidth=8;c.strokeRect(24,440,w-48,100)}
 if((o.t||0)%.8<.45){c.fillStyle='#fff';c.fillRect(40,590,26,52)}};
function stopwatch(){const g=new T.Group(),ch=mat('#dfe3ec',{metalness:1,roughness:.2});const body=mesh(new T.CylinderGeometry(1.05,1.05,.46,72),ch);body.rotation.x=Math.PI/2;g.add(body);
 const ring=mesh(new T.TorusGeometry(1.0,.09,16,72),ch,[0,0,.22]);g.add(ring);
 const tx=canvasTex(512,512,c=>{c.fillStyle='#f7f3e8';c.beginPath();c.arc(256,256,256,0,7);c.fill();c.strokeStyle='#151a28';c.lineCap='round';for(let i=0;i<50;i++){const a=i/50*Math.PI*2-Math.PI/2,l=i%5?18:44;c.lineWidth=i%5?4:10;c.beginPath();c.moveTo(256+Math.cos(a)*(236-l),256+Math.sin(a)*(236-l));c.lineTo(256+Math.cos(a)*236,256+Math.sin(a)*236);c.stroke()}
  c.fillStyle='#151a28';c.font='800 52px Montserrat,sans-serif';c.textAlign='center';for(let i=0;i<10;i++){const a=i/10*Math.PI*2-Math.PI/2;c.fillText(i==0?'0':'.'+i,256+Math.cos(a)*150,256+Math.sin(a)*150+18)}c.font='700 30px Montserrat,sans-serif';c.fillText('SECOND',256,380)});
 const face=new T.Mesh(new T.CircleGeometry(.96,72),new T.MeshBasicMaterial({map:tx}));face.position.z=.235;g.add(face);
 const hand=new T.Group();hand.position.z=.26;g.add(hand);hand.add(mesh(new T.BoxGeometry(.07,.8,.03),glow(RED,1.4),[0,.34,0],false));hand.add(mesh(new T.CylinderGeometry(.09,.09,.05,20),glow(RED,1.2),[0,0,0],false));hand.children[1].rotation.x=Math.PI/2;
 const crown=mesh(new T.CylinderGeometry(.2,.2,.3,24),ch,[0,1.2,0]);g.add(crown);const bt=mesh(new T.CylinderGeometry(.14,.14,.2,24),mat('#c9ced8',{metalness:1,roughness:.2}),[0,1.45,0]);g.add(bt);g.userData={hand,bt};return g}
function door(){const g=new T.Group(),wood=mat('#4d3022',{roughness:.5}),f=(w,h,x,y)=>mesh(new T.BoxGeometry(w,h,.34),wood,[x,y,0]);g.add(f(.16,2.1,-.66,1.05),f(.16,2.1,.66,1.05),f(1.48,.16,0,2.1));
 const gl=new T.Mesh(new T.PlaneGeometry(1.2,2.0),new T.MeshBasicMaterial({map:canvasTex(64,128,(c,w,h)=>{const g=c.createRadialGradient(32,90,2,32,70,80);g.addColorStop(0,'#fff4f0');g.addColorStop(.25,'#ff6a70');g.addColorStop(1,'#7a0014');c.fillStyle=g;c.fillRect(0,0,w,h)}),toneMapped:false}));gl.position.set(0,1.0,-.08);g.add(gl);
 const piv=new T.Group();piv.position.set(-.58,0,.12);g.add(piv);piv.add(mesh(new T.BoxGeometry(1.16,2.0,.1),mat('#8a5a3a',{roughness:.42}),[.58,1.0,0]));piv.add(mesh(new T.SphereGeometry(.08,16,12),mat('#f0cf72',{metalness:1,roughness:.2}),[1.0,.95,.09]));
 const l=new T.PointLight(RED,0,10);l.position.set(0,1.1,1.4);g.add(l);const fl=flare(RED,5,0);fl.position.set(0,1,.4);g.add(fl);g.userData={piv,l,fl,gl};return g}
const setDoor=(d,k)=>{d.userData.piv.rotation.y=-k*1.75;d.userData.l.intensity=70*k;d.userData.fl.material.opacity=.9*k};
function key(){const g=new T.Group(),au=mat('#f2c14e',{metalness:1,roughness:.2}),i=new T.Group();g.add(i);i.rotation.x=Math.PI/2;
 i.add(mesh(new T.TorusGeometry(.46,.13,16,40),au,[0,1.05,0]),mesh(new T.CylinderGeometry(.1,.1,1.9,16),au,[0,.1,0]),mesh(new RB(.34,.15,.14,3,.03),au,[.2,-.72,0]),mesh(new RB(.26,.15,.14,3,.03),au,[.17,-.44,0]));return g}
const codeTex=()=>canvasTex(512,820,(c,w,h)=>{c.fillStyle='#04120c';c.fillRect(0,0,w,h)});
function rack(){const g=new T.Group(),metal=mat('#252c3a',{metalness:.8,roughness:.38});g.add(mesh(new RB(3.5,8.2,2.6,3,.08),metal,[0,4.1,0]));
 const tx=canvasTex(512,820);const scr=new T.Mesh(new T.PlaneGeometry(3.1,7.6),new T.MeshBasicMaterial({map:tx}));scr.position.set(0,4.1,1.32);g.add(scr);
 const piv=new T.Group();piv.position.set(-1.75,0,1.38);g.add(piv);piv.add(mesh(new RB(3.5,8.2,.16,3,.03),mat('#303847',{metalness:.85,roughness:.28}),[1.75,4.1,0]));
 const n=64,inst=new T.InstancedMesh(new T.BoxGeometry(.1,.1,.06),new T.MeshBasicMaterial({color:'#fff'}),n),o=new T.Object3D();for(let i=0;i<n;i++){const r=Math.floor(i/8),c=i%8;o.position.set(-1.1+c*.18,.7+r*.9,.12);o.updateMatrix();inst.setMatrixAt(i,o.matrix);inst.setColorAt(i,new T.Color(rnd(i)>.3?'#4dff88':'#ffb02e').multiplyScalar(2))}piv.add(inst);inst.position.x=1.75;inst.position.z=.06;
 for(let r=0;r<8;r++)piv.add(mesh(new RB(3.1,.62,.1,3,.03),mat('#3d4658',{metalness:.7,roughness:.35}),[1.75,.9+r*.9,.1]));
 const lk=mesh(new T.CylinderGeometry(.3,.3,.1,32),mat('#161a22',{metalness:1,roughness:.3}),[3.0,4.1,.12]);lk.rotation.x=Math.PI/2;piv.add(lk);const hole=mesh(new T.BoxGeometry(.07,.28,.06),glow('#000',1),[3.0,4.1,.18],false);piv.add(hole);
 g.userData={tx,piv,keyAt:V(1.25,4.1,1.55)};return g}
const codeScreen=(g,t,k)=>g.userData.tx.draw((c,w,h)=>{c.fillStyle='#04120c';c.fillRect(0,0,w,h);c.font='700 30px monospace';c.textAlign='left';const n=15;for(let i=0;i<n;i++){const y=60+i*36;const ph=(i*7+Math.floor(t*14))%23;const len=8+(i*13+ph)%24;let s='';for(let j=0;j<len;j++)s+='0123456789abcdef#$>/'[Math.floor(rnd(i*31+j+ph*7)*20)];c.fillStyle=i%5==0?RED:'#47ff8a';c.globalAlpha=k*(.5+.5*rnd(i+ph));c.fillText((i==0?'root@server:~# ':'')+s,24,y)}c.globalAlpha=1;});
// ---------- 1 HOOK: a stopwatch slams onto a desk beside the laptop. A tiny door in the desk-top swings open, red. ----------
shot(0,()=>{const e=V(0,7,1),s=room({at:e,rot:.9,sh:8,k:2.6});desk(s,e.y-3.7,e.z+1.5,22,10);
 const d=door();d.position.set(.95,e.y-3.45,e.z-.2);d.rotation.y=-.25;d.scale.setScalar(1.1);s.add(d);const sw=stopwatch();s.add(sw);const tH=wt(0,5)+.12,tIn=.34,y0=e.y-3.45+.98;
 return t=>film(s,t,t=>{const q=pr(t,0,tIn),fall=1-ei(q);const b=t<tIn?0:Math.exp(-(t-tIn)*9)*Math.sin((t-tIn)*38)*.08;
  sw.position.set(lerp(-.1,-.55,eo(q)),y0+fall*3.4+b,e.z+lerp(2.6,1.7,eo(q)));sw.rotation.set(lerp(.5,-1.1,eo(pr(t,0,tIn+.1)))+(t>tIn?Math.sin((t-tIn)*30)*Math.exp(-(t-tIn)*10)*.1:0),lerp(-.6,.12,eo(q)),lerp(.8,.05,eo(q)));
  const run=t>tIn?pr(t,tIn,wt(0,2,1)+.02):0;sw.userData.hand.rotation.z=-run*Math.PI;
  setDoor(d,eo(pr(t,tH,tH+.22)));d.userData.fl.material.opacity=.15+.8*eo(pr(t,tH,tH+.22));
  const u=eo(pr(t,0,2.6));look([lerp(1.6,.2,u)+.03*Math.sin(t*60)*bump(t,tIn,7),e.y-lerp(.4,1.1,u),e.z+lerp(13.5,11.5,u)],[lerp(.1,.2,u),e.y-lerp(2.2,2.6,u),e.z+.6],{fov:30,ap:.05,roll:lerp(-.06,.015,u),shift:125})},{bloom:.45})});
// ---------- 2 the engineer: something is off ----------
shot(L[1][0]-.1,()=>{const e=eyeOf('eng'),s=room({at:e,rot:.4,k:2.3,r:3});const a=person('eng',{hairColor:'#2a2220'});s.add(a);desk(s,e.y-3.9,e.z+4.6,16,6);const lp=laptop();lp.position.set(0,e.y-3.62,e.z+3.2);lp.rotation.y=Math.PI;s.add(lp);
 const g=new T.PointLight('#8fc8ff',0,9);g.position.set(0,e.y-1.2,e.z+2.4);s.add(g);const t0=L[1][0]-.1,tS=wt(1,4);
 return t=>film(s,t,t=>{g.intensity=3.2;const[wx,wy]=wob(t);const f=pr(t,tS,tS+.5);a.userData.face({blink:blinkAt(t,t0+.9,tS+1.1),browDown:.5*f,browUp:.25*pr(t,t0+.3,t0+.55)*(1-f),sad:.25*f,open:.05*f});a.userData.turn(.05+wx+.1*f,-.05*f+wy,-.03*f);a.userData.gaze(.0,-.2);
  const u=eo(pr(t,t0,L[2][0]));look([lerp(-1.6,.7,u),e.y+.35-lerp(0,.1,u),e.z+lerp(11,8.2,u)],[.1,e.y-.55,e.z],{fov:26,focus:lerp(11,8.2,u),ap:.07,roll:lerp(-.06,.02,u),shift:120})},{bloom:.4})});
// ---------- 3 the numbers on the screen ----------
shot(L[2][0]-.1,()=>{const e=V(0,7,1),s=room({at:e,rot:2.6,k:1.7,r:3.2,kc:'#ffe9d2',bg:.22,e:.3});desk(s,e.y-3.7,e.z+1.5,22,10);const lp=laptop();lp.scale.setScalar(1.12);lp.position.set(0,e.y-3.45,e.z+.4);s.add(lp);
 const t0=L[2][0]-.1,t1=wt(2,1)-.02,t2=wt(2,7)-.18;
 return t=>{window.HUD={n1:pr(t,t1,t1+.3),n2:pr(t,t2,t2+.25),t};lp.userData.tx.draw((c,w,h)=>term(c,w,h,{a:t>t1?1:0,b:t>t2?1:0,t}));return film(s,t,t=>{
  const u=eo(pr(t,t0,L[3][0]));look([lerp(-1.4,.1,u),e.y-lerp(.9,1.7,u),e.z+lerp(16.5,13,u)],[0,e.y-2.45,e.z+.3],{fov:26,focus:lerp(16.5,13,u),ap:.03,roll:lerp(.05,-.01,u),shift:110})},{bloom:.45})}});
// ---------- 4 a tower of software resting on one tiny tool; a door hides in it ----------
let TW=null;function tower(){if(TW)return TW;const s=room({env:'lob',rot:1.2,at:V(0,10,0),sh:30,k:2.6,e:.5,bg:.75,nb:4,r:2.8,kp:[6,16,10]});const names=['sshd','systemd','libc','kernel','apps','web','mail','cloud','logs','db','chat','maps'],cols=['#2b6cb0','#2f855a','#c27a1f','#6b46c1','#c05621','#2c7a7b','#b83280','#4a5568'];
 const tx=names.map((n,i)=>canvasTex(256,128,(c,w,h)=>{c.fillStyle=cols[i%8];c.fillRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);c.fillStyle='#fff';c.font='800 54px Montserrat,sans-serif';c.textAlign='center';c.fillText(n,w/2,82)}));
 const floor=mesh(new T.CylinderGeometry(40,40,.4,64),mat('#cfd6df',{roughness:.5}),[0,-.2,0]);s.add(floor);let y=2.0;const tw=new T.Group();s.add(tw);for(let i=0;y<46;i++){const h=1.5+rnd(i)*1.1,w=3.4+rnd(i+9)*3.2,d=3.0+rnd(i+4)*2.0;const b=mesh(new RB(w,h,d,3,.1),mat('#fff',{map:tx[i%12],roughness:.55}),[(rnd(i+33)-.5)*1.6,y+h/2,(rnd(i+5)-.5)*.8]);tw.add(b);y+=h}
 const crate=new T.Group();crate.position.set(0,0,0);s.add(crate);crate.add(mesh(new RB(2.2,2.0,2.2,3,.06),mat('#b98a56',{roughness:.6}),[0,1.0,0]));
 const dr=door();dr.scale.setScalar(.7);dr.position.set(0,.02,1.2);crate.add(dr);const bf=mesh(new T.PlaneGeometry(1.7,.46),new T.MeshBasicMaterial({map:canvasTex(256,64,(c,w,h)=>{c.fillStyle='#f4f0e6';c.fillRect(0,0,w,h);c.fillStyle='#151a28';c.font='900 46px Montserrat,sans-serif';c.textAlign='center';c.fillText('XZ',w/2,48)})}),[0,1.78,1.12],false);crate.add(bf);
 return TW={s,dr}}
shot(L[3][0]-.1,()=>{const{s,dr}=tower();const t0=L[3][0]-.1,t1=wt(3,6);
 return t=>film(s,t,t=>{setDoor(dr,0);const u=eio(pr(t,t0,t1+.3));look([lerp(9,3.4,u),lerp(30,4.0,u),lerp(46,21,u)],[0,lerp(25,2.0,u),0],{fov:lerp(30,26,u),ap:.05,roll:lerp(.05,-.02,u),shift:100})},{bloom:.35})});
shot(wt(3,6)+.25,()=>{const{s,dr}=tower();const t0=wt(3,6)+.25,tD=wt(3,11)-.2;
 return t=>film(s,t,t=>{const k=eo(pr(t,tD,tD+.28));setDoor(dr,k);const u=eo(pr(t,t0,tD+.4));look([lerp(-4.2,-1.6,u),lerp(3.2,2.2,u),lerp(15,10.5,u)],[0,lerp(1.9,1.2,u),1],{fov:26,ap:.05,roll:lerp(-.06,.0,u),shift:105})},{bloom:.5})});
// ---------- 5 the secret key opens a server far away ----------
shot(L[4][0]-.1,()=>{const s=room({env:'lob',rot:3.4,k:2.0,r:3.4,rc:'#6fe0ff',kc:'#fff1e0',at:V(0,5,0),bg:.4,nb:8,e:.34,kp:[4,8,9]});const fl=mesh(new T.BoxGeometry(60,.4,60),mat('#2a3140',{roughness:.35,metalness:.3}),[0,-.2,0]);s.add(fl);
 for(const x of[-8,-4.2,4.2,8]){const r=rack();r.position.set(x,0,-.8);r.rotation.y=x<0?.25:-.25;s.add(r);r.userData.tx.draw((c,w,h)=>{c.fillStyle='#050b10';c.fillRect(0,0,w,h)})}
 const r=rack();s.add(r);const k=key();s.add(k);const t0=L[4][0]-.1,tK=wt(4,2),tT=wt(4,3)+.05,tO=wt(4,6)-.1,gl=new T.PointLight('#40ff90',0,12);gl.position.set(0,4.5,3.4);s.add(gl);
 return t=>film(s,t,t=>{const f=eo(pr(t,t0+.05,tK-.04)),tw=eo(pr(t,tT,tT+.2)),o=eo(pr(t,tO,tO+.4));const kp=r.userData.piv.localToWorld(V(3.0,4.1,.25));
  k.position.set(lerp(kp.x+4.5,kp.x,f),lerp(kp.y+1.8,kp.y,f),lerp(kp.z+7,kp.z+.2,f));k.rotation.set(lerp(-.4,0,f),lerp(.5,0,f),tw*Math.PI/2);r.userData.piv.rotation.y=-o*1.9;codeScreen(r,t,o);gl.intensity=o*28;
  const u=eo(pr(t,t0,L[5][0]));look([lerp(2.6,-.6,u),lerp(5.4,5.2,u),lerp(17,24,u)],[lerp(1.2,0,u),lerp(3.2,3.0,u),0],{fov:lerp(26,32,u),ap:.05,roll:lerp(.06,-.02,u),shift:120})},{bloom:.5})});
// ---------- 6 years: a flip calendar ----------
shot(L[5][0]-.1,()=>{const e=V(0,7,1),s=room({at:e,rot:2.4,k:2.4,kc:'#ffe9cf',e:.4,bg:.22,sh:8});desk(s,e.y-3.7,e.z,22,9,'#7a5a46');const g=new T.Group();s.add(g);g.position.set(0,e.y-3.45,e.z+1);g.scale.setScalar(.72);
 g.add(mesh(new RB(6.4,.5,1.8,4,.12),mat('#2b3345',{roughness:.4,metalness:.4}),[0,.25,0]));g.add(mesh(new T.CylinderGeometry(.14,.14,5.6,24),mat('#d4d8e0',{metalness:1,roughness:.25}),[0,4.2,.1]));g.children[1].rotation.z=Math.PI/2;g.add(mesh(new RB(5.4,.14,.14,2,.04),mat('#d4d8e0',{metalness:1,roughness:.25}),[0,.6,-.55]));
 const yrs=['2021','2022','2023','2024'],pg=[];yrs.forEach((y,i)=>{const piv=new T.Group();piv.position.set(0,4.2,.0-i*.025);g.add(piv);const tx=canvasTex(512,360,(c,w,h)=>{c.fillStyle='#fbf8f0';c.fillRect(0,0,w,h);c.fillStyle='#c9302c';c.fillRect(0,0,w,70);c.fillStyle='#fff';c.font='800 44px Montserrat,sans-serif';c.textAlign='center';c.fillText('YEAR',w/2,52);c.fillStyle='#151a28';c.font='900 170px Montserrat,sans-serif';c.fillText(y,w/2,250);c.fillStyle='#8a8f9c';c.font='600 34px Montserrat,sans-serif';c.fillText('still helping out',w/2,320)});
  const m=new T.Mesh(new T.PlaneGeometry(5.0,3.5),new T.MeshBasicMaterial({map:tx}));m.position.set(0,-1.75,0);piv.add(m);const bk=new T.Mesh(new T.PlaneGeometry(5.0,3.5),new T.MeshBasicMaterial({color:'#e9e3d3'}));bk.rotation.y=Math.PI;bk.position.set(0,-1.75,-.004);piv.add(bk);pg.push(piv)});
 const tA=wt(5,1)-.05,step=.42;
 return t=>film(s,t,t=>{pg.forEach((p,i)=>{const k=i<3?eio(pr(t,tA+i*step,tA+i*step+.34)):0;p.rotation.x=-k*3.0});const u=eo(pr(t,L[5][0]-.1,wt(5,3)));look([lerp(-3.4,-.3,u),e.y-lerp(.4,.9,u),e.z+lerp(17,19,u)],[0,e.y-lerp(2.0,1.8,u),e.z+1],{fov:26,ap:.05,roll:lerp(.08,-.02,u),shift:110})},{bloom:.35})});
// ---------- 7 two people: the new helper wins the maintainer's trust ----------
function badge(txt,col){const m=new T.Mesh(new T.PlaneGeometry(2.6,.7),new T.MeshBasicMaterial({map:canvasTex(520,140,(c,w,h)=>{c.fillStyle=col;c.beginPath();c.roundRect(4,4,w-8,h-8,60);c.fill();c.fillStyle='#fff';c.font='800 62px Montserrat,sans-serif';c.textAlign='center';c.fillText(txt,w/2,92)}),transparent:true}));return m}
shot(wt(5,3)-.1,()=>{const e=eyeOf('mnt'),s=room({at:e,rot:.2,k:2.6,r:3,f:.9,fc:'#ffd2b0',nb:12});const a=person('mnt'),b=person('new');a.position.set(-1.5,0,0);b.position.set(1.5,0,-.1);s.add(a,b);
 const bd=[['✓ Helpful','#2f9e5b'],['✓ Merged','#2b7de0'],['✓ Trusted','#c27a1f']].map(([t,c],i)=>{const m=badge(t,c);m.position.set(i%2?1.0:-1.0,e.y+1.6,e.z+1.2);s.add(m);return m});const t0=wt(5,3)-.1,tT=wt(5,7)-.1;
 return t=>film(s,t,t=>{const k=eo(pr(t,t0+.1,t0+.6)),sm=.6*pr(t,wt(5,4),wt(5,4)+.4),sm2=.8*pr(t,tT,tT+.35);a.userData.face({smile:.15+sm2,blink:blinkAt(t,t0+.9),browUp:.2*sm2});b.userData.face({smile:.55+.2*sm,blink:blinkAt(t,t0+1.3)});a.userData.turn(lerp(.5,.18,k),0,.02);b.userData.turn(lerp(-.5,-.18,k),0,-.02);a.userData.gaze(lerp(.3,.1,k));b.userData.gaze(lerp(-.3,-.1,k));
  bd.forEach((m,i)=>{const q=eo(pr(t,wt(5,4)+i*.38-.1,wt(5,4)+i*.38+.35));m.position.y=e.y+1.3+q*(.5+i*.45);m.position.x=(i%2?1.2:-1.2)+Math.sin(t*2+i)*.06;m.scale.setScalar(q?back(q)*.8:.0001)});
  const u=pr(t,t0,L[6][0]);look([lerp(-.9,.9,ss(u)),e.y+.05,e.z+lerp(25,22,eo(u))],[0,e.y-.5,e.z],{fov:27,ap:.05,shift:110,roll:lerp(.04,-.02,u)})},{bloom:.4})});
// ---------- 8 caught in time: a belt of packages, the red one stopped at a gate before the crowd of computers ----------
shot(L[6][0]-.1,()=>{const s=room({env:'lob',rot:5.0,k:2.4,r:3,at:V(0,3,0),bg:.55,e:.4,sh:22,nb:6,kp:[4,10,9]});s.add(mesh(new T.BoxGeometry(80,.4,50),mat('#cdd3dc',{roughness:.55}),[0,-.3,-4],false));
 const beltTx=canvasTex(256,64,c=>{c.fillStyle='#2b303c';c.fillRect(0,0,256,64);c.fillStyle='#3d4455';for(let i=0;i<8;i++)c.fillRect(i*32,0,12,64)});beltTx.wrapS=beltTx.wrapT=T.RepeatWrapping;beltTx.repeat.set(10,1);
 s.add(mesh(new RB(36,.5,3.4,3,.06),mat('#fff',{map:beltTx,roughness:.6}),[0,.9,0]));for(const x of[-14,-4,6,16])s.add(mesh(new T.BoxGeometry(.4,.9,3),mat('#555d6e',{metalness:.6,roughness:.4}),[x,.45,0]));
 const X0=-30,V0=11,gate=6;const cart=[];for(let i=0;i<9;i++){const red=i==0,c=mesh(new RB(2.2,1.7,1.9,3,.1),mat(red?'#d93a49':'#c9a26b',{roughness:.6,emissive:red?'#a00018':'#000',emissiveIntensity:red?.8:0}),[0,0,0]);const tape=mesh(new T.BoxGeometry(2.24,.12,.5),mat('#f2e6c8'),[0,.86,0]);c.add(tape);s.add(c);cart.push({m:c,x0:X0-i*4.2+(red?0:4.4),red})}
 const rl=new T.PointLight(RED,0,10);s.add(rl);const rf=flare(RED,4,.0);s.add(rf);
 const post=mesh(new T.BoxGeometry(.5,3.6,.5),mat('#f2b61d'),[gate+1.6,2,2.3]);s.add(post);const arm=new T.Group();arm.position.set(gate+1.6,3.4,2.3);s.add(arm);
 const st=canvasTex(512,64,c=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#fff':'#e53935';c.fillRect(i*64,0,64,64)}});arm.add(mesh(new T.BoxGeometry(4.6,.38,.4),mat('#fff',{map:st}),[-2.3,0,0]));
 const nL=36,lb=new T.InstancedMesh(new RB(1.5,.1,1.0,2,.03),mat('#c9ced8',{metalness:.9,roughness:.3}),nL),ll=new T.InstancedMesh(new RB(1.5,1.0,.06,2,.03),new T.MeshBasicMaterial({color:'#fff'}),nL),o=new T.Object3D();
 for(let i=0;i<nL;i++){const c=i%9,r=Math.floor(i/9);o.position.set(gate+3.6+c*1.9,.4+.0,-1.6-r*1.7);o.rotation.set(0,0,0);o.updateMatrix();lb.setMatrixAt(i,o.matrix);o.position.set(gate+3.6+c*1.9,.95,-2.1-r*1.7);o.rotation.x=-.16;o.updateMatrix();ll.setMatrixAt(i,o.matrix);ll.setColorAt(i,new T.Color(['#8fd0ff','#9affc0','#ffe08a'][i%3]).multiplyScalar(1.6))}s.add(lb,ll);
 const t0=L[6][0]-.1,tG=wt(6,3)-.02,tHit=(gate-1.6-X0)/V0;
 return t=>film(s,t,t=>{beltTx.offset.x=-t*.7;const q=pr(t,tG-.08,tG+.12);arm.rotation.z=lerp(1.45,0,ei(q));cart.forEach((c,i)=>{const x=Math.min(X0+V0*t+(c.x0-X0),c.red?gate-1.7:1e9);c.m.position.set(x,1.9,0);if(c.red){rl.position.set(x,3,2);rl.intensity=40*pr(t,0,.4);rf.position.set(x,2.2,1.6);rf.material.opacity=.5}});
  const u=eo(pr(t,t0,L[7][0]));look([lerp(2.0,9.0,u),lerp(9,10,u),lerp(30,28,u)],[lerp(4,gate+2.4,u),1.5,-1],{fov:lerp(32,30,u),ap:.05,roll:lerp(.05,-.03,u),shift:105})},{bloom:.45})});
// ---------- 9 half a second: the stopwatch stops, the door shuts (loops to shot 1) ----------
shot(L[7][0]-.1,()=>{const e=V(0,7,1),s=room({at:e,rot:.9,sh:8,k:2.6});desk(s,e.y-3.7,e.z+1.5,22,10);
 const d=door();d.position.set(.95,e.y-3.45,e.z-.2);d.rotation.y=-.25;d.scale.setScalar(1.1);s.add(d);const sw=stopwatch();sw.position.set(-.55,e.y-3.45+.98,e.z+1.7);sw.rotation.set(-1.1,.12,.05);s.add(sw);const t0=L[7][0]-.1,tS=wt(7,2)-.1;
 return t=>film(s,t,t=>{const k=1-eo(pr(t,tS,tS+.22));setDoor(d,k);d.userData.fl.material.opacity=.8*k+.1;sw.userData.hand.rotation.z=-Math.PI*(.5+.5*pr(t,t0,tS));sw.position.y=e.y-3.45+.98+.05*bump(t,tS,10)*Math.sin(t*50);
  const u=eo(pr(t,t0,TOTAL));look([lerp(.2,1.6,u),e.y-lerp(1.1,.4,u),e.z+lerp(11.5,13.5,u)],[lerp(.2,.1,u),e.y-lerp(2.6,2.2,u),e.z+.6],{fov:30,ap:.05,roll:lerp(.015,-.06,u),shift:125})},{bloom:.45})});
shots.sort((x,y)=>x.a-y.a);window.SHOTS=shots.map(s=>s.a);
window.ready=(async()=>{await document.fonts.load('900 80px Montserrat');await K.env('apt',apt);await K.env('lob',lob);for(const n in PEOPLE)await K.loadPerson(n)})();
let last=-1;window.render3d=t=>{Object.assign(grade,G0,{tint:[...G0.tint],lift:[...G0.lift]});window.HUD=null;let i=shots.findIndex((s,k)=>t<(shots[k+1]?shots[k+1].a:1e9));grade.flash=i>0?.10*Math.max(0,1-(t-shots[i].a)/.07):0;const s=shots[i];s.r??=s.f();s.r(t);last=i;return i};
