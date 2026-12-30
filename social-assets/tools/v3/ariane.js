import {T,nz,V,cl,lerp,pr,eo,eio,rnd,mat,glow,mesh,canvasTex,sprite,points,draw as drawK,look,studio,cam3,label,rings,soft} from './kit3d.js';
const draw=(s,c,b,e)=>drawK(s,c,[b[0]*.5,b[1],1.0],e*(s.userData.od?.86:.95));
const wt=(l,i)=>WORDS.filter(w=>w[3]==l)[i][1],L=LINES;
const CY='#35e0ff',GOLD='#ffc54a',RED='#ff3b4f',ORG='#ff8a2a';
const shots=[];const shot=(a,f)=>shots.push({a,f});
const cam=cam3(44);
const bump=(t,t0,k=9)=>t<t0?0:Math.exp(-(t-t0)*k);
const shake=(t,t0,a=.2,k=6)=>[Math.sin(t*71)*a*bump(t,t0,k),Math.cos(t*63)*a*bump(t,t0,k)];
const smoke=(col='#f4f4f4',s=1,o=.6)=>{const m=new T.Sprite(new T.SpriteMaterial({map:soft,color:col,transparent:true,opacity:o,depthWrite:false}));m.scale.setScalar(s);return m};
const bill=l=>l.quaternion.copy(cam.quaternion);
// ---------- sunrise launch-site world ----------
const skyTex=canvasTex(16,1024,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#27449e');g.addColorStop(.28,'#4f78cc');g.addColorStop(.45,'#f0a47e');g.addColorStop(.5,'#ffc9a0');g.addColorStop(.505,'#3f7a4c');g.addColorStop(1,'#2f5c3a');c.fillStyle=g;c.fillRect(0,0,w,h)});
const grassTex=canvasTex(256,256,(c,w,h)=>{c.fillStyle='#3f8450';c.fillRect(0,0,w,h);for(let i=0;i<500;i++){c.fillStyle=`rgba(${30+rnd(i)*40|0},${100+rnd(i+3)*60|0},${50+rnd(i+5)*30|0},.35)`;c.fillRect(rnd(i+7)*w,rnd(i+9)*h,3+rnd(i+11)*10,3+rnd(i+13)*10)}});grassTex.wrapS=grassTex.wrapT=T.RepeatWrapping;grassTex.repeat.set(24,24);
function outdoor(o={}){const burnt=o.burnt;const s=studio({bg:'#e3b08c',sky:'#b9cdf5',floor:false,hemi:.6,env:.18,keyI:1.35,key:'#fff0d6',keyP:[-7,12,7],near:75,far:230,...o});
 s.userData.od=1;const d=new T.Mesh(new T.SphereGeometry(140,32,64),new T.MeshBasicMaterial({map:skyTex,side:1,fog:false,depthWrite:false}));d.renderOrder=-9;s.add(d);
 const g=mesh(new T.PlaneGeometry(400,400),mat(burnt?'#4b4038':'#fff',{map:burnt?null:grassTex,roughness:.95}),[0,0,0]);g.rotation.x=-Math.PI/2;g.castShadow=false;s.add(g);
 const N=240,im=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),mat('#fff',{roughness:.9}),N),m4=new T.Matrix4(),q=new T.Quaternion(),col=new T.Color();
 for(let i=0;i<N;i++){const a=rnd(i)*6.283,r=(o.clear||18)+Math.pow(rnd(i+9),.7)*110;const sc=1.6+rnd(i+3)*2.2;m4.compose(V(Math.cos(a)*r,sc*.9,Math.sin(a)*r),q,V(sc*1.2,sc,sc*1.2));im.setMatrixAt(i,m4);col.set(['#2f7d4a','#3f9a55','#27693f','#4aa85a'][i%4]);im.setColorAt(i,col)}
 im.castShadow=true;s.add(im);return s}
function tower(){const g=new T.Group();const red=mat('#d9442f',{roughness:.5}),wh=mat('#eef0f3',{roughness:.5});const H=13;
 for(const[x,z]of[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]])g.add(mesh(new T.BoxGeometry(.18,H,.18),red,[x,H/2,z]));
 for(let i=1;i<=12;i++){const y=i*H/12;g.add(mesh(new T.BoxGeometry(1.5,.12,.12),i%2?red:wh,[0,y,.7]));g.add(mesh(new T.BoxGeometry(1.5,.12,.12),i%2?red:wh,[0,y,-.7]));g.add(mesh(new T.BoxGeometry(.12,.12,1.5),i%2?red:wh,[.7,y,0]));g.add(mesh(new T.BoxGeometry(.12,.12,1.5),i%2?red:wh,[-.7,y,0]))}
 for(let i=0;i<6;i++){const a=mesh(new T.BoxGeometry(.1,H/6*1.45,.1),wh,[0,i*H/6+H/12,.7]);a.rotation.z=i%2?.5:-.5;g.add(a)}
 const arm=mesh(new T.BoxGeometry(2.6,.25,.35),wh,[1.7,8.5,0]);g.add(arm);g.add(mesh(new T.BoxGeometry(.5,.5,.5),red,[0,H+.25,0]));return g}
