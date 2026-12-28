import {T,V,cl,lerp,pr,eo,eio,rnd,nz,mat,glow,mesh,canvasTex,sprite,points,draw,look,studio,cam3,label,phone,chip} from './kit3d.js';
const wt=(l,i)=>WORDS.filter(w=>w[3]==l)[i][1],L=LINES;
const GREEN='#22e07a',RED='#ff2d4a',GOLD='#ffd23f',CY='#35e0ff',PINK='#ff6fb5';
const shots=[];const shot=(a,f)=>shots.push({a,f});
const cam=cam3(44);
const bump=(t,t0,k=9)=>t<t0?0:Math.exp(-(t-t0)*k);
const C=(h,m=1)=>new T.Color(h).multiplyScalar(m);
const Q=Math.PI/2;
function rings(col=GOLD,n=3,r=.05){const g=new T.Group();for(let i=0;i<n;i++){const m=new T.Mesh(new T.TorusGeometry(1,r,10,72),glow(col,1.6,{transparent:true,opacity:0,depthWrite:false}));g.add(m)}
 g.run=(t,t0,per=1.1,maxR=3)=>g.children.forEach((m,i)=>{let u=(t-t0)/per-i/n;if(u<0){m.visible=false;return}u=u%1;m.visible=true;m.scale.setScalar(.15+maxR*u);m.material.opacity=.95*(1-u)});return g}
const dustFor=(s,col='#ffffff',y=1.5)=>{const d=points(120,[14,7,8],.06,col,.5);d.position.y=y;s.add(d);return d};
// ---------- objects ----------
const hex=seed=>{let s='';for(let i=0;i<12;i++)s+=Math.floor(rnd(seed*17+i+3)*16).toString(16);return s.slice(0,4)+' '+s.slice(4,8)+' '+s.slice(8,12)};
const _fp={};
function fpTex(seed,hue){return _fp[seed+'_'+hue]??=canvasTex(384,576,(c,w,h)=>{
 const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1a2160');g.addColorStop(1,'#0c1236');c.fillStyle=g;c.beginPath();c.roundRect(0,0,w,h,34);c.fill();
 c.strokeStyle=`hsl(${hue},95%,62%)`;c.lineWidth=5;c.lineCap='round';
 for(let r=14;r<150;r+=9){c.beginPath();for(let a=0;a<=6.35;a+=.06){const rr=r*(1+.07*Math.sin(a*3+seed*1.7+r*.045)+.035*Math.sin(a*5-seed+r*.09));const x=w/2+rr*Math.cos(a)*.86,y=h*.42+rr*Math.sin(a)*1.15;a?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}
 c.fillStyle=`hsl(${hue},95%,72%)`;c.font='700 42px monospace';c.textAlign='center';c.fillText(hex(seed),w/2,h-52);
 c.strokeStyle=`hsla(${hue},95%,62%,.7)`;c.lineWidth=7;c.beginPath();c.roundRect(5,5,w-10,h-10,30);c.stroke()})}
function fpCard(seed=1,hue=45){const g=new T.Group();g.add(mesh(new T.BoxGeometry(2.3,3.45,.1),mat('#0b1030',{roughness:.4,metalness:.3})));
 const f=new T.Mesh(new T.PlaneGeometry(2.2,3.3),new T.MeshBasicMaterial({map:fpTex(seed,hue),toneMapped:false,transparent:true}));f.position.z=.056;g.add(f);
 g.userData.set=(s,h)=>{f.material.map=fpTex(s,h);f.material.needsUpdate=true};return g}
const plate=(txt='mango123',w=2.8)=>label(txt,w,{k:.34,size:150,color:'#10131c',bg:'#d8c79a',stroke:'#d8c79a'});
function shredder(){const g=new T.Group();const m=mat('#2a2f3d',{metalness:.5,roughness:.4});
 g.add(mesh(new T.BoxGeometry(3.4,2.4,1.5),m,[0,1.2,0]));g.add(mesh(new T.BoxGeometry(3.6,.2,1.7),mat('#3d4560',{metalness:.6,roughness:.35}),[0,2.5,0]));
 g.add(mesh(new T.BoxGeometry(2.7,.05,.2),mat('#000000'),[0,2.61,0],false));g.add(mesh(new T.BoxGeometry(.28,.28,.05),glow('#4dff9a',1.4),[1.3,1.7,.76],false));
 g.add(mesh(new T.BoxGeometry(2.6,.16,.05),mat('#05060a'),[0,.4,.76],false));const lg=sprite('#4dff9a',1.2,.8);lg.position.set(1.3,1.7,.9);g.add(lg);return g}
function grinder(){const g=new T.Group();const steel=mat('#cfd6de',{metalness:.9,roughness:.28});
 g.add(mesh(new T.BoxGeometry(3.2,1.9,2.2),mat('#2d3550',{metalness:.4,roughness:.5}),[0,.95,0]));
 g.add(mesh(new T.CylinderGeometry(1.6,.55,1.8,40,1,true),mat('#c8cfdb',{metalness:.85,roughness:.3,side:2}),[0,2.8,0]));
 const rim=mesh(new T.TorusGeometry(1.6,.07,10,48),steel,[0,3.7,0]);rim.rotation.x=Q;g.add(rim);
 g.add(mesh(new T.BoxGeometry(1.3,.5,.8),mat('#07080d'),[0,.65,1.15],false));
 const crank=new T.Group();crank.position.set(1.7,1.1,0);crank.add(mesh(new T.CylinderGeometry(.08,.08,.5,10),steel,[.25,0,0]).rotateZ(Q));const arm=new T.Group();arm.position.x=.5;arm.add(mesh(new T.BoxGeometry(.12,1.2,.12),steel,[0,.6,0]));arm.add(mesh(new T.SphereGeometry(.2,16,12),mat('#ff4d7e'),[0,1.25,0]));crank.add(arm);g.add(crank);
 const cogs=[];for(const[x,y,r] of[[-.8,1.15,.55],[.35,1.0,.4]]){const c=mesh(new T.CylinderGeometry(r,r,.15,10),mat('#d5a642',{metalness:.95,roughness:.28}),[x,y,1.15]);c.rotation.x=Q;g.add(c);cogs.push(c)}
 g.userData={arm,cogs};return g}
function conv(){const tx=canvasTex(256,64,(c,w,h)=>{c.fillStyle='#232a3a';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=32){c.fillStyle='#3b4560';c.fillRect(x,0,14,h)}});tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(10,1);
 const g=new T.Group();g.add(mesh(new T.BoxGeometry(22,.35,2.6),mat('#ffffff',{map:tx,roughness:.6}),[0,0,0]));g.userData.tx=tx;
 for(const z of[-1.4,1.4])g.add(mesh(new T.BoxGeometry(22,.45,.18),mat('#9aa6bd',{metalness:.8,roughness:.3}),[0,.05,z]));return g}
