import {T,nz,V,cl,lerp,pr,eo,eio,rnd,mat,glow,mesh,canvasTex,sprite,points,draw,look,studio,cam3,label,rings,phone,WORLDS} from './kit3d.js';
const wt=(l,i)=>WORDS.filter(w=>w[3]==l)[i][1],L=LINES;
const CY='#6ff0ff',GREEN='#22e07a',RED='#ff3a55',GOLD='#ffd23f';
WORLDS.night=['#080f3c','#1f3aa8','#5a7ee0','#101a50','#7a9cff'];
const shots=[];const shot=(a,f)=>shots.push({a,f});
const cam=cam3(44);
const bump=(t,t0,k=9)=>t<t0?0:Math.exp(-(t-t0)*k);
const bb=m=>m.quaternion.copy(cam.quaternion);
const pop=(m,t,t0,p,sc=1)=>{const q=pr(t,t0-.05,t0+.25);m.visible=q>0;m.position.set(...p);m.scale.setScalar(Math.max(.01,eo(q)*(1+.2*Math.sin(Math.PI*q))*sc));bb(m)};
const SKIN='#e6bf9f';
// ---------- props ----------
function head(sc=1,skin=SKIN){const g=new T.Group(),sk=mat(skin,{roughness:.55});const h=mesh(new T.SphereGeometry(1,48,36),sk);h.scale.set(1.2,1.5,1.25);g.add(h);
 const nose=mesh(new T.ConeGeometry(.2,.62,24),sk,[0,-.12,1.45]);nose.rotation.x=Math.PI/2*.92;g.add(nose);
 for(const s of[-1,1]){g.add(mesh(new T.SphereGeometry(.2,20,16),mat('#fff',{roughness:.3}),[s*.46,.38,1.1]));g.add(mesh(new T.SphereGeometry(.1,16,12),mat('#2a1a10'),[s*.46,.38,1.27]));
  const br=mesh(new T.BoxGeometry(.5,.07,.12),mat('#3a2418'),[s*.46,.72,1.12]);br.rotation.z=-s*.12;g.add(br);g.add(mesh(new T.SphereGeometry(.22,16,12),sk,[s*1.18,.0,0]))}
 const mo=mesh(new T.BoxGeometry(.6,.07,.1),mat('#a8483c'),[0,-.72,1.2]);g.add(mo);
 g.add(mesh(new T.CylinderGeometry(.55,.7,1,24),sk,[0,-1.7,0]));g.scale.setScalar(sc);
 g.userData.surf=i=>{const th=(rnd(i)-.5)*1.7,ph=(rnd(i+777)-.5)*1.8;return[1.22*Math.sin(th)*Math.cos(ph)*sc,1.52*Math.sin(ph)*sc,1.27*Math.cos(th)*Math.cos(ph)*sc+.02]};return g}
function dotCloud(s,n,col=CY,size=.11){const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));const m=new T.Points(geo,new T.PointsMaterial({color:col,size,sizeAttenuation:true,transparent:true,opacity:1,depthWrite:false,blending:T.AdditiveBlending}));m.frustumCulled=false;s.add(m);
 m.set=(i,x,y,z)=>{const p=geo.attributes.position.array;p[i*3]=x;p[i*3+1]=y;p[i*3+2]=z};m.commit=()=>{geo.attributes.position.needsUpdate=true};return m}
const scr=(ph,st)=>{if(ph.userData.st===st)return;ph.userData.st=st;ph.userData.screen((c,W,H)=>{c.fillStyle=st==2?'#0b3a22':st==3?'#3a0b14':'#0b1020';c.fillRect(0,0,W,H);c.strokeStyle=st==2?GREEN:st==3?RED:CY;c.lineWidth=14;c.lineCap='round';const x0=110,x1=W-110,y0=300,y1=760,k=70;
  for(const[a,b,dx,dy]of[[x0,y0,1,1],[x1,y0,-1,1],[x0,y1,1,-1],[x1,y1,-1,-1]]){c.beginPath();c.moveTo(a+dx*k,b);c.lineTo(a,b);c.lineTo(a,b+dy*k);c.stroke()}
  if(st==2){c.lineWidth=26;c.beginPath();c.moveTo(190,540);c.lineTo(250,610);c.lineTo(340,470);c.stroke()}
  if(st==3){c.lineWidth=26;c.beginPath();c.moveTo(190,420);c.lineTo(330,640);c.moveTo(330,420);c.lineTo(190,640);c.stroke()}})};