function pad(){const g=new T.Group();g.add(mesh(new T.BoxGeometry(15,.6,15),mat('#b9bec6',{roughness:.85}),[0,.3,0]));g.add(mesh(new T.BoxGeometry(4.6,.04,4.6),mat('#2a2d35',{roughness:.9}),[0,.62,0]));const t=tower();t.position.set(-3.1,.6,-.4);g.add(t);return g}
// ---------- the rocket, built in parts so it can tear apart ----------
function rocket(o={}){const g=new T.Group();const a5=o.v!==4;const R=a5?.55:.42,H=a5?7.4:6.2;
 const white=mat('#f3f4f6',{roughness:.4,metalness:.1}),blue=mat(a5?'#1f58c9':'#d9453a',{roughness:.4}),dk=mat('#3a3f4a',{roughness:.5,metalness:.6}),red=mat('#d7363f',{roughness:.45});
 const P=n=>{const p=new T.Group();g.add(p);g.userData[n]=p;return p};
 const low=P('low'),mid=P('mid'),nose=P('nose'),b1=P('b1'),b2=P('b2');const cut=H*.5;
 low.add(mesh(new T.CylinderGeometry(R,R,cut,32),white,[0,.3+cut/2,0]));low.add(mesh(new T.CylinderGeometry(R*1.03,R*1.03,.3,32),blue,[0,1.1,0]));
 low.add(mesh(new T.CylinderGeometry(R*.62,R*.5,.5,24),dk,[0,.2,0]));
 mid.add(mesh(new T.CylinderGeometry(R,R,H-cut,32),white,[0,.3+cut+(H-cut)/2,0]));mid.add(mesh(new T.CylinderGeometry(R*1.03,R*1.03,.4,32),blue,[0,.3+H*.8,0]));
 const pts=[];for(let i=0;i<=14;i++){const u=i/14;pts.push(new T.Vector2(Math.max(.001,R*Math.pow(1-u*u,.6)),u*1.9))}
 const nc=mesh(new T.LatheGeometry(pts,32),white,[0,.3+H,0]);nose.add(nc);
 const bx=R+(a5?.34:.2),br=a5?.3:.17,bh=a5?5.0:3.4;
 for(const[p,s]of[[b1,-1],[b2,1]]){p.add(mesh(new T.CylinderGeometry(br,br,bh,24),white,[s*bx,.3+bh/2,0]));p.add(mesh(new T.ConeGeometry(br,.9,24),red,[s*bx,.3+bh+.45,0]));p.add(mesh(new T.CylinderGeometry(br*1.04,br*1.04,.3,24),blue,[s*bx,.9,0]));p.add(mesh(new T.CylinderGeometry(br*.6,br*.5,.4,16),dk,[s*bx,.2,0]))}
 const fl=new T.Group();const cone=(r,h,c,i,op)=>{const m=new T.Mesh(new T.ConeGeometry(r,h,20,1,true),glow(c,i,{transparent:true,opacity:op,depthWrite:false}));m.rotation.x=Math.PI;m.position.y=-h/2;return m};
 fl.add(cone(.5,3.4,ORG,1.5,.85));fl.add(cone(.3,2.2,'#fff3c0',1.7,.95));const fs=sprite('#ffb04a',4.2,.9);fs.position.y=-.4;fl.add(fs);
 for(const s of[-1,1]){const f2=new T.Group();f2.add(cone(.3,2.6,ORG,1.5,.85));f2.add(cone(.17,1.6,'#fff3c0',1.7,.95));f2.position.set(s*bx,0,0);fl.add(f2)}
 fl.position.y=.15;g.add(fl);g.userData.fl=fl;g.userData.flame=(k,t=0)=>{fl.visible=k>0;fl.scale.set(k,k*(1+.1*Math.sin(t*60)),k)};g.userData.flame(0);return g}
function boom(n=26,sz=3,gr=7){const g=new T.Group();
 const sp=[...Array(n)].map((_,i)=>{const q=sprite(i%3?ORG:'#fff1b0',sz,0);g.add(q);return{q,d:V(rnd(i)-.5,rnd(i+30)-.3,rnd(i+60)-.5).normalize().multiplyScalar(.6+rnd(i+90)*1.6),r:rnd(i+120)}});
 const sm=[...Array(16)].map((_,i)=>{const q=smoke('#3a3532',sz*1.4,0);g.add(q);return{q,d:V(rnd(i+200)-.5,.4+rnd(i+230)*.8,rnd(i+260)-.5).multiplyScalar(1.4),r:rnd(i+290)}});
 const deb=[...Array(26)].map((_,i)=>{const m=mesh(new T.BoxGeometry(.18+rnd(i+300)*.35,.1,.5*rnd(i+330)+.1),mat(i%3?'#e8eaee':(i%2?'#ff7a2a':'#2a2d35'),{roughness:.5}),null,false);g.add(m);return{m,v:V(rnd(i+360)-.5,rnd(i+390)*.9+.1,rnd(i+420)-.5).multiplyScalar(5+rnd(i+450)*5),w:V(rnd(i)*8,rnd(i+7)*8,rnd(i+9)*8)}});
 g.userData.run=(t,t0)=>{const u=t-t0;g.visible=u>=0;if(u<0)return;
  sp.forEach(({q,d,r})=>{const k=Math.min(1,u/1.6);q.position.copy(d).multiplyScalar(sz*k*1.8*(.4+r));q.scale.setScalar(sz*(.4+1.6*Math.sqrt(k))*(.6+r*.6));q.material.opacity=Math.max(0,1-pr(u,.15,1.9+r*.5))*.95});
  sm.forEach(({q,d,r})=>{const k=Math.min(1,u/2.5);q.position.copy(d).multiplyScalar(sz*k*1.4);q.scale.setScalar(sz*(.8+2*k)*(.7+r*.6));q.material.opacity=.7*pr(u,.2,.6)*(1-pr(u,1.8,2.8+r))});
  deb.forEach(({m,v,w})=>{m.position.set(v.x*u,v.y*u-.5*gr*u*u,v.z*u);m.rotation.set(w.x*u,w.y*u,w.z*u)})};return g}
const coinTex=canvasTex(128,128,c=>{c.fillStyle='#ffd45a';c.fillRect(0,0,128,128);c.fillStyle='#a8740a';c.font='900 92px Montserrat, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('$',64,70)});
function coin(){const g=new T.Group();g.add(mesh(new T.CylinderGeometry(.5,.5,.12,28),mat('#f2b83a',{metalness:.85,roughness:.3})));for(const s of[1,-1]){const f=new T.Mesh(new T.CircleGeometry(.4,24),new T.MeshBasicMaterial({map:coinTex}));f.rotation.x=-s*Math.PI/2;f.position.y=s*.062;g.add(f)}return g}
// ---------- computer world ----------
const cw=(o={})=>{const s=studio({bg:'#0a1230',floorC:'#0f1a42',grid:'#3fd0ff',floorY:0,hemi:.95,keyI:1.4,keyP:[3,9,6],fog:.02,...o});s.fog=new T.Fog('#0a1230',14,46);s.add(points(140,[24,10,24],.07,'#9fe8ff',.5));return s};
function tray(){const g=new T.Group();g.add(mesh(new T.BoxGeometry(10.4,.5,1.5),mat('#1a2550',{metalness:.5,roughness:.4}),[0,.25,0]));
 const cells=[];for(let i=0;i<16;i++){const m=new T.MeshStandardMaterial({color:'#0e1633',emissive:CY,emissiveIntensity:0,roughness:.4});const b=mesh(new T.BoxGeometry(.52,.4,.9),m,[(i-7.5)*.64,.7,0]);g.add(b);cells.push(b)}
 g.userData.set=k=>cells.forEach((b,i)=>{const on=i>=1&&i<=k;b.material.emissiveIntensity=on?.55:0;b.material.color.set(on?'#4fc3de':'#0e1633');b.position.y=.7+(on?.1:0)});g.userData.cells=cells;return g}
function edges(w,h,d,col=CY,i=1.6){return new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(w,h,d)),new T.LineBasicMaterial({color:new T.Color(col).multiplyScalar(i)}))}
function glass(w,h,d,p){const g=new T.Group();g.add(mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:'#bfefff',transparent:true,opacity:.28,roughness:.08,metalness:.2}),null,false));g.add(edges(w,h,d));g.position.set(...p);return g}
function slab(txt,w=3.2){const g=new T.Group();g.add(mesh(new T.BoxGeometry(w,1.3,1.1),mat('#ff6a2a',{roughness:.45,metalness:.2})));const l=label(txt,w*.9,{k:.4,size:260,color:'#fff',stroke:'#7a1a00'});l.position.z=.56;g.add(l);return g}
function unit(name){const g=new T.Group();g.add(mesh(new T.BoxGeometry(3.4,1.3,2),mat('#2a3566',{metalness:.5,roughness:.4}),[0,.65,0]));const l=label(name,2.6,{k:.28,size:150,color:'#e8f4ff'});l.position.set(0,.8,1.02);g.add(l);
 const led=mesh(new T.SphereGeometry(.17,16,12),new T.MeshStandardMaterial({color:'#22e07a',emissive:'#22e07a',emissiveIntensity:1.4}),[-1.3,.35,1.02],false);g.add(led);g.userData.led=led;
 const sm=smoke('#222',2,0);sm.position.set(0,1.6,0);g.add(sm);g.userData.sm=sm;
 g.userData.state=(on)=>{led.material.color.set(on?'#22e07a':'#ff3b4f');led.material.emissive.set(on?'#22e07a':'#ff3b4f');led.material.emissiveIntensity=on?1.4:.9};return g}