function envelope(){const g=new T.Group();g.add(mesh(new T.BoxGeometry(3.2,2.1,.12),mat('#f6f0de',{roughness:.7}),[0,0,0]));
 const sh=new T.Shape();sh.moveTo(-1.6,1.05);sh.lineTo(1.6,1.05);sh.lineTo(0,-.2);sh.closePath();g.add(mesh(new T.ExtrudeGeometry(sh,{depth:.04,bevelEnabled:false}),mat('#e4dcc2',{roughness:.7}),[0,0,.07]));
 const pl=plate('mango123',2.5);pl.position.set(0,-.5,.14);g.add(pl);g.userData.pl=pl;return g}
function rack(){const g=new T.Group();g.add(mesh(new T.BoxGeometry(3.4,6.6,2.2),mat('#1e2230',{metalness:.5,roughness:.4}),[0,3.3,0]));const leds=[];
 for(let r=0;r<10;r++){g.add(mesh(new T.BoxGeometry(3.0,.42,.05),mat('#2e3448',{metalness:.6,roughness:.35}),[0,.9+r*.55,1.12]));for(let k=0;k<5;k++){const l=mesh(new T.BoxGeometry(.12,.12,.05),glow(rnd(r*5+k)>.5?'#4dff9a':'#35e0ff',1.4),[-1.2+k*.22,.9+r*.55,1.16],false);g.add(l);leds.push(l)}}
 g.userData.leds=leds;return g}
// =============== 1 HOOK: the password goes into a shredder, strips fly ===============
let SH1;const shredScene=(o={})=>{const s=studio({world:'violet',floorY:0,keyP:[3,8,6],keyI:1.7});dustFor(s,'#e6d4ff',3);const sh=shredder();s.add(sh);const pl=plate('mango123');pl.position.set(0,3.0,0);s.add(pl);
 const strips=[];const cols=['#e8a0c8','#a9d8ff','#f2d27a','#c9a8ff'];for(let i=0;i<26;i++){const m=mesh(new T.BoxGeometry(.13,1.0,.015),new T.MeshBasicMaterial({color:cols[i%4]}),null,false);s.add(m);strips.push(m)}
 const sp=sprite('#ffe9a8',5,0);sp.position.set(0,2.6,.2);s.add(sp);
 const run=(t,on=1)=>{strips.forEach((m,i)=>{const u=((t*.85+i/26)%1);const e=rnd(i+9);m.position.set((e-.5)*2.4+Math.sin(i)*.2*u,.55+1.7*u-2.3*u*u+.0,.8+u*(1.8+e*1.4));m.rotation.set(u*(5+e*6),e*3+u*2,u*(4+e*5));m.scale.setScalar(Math.min(1,u*10)*(1-pr(u,.93,1))*on);if(m.position.y<.05)m.position.y=.05});sp.material.opacity=.45+.2*Math.sin(t*30)};return{s,pl,run,sh,sp}};
shot(0,()=>{const{s,pl,run,sp}=shredScene();return t=>{const u=eio(pr(t,0,1.15));pl.position.y=lerp(3.0,1.9,u)+.04*Math.sin(t*50)*(1-u);run(t);sp.material.opacity=(1-pr(t,1.0,1.3))*.7+.1;
 const k=pr(t,0,L[1][0]);look(cam,[lerp(-5,2.2,eio(k)),lerp(1.6,3.3,k),lerp(10.5,9,k)+Math.sin(t*60)*.05*bump(t,.1,5)],[0,1.3,.4],.05*(1-k));draw(s,cam,[.5,.5,.75],1.05)}});