function bedroom(world='violet',o={}){const s=studio({world,floorY:0,floorC:o.floorC||'#4a2a8a',grid:o.grid||'#c89aff',keyP:[3,9,8],keyI:o.keyI??1.5,hemi:o.hemi??1,near:20,far:70});
 s.add(mesh(new T.BoxGeometry(34,13,.3),mat(o.wall||'#7a5ad0',{roughness:.8}),[0,6.5,-9]));
 const wn=new T.Mesh(new T.PlaneGeometry(5,6.4),new T.MeshBasicMaterial({color:new T.Color(o.moon||'#cfe0ff').multiplyScalar(1.2)}));wn.position.set(7,6.6,-8.8);s.add(wn);
 for(const[w,h,x,y]of[[5.4,.22,0,0],[.22,6.8,0,0],[5.4,.3,0,-3.3],[5.4,.3,0,3.3]])s.add(mesh(new T.BoxGeometry(w,h,.3),mat('#f3eaff'),[7+x,6.6+y,-8.7]));
 s.add(mesh(new T.BoxGeometry(7.2,1.4,9.4),mat('#5b3fb8'),[-8,.7,-3.4]));s.add(mesh(new T.BoxGeometry(6.8,.7,9),mat('#f4ecff'),[-8,1.7,-3.4]));
 s.add(mesh(new T.BoxGeometry(6.9,.5,5.2),mat('#ff7ab8'),[-8,2.1,-1.6]));s.add(mesh(new T.BoxGeometry(3,.6,1.6),mat('#fff'),[-8,2.3,-6.6]));
 s.add(mesh(new T.BoxGeometry(2.4,2,2.2),mat('#8a5a3a'),[5.2,1,-6]));const lp=mesh(new T.SphereGeometry(.7,20,16),glow('#ffcf8a',1.3),[5.2,3,-6],false);s.add(lp);
 const rg=mesh(new T.CylinderGeometry(6,6,.05,48),mat('#ffb4d8',{roughness:.9}),[0,.03,1],false);s.add(rg);
 s.add(mesh(new T.CylinderGeometry(1.6,1.8,1.6,32),mat('#efe8fa',{roughness:.5}),[0,.8,0]));s.add(points(90,[22,10,16],.07,'#e8dcff',.4));return s}
function crowd(s,n,cols,rows,sp=1.1){const body=new T.InstancedMesh(new T.CapsuleGeometry(.3,.7,4,10),mat('#ffffff',{roughness:.7}),n),hd=new T.InstancedMesh(new T.SphereGeometry(.26,14,10),mat('#ffffff',{roughness:.6}),n),o=new T.Object3D(),cc=new T.Color();
 const pal=['#e8573a','#3aa5e8','#ffd23f','#6a5be0','#35c9a4','#ff7ab8','#f4f4f4'],sk=['#8a5a3c','#c9966c','#e0b48c','#5b3a28'];
 for(let i=0;i<n;i++){const x=(i%cols-cols/2)*sp+(rnd(i)-.5)*.5,z=-Math.floor(i/cols)*sp+(rnd(i+9)-.5)*.5;o.position.set(x,.75,z);o.updateMatrix();body.setMatrixAt(i,o.matrix);body.setColorAt(i,cc.set(pal[i%7]));o.position.y=1.5;o.updateMatrix();hd.setMatrixAt(i,o.matrix);hd.setColorAt(i,cc.set(sk[(i*7)%4]))}
 body.castShadow=hd.castShadow=true;s.add(body,hd);return{body,hd,pos:i=>[(i%cols-cols/2)*sp+(rnd(i)-.5)*.5,-Math.floor(i/cols)*sp+(rnd(i+9)-.5)*.5]}}