// ======================= SHOTS =======================
// 0 HOOK: a giant number slams a small glass box; the rocket behind lights up
shot(0,()=>{const s=outdoor({clear:30});const p=pad();p.position.set(0,0,-14);s.add(p);const r=rocket();r.position.set(0,.6,-14);s.add(r);
 const plinth=mesh(new T.BoxGeometry(7,.5,7),mat('#454c5e',{roughness:.7}),[0,.25,6]);s.add(plinth);
 const box=glass(1.3,1.3,1.3,[0,1.15,6]);box.children[0].material.opacity=.5;box.children[0].material.color.set('#7fe8ff');s.add(box);const core=sprite(CY,2.6,.9);core.position.set(0,1.25,6);s.add(core);
 const sl=slab('32,768');s.add(sl);const sh=[...Array(14)].map((_,i)=>{const m=mesh(new T.BoxGeometry(.3,.3,.08),new T.MeshStandardMaterial({color:'#bfefff',transparent:true,opacity:.6,roughness:.1}),null,false);s.add(m);return{m,v:V(rnd(i)-.5,.5+rnd(i+3),rnd(i+6)-.3).multiplyScalar(5)}});
 const rg=rings('#ffffff',3,.05);rg.position.set(0,.55,6);s.add(rg);const fl=sprite('#fff4d0',7,0);fl.position.set(0,1.4,6);s.add(fl);const sm=[...Array(12)].map((_,i)=>{const q=smoke('#f1f1f1',3,0);s.add(q);return q});
 const hit=.62;
 return t=>{const k=pr(t,-.05,hit),y=t<hit?lerp(4.4,2.2,Math.pow(k,1.4)):2.2;const b=t>=hit?bump(t,hit,5):0;sl.scale.setScalar(1.0);sl.position.set(0,y,6);sl.rotation.set(.15*(1-k)*0+b*.5*Math.sin((t-hit)*5),.25*(1-k),.1*(1-k)+(t>hit?.35*Math.min(1,(t-hit)*3):0));
  if(t>=hit){sl.position.y=2.2+.1*Math.sin((t-hit)*20)*bump(t,hit,8);sl.position.x=.5*Math.min(1,(t-hit)*3)}
  box.visible=t<hit+.02;core.material.opacity=t<hit?.8:0;sh.forEach(({m,v})=>{const u=Math.max(0,t-hit);m.visible=t>=hit;m.position.set(v.x*u,1.4+v.y*u-4.5*u*u,6+v.z*u);m.rotation.set(u*9,u*7,u*5)});
  rg.position.y=.6;rg.run(t,hit,.9,4.5);fl.material.opacity=bump(t,hit,7);fl.scale.setScalar(7+4*bump(t,hit,5));
  sm.forEach((q,i)=>{const u=pr(t,hit,hit+1.6);q.position.set(Math.cos(i*.9)*u*3.2,.8+u*1.2,6+Math.sin(i*.9)*u*3.2);q.material.opacity=.5*Math.sin(Math.PI*u)*(t>hit);q.scale.setScalar(2+3*u)});
  const ig=1.25,lf=Math.max(0,t-ig-.3);r.userData.flame(pr(t,ig,ig+.35),t);r.position.y=.6+2.2*lf*lf;r.position.x=Math.sin(t*50)*.05*pr(t,ig,ig+.3);
  const u=pr(t,0,3.2),[sx,sy]=shake(t,hit,.25);const e=eo(pr(t,0,1.1));look(cam,[lerp(6.2,-1.6,eio(u))*0+lerp(6.2,-1.2,Math.max(e,eio(u)))+sx,lerp(1.8,4.2,u)+sy,lerp(16,11.5,u)],[0,lerp(1.3,4.2,eio(u)),lerp(6,-8,eio(u))],lerp(.16,-.05,Math.max(e,u)));draw(s,cam,[.5,.5,.75],1.05)}});
// 1 the rocket waits on its pad
shot(L[1][0],()=>{const s=outdoor({clear:30});const p=pad();s.add(p);const r=rocket();r.position.y=.6;s.add(r);const st=[...Array(10)].map((_,i)=>{const q=smoke('#ffffff',2.6,.35);s.add(q);return q});const tag=label('ARIANE 5',3.2,{k:.28,size:150,color:'#fff',bg:'#1f58c9',stroke:'#0a2a66'});tag.position.set(0,.6,0);s.add(tag);
 return t=>{st.forEach((q,i)=>{const u=((t*.35+rnd(i))%1);q.position.set(Math.cos(i*1.3)*1.2,1+u*3,Math.sin(i*1.3)*1.2);q.material.opacity=.4*Math.sin(Math.PI*u);q.scale.setScalar(1.6+u*2.4)});
  const u=pr(t,L[1][0],5.25);const a=lerp(-.2,.55,u);tag.visible=false;
  look(cam,[Math.sin(a)*21,lerp(3.5,6,eio(u)),Math.cos(a)*21],[0,lerp(4.4,5.2,u),0],lerp(.06,-.05,u));draw(s,cam,[.4,.5,.75],1.05)}});