// =============== 2 its fingerprint ===============
shot(L[1][0],()=>{const s=studio({world:'teal',floorY:-2.2,keyP:[-3,8,6],keyI:1.7});dustFor(s,'#cffff4',1);s.add(mesh(new T.CylinderGeometry(1.9,2.2,.5,48),mat('#1b3d4a',{metalness:.6,roughness:.3}),[0,-1.95,0]));
 const card=fpCard(1,45);card.scale.setScalar(1.12);s.add(card);const halo=sprite('#ffd98a',9,.0);halo.position.z=-.3;card.add(halo);const rg=rings(GOLD,3,.04);rg.rotation.x=-Q;rg.position.y=-1.6;s.add(rg);const a=L[1][0];
 return t=>{const u=eo(pr(t,a,a+.6));card.position.y=lerp(-3.2,.25,u)+.07*Math.sin(t*2);card.rotation.y=lerp(1.6,0,u)+.2*Math.sin(t*1.4);halo.material.opacity=.55*u+.3*bump(t,a+.5,4);rg.run(t,a+.3,1.1,3.6);
  const k=pr(t,a,L[2][0]);look(cam,[lerp(-3.6,3.2,eio(k)),lerp(-.9,1.5,k),lerp(10,8.6,k)],[0,.2,0],.06*(1-k));draw(s,cam,[.55,.5,.75],1.05)}});
// =============== 3a the hash machine ===============
shot(L[2][0],()=>{const s=studio({world:'dusk',floorY:0,keyP:[-3,9,6],keyI:1.6});dustFor(s,'#ffd9b0',3);const gr=grinder();s.add(gr);const rg=rings(GOLD,3,.04);rg.rotation.x=-Q;rg.position.set(0,.05,3);s.add(rg);
 const cubes=[];for(let i=0;i<4;i++){const c=new T.Group();c.add(mesh(new T.BoxGeometry(.95,.95,.95),mat(['#ff8fb8','#8fd0ff','#ffd23f','#9dffb0'][i],{roughness:.5})));const l=label('mango',1.2,{k:.4,size:130,color:'#10131c'});l.position.z=.5;c.add(l);s.add(c);cubes.push(c)}
 const card=fpCard(1,45);card.scale.setScalar(.5);s.add(card);const a=L[2][0],sc=wt(2,2);
 return t=>{gr.userData.arm.rotation.x=t*5;gr.userData.cogs.forEach((c,i)=>c.rotation.y=t*(i?-4:3));
  cubes.forEach((c,i)=>{const u=pr(t,a+i*.32,a+i*.32+.7);const y=lerp(8.5,3.1,eo(u));const sh=1-pr(y,3.2,2.0);c.position.set(-.5+i*.35-.2,y,.1*i);c.rotation.set(t*1.2+i,t*1.7,i);c.scale.setScalar(Math.max(.01,sh*(u>0?1:0)))});
  const e1=eo(pr(t,sc,sc+.7)),e2=eo(pr(t,sc+.6,sc+1.2));card.visible=t>=sc;card.position.set(0,lerp(.5,1.9,e2),lerp(1.0,3.2,e1));card.rotation.x=lerp(-Q,0,e2);card.scale.setScalar(.5+.25*e2);rg.run(t,sc+.5,1,2.4);
  const k=pr(t,a,wt(2,6));look(cam,[lerp(-6.5,5.5,eio(k)),lerp(2.8,3.4,k),lerp(13,11.5,k)],[0,2.5,.8],.06*(1-k));draw(s,cam,[.5,.5,.75],1.05)}});
// =============== 3b one way only ===============
shot(wt(2,6)-.05,()=>{const s=studio({world:'teal',floorY:0,keyP:[3,8,5],keyI:1.7});dustFor(s,'#bfffee',2.5);
 const ar=new T.Group();ar.add(mesh(new T.BoxGeometry(7,.1,1.1),glow(CY,1.3),null,false));const hd=mesh(new T.ConeGeometry(1.1,1.6,4),glow(CY,1.3),[4,0,0],false);hd.rotation.z=-Q;hd.rotation.y=Q/2;hd.scale.set(1,1,.15);ar.add(hd);ar.position.set(0,.06,0);s.add(ar);
 const card=fpCard(1,45);card.scale.setScalar(.62);s.add(card);const wall=new T.Group();wall.add(mesh(new T.BoxGeometry(.35,3.4,3.6),mat('#b3122b',{emissive:'#ff2d4a',emissiveIntensity:.7,roughness:.5}),[0,1.7,0],false));
 for(const r of[.7,-.7]){const x=mesh(new T.BoxGeometry(.4,3.2,.32),glow('#ffb0b0',.7),[.22,1.7,0],false);x.rotation.x=r;wall.add(x)}wall.position.x=-1.4;s.add(wall);const sp=sprite('#ff7a6a',6,0);sp.position.set(-1.2,1.7,0);s.add(sp);
 const a=wt(2,6)-.05,nb=wt(2,7),rv=wt(2,8),hit=rv+.35;const rg=rings(RED,3,.05);rg.position.set(-1.2,1.7,0);rg.rotation.y=Q;s.add(rg);
 return t=>{const wd=eo(pr(t,nb-.3,nb));wall.position.y=lerp(7,0,wd);let x;if(t<rv)x=lerp(-3.2,2.2,eio(pr(t,a,rv)));else{const g=pr(t,rv,hit);x=g<1?lerp(2.2,-.5,g*g):lerp(-.5,1.1,eo(pr(t,hit,hit+.5)))}
  card.position.set(x,1.8+.06*Math.sin(t*3),.4);card.rotation.y=t<rv?0:lerp(0,.25,1)*Math.sin(t*3);const bo=bump(t,hit,5);sp.material.opacity=.8*bump(t,hit,9);wall.position.x=-1.4+.15*Math.sin((t-hit)*45)*bo*(t>hit);rg.run(t,hit,.9,3);
  const k=pr(t,a,L[3][0]);look(cam,[lerp(5,-1.5,eio(k)),lerp(2.6,3.8,k),lerp(13,13.5,k)+Math.sin(t*70)*.06*bump(t,hit,8)],[0,1.5,0],.07*(1-k));draw(s,cam,[.55,.5,.75],1.05)}});