const H0=[0,3.35,0];
const faceDots=(m,n,H,sc=1)=>{for(let i=0;i<n;i++){const p=H.userData.surf(i);m.set(i,H.position.x+p[0],H.position.y+p[1],H.position.z+p[2])}m.commit()};
// ---------- 1 HOOK: phone swoops in, dots hit the face ----------
shot(0,()=>{const s=bedroom('violet');const H=head(1);H.position.set(...H0);s.add(H);const ph=phone();ph.scale.setScalar(.95);s.add(ph);scr(ph,0);
 const N=420,dc=dotCloud(s,N);const rg=rings(CY,3);rg.position.set(0,.05,0);s.add(rg);const fl=sprite('#bff6ff',9,0);fl.position.set(0,3.6,1.5);s.add(fl);const tr=[...Array(8)].map((_,i)=>{const q=sprite('#cfe3ff',1.7-i*.12,.5*(1-i/8));s.add(q);return q});
 const from=[6,7.5,9],to=[2.1,4.0,4.9];const pos=t=>{const k=pr(t,-.6,.3),e=1-Math.pow(1-k,2);return[lerp(from[0],to[0],e),lerp(from[1],to[1],e)+Math.sin(Math.PI*Math.min(1,k))*.8,lerp(from[2],to[2],e)]};
 return t=>{const p=pos(t);ph.position.set(...p);ph.lookAt(H0[0],H0[1]+.3,H0[2]+1);tr.forEach((q,i)=>{q.visible=t<.35;q.position.set(...pos(t-.025*(i+1)))});
  for(let i=0;i<N;i++){const sp=.25+rnd(i+3)*.35,k=pr(t,sp-.0,sp+.55);const e=eo(k);const a=H.userData.surf(i);const src=[to[0]-.3+(rnd(i+5)-.5)*.3,to[1]+.9+(rnd(i+6)-.5)*.3,to[2]-.2];
   if(t<sp)dc.set(i,0,-50,0);else dc.set(i,lerp(src[0],a[0],e),lerp(src[1],H0[1]+a[1],e),lerp(src[2],a[2],e))}dc.commit();dc.material.opacity=.95;
  scr(ph,t>1.0?2:0);fl.material.opacity=.7*bump(t,.8,5);rg.run(t,.85,.9,3);H.rotation.y=.05*Math.sin(t*2);
  look(cam,[lerp(-1.5,-.5,eio(pr(t,0,2.2))),lerp(5.2,4.6,pr(t,0,2.2)),lerp(14,11.5,eio(pr(t,0,2.2)))+Math.sin(t*60)*.03*bump(t,1.2,8)],[1.4,3.5,1.5],lerp(-.06,.03,pr(t,0,2.2)));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 2 face lit by dots ----------
shot(2.2,()=>{const s=bedroom('violet');const H=head(1.15);H.position.set(0,3.9,0);s.add(H);const N=900,dc=dotCloud(s,N,CY,.09);const sw=new T.Mesh(new T.PlaneGeometry(4,.12),glow(CY,1.8,{transparent:true,opacity:.9,depthWrite:false}));s.add(sw);const rg=rings(CY,3);rg.position.set(0,.05,0);s.add(rg);
 return t=>{H.rotation.y=lerp(-.7,.5,eio(pr(t,2.2,4.3)));for(let i=0;i<N;i++){const p=H.userData.surf(i),c=Math.cos(H.rotation.y),sn=Math.sin(H.rotation.y),x=p[0]*1.15,z=p[2]*1.15;const w=.04*Math.sin(t*8+i);dc.set(i,c*x+sn*z*(1+w),3.9+p[1]*1.15,-sn*x+c*z*(1+w))}dc.commit();
  const k=pr(t,3.1,3.9);sw.visible=k>0&&k<1;sw.position.set(0,3.9+lerp(-2,2,k),2);bb(sw);sw.quaternion.copy(cam.quaternion);rg.run(t,wt(0,7),.9,3);
  look(cam,[lerp(-5,4,eio(pr(t,2.2,4.3))),lerp(4.4,5.2,pr(t,2.2,4.3)),lerp(8,9.5,pr(t,2.2,4.3))],[0,3.9,.3],lerp(.1,-.06,pr(t,2.2,4.3)));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 3 depth map ----------
WORLDS.depth=['#021a38','#0b5a8a','#2a9ac8','#05223a','#6ae0ff'];
shot(4.3,()=>{const s=studio({world:'depth',floorY:0,floorC:'#06304a',grid:'#6ae0ff',keyP:[3,9,8],keyI:1.4,hemi:1,near:20,far:70});
 const g=new T.IcosahedronGeometry(1,6);const pa=g.attributes.position,col=new Float32Array(pa.count*3),cc=new T.Color();for(let i=0;i<pa.count;i++){const z=pa.getZ(i);cc.setHSL(lerp(.85,.52,cl((z+1)/2)),1,.55);col.set([cc.r,cc.g,cc.b],i*3)}g.setAttribute('color',new T.BufferAttribute(col,3));
 const w=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,wireframe:true,toneMapped:false}));w.scale.set(1.8,2.25,1.85);w.position.set(0,3.9,0);s.add(w);
 const sd=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.35,toneMapped:false}));sd.scale.set(1.75,2.2,1.8);sd.position.copy(w.position);s.add(sd);
 const nose=mesh(new T.ConeGeometry(.28,.8,16),new T.MeshBasicMaterial({color:'#ff4fa0',wireframe:true}),[0,3.75,1.75],false);nose.rotation.x=Math.PI/2*.92;s.add(nose);
 const lb=label('DEPTH MAP',3.6,{k:.3,size:104,color:'#06304a',bg:CY,stroke:'#fff'});lb.visible=false;s.add(lb);const rg=rings(CY,3);rg.position.set(0,.05,0);s.add(rg);s.add(points(120,[18,10,14],.07,'#bff6ff',.5));
 return t=>{const u=pr(t,4.3,6.2);const ry=lerp(-.9,.9,eio(u));w.rotation.y=sd.rotation.y=ry;nose.position.set(Math.sin(ry)*2.35,3.7,Math.cos(ry)*2.35);nose.rotation.set(Math.PI/2*.92,0,0);nose.rotation.y=ry;nose.rotation.order='YXZ';
  pop(lb,t,wt(1,3),[0,5.7,1.8],.85);rg.run(t,wt(1,3),.9,4);look(cam,[lerp(3,-3,u),lerp(4.6,5.2,u),lerp(10.5,9.5,u)],[0,3.9,0],lerp(-.1,.08,u));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 4 total darkness ----------
shot(6.2,()=>{const s=bedroom('night',{floorC:'#122070',grid:'#5a80ff',wall:'#16268a',moon:'#9ab8ff',keyI:.35,hemi:.45});const H=head(1.1);H.position.set(0,3.8,0);s.add(H);const N=700,dc=dotCloud(s,N,CY,.1);const ph=phone();ph.scale.setScalar(1.2);ph.position.set(2.4,4.3,5);ph.lookAt(0,4,0);s.add(ph);scr(ph,0);
 const lb=label('TOTAL DARKNESS',3.8,{k:.28,size:96,color:'#fff',bg:'#2a2fa8',stroke:'#0a0a40'});lb.visible=false;s.add(lb);const rg=rings(CY,3);rg.position.set(0,.05,0);s.add(rg);const fl=sprite('#9fe8ff',8,0);fl.position.set(1.6,4.2,3);s.add(fl);
 return t=>{H.rotation.y=.4*Math.sin(t*1.6);for(let i=0;i<N;i++){const p=H.userData.surf(i),c=Math.cos(H.rotation.y),sn=Math.sin(H.rotation.y),x=p[0]*1.1,z=p[2]*1.1;dc.set(i,c*x+sn*z,3.8+p[1]*1.1,-sn*x+c*z)}dc.commit();dc.material.opacity=.8+.2*Math.sin(t*14);
  fl.material.opacity=.3+.15*Math.sin(t*10);pop(lb,t,wt(1,6),[0,5.4,1.5],.8);rg.run(t,wt(1,7),.9,4);const u=pr(t,6.2,7.865);
  look(cam,[lerp(-4,2,eio(u)),lerp(3.2,5.2,u),lerp(10.5,8.4,u)],[.2,3.9,.5],lerp(.08,-.06,u));draw(s,cam,[.6,.5,.75],1.15)}});
// ---------- 5 eyes open ----------
WORLDS.eye=['#4a1c10','#c46a38','#f2b27a','#6a3a20','#ffe0b8'];
shot(7.865,()=>{const s=studio({world:'eye',floorY:-3,floorC:'#6a3a20',grid:'#ffd6a0',keyP:[2,6,9],keyI:1.7,hemi:1,near:24,far:70});
 const face=mesh(new T.SphereGeometry(1,48,32),mat(SKIN,{roughness:.55}),[0,0,-3.2]);face.scale.set(8,5.6,3);s.add(face);
 const ir=canvasTex(256,256,(c,w,h)=>{const g=c.createRadialGradient(128,128,10,128,128,126);g.addColorStop(0,'#0a0504');g.addColorStop(.28,'#0a0504');g.addColorStop(.3,'#6a3a14');g.addColorStop(.7,'#b8742a');g.addColorStop(1,'#3a1c08');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.beginPath();c.arc(90,86,20,0,7);c.fill()});
 const eyes=[-1,1].map(sx=>{const g=new T.Group();g.add(mesh(new T.SphereGeometry(1,40,28),mat('#fbf8f4',{roughness:.25}),[0,0,0]));g.children[0].scale.set(1,1,.62);const iris=new T.Mesh(new T.CircleGeometry(.52,40),new T.MeshBasicMaterial({map:ir,toneMapped:false}));iris.position.z=.64;g.add(iris);
  const top=mesh(new T.CapsuleGeometry(.62,1.7,8,24),mat(SKIN,{roughness:.55}),[0,.62,.5]),bot=mesh(new T.CapsuleGeometry(.58,1.7,8,24),mat(SKIN,{roughness:.55}),[0,-.58,.5]);top.rotation.z=bot.rotation.z=Math.PI/2;g.add(top,bot);g.position.set(sx*1.9,.2,.3);g.userData={top,bot,iris};s.add(g);
  const br=mesh(new T.BoxGeometry(2.4,.28,.5),mat('#3a2418'),[sx*1.9,1.9,.5]);br.rotation.z=-sx*.1;s.add(br);return g});
 const lb=label('EYES OPEN',3.6,{k:.3,size:104,color:'#fff',bg:'#12a85a',stroke:'#032a12'});lb.visible=false;s.add(lb);const rg=rings(GREEN,3);rg.position.set(0,-2.9,.5);s.add(rg);const dc=dotCloud(s,260,CY,.08);
 return t=>{const op=eo(pr(t,8.4,8.9));eyes.forEach((g,i)=>{g.userData.top.position.y=.62+op*1.1;g.userData.bot.position.y=-.58-op*.1;g.userData.top.scale.y=1;const lx=Math.sin(t*3)*.12*op;g.userData.iris.position.x=lx});
  for(let i=0;i<260;i++){const a=rnd(i)*6.28,r=Math.sqrt(rnd(i+3))*4.4;dc.set(i,Math.cos(a)*r,.3+Math.sin(a)*r*.6,1.2+nz(i,t)*.2)}dc.commit();dc.material.opacity=.7;
  pop(lb,t,wt(2,5),[0,2.2,2.2],.85);rg.run(t,wt(2,5),.9,3.4);const u=pr(t,7.865,10.08);look(cam,[lerp(-1.5,.8,u),lerp(1.4,.8,u),lerp(13.5,10.5,eio(u))],[0,.3,0],lerp(.05,-.04,u));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 6 But it isn't perfect: crowd rushes the camera ----------
shot(10.08,()=>{const s=studio({world:'dusk',floorY:0,floorC:'#3a2a5a',grid:'#ffb27a',keyP:[3,10,8],keyI:1.6,hemi:1,near:24,far:80});const cr=crowd(s,150,10,15,1.5);s.add(points(120,[24,10,20],.08,'#ffe8d0',.45));
 const lb=label('NOT PERFECT',3.2,{k:.3,size:104,color:'#fff',bg:RED,stroke:'#3a0510'});lb.visible=false;s.add(lb);const rg=rings(RED,3);rg.position.set(0,.05,-3);s.add(rg);
 return t=>{const u=pr(t,10.08,11.845);pop(lb,t,10.37,[0,5,-2],1);rg.run(t,10.37,.9,5);look(cam,[lerp(-4,2,eio(u)),lerp(1.6,3.4,u),lerp(12,6,u)],[0,1.4,-8],lerp(-.1,.06,u));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 7 one in a million ----------
shot(11.845,()=>{const s=studio({world:'mint',floorY:0,floorC:'#1a5a48',grid:'#eafff2',keyP:[3,16,8],keyI:1.7,hemi:1,near:40,far:120});const cols=44,n=cols*30;const cr=crowd(s,n,cols,30,.95);const gold=new T.Group();const pi=420;const [gx,gz]=cr.pos(pi);
 const beam=new T.Mesh(new T.CylinderGeometry(.25,.25,40,12,1,true),glow(GOLD,1.4,{transparent:true,opacity:.0,depthWrite:false}));beam.position.set(gx,20,gz);s.add(beam);const gp=sprite('#ffe27a',5,0);gp.position.set(gx,1.2,gz);s.add(gp);const rg=rings(GOLD,3);rg.position.set(gx,.05,gz);s.add(rg);
 s.add(points(150,[40,12,30],.08,'#eafff2',.4));const tK=wt(4,4);
 return t=>{const q=pr(t,tK,tK+.4);beam.material.opacity=.8*q;gp.material.opacity=q;rg.run(t,tK,.9,3);const n2=Math.round(1000000*eo(pr(t,tK-.1,wt(4,7)+.2)));window.HUD={n:t<tK-.1?'':'1 IN 1,000,000',sub:'APPLE: LESS THAN'};
  const u=pr(t,11.845,15.135);look(cam,[lerp(-6,gx+3,eio(u)),lerp(30,10,eio(u)),lerp(-4,gz+12,eio(u))],[lerp(0,gx,u),0,lerp(-14,gz,u)],lerp(.08,-.02,u));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 8 twins ----------
shot(15.135,()=>{const s=bedroom('violet');const A=head(1),B=head(1);A.position.set(-2.1,3.35,0);B.position.set(2.1,3.35,0);s.add(A,B);const ph=phone();ph.scale.setScalar(.9);ph.position.set(0,1.5,3.4);ph.rotation.y=0;s.add(ph);scr(ph,0);
 const l1=label('TWINS',3,{k:.3,size:104,color:'#fff',bg:'#7a2ee0',stroke:'#1b0a4a'}),l2=label('SIBLINGS',3.6,{k:.3,size:104,color:'#fff',bg:'#e0368a',stroke:'#3a0a20'});l1.visible=l2.visible=false;s.add(l1,l2);const rg=rings(GREEN,3);rg.position.set(0,.05,0);s.add(rg);
 return t=>{const u=pr(t,15.135,17.0);A.rotation.y=.35*Math.sin(t*2);B.rotation.y=-.35*Math.sin(t*2+.4);scr(ph,t>15.6?2:0);pop(l1,t,wt(5,1),[-1.6,6,1.5],.7);pop(l2,t,wt(5,2),[1.4,6,1.5],.7);rg.run(t,15.55,.9,4);
  look(cam,[lerp(-.8,.8,eio(u)),lerp(3.8,5,u),lerp(15.5,14,u)],[0,3.6,1],lerp(.1,-.05,u));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 9 kids, odds go up ----------
shot(17.0,()=>{const s=studio({world:'warm',floorY:0,floorC:'#6a3118',grid:'#ffdca8',keyP:[3,9,8],keyI:1.6,hemi:1,near:20,far:70});const K=head(.62,'#f0c8a4');K.position.set(-1.2,1.3*.62+2.25,0);s.add(K);s.add(mesh(new T.CylinderGeometry(1.2,1.4,1.3,28),mat('#fff1dc'),[-1.2,.65,0]));
 const gp=mesh(new T.CylinderGeometry(.45,.45,8,24),mat('#f6ead8',{roughness:.3}),[2.6,4,-.5]);s.add(gp);const fill=mesh(new T.CylinderGeometry(.34,.34,1,24),glow(RED,1.3),[2.6,.5,0],false);s.add(fill);
 const lb=label('UNDER 13',3.4,{k:.3,size:104,color:'#fff',bg:'#e07a1a',stroke:'#3a1a05'});lb.visible=false;s.add(lb);const hi=label('HIGHER',3,{k:.3,size:104,color:'#fff',bg:RED,stroke:'#3a0510'});hi.visible=false;s.add(hi);const rg=rings(RED,3);rg.position.set(2.6,.05,0);s.add(rg);s.add(points(100,[18,9,10],.07,'#fff3dd',.45));const tH=wt(5,10);
 return t=>{const f=eo(pr(t,tH-.15,tH+.9));const h=.4+7.2*f;fill.scale.y=h;fill.position.y=h/2;K.rotation.y=.4*Math.sin(t*1.8);pop(lb,t,wt(5,5)+.05,[-1.2,4.6,1.5],.8);pop(hi,t,tH,[2.6,7.4,1.2],.8);rg.run(t,tH,.9,3);
  const u=pr(t,17.0,19.7);look(cam,[lerp(-.4,.8,eio(u)),lerp(3.6,5,u),lerp(17,15.5,u)],[.7,4,0],lerp(.08,-.06,u));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 10 passcode keypad ----------
shot(19.7,()=>{const s=studio({world:'mint',floorY:0,floorC:'#226a53',grid:'#eafff2',keyP:[3,10,8],keyI:1.6,hemi:1,near:20,far:70});const ph=phone();ph.scale.setScalar(2.1);ph.position.set(0,4.6,0);s.add(ph);let last=-1;
 const draw2=n=>{if(last===n)return;last=n;ph.userData.screen((c,W,H)=>{c.fillStyle='#14102e';c.fillRect(0,0,W,H);c.fillStyle='#fff';c.font='700 44px Montserrat, sans-serif';c.textAlign='center';c.fillText('Enter Passcode',W/2,170);for(let i=0;i<6;i++){c.beginPath();c.arc(W/2+(i-2.5)*62,250,17,0,7);if(i<n){c.fillStyle='#fff';c.fill()}else{c.strokeStyle='#fff';c.lineWidth=4;c.stroke()}}
  for(let i=0;i<9;i++){const x=W/2+((i%3)-1)*130,y=430+Math.floor(i/3)*130;c.fillStyle='rgba(255,255,255,.16)';c.beginPath();c.arc(x,y,52,0,7);c.fill();c.fillStyle='#fff';c.font='700 56px Montserrat, sans-serif';c.fillText(''+(i+1),x,y+20)}})};
 const rg=rings(GOLD,3);rg.position.set(0,.05,0);s.add(rg);s.add(points(100,[16,8,8],.07,'#e8dcff',.45));
 return t=>{const n=Math.min(6,Math.floor(Math.max(0,t-20.0)/.28));draw2(n);ph.rotation.set(.1*Math.sin(t*1.4),.3*Math.sin(t*1.1)-.1,0);rg.run(t,20.0,1,3.4);
  const u=pr(t,19.7,21.7);look(cam,[lerp(-2,2.2,eio(u)),lerp(3.6,5.6,u),lerp(12.5,9.5,u)],[0,4.5,0],lerp(.06,-.05,u));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 11 loop: phone swoops away from the face ----------
shot(21.7,()=>{const s=bedroom('violet');const H=head(1);H.position.set(...H0);s.add(H);const ph=phone();ph.scale.setScalar(1.25);s.add(ph);scr(ph,2);const dc=dotCloud(s,420);
 const lb=label('USE A PASSCODE',4.4,{k:.28,size:98,color:'#1b1140',bg:GOLD,stroke:'#fff4c0'});lb.visible=false;s.add(lb);const rg=rings(GOLD,3);rg.position.set(0,.05,0);s.add(rg);const tr=[...Array(8)].map((_,i)=>{const q=sprite('#cfe3ff',1.7-i*.12,.5*(1-i/8));s.add(q);return q});
 const tL=TOTAL-.7,to=[2.7,3.7,5.2],from=[8,6.5,11];const pos=t=>{const k=pr(t,tL,TOTAL+.05),e=Math.pow(k,1.8);return[lerp(to[0],from[0],e),lerp(to[1],from[1],e)+Math.sin(Math.PI*Math.min(1,k))*.8,lerp(to[2],from[2],e)]};
 return t=>{ph.position.set(...pos(t));ph.lookAt(0,3.6,1);tr.forEach((q,i)=>{q.visible=t>tL;q.position.set(...pos(t+.025*(i+1)))});for(let i=0;i<420;i++){const a=H.userData.surf(i),k=pr(t,tL,TOTAL);dc.set(i,a[0],H0[1]+a[1],a[2]);}dc.commit();dc.material.opacity=1-pr(t,tL,TOTAL);
  pop(lb,t,wt(6,8),[0,7.4,1.6],1);rg.run(t,wt(6,8),.9,3.4);const u=pr(t,21.7,TOTAL);look(cam,[lerp(-2.4,3.2,eio(u)),lerp(4.6,4.4,u),lerp(12.4,10,u)],[.4,3.6,1.5],lerp(.05,.04,u));draw(s,cam,[.55,.5,.75],1.05)}});
shots.sort((a,b)=>a.a-b.a);
window.SHOTS=shots.map(s=>s.a);
window.render3d=t=>{window.HUD=null;let i=shots.findIndex((s,k)=>t<(shots[k+1]?shots[k+1].a:1e9));const s=shots[Math.max(0,i)];s.r??=s.f();s.r(t);return i};