// 2 liftoff
shot(5.2,()=>{const s=outdoor({clear:30});const p=pad();s.add(p);const r=rocket();r.position.y=.6;s.add(r);
 const sm=[...Array(36)].map((_,i)=>{const q=smoke(i%2?'#fff':'#e6dccd',4,0);s.add(q);return{q,a:rnd(i)*6.28,sp:.8+rnd(i+4)*2.5,h:rnd(i+9)}});const gl=sprite('#ffcf80',16,0);s.add(gl);
 return t=>{const t0=5.24,u=Math.max(0,t-t0);const y=.6+2.6*u*u*u*.9+u*.6*0+1.2*u*u;r.position.y=y;r.userData.flame(pr(t,t0-.15,t0+.2)*1.15,t);r.position.x=Math.sin(t*55)*.03;
  sm.forEach(({q,a,sp,h})=>{const k=pr(u,.0,2.4);q.position.set(Math.cos(a)*(1+k*sp*3.2),.9+h*k*2.6,Math.sin(a)*(1+k*sp*3.2));q.material.opacity=.5*pr(u,0,.2)*(1-pr(u,1.4,2.6));q.scale.setScalar(3+k*8)});
  gl.position.set(0,1.2,0);gl.material.opacity=.85*pr(u,0,.2)*(1-pr(u,1.2,2.2));
  const [sx,sy]=shake(t,t0,.2,1.2);look(cam,[lerp(7.5,4.2,eo(pr(t,5.2,6.9)))+sx,lerp(1.3,3.6,pr(t,5.2,6.9))+sy,lerp(8.5,7.5,pr(t,5.2,6.9))],[0,y+lerp(2.5,3.3,pr(t,5.2,6.9)),0],lerp(.2,.0,pr(t,5.2,6.9)));draw(s,cam,[.55,.5,.7],1.05)}});
// 3 veers sideways
shot(L[2][0],()=>{const s=outdoor({clear:30});const r=rocket();r.scale.setScalar(1.15);s.add(r);const tr=[...Array(30)].map(()=>{const q=smoke('#ffffff',2.6,0);s.add(q);return q});
 const pos=t=>{const u=t-6.87;return[1.2*u+Math.max(0,u-1.1)*Math.max(0,u-1.1)*2.6,34+u*6.5-Math.max(0,u-1.1)*Math.max(0,u-1.1)*1.5,0]};
 return t=>{const p=pos(t),u=t-6.87;const tilt=-.08-Math.pow(Math.max(0,u-1.0),1.5)*.85;r.position.set(p[0],p[1],p[2]);r.rotation.z=tilt;r.userData.flame(1.05,t);
  tr.forEach((q,i)=>{const d=i*.075,pp=pos(t-d);q.position.set(pp[0]-1.4*Math.sin(tilt)*0+0,pp[1]-4.4,0);q.position.x=pp[0]+Math.sin(tilt)*(-4.4);q.position.y=pp[1]-Math.cos(tilt)*4.4;q.scale.setScalar(1.6+i*.2);q.material.opacity=.55*(1-i/30)});
  look(cam,[p[0]+lerp(9,6,pr(u,0,2.2)),p[1]-lerp(10,2,pr(u,0,2.2)),lerp(16,13,pr(u,0,2.2))],[p[0],p[1]+2.4,0],lerp(.15,-.1,pr(u,0,2.2)));draw(s,cam,[.4,.5,.75],1.05)}});
// 4 it tears apart
shot(9.12,()=>{const s=outdoor({clear:30});const r=rocket();r.scale.setScalar(1.15);s.add(r);const bm=boom(30,3.6,6);s.add(bm);const bm2=boom(18,2.6,6);s.add(bm2);const fl=sprite('#fff1c0',22,0);s.add(fl);const rg=rings('#ffd070',3,.07);s.add(rg);
 const base=V(7.4,41,0),T0=9.18;
 return t=>{const u=Math.max(0,t-T0);const P=r.userData;r.position.copy(base).add(V(1.2*u,3*u-2*u*u*.3,0));r.rotation.z=-1.1-u*.9;r.userData.flame(u<.1?1.1:0,t);
  P.low.position.set(-.8*u,-1.3*u*u-.4*u,0);P.low.rotation.z=u*2.2;P.mid.position.set(.6*u,.6*u,.5*u);P.mid.rotation.set(u*1.3,0,-u*1.7);P.nose.position.set(1.6*u,2.2*u-1.5*u*u,-.6*u);P.nose.rotation.set(u*3,u*2,u*4);
  P.b1.position.set(-2.8*u,.4*u-1.8*u*u,1.2*u);P.b1.rotation.set(u*2,0,u*3);P.b2.position.set(2.4*u,1.6*u-1.8*u*u,-1.1*u);P.b2.rotation.set(-u*2.5,0,-u*2);
  bm.position.set(r.position.x,r.position.y+4,0);bm.userData.run(t,T0);bm2.position.set(r.position.x+1.5,r.position.y+1,.8);bm2.userData.run(t,T0+.3);
  fl.position.copy(bm.position);fl.material.opacity=.55*bump(t,T0,6);rg.position.copy(bm.position);rg.rotation.x=0;rg.run(t,T0,.8,6);
  const [sx,sy]=shake(t,T0,.6,3);look(cam,[base.x+4+sx,base.y-3+sy,15],[base.x+1.4,base.y+3+1.5*Math.min(u,1.5),0],lerp(.1,-.08,pr(u,0,1.4)));draw(s,cam,[.65,.55,.7],1.05)}});
// 5 debris falls into the jungle
shot(L[3][0],()=>{const s=outdoor({clear:12});const N=26;const d=[...Array(N)].map((_,i)=>{const g=new T.Group();g.add(mesh(new T.BoxGeometry(.3+rnd(i)*.7,.12,.6*rnd(i+3)+.2),mat(i%3?'#e8eaee':'#2a2d35',{roughness:.5}),null,false));const f=sprite(ORG,3.4+rnd(i)*1.4,.9);f.position.y=.2;g.add(f);s.add(g);const tl=[...Array(6)].map(()=>{const q=smoke('#d9d4cc',1.6,0);s.add(q);return q});return{g,tl,x:(rnd(i+11)-.5)*12,z:(rnd(i+17)-.5)*8-3,y0:12+rnd(i+23)*10,sp:3+rnd(i+31)*2,w:rnd(i+3)*8}});
 const fires=[...Array(8)].map((_,i)=>{const q=sprite(ORG,3,0);q.position.set((rnd(i+50)-.5)*20,.9,(rnd(i+60)-.5)*10-3);s.add(q);const sm=smoke('#4a4540',3,0);sm.position.set(q.position.x,2,q.position.z);s.add(sm);return{q,sm,i}});
 return t=>{const a=L[3][0],u=t-a;d.forEach(({g,tl,x,z,y0,sp,w},i)=>{const y=y0-sp*u;g.position.set(x+Math.sin(u*2+i)*.4,Math.max(.5,y),z);g.rotation.set(u*w,u*w*.7,0);g.visible=true;tl.forEach((q,k)=>{q.position.set(x,Math.max(.5,y)+(k+1)*.9,z);q.material.opacity=y>.5?.45*(1-k/6):0})});
  fires.forEach(({q,sm,i})=>{const k=pr(u,.5+i*.12,1.1+i*.12);q.material.opacity=k*(.7+.3*Math.sin(t*30+i));sm.material.opacity=k*.5;sm.scale.setScalar(3+u*1.2)});
  look(cam,[lerp(-5,5,pr(u,0,1.6)),lerp(2,1.6,pr(u,0,1.6)),lerp(13,12,pr(u,0,1.6))],[0,lerp(10,5,pr(u,0,1.6)),-3],lerp(-.08,.08,pr(u,0,1.6)));draw(s,cam,[.5,.5,.75],1.05)}});