// =============== 4 change one letter: every tile flips ===============
shot(L[3][0],()=>{const s=studio({world:'violet',floorY:-5.4,keyP:[-3,9,7],keyI:1.7});dustFor(s,'#e6d4ff',1);const cols=6,rows=8,N=cols*rows;const inst=new T.InstancedMesh(new T.BoxGeometry(.86,.86,.3),mat('#ffffff',{roughness:.4}),N);inst.castShadow=true;inst.frustumCulled=false;s.add(inst);
 const o=new T.Object3D(),col=new T.Color();const pa=plate('mango123',3.4),pb=plate('mango124',3.4);for(const p of[pa,pb]){p.position.set(0,4.9,.4);s.add(p)}
 const a=L[3][0],ch=wt(3,2),fl=wt(3,6)-.1;
 return t=>{pa.visible=t<ch;pb.visible=t>=ch;pb.scale.setScalar(1+.15*bump(t,ch,8));for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const i=r*cols+c,tf=fl+(c+r)*.05,f=eo(pr(t,tf,tf+.55));const seed=f>.5?1:0;const ent=eo(pr(t,a-.1+i*.004,a+.5+i*.004));
   col.setHSL(rnd(i*7.13+seed*113.7+.5),.8,.56);inst.setColorAt(i,col);o.position.set((c-(cols-1)/2)*.95,(r-(rows-1)/2)*.95+.4-3*(1-ent),0);o.rotation.set(f*Math.PI,0,0);const pop=1+.25*Math.sin(Math.PI*f);o.scale.setScalar(Math.max(.01,pop*ent));o.updateMatrix();inst.setMatrixAt(i,o.matrix)}
  inst.instanceMatrix.needsUpdate=true;inst.instanceColor.needsUpdate=true;
  const k=pr(t,a,L[4][0]);look(cam,[lerp(-3.6,3.4,eio(k)),lerp(1.4,2.4,k),lerp(15,13.5,k)],[0,1.6,0],.05*(1-k));draw(s,cam,[.5,.5,.75],1.05)}});
// =============== 5 login: your attempt is hashed and compared ===============
shot(L[4][0],()=>{const s=studio({world:'teal',floorY:-2.4,keyP:[-3,8,6],keyI:1.7});dustFor(s,'#cffff4',1);const ph=phone();ph.scale.setScalar(.8);ph.position.set(-1.6,-.2,0);ph.rotation.set(-.05,.35,.04);s.add(ph);
 let last='';const scr=(n,st)=>{const k=n+'_'+st;if(k==last)return;last=k;ph.userData.screen((c,W,H)=>{c.fillStyle='#10161f';c.fillRect(0,0,W,H);c.fillStyle='#fff';c.font='800 58px Montserrat, sans-serif';c.textAlign='center';c.fillText('LOG IN',W/2,200);c.strokeStyle='#5b6a86';c.lineWidth=5;c.beginPath();c.roundRect(50,300,W-100,120,24);c.stroke();
  c.fillStyle='#fff';for(let i=0;i<n;i++){c.beginPath();c.arc(100+i*46,360,14,0,7);c.fill()}if(st){c.fillStyle=GREEN;c.beginPath();c.arc(W/2,700,110,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=28;c.lineJoin='round';c.lineCap='round';c.beginPath();c.moveTo(W/2-50,702);c.lineTo(W/2-12,742);c.lineTo(W/2+56,656);c.stroke()}})};
 const db=new T.Group();for(let i=0;i<3;i++){db.add(mesh(new T.CylinderGeometry(1.2,1.2,.6,40),mat('#2c3a5a',{metalness:.6,roughness:.35}),[0,i*.75,0]));const r=mesh(new T.TorusGeometry(1.2,.05,8,40),glow(CY,1.4),[0,i*.75+.3,0],false);r.rotation.x=Q;db.add(r)}db.scale.setScalar(.8);db.position.set(1.9,-2.1,0);s.add(db);
 const c1=fpCard(1,45),c2=fpCard(1,45);for(const c of[c1,c2]){c.scale.setScalar(.5);s.add(c)}const eq=label('=',1.6,{k:1,size:520,color:GREEN,stroke:'#05301a'});eq.position.set(0,1.6,1.4);s.add(eq);const rg=rings(GREEN,3,.05);rg.position.set(0,1.6,1.2);s.add(rg);
 const a=L[4][0],sc=wt(4,3),cp=wt(4,6);
 return t=>{scr(Math.min(8,Math.floor(Math.max(0,t-a)*9)),t>=cp+.5?1:0);const e=eo(pr(t,sc,sc+.5)),m=eo(pr(t,cp-.1,cp+.4));c1.visible=c2.visible=t>=sc;c1.position.set(lerp(-1.9,-.85,m),lerp(-.3,1.7,e),lerp(.6,1.2,e));c2.position.set(lerp(1.9,.85,m),lerp(-1.0,1.7,e),lerp(.2,1.2,e));c1.scale.setScalar(.5*e+.01);c2.scale.setScalar(.5*e+.01);
  const ok=t>=cp+.3;eq.visible=ok;eq.scale.setScalar(Math.max(.01,eo(pr(t,cp+.3,cp+.6))*(1+.2*bump(t,cp+.3,8))));rg.run(t,cp+.3,.9,3);
  const k=pr(t,a,L[5][0]);look(cam,[lerp(-.6,1.5,eio(k)),lerp(1.8,2.8,k),lerp(13,11.5,k)],[0,.5,0],.05*(1-k));draw(s,cam,[.5,.5,.75],1.05)}});
// =============== 6 BUT: LinkedIn 2012, the salt station is empty ===============
shot(L[5][0],()=>{const s=studio({world:'dusk',floorY:-.5,keyP:[-3,9,6],keyI:1.7});dustFor(s,'#ffd9b0',2);const cv=conv();s.add(cv);
 const press=new T.Group();press.add(mesh(new T.BoxGeometry(2.6,3.4,2.8),mat('#3a4568',{metalness:.5,roughness:.4}),[0,1.9,0]));press.add(mesh(new T.BoxGeometry(2.8,.4,3.0),mat('#c8cfdb',{metalness:.8,roughness:.3}),[0,3.8,0]));const pis=mesh(new T.BoxGeometry(1.2,1.0,1.2),mat('#ff4d7e'),[0,2.2,0]);press.add(pis);press.position.x=-3;s.add(press);
 const ped=mesh(new T.CylinderGeometry(.8,1.0,1.6,24),mat('#2a2f3d',{metalness:.5,roughness:.5}),[3.4,.5,0]);s.add(ped);const ring=mesh(new T.TorusGeometry(.8,.06,8,40),glow(RED,1.6),[3.4,1.35,0],false);ring.rotation.x=Q;s.add(ring);
 const warn=label('NO SALT',3.4,{k:.3,size:140,color:'#fff',bg:'#b3122b',stroke:'#3a0510'});warn.position.set(3.4,3.4,0);s.add(warn);const yr=label('LINKEDIN 2012',4.2,{k:.26,size:110,color:'#fff',bg:'#1b2a6b',stroke:'#071030'});yr.position.set(0,5.6,0);s.add(yr);
 const lamp=sprite('#ff3040',4,.0);lamp.position.set(3.4,1.6,.2);s.add(lamp);const cards=[],plates=[];for(let i=0;i<5;i++){const c=fpCard(1,45);c.scale.setScalar(.42);s.add(c);cards.push(c);const p=plate('mango123',1.6);s.add(p);plates.push(p)}
 const a=L[5][0],sk=wt(5,5),ty=wt(5,4)-.2;
 return t=>{cv.userData.tx.offset.x=-t*.35;for(let i=0;i<5;i++){const x=-10+((t*2.4+i*4.4)%22);const hashed=x>-3;plates[i].visible=!hashed;cards[i].visible=hashed;plates[i].position.set(x,.95,0);cards[i].position.set(x,1.15,0)}
  pis.position.y=2.5+.6*Math.sin(t*9);const ye=eo(pr(t,ty,ty+.4));yr.visible=t>=ty;yr.scale.setScalar(Math.max(.01,ye));const w=eo(pr(t,sk-.05,sk+.35));warn.visible=t>=sk-.05;warn.scale.setScalar(Math.max(.01,w*(1+.15*bump(t,sk,9))));ring.scale.setScalar(1+.12*Math.sin(t*14));lamp.material.opacity=t>sk?.5+.4*Math.sin(t*16):.1;
  const k=pr(t,a,L[6][0]);look(cam,[lerp(-5,5,eio(k)),lerp(2.6,3.4,k),lerp(14,14.5,k)],[lerp(-1.5,1.5,k),2.4,0],.05*(1-k));draw(s,cam,[.5,.5,.75],1.05)}});
// =============== 7a no salt: identical cards ===============
shot(L[6][0],()=>{const s=studio({world:'violet',floorY:-2.6,keyP:[3,9,6],keyI:1.7});dustFor(s,'#e6d4ff',1);const cs=[];for(let r=0;r<3;r++)for(let c=0;c<4;c++){const k=fpCard(1,45);k.scale.setScalar(.42);k.position.set((c-1.5)*1.25,(1-r)*1.7+1.45,0);s.add(k);cs.push(k)}
 const a=L[6][0],sw=wt(6,3),ns=label('NO SALT',3.4,{k:.3,size:140,color:'#fff',bg:'#b3122b',stroke:'#3a0510'});ns.position.set(0,4.5,.5);s.add(ns);
 return t=>{cs.forEach((k,i)=>{const r=i/4|0,c=i%4,e=eo(pr(t,a-.35+(r+c)*.04,a+.15+(r+c)*.04));const w=(t-sw-(r+c)*.07);const g=w>0&&w<.4?Math.sin(Math.PI*w/.4):0;k.position.z=-6*(1-e)+g*.9;k.rotation.y=(1-e)*2+.1*Math.sin(t*2+i);k.scale.setScalar(Math.max(.01,.42*e*(1+.18*g)))});
  ns.scale.setScalar(Math.max(.01,eo(pr(t,a+.2,a+.5))));const k=pr(t,a,wt(6,4));look(cam,[lerp(-3.4,2.8,eio(k)),lerp(1.0,2.2,k),lerp(13,12,k)],[0,1.7,0],.07*(1-k));draw(s,cam,[.5,.5,.75],1.05)}});
// =============== 7b two identical fingerprints ===============
shot(wt(6,4)-.05,()=>{const s=studio({world:'teal',floorY:-2.6,keyP:[-3,8,6],keyI:1.7});dustFor(s,'#cffff4',1);const A=fpCard(1,45),B=fpCard(1,45);A.scale.setScalar(.68);B.scale.setScalar(.68);s.add(A,B);const eq=label('=',1.8,{k:1,size:560,color:'#ffe58a',stroke:'#5a3a00'});s.add(eq);const rg=rings(GOLD,3,.05);rg.position.set(0,.3,.6);s.add(rg);
 const a=wt(6,4)-.05,idn=wt(6,6),fp=wt(6,7);
 return t=>{const u=eo(pr(t,a,a+.5));A.position.set(lerp(-6,-1.25,u),.8,0);B.position.set(lerp(6,1.25,u),.8,0);A.rotation.y=B.rotation.y=.25*Math.sin(t*1.6);const q=eo(pr(t,idn,idn+.4));eq.position.set(0,.8,.8);eq.scale.setScalar(Math.max(.01,q*(1+.2*bump(t,idn,8))));rg.run(t,idn,1,3.6);
  const k=pr(t,a,L[7][0]);look(cam,[lerp(2.6,-2.2,eio(k)),lerp(1.4,2.0,k),lerp(12.5,11.5,k)],[0,.8,0],-.05*(1-k));draw(s,cam,[.55,.5,.75],1.05)}});
// =============== 8 billions of guesses: a chip fires cards ===============
shot(L[7][0],()=>{const s=studio({world:'dusk',floorY:0,keyP:[-3,9,6],keyI:1.6});dustFor(s,'#ffd9b0',3);const ch=chip();ch.scale.setScalar(.8);ch.position.y=.2;s.add(ch);const N=260;const inst=new T.InstancedMesh(new T.BoxGeometry(.5,.7,.04),new T.MeshBasicMaterial({color:'#ffffff'}),N);inst.frustumCulled=false;s.add(inst);
 const o=new T.Object3D(),col=new T.Color();for(let i=0;i<N;i++){col.setHSL(rnd(i)*.15+.08,.9,.42);inst.setColorAt(i,col)}const gl=sprite('#ffd23f',9,.6);gl.position.y=1.2;s.add(gl);
 const bl=label('BILLIONS / SEC',4.4,{k:.26,size:110,color:'#fff',bg:'#1b2a6b',stroke:'#071030'});bl.position.set(0,5.4,0);s.add(bl);const a=L[7][0],bi=wt(7,2);
 return t=>{for(let i=0;i<N;i++){const u=((t*1.1+i/N*3)%1+1)%1,ph=rnd(i+1)*6.283,sp=2.5+rnd(i+2)*5;const x=Math.cos(ph)*sp*u,z=Math.sin(ph)*sp*u*.8,y=.6+(5+rnd(i+3)*4)*u-9*u*u;o.position.set(x,Math.max(.05,y),z);o.rotation.set(u*9+i,u*7,u*5);o.scale.setScalar(Math.min(1,u*8)*(1-pr(u,.9,1))*(t>=a+.1?1:0));o.updateMatrix();inst.setMatrixAt(i,o.matrix)}inst.instanceMatrix.needsUpdate=true;
  ch.rotation.y=t*.3;gl.material.opacity=.45+.2*Math.sin(t*25);const e=eo(pr(t,bi,bi+.4));bl.visible=t>=bi;bl.scale.setScalar(Math.max(.01,e*(1+.15*bump(t,bi,8))));
  const k=pr(t,a,L[8][0]);look(cam,[lerp(-6,3,eio(k))+Math.sin(t*60)*.05,lerp(3.6,5.2,k),lerp(14,11,k)],[0,2.3,0],.06*(1-k));draw(s,cam,[.5,.5,.75],1.05)}});
// =============== 9/10 the leak: fields of cards ===============
function field(cols,rows,hue,sp=.9){const N=cols*rows;const inst=new T.InstancedMesh(new T.BoxGeometry(.6,.85,.05),mat('#ffffff',{roughness:.5}),N);inst.frustumCulled=false;const col=new T.Color();
 for(let i=0;i<N;i++){col.setHSL(hue+rnd(i)*.06,.85,.5+rnd(i+5)*.12);inst.setColorAt(i,col)}const o=new T.Object3D();
 inst.run=(t,t0,speed=.012)=>{for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const i=r*cols+c,d=Math.hypot(c-cols/2,r-rows*.35);const e=eo(pr(t,t0+d*speed,t0+d*speed+.5));o.position.set((c-cols/2)*sp,.45*e+.12*Math.sin(t*2+i*.3)*e,-r*sp);o.rotation.set(0,.5*Math.sin(i),0);o.scale.setScalar(Math.max(.001,e));o.updateMatrix();inst.setMatrixAt(i,o.matrix)}inst.instanceMatrix.needsUpdate=true};return inst}