// 6 money rains down
shot(12.1,()=>{const s=outdoor({burnt:true,clear:18});const N=64;const cs=[...Array(N)].map((_,i)=>{const c=coin();s.add(c);return{c,x:(rnd(i)-.5)*8,z:(rnd(i+5)-.5)*6,d:rnd(i+9)*1.1,w:3+rnd(i+13)*6}});
 const fs=[...Array(12)].map((_,i)=>{const q=sprite(ORG,2.2,0);s.add(q);return{q,x:(rnd(i+70)-.5)*8,z:(rnd(i+80)-.5)*5}});const sm=[...Array(6)].map((_,i)=>{const q=smoke('#3a3530',5,.5);q.position.set((i-2.5)*3,4+i%2*2,-5-rnd(i)*3);s.add(q);return q});
 return t=>{const u=t-12.1;cs.forEach(({c,x,z,d,w},i)=>{const k=Math.max(0,u-d*.35+.45);const y=Math.max(.14+(i%5)*.12,4.6-4.2*k*k);const fall=y>.3+(i%5)*.12;c.position.set(x,y,z);c.rotation.set(fall?k*w:0,k*2,fall?k*w*.6:.15*(i%3-1))});
  fs.forEach(({q,x,z},i)=>{q.position.set(x,.5,z);q.material.opacity=pr(u,1.4,1.9)*(.5+.5*Math.sin(t*25+i*2))});
  look(cam,[lerp(-3,3.4,pr(u,0,2.4)),lerp(6.5,4.5,pr(u,0,2.4)),lerp(8.5,6.5,pr(u,0,2.4))],[0,lerp(.5,0,pr(u,0,2.4)),0],lerp(.1,-.08,pr(u,0,2.4)));draw(s,cam,[.5,.5,.75],1.05)}});
// 7 one speed number goes into a tiny box
shot(L[4][0],()=>{const s=cw();const box=glass(1.7,1.7,1.7,[0,.95,0]);s.add(box);const sp=label('SPEED',2.8,{k:.42,size:250,color:'#fff',bg:'#1264d6',stroke:'#041b4a'});s.add(sp);const tg=label('16-BIT BOX',2.6,{k:.26,size:160,color:'#7fefff',bg:'#0a1e44'});tg.position.set(0,2.5,0);s.add(tg);
 const rg=rings(CY,3,.04);rg.position.y=.05;s.add(rg);const fl=sprite('#9fefff',6,0);fl.position.set(0,1,0);s.add(fl);const trail=[...Array(8)].map(()=>{const q=sprite(CY,.7,0);s.add(q);return q});
 const into=wt(4,9)-.1;const pos=t=>{const k=eio(pr(t,L[4][0]+.3,into));return V(lerp(-5.5,0,k),lerp(4.5,.95,k)+Math.sin(k*3.14)*1.4,lerp(3,0,k))};
 return t=>{const p=pos(t);sp.position.copy(p);bill(sp);bill(tg);const k=pr(t,into-.3,into+.1);sp.scale.setScalar(lerp(1,.35,k)*(t>into+.1?0:1)+.001);trail.forEach((q,i)=>{const pp=pos(t-.04*(i+1));q.position.copy(pp);q.material.opacity=.7*(1-i/8)*(t<into?1:0)});
  rg.run(t,into,.9,2.8);fl.material.opacity=bump(t,into,7)*.9;box.scale.setScalar(1+.12*bump(t,into,10)*Math.sin((t-into)*30));
  const u=pr(t,L[4][0],L[5][0]);look(cam,[lerp(-4.2,2.6,eio(u)),lerp(2.8,1.8,u),lerp(8.5,5.8,u)],[0,1.1,0],lerp(.08,-.06,u));draw(s,cam,[.6,.55,.7],1.05)}});
// 8 sixteen bits: fifteen lit
shot(18.07,()=>{const s=cw();const tr=tray();s.add(tr);const lab=label('32,767',4.6,{k:.4,size:300,color:'#fff',stroke:'#0a2a66'});lab.position.set(0,2.9,0);s.add(lab);const sg=label('SIGN',1.1,{k:.3,size:170,color:'#ff8f9a'});s.add(sg);const rg=rings(CY,3,.04);rg.position.y=.05;s.add(rg);
 return t=>{const k=Math.floor(pr(t,18.1,19.6)*16);tr.userData.set(Math.min(15,k));lab.visible=t>18.8;lab.scale.setScalar(Math.max(.01,eo(pr(t,18.85,19.1))));bill(lab);sg.position.set(-7.5*.64,1.5,.8);bill(sg);rg.run(t,19.5,.9,5);
  const u=pr(t,18.07,20.0);look(cam,[lerp(-6,6,eio(u)),lerp(3.4,3.8,u),lerp(8,8.5,u)],[lerp(-2,2,u),.1,0],lerp(.1,-.08,u));draw(s,cam,[.6,.55,.7],1.05)}});
// 9 the bigger number will not fit
shot(20.0,()=>{const s=cw();const tr=tray();tr.userData.set(15);s.add(tr);const sl=slab('32,768',3.6);s.add(sl);const rg=rings(RED,3,.06);rg.position.y=.6;s.add(rg);const fl=sprite('#ff9a8a',9,0);s.add(fl);const sp=[...Array(30)].map((_,i)=>{const q=sprite(i%2?RED:'#ffd0a0',.5,0);s.add(q);return{q,v:V(rnd(i)-.5,rnd(i+4)+.3,rnd(i+8)-.5).multiplyScalar(7)}});
 const hit=20.55,out=wt(5,7)-.05;
 return t=>{const k=pr(t,20.0,hit);let y=lerp(9,1.75,k*k);let x=0,rz=0,ry=0;if(t>=hit){y=1.55+.15*Math.sin((t-hit)*18)*bump(t,hit,4);}if(t>=out){const u=t-out;x=-5*u;y=1.55+4*u-8*u*u;rz=u*5;ry=u*3}
  sl.position.set(x,y,0);sl.rotation.set(0,ry,rz);tr.position.y=-.12*(t>hit&&t<out?1:0)+(t>=hit&&t<out?.05*Math.sin(t*60):0);tr.userData.cells.forEach((b,i)=>{b.material.emissiveIntensity=t>=hit&&t<out?1.2+1.3*Math.sin(t*40+i):(t>=out?0.4:1.2)});
  rg.run(t,hit,.8,4.2);fl.position.set(0,1.5,0);fl.material.opacity=.8*bump(t,hit,8)+.9*bump(t,out,7);fl.scale.setScalar(9+5*bump(t,out,4));sp.forEach(({q,v},i)=>{const u=t-(i<15?hit:out);q.visible=u>0;q.position.set(v.x*u,1.5+v.y*u-5*u*u,v.z*u);q.material.opacity=Math.max(0,1-u*1.3)});
  const [sx,sy]=shake(t,hit,.18,6);look(cam,[lerp(-5,4,eio(pr(t,20,22.4)))+sx,lerp(3,4.2,pr(t,20,22.4))+sy,lerp(7.5,5.6,pr(t,20,22.4))],[0,1.2,0],lerp(.12,-.1,pr(t,20,22.4)));draw(s,cam,[.65,.55,.7],1.05)}});