shot(L[8][0],()=>{const s=studio({world:'teal',floorY:0,keyP:[3,10,3],keyI:1.7,far:60});const f=field(34,60,.12,.9);s.add(f);const a=L[8][0],sx=wt(8,2),lb=label('6.5 MILLION',5,{k:.26,size:120,color:'#fff',bg:'#1b2a6b',stroke:'#071030'});s.add(lb);
 return t=>{f.run(t,a,.02);const e=eo(pr(t,sx,sx+.4));lb.visible=t>=sx;lb.position.set(0,3.6,-9);lb.scale.setScalar(Math.max(.01,e*(1+.15*bump(t,sx,8))));
  const k=pr(t,a,L[9][0]);look(cam,[lerp(-9,6,eio(k)),lerp(2,5.5,k),lerp(6,4,k)],[0,.8,-10],.08*(1-k));draw(s,cam,[.5,.5,.75],1.05)}});
shot(L[9][0],()=>{const s=studio({world:'dusk',floorY:0,keyP:[3,10,3],keyI:1.6,far:90});const f=field(110,160,.0,.9);s.add(f);const a=L[9][0],sx=wt(9,2),lb=label('117 MILLION',5.4,{k:.26,size:120,color:'#fff',bg:'#b3122b',stroke:'#3a0510'});s.add(lb);
 return t=>{f.run(t,a,.004);const e=eo(pr(t,sx,sx+.4));lb.visible=t>=sx;lb.position.set(0,6.5,-14);lb.scale.setScalar(Math.max(.01,e*(1+.15*bump(t,sx,8))*2.0));
  const k=pr(t,a,L[10][0]);look(cam,[lerp(10,-6,eio(k)),lerp(3,12,k),lerp(10,16,k)],[0,.5,-24],-.08*(1-k));draw(s,cam,[.5,.5,.75],1.05)}});
// =============== 11a the fix: salt ===============
shot(L[10][0],()=>{const s=studio({world:'violet',floorY:-2.8,keyP:[3,9,6],keyI:1.7});dustFor(s,'#e6d4ff',1);const cs=[];for(let r=0;r<3;r++)for(let c=0;c<4;c++){const k=fpCard(1,45);k.scale.setScalar(.44);k.position.set((c-1.5)*1.25,(r-1)*1.85-.6,0);s.add(k);cs.push(k)}
 const sh=new T.Group();const pts=[[0,0],[.55,0],[.62,.1],[.6,1.1],[.35,1.5],[.25,1.7],[0,1.7]].map(([x,y])=>new T.Vector2(x,y));sh.add(mesh(new T.LatheGeometry(pts,32),mat('#e9f4ff',{roughness:.12,metalness:0,transparent:true,opacity:.7})));sh.add(mesh(new T.CylinderGeometry(.3,.3,.3,24),mat('#c8cfdb',{metalness:.9,roughness:.25}),[0,1.85,0]));s.add(sh);
 const cr=[];for(let i=0;i<40;i++){const q=sprite('#ffffff',.22,.95);s.add(q);cr.push(q)}const a=L[10][0],pour=a+.25,sl=wt(10,3);
 return t=>{const p=eo(pr(t,a,a+.35));sh.position.set(lerp(-5,-.3,p),lerp(6.2,4.4,p),1);sh.rotation.z=lerp(0,2.55,p);
  cr.forEach((q,i)=>{const u=((t-pour)*1.5+i/40)%1;q.visible=t>=pour;q.position.set(sh.position.x+.5+(rnd(i)-.5)*3.4*u,sh.position.y-.5-(5*u*u)-3*u,1+(rnd(i+9)-.5)*1.2);q.material.opacity=.95*(1-pr(u,.8,1))});
  cs.forEach((k,i)=>{const sw=t>=sl+.1+i*.04;if(k.userData.sw!==sw){k.userData.sw=sw;k.userData.set(sw?i+3:1,sw?(45+i*29)%360:45)}k.rotation.y=sw?.25*Math.sin(t*3+i)*bump(t,sl+.1+i*.04,3):0;k.scale.setScalar(.44*(1+.14*bump(t,sl+.1+i*.04,10)))});
  const k=pr(t,a,wt(10,5));look(cam,[lerp(-3,3,eio(k)),lerp(2.8,3.4,k),lerp(13,12,k)],[0,1.0,0],.06*(1-k));draw(s,cam,[.5,.5,.75],1.05)}});