// 10 same code, reused from the old rocket
const codeTex=canvasTex(512,320,(c,w,h)=>{c.fillStyle='#0c1530';c.fillRect(0,0,w,h);c.strokeStyle='#35e0ff';c.lineWidth=8;c.strokeRect(4,4,w-8,h-8);c.font='700 40px monospace';c.fillStyle='#7fefff';['speed = measure()','box = convert(speed)','steer(box)','// alignment'].forEach((l,i)=>c.fillText(l,28,70+i*62))});
shot(L[6][0],()=>{const s=outdoor({clear:30});const a4=rocket({v:4}),a5=rocket();a4.position.set(-3.2,0,0);a5.position.set(3.2,0,0);a4.scale.setScalar(.88);s.add(a4,a5);
 const l4=label('ARIANE 4',3.4,{k:.26,size:150,color:'#fff',bg:'#d9453a',stroke:'#6a1008'}),l5=label('ARIANE 5',3.4,{k:.26,size:150,color:'#fff',bg:'#1f58c9',stroke:'#0a2a66'});l4.position.set(-3.2,11.2,0);l5.position.set(3.2,11.2,0);s.add(l4,l5);
 const mk=()=>new T.Mesh(new T.PlaneGeometry(2.6,1.62),new T.MeshBasicMaterial({map:codeTex,side:2,toneMapped:false}));const c4=mk(),c5=mk();s.add(c4,c5);const rg=rings(CY,3,.04);s.add(rg);const trl=[...Array(8)].map(()=>{const q=sprite(CY,.9,0);s.add(q);return q});
 const go=wt(6,3)+.25,arr=wt(6,5)+.1;const pp=t=>{const k=eio(pr(t,go,arr));return V(lerp(-3.2,3.2,k),lerp(5.6,5.9,k)+Math.sin(k*3.14)*1.2,2.4)};
 return t=>{c4.position.set(-3.2,5.6+.08*Math.sin(t*3),2.4);c4.rotation.y=.25;c5.visible=t>=arr;c5.position.set(3.2,5.9,2.4);c5.rotation.y=-.25;const p=pp(t);const m=t>go&&t<arr;c4.material.opacity=1;
  trl.forEach((q,i)=>{const q2=pp(t-.035*(i+1));q.position.copy(q2);q.material.opacity=m?.8*(1-i/8):0});if(t>go&&t<arr){c4.visible=true}
  rg.position.set(3.2,5.9,2.4);rg.rotation.x=Math.PI/2;rg.run(t,arr,.8,2.4);bill(l4);bill(l5);
  const u=pr(t,L[6][0],24.65);look(cam,[lerp(-9,8,eio(u)),lerp(4,6,u),lerp(24,21,u)],[0,5.2,0],lerp(.08,-.06,u));draw(s,cam,[.45,.5,.75],1.05)}});
// 11 the new rocket's number bursts the limit
shot(24.65,()=>{const s=cw();const lim=glass(2.6,4,2,[2.2,2.05,0]);s.add(lim);const lt=label('LIMIT 32,767',2.8,{k:.22,size:130,color:'#fff',bg:'#9a1830'});lt.position.set(2.2,4.7,0);s.add(lt);
 const b4=mesh(new T.BoxGeometry(1.4,2.2,1.2),mat('#ff5f5f',{roughness:.4}),[-2.4,1.2,0]);s.add(b4);const b5=mesh(new T.BoxGeometry(1.4,1,1.2),new T.MeshStandardMaterial({color:'#35e0ff',emissive:CY,emissiveIntensity:1.0}),[2.4,.5,0]);s.add(b5);
 const l4=label('ARIANE 4',2.6,{k:.26,size:150,color:'#fff',bg:'#d9453a'}),l5=label('ARIANE 5',2.6,{k:.26,size:150,color:'#fff',bg:'#1f58c9'});l4.position.set(-2.4,.05,2);l5.position.set(2.4,.05,2);l4.rotation.x=l5.rotation.x=-1.15;s.add(l4,l5);
 const rg=rings(RED,3,.06);rg.position.set(2.4,4,0);s.add(rg);const fl=sprite('#ff8a7a',9,0);fl.position.set(2.4,4.1,0);s.add(fl);const sp=[...Array(24)].map((_,i)=>{const q=sprite(i%2?RED:'#ffd0a0',.5,0);s.add(q);return{q,v:V(rnd(i)-.5,rnd(i+4)*.9+.3,rnd(i+8)-.5).multiplyScalar(6)}});
 const br=wt(6,11)-.4;
 return t=>{const h=lerp(1,6.4,eio(pr(t,25.6,br+.5)));b5.scale.y=h;b5.position.y=h/2;const over=t>=br+.1;b5.material.emissive.set(over?'#ff3b4f':CY);lim.children[1].material.color.set(over?'#ff3b4f':CY);
  rg.run(t,br+.1,.8,3.5);fl.material.opacity=.9*bump(t,br+.1,7);sp.forEach(({q,v})=>{const u=t-(br+.1);q.visible=u>0;q.position.set(2.4+v.x*u,4+v.y*u-5*u*u,v.z*u);q.material.opacity=Math.max(0,1-u*1.4)});bill(lt);
  const[sx,sy]=shake(t,br+.1,.2,6);const u=pr(t,24.65,27.17);look(cam,[lerp(-1,.5,u)+sx,lerp(3.6,4.2,u)+sy,lerp(19,16.5,eio(u))],[0,2.9,0],lerp(.07,-.05,u));draw(s,cam,[.6,.55,.7],1.05)}});