// =============== 11b a slow hash: hourglass ===============
shot(wt(10,5)-.05,()=>{const s=studio({world:'teal',floorY:-3.2,keyP:[-3,9,6],keyI:1.7});dustFor(s,'#cffff4',1);const g=new T.Group();
 const glass=mat('#cfeaff',{roughness:.08,metalness:0,transparent:true,opacity:.28,depthWrite:false,side:2});const pts=[[.02,0],[1.3,.6],[1.5,1.6],[1.4,2.5],[.55,3.3],[.14,3.9],[.14,4.1]];const prof=[...pts.map(([x,y])=>new T.Vector2(x,y-4.1)),...pts.slice().reverse().map(([x,y])=>new T.Vector2(x,4.1-y))];
 const gl=mesh(new T.LatheGeometry(prof,40),glass,[0,0,0],false);g.add(gl);for(const y of[-4.2,4.2])g.add(mesh(new T.CylinderGeometry(1.9,1.9,.35,36),mat('#d5a642',{metalness:.9,roughness:.3}),[0,y,0]));for(let i=0;i<3;i++){const a=i*2.094;g.add(mesh(new T.CylinderGeometry(.09,.09,8.4,10),mat('#d5a642',{metalness:.9,roughness:.3}),[Math.cos(a)*1.75,0,Math.sin(a)*1.75]))}
 const top=mesh(new T.ConeGeometry(1.25,1.9,32),glow('#ffd27a',.85),[0,2.1,0],false),bot=mesh(new T.ConeGeometry(1.25,1.4,32),glow('#ffd27a',.85),[0,-3.1,0],false),thr=mesh(new T.CylinderGeometry(.04,.04,3,8),glow('#ffd27a',1),[0,-.1,0],false);g.add(top,bot,thr);g.scale.setScalar(.72);s.add(g);
 const sl=label('SLOW',3.0,{k:.34,size:170,color:'#fff',bg:'#1b2a6b',stroke:'#071030'});sl.position.set(0,4.6,.6);s.add(sl);const a=wt(10,5)-.05,sw=wt(10,6),rg=rings(CY,3,.04);rg.rotation.x=-Q;rg.position.y=-2.4;s.add(rg);
 return t=>{g.rotation.y=t*.6;const u=pr(t,a,a+3.6);top.scale.set(1,Math.max(.05,1-.7*u),1);top.position.y=1.1+.95*(1-u*.7);bot.scale.set(1,.4+.9*u,1);bot.position.y=-3.8+.7*(.4+.9*u);const e=eo(pr(t,sw,sw+.35));sl.visible=t>=sw;sl.scale.setScalar(Math.max(.01,e*(1+.15*bump(t,sw,8))));rg.run(t,sw,1.3,3);
  const k=pr(t,a,L[11][0]);look(cam,[lerp(-4,3.4,eio(k)),lerp(1.2,2.6,k),lerp(10,9,k)],[0,.2,0],.05*(1-k));draw(s,cam,[.5,.5,.75],1.05)}});
// =============== 12a emailing your password: a server sends it in the clear ===============
shot(L[11][0],()=>{const s=studio({world:'dusk',floorY:0,keyP:[-3,9,6],keyI:1.6});dustFor(s,'#ffd9b0',3);const rk=rack();rk.position.set(0,0,-1);s.add(rk);const en=envelope();s.add(en);const rg=rings(GOLD,3,.04);rg.position.set(0,3.5,.2);s.add(rg);
 const a=L[11][0],em=wt(11,3),a2=L[11][0];
 return t=>{rk.userData.leds.forEach((l,i)=>l.visible=Math.sin(t*(8+i%5)+i)>-.3);const u=eo(pr(t,em-.2,em+.9));en.position.set(lerp(0,.4,u),lerp(3.4,2.6,u),lerp(0,3.6,u));en.rotation.set(-.2*u,lerp(0,-.35,u)+.1*Math.sin(t*3),.08*Math.sin(t*4));const sc=lerp(.5,.85,u);en.scale.setScalar(sc);rg.run(t,em,.9,3);
  const k=pr(t,a,wt(11,6)-.1);look(cam,[lerp(-5,4,eio(k)),lerp(3,4,k),lerp(15,15,k)],[0,3.3,1],.06*(1-k));draw(s,cam,[.5,.5,.75],1.05)}});
// =============== 12b it never hashed it: stamp, then loop to the shredder ===============
shot(wt(11,6)-.1,()=>{const{s,pl,run,sp}=shredScene();pl.position.y=4.6;const st=label('NEVER HASHED',3.4,{k:.28,size:120,color:'#fff',bg:'#b3122b',stroke:'#3a0510'});st.position.set(0,3.9,.5);s.add(st);const a=wt(11,6)-.1,nv=wt(11,7),rg=rings(RED,3,.05);rg.position.set(0,4.6,.3);s.add(rg);
 return t=>{run(t,.0001+0);sp.material.opacity=.1;const sk=eo(pr(t,nv-.25,nv));st.visible=t>=nv-.25;st.scale.setScalar(Math.max(.01,lerp(1.8,1,sk)*(1+.12*bump(t,nv,9))));st.rotation.z=-.12;rg.run(t,nv,1,3.4);
  const d=eio(pr(t,nv+.9,TOTAL-.1));pl.position.y=lerp(4.6,3.0,d);st.position.set(0,pl.position.y-.75+.3*(1-sk),.5);rg.position.y=pl.position.y;
  const k=pr(t,a,TOTAL);look(cam,[lerp(3.8,-5,eio(k)),lerp(3.2,1.6,k),lerp(11,10.5,k)],[0,lerp(2.4,1.3,k),.4],.05*(1-k));draw(s,cam,[.5,.5,.75],1.05)}});

shots.sort((a,b)=>a.a-b.a);
window.SHOTS=shots.map(s=>s.a);
window.render3d=t=>{window.HUD=null;let i=shots.findIndex((s,k)=>t<(shots[k+1]?shots[k+1].a:1e9));const s=shots[Math.max(0,i)];s.r??=s.f();s.r(t);return i};