// 12 the box overflows
shot(L[7][0],()=>{const s=cw();const jar=mesh(new T.CylinderGeometry(1.5,1.5,4.2,40,1,true),new T.MeshStandardMaterial({color:'#bfefff',transparent:true,opacity:.22,roughness:.05,side:2}),[0,2.1,0],false);s.add(jar);
 const liq=mesh(new T.CylinderGeometry(1.4,1.4,1,40),new T.MeshStandardMaterial({color:'#35e0ff',emissive:CY,emissiveIntensity:.9,transparent:true,opacity:.9}),[0,.5,0],false);s.add(liq);const base=mesh(new T.CylinderGeometry(1.7,1.8,.3,40),mat('#1a2550',{metalness:.5}),[0,.1,0]);s.add(base);
 const lab=label('16-BIT',2.4,{k:.26,size:150,color:'#7fefff',bg:'#0a1e44'});lab.position.set(0,5.2,0);s.add(lab);const ov=label('OVERFLOW',4.2,{k:.26,size:200,color:'#fff',bg:'#c01834',stroke:'#4a0010'});ov.position.set(0,6.4,0);s.add(ov);
 const dr=[...Array(40)].map((_,i)=>{const q=sprite(i%3?RED:'#ff9a6a',.55,0);s.add(q);return{q,a:rnd(i)*6.28,s:1+rnd(i+3)*1.8,d:rnd(i+6)*.8}});const fl=sprite('#ff8a8a',8,0);fl.position.set(0,4.2,0);s.add(fl);
 const ovt=wt(7,2)+.1;
 return t=>{const h=lerp(.3,4.15,eio(pr(t,L[7][0],ovt)));liq.scale.y=h;liq.position.y=h/2+.2;const over=t>ovt;liq.material.color.set(over?'#ff3b4f':CY);liq.material.emissive.set(over?'#ff3b4f':CY);
  dr.forEach(({q,a,s:sp,d},i)=>{const u=t-ovt-d*.5;q.visible=u>0;const r=1.5+sp*u*1.4;q.position.set(Math.cos(a)*r,4.3-3.6*u*u*(.6+d)+(u<.2?u*3:0),Math.sin(a)*r);q.material.opacity=Math.max(0,1-u*.9)});
  fl.material.opacity=.9*bump(t,ovt,6);ov.visible=over;ov.scale.setScalar(Math.max(.01,eo(pr(t,ovt,ovt+.15))));bill(lab);bill(ov);
  const[sx,sy]=shake(t,ovt,.2,5);const u=pr(t,L[7][0],28.75);look(cam,[lerp(-4.6,3.4,eio(u))+sx,lerp(3.4,4.8,u)+sy,lerp(9,8.2,u)],[0,3.0,0],lerp(.1,-.08,u));draw(s,cam,[.65,.55,.7],1.05)}});
// 13 both guidance units shut down
shot(28.75,()=>{const s=cw();const u1=unit('UNIT 1'),u2=unit('UNIT 2');u1.position.set(0,0,0);u2.position.set(0,1.5,0);u2.position.y=1.4;s.add(u1,u2);u1.position.set(0,0,0);
 const rg=rings(RED,3,.05);rg.position.set(0,.2,0);s.add(rg);const sp=[...Array(30)].map((_,i)=>{const q=sprite(i%2?RED:'#ffe0a0',.45,0);s.add(q);return{q,v:V(rnd(i)-.5,rnd(i+4)+.2,rnd(i+8)-.2).multiplyScalar(5),k:i%2}});
 const d1=wt(7,6),d2=wt(7,7);const lab=label('NO GUIDANCE',4,{k:.26,size:190,color:'#fff',bg:'#c01834',stroke:'#4a0010'});lab.position.set(0,4.6,0);s.add(lab);
 return t=>{const on1=t<d1,on2=t<d2;u1.userData.state(on1);u2.userData.state(on2);u1.userData.led.material.emissiveIntensity=on1?1.4+.5*Math.sin(t*20):.9;
  [u1,u2].forEach((u,i)=>{const d=i?d2:d1;u.userData.sm.material.opacity=.7*pr(t,d,d+.4)*(1-pr(t,d+1,d+2));u.userData.sm.position.y=1.8+(t-d)*.8;u.position.x=Math.sin(t*90)*.06*bump(t,d,4)});
  sp.forEach(({q,v,k},i)=>{const d=k?d2:d1,u=t-d;q.visible=u>0;q.position.set(v.x*u,1+k*1.4+v.y*u-5*u*u,.9+v.z*u);q.material.opacity=Math.max(0,1-u*1.5)});lab.visible=t>d2;lab.scale.setScalar(Math.max(.01,eo(pr(t,d2,d2+.2))));bill(lab);
  rg.run(t,d2,.9,3.4);const u=pr(t,28.75,31.04);look(cam,[lerp(-5.5,2.5,eio(u)),lerp(3.2,3,u),lerp(11,8.5,u)],[0,1.7,0],lerp(.08,-.06,u));draw(s,cam,[.6,.55,.7],1.05)}});
// 14 the rocket flies on, blind
shot(31.04,()=>{const s=outdoor({clear:30});const r=rocket();r.scale.setScalar(1.1);s.add(r);const tr=[...Array(24)].map(()=>{const q=smoke('#fff',2.6,0);s.add(q);return q});
 const pos=t=>V(.5*(t-31),34+(t-31)*7,0);
 return t=>{const p=pos(t),tilt=-.2-.15*Math.sin(t*3);r.position.copy(p);r.rotation.z=tilt;r.userData.flame(1,t);tr.forEach((q,i)=>{const pp=pos(t-.07*i);q.position.set(pp.x-Math.sin(tilt)*4.2,pp.y-Math.cos(tilt)*4.2,0);q.scale.setScalar(1.6+i*.2);q.material.opacity=.5*(1-i/24)});
  const u=pr(t,31.04,32.3);look(cam,[p.x+lerp(7,4,u),p.y-lerp(9,3,u),lerp(15,11,u)],[p.x,p.y+2,0],lerp(.14,-.08,u));draw(s,cam,[.4,.5,.75],1.05)}});
// 15 inside: a calculation nobody needs
shot(32.27,()=>{const s=studio({bg:'#9bbbe6',sky:'#dfeaff',floor:false,hemi:1,keyI:1.8,keyP:[4,8,6],far:60,near:20});const d=new T.Mesh(new T.SphereGeometry(100,32,48),new T.MeshBasicMaterial({map:skyTex,side:1,fog:false,depthWrite:false}));s.add(d);
 const hull=mesh(new T.CylinderGeometry(2.4,2.4,9,40,1,true),new T.MeshStandardMaterial({color:'#f3f4f6',transparent:true,opacity:.2,roughness:.3,side:2}),[0,0,0],false);s.add(hull);s.add(mesh(new T.TorusGeometry(2.4,.08,10,48),mat('#f3f4f6'),[0,3.6,0]).rotateX(Math.PI/2));s.add(mesh(new T.TorusGeometry(2.4,.08,10,48),mat('#f3f4f6'),[0,-3.6,0]).rotateX(Math.PI/2));
 const mod=new T.Group();const body=new T.MeshStandardMaterial({color:'#35e0ff',emissive:CY,emissiveIntensity:1.0,roughness:.4});mod.add(mesh(new T.BoxGeometry(1.8,.4,1.8),body));for(let i=0;i<4;i++)mod.add(mesh(new T.BoxGeometry(.18,.5,.18),mat('#e8f4ff'),[(i%2?1:-1)*.5,0,(i<2?1:-1)*.5]));mod.position.y=.4;s.add(mod);
 const lab=label('THIS CALCULATION',4.6,{k:.22,size:130,color:'#fff',bg:'#1264d6'});lab.position.set(0,2.6,0);s.add(lab);const nn=label('NOT NEEDED',4,{k:.26,size:190,color:'#fff',bg:'#c01834',stroke:'#4a0010'});nn.position.set(0,2.6,0);s.add(nn);
 const ln=[...Array(30)].map((_,i)=>{const m=mesh(new T.BoxGeometry(.04,2+rnd(i)*3,.04),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.5}),null,false);m.position.set((rnd(i+3)-.5)*14,(rnd(i+9)-.5)*16,(rnd(i+5)-.5)*6-2);s.add(m);return m});
 const dead=wt(8,5)-.1;
 return t=>{mod.rotation.y=t*2.2;const off=t>dead;body.color.set(off?'#7a8290':CY);body.emissive.set(off?'#444a56':CY);body.emissiveIntensity=off?.1:1.0+.3*Math.sin(t*10);
  ln.forEach((m,i)=>{m.position.y=((rnd(i+9)*16-t*(10+rnd(i)*8)+8)%16+16)%16-8});nn.visible=t>dead;lab.visible=t<=dead;nn.scale.setScalar(Math.max(.01,eo(pr(t,dead,dead+.2))));bill(lab);bill(nn);
  const u=pr(t,32.27,34.98);look(cam,[lerp(-6,5.5,eio(u)),lerp(2.6,1.8,u),lerp(7,6.4,u)],[0,.4,0],lerp(.1,-.07,u));draw(s,cam,[.4,.5,.75],1.05)}});
// 16 + 17 the wreck: the big number on the broken box, then the money is gone
shot(L[9][0],()=>{const s=outdoor({burnt:true,clear:16});const box=glass(1.5,1.5,1.5,[0,.95,0]);box.rotation.z=.4;box.position.y=.75;s.add(box);const sl=slab('32,768');sl.position.set(1.1,2.3,0);sl.rotation.z=.1;s.add(sl);
 const shd=[...Array(10)].map((_,i)=>{const m=mesh(new T.BoxGeometry(.3,.3,.08),new T.MeshStandardMaterial({color:'#bfefff',transparent:true,opacity:.6,roughness:.1}),[(rnd(i)-.5)*5,.1,(rnd(i+3)-.5)*3],false);m.rotation.set(rnd(i)*3,rnd(i+9)*3,rnd(i+2)*3);s.add(m);return m});
 const sm=[...Array(10)].map((_,i)=>{const q=smoke('#3a3530',6,.55);q.position.set(-9+i*2,5+(i%3)*2,-9-rnd(i)*5);s.add(q);return q});const cs=[...Array(0)].map((_,i)=>{const c=coin();const a=rnd(i)*6.28,r=1.5+rnd(i+3)*4;c.position.set(Math.cos(a)*r,.1+(i%4)*.12,Math.sin(a)*r-1.5);c.rotation.set(rnd(i)*.4,rnd(i+9)*6,rnd(i+5)*.4);s.add(c);return c});
 const gone=wt(9,11)+.0;const sp=[...Array(0)].map((_,i)=>{const q=sprite(GOLD,.45,0);s.add(q);return{q,i}});
 return t=>{cs.forEach((c,i)=>{const k=pr(t,gone-.1+rnd(i)*.5,gone+.7);c.visible=k<1;c.scale.setScalar(1-k);c.position.y=.1+(i%4)*.12+k*3});
  sp.forEach(({q,i})=>{const k=pr(t,gone-.1,gone+1.1);const a=rnd(i)*6.28,r=1.5+rnd(i+3)*4;q.position.set(Math.cos(a)*r,.4+k*(2+rnd(i+7)*3),Math.sin(a)*r-1.5);q.material.opacity=Math.sin(Math.PI*k)*.9});
  const u=pr(t,34.98,37.45),k2=0;look(cam,[lerp(3.8,-1.6,eio(u)),lerp(2.2,4.6,eio(k2)),lerp(12.6,13,u)],[0,lerp(1.5,2.6,k2),lerp(6,-3,eio(u))*0+0],lerp(.1,-.04,u));draw(s,cam,[.5,.5,.75],1.05)}});
shot(37.45,()=>{const s=outdoor({burnt:true,clear:16});const sm=[...Array(10)].map((_,i)=>{const q=smoke('#3a3530',6,.5);q.position.set(-8+i*2,4+(i%3)*2,-8-rnd(i)*5);s.add(q);return q});
 const cs=[...Array(60)].map((_,i)=>{const c=coin();const a=rnd(i)*6.28,r=.5+rnd(i+3)*4.5;c.position.set(Math.cos(a)*r,.12+(i%5)*.14,Math.sin(a)*r);c.rotation.set(rnd(i)*.4,rnd(i+9)*6,rnd(i+5)*.4);s.add(c);return c});
 const sp=[...Array(50)].map((_,i)=>{const q=sprite(GOLD,.5,0);s.add(q);return q});const gone=wt(9,11);
 return t=>{const kk=pr(t,gone,gone+1.0);cs.forEach((c,i)=>{const k=pr(t,gone-.2+rnd(i)*.5,gone+.9);c.visible=k<1;c.scale.setScalar(Math.max(.001,1-k));c.position.y=.12+(i%5)*.14+k*2.4});
  sp.forEach((q,i)=>{const k=pr(t,gone-.1,gone+1.3),a=rnd(i)*6.28,r=.5+rnd(i+3)*4.5;q.position.set(Math.cos(a)*r,.4+k*(2+rnd(i+7)*4),Math.sin(a)*r);q.material.opacity=Math.sin(Math.PI*k)*.9});
  const u=pr(t,37.45,TOTAL);look(cam,[lerp(-3,3,u),lerp(2.4,9,eio(u)),lerp(8,13,u)],[0,lerp(.6,.2,u),0],lerp(.08,-.05,u));draw(s,cam,[.5,.5,.75],1.05)}});
shots.sort((a,b)=>a.a-b.a);
window.SHOTS=shots.map(s=>s.a);
window.render3d=t=>{window.HUD=null;let i=shots.findIndex((s,k)=>t<(shots[k+1]?shots[k+1].a:1e9));const s=shots[Math.max(0,i)];s.r??=s.f();s.r(t);return i};
