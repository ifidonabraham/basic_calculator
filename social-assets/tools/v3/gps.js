import {T,nz,V,cl,lerp,pr,eo,eio,rnd,mat,glow,mesh,canvasTex,sprite,points,draw,look,lv,studio,cam3,label,phone,rrShape,pulses} from './kit3d.js';
import {feature} from 'topojson-client';
import atlas from 'world-atlas/countries-50m.json';
const wt=(l,i)=>WORDS.filter(w=>w[3]==l)[i][1],L=LINES,cyan='#35e0ff';
const lon2=(lon,lat,r)=>{const p=(lon+180)*Math.PI/180,h=(90-lat)*Math.PI/180;return V(-r*Math.cos(p)*Math.sin(h),r*Math.cos(h),r*Math.sin(p)*Math.sin(h))};
const geo=feature(atlas,atlas.objects.countries).features;
const HIT=["Côte d'Ivoire",'Liberia','Ghana','Benin','Togo','Burkina Faso','Guinea','Gambia','Niger','Cameroon','Namibia','South Africa','Nigeria'];
function paint(c,f,w,h,b){const[x0,x1,y0,y1]=b;const P=f.geometry.type=='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;c.beginPath();for(const q of P)for(const r of q){let pv=null;for(const[lo,la]of r){const x=(lo-x0)/(x1-x0)*w,y=(y1-la)/(y1-y0)*h;if(pv===null||Math.abs(lo-pv)>180)c.moveTo(x,y);else c.lineTo(x,y);pv=lo}}}
const shots=[];const shot=(a,f)=>shots.push({a,f});
const stars=()=>{const s=points(1600,[1,1,1],.5,'#ffffff',.9);const p=s.geometry.attributes.position;for(let i=0;i<p.count;i++){const v=V(rnd(i)-.5,rnd(i+5000)-.5,rnd(i+9000)-.5).normalize().multiplyScalar(120);p.setXYZ(i,v.x,v.y,v.z)}return s};
const earthTex=()=>canvasTex(4096,2048,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0c3f7a');g.addColorStop(.5,'#0b4f9a');g.addColorStop(1,'#0c3f7a');c.fillStyle=g;c.fillRect(0,0,w,h);for(const f of geo){paint(c,f,w,h,[-180,180,-90,90]);const la=f.geometry.type=='Polygon'?f.geometry.coordinates[0][0][1]:f.geometry.coordinates[0][0][0][1];c.fillStyle=Math.abs(la)>62?'#dfe8ee':Math.abs(la)>14&&Math.abs(la)<32?'#b99a5f':'#3f7d45';c.fill('evenodd')}for(let i=0;i<700;i++){const x=rnd(i)*w,y=h*(.1+.8*rnd(i+99)),r=20+rnd(i+7)*90;c.save();c.translate(x,y);c.scale(2.6,.5);const q=c.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,'rgba(255,255,255,.4)');q.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=q;c.fillRect(-r,-r,2*r,2*r);c.restore()}});
let _et;const earth=r=>{_et??=earthTex();const g=new T.Group();g.add(mesh(new T.SphereGeometry(r,96,64),mat('#fff',{map:_et,roughness:.75}),null,false));const at=new T.Mesh(new T.SphereGeometry(r*1.035,64,48),new T.ShaderMaterial({transparent:true,side:T.BackSide,blending:T.AdditiveBlending,depthWrite:false,vertexShader:'varying vec3 n,p;void main(){n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);p=m.xyz;gl_Position=projectionMatrix*m;}',fragmentShader:'varying vec3 n,p;void main(){float k=pow(max(0.,dot(n,normalize(p))),2.2);gl_FragColor=vec4(.25,.65,1.,1.)*k*2.6;}'}));g.add(at);return g};
function satellite(){const g=new T.Group();const gold=mat('#e8b23a',{metalness:.9,roughness:.32});g.add(mesh(new T.BoxGeometry(1,1.3,1),gold));const pt=canvasTex(256,128,(c,w,h)=>{c.fillStyle='#0b1f5c';c.fillRect(0,0,w,h);c.strokeStyle='#7fa6ff';c.lineWidth=3;for(let i=0;i<=w;i+=32){c.strokeRect(i,0,32,64);c.strokeRect(i,64,32,64)}});for(const s of[-1,1]){const p=mesh(new T.BoxGeometry(2.7,1.05,.05),mat('#fff',{map:pt,metalness:.4,roughness:.25}));p.position.x=s*2.1;g.add(p);const a=mesh(new T.CylinderGeometry(.05,.05,.5),mat('#ccc',{metalness:.8}));a.rotation.z=1.57;a.position.x=s*.65;g.add(a)}const d=mesh(new T.SphereGeometry(.62,32,16,0,6.3,0,1.05),mat('#f4f6f8',{side:2,roughness:.4}));d.rotation.x=Math.PI;d.position.y=-.55;d.position.y=-1.25;const st=mesh(new T.CylinderGeometry(.04,.04,.6),mat('#ddd',{metalness:.8}));st.position.y=-.9;g.add(d,st);return g}

// ===== GPS clocks story. Everything is a pure function of time. =====
const GOLD='#ffd23f',RED='#ff2d4a',GREEN='#22e07a',PINK='#ff4f9a';
const cam=cam3(44);
const bump=(t,t0,k=9)=>t<t0?0:Math.exp(-(t-t0)*k);
const YY=V(0,1,0);
// ---------- reusable objects ----------
const clockTex=canvasTex(512,512,(c,w,h)=>{const g=c.createRadialGradient(256,256,20,256,256,256);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#dce4f2');c.fillStyle=g;c.beginPath();c.arc(256,256,256,0,7);c.fill();c.strokeStyle='#1a2236';c.lineCap='round';
 for(let i=0;i<60;i++){const a=i/60*6.2832,big=i%5==0;c.lineWidth=big?14:5;const r0=big?200:222;c.beginPath();c.moveTo(256+Math.sin(a)*r0,256-Math.cos(a)*r0);c.lineTo(256+Math.sin(a)*238,256-Math.cos(a)*238);c.stroke()}
 c.fillStyle='#1a2236';c.font='900 72px Montserrat, sans-serif';c.textAlign='center';c.textBaseline='middle';for(const[n,a]of[[12,0],[3,90],[6,180],[9,270]]){const r=a*Math.PI/180;c.fillText(n,256+Math.sin(r)*158,256-Math.cos(r)*158)}});
function clock(r=1.6,rim='#d5a642'){const g=new T.Group();
 const body=mesh(new T.CylinderGeometry(r*1.1,r*1.1,.34,64),mat(rim,{metalness:.9,roughness:.28}));body.rotation.x=Math.PI/2;
 const bez=mesh(new T.TorusGeometry(r*1.06,r*.08,12,64),mat(rim,{metalness:.9,roughness:.25}),[0,0,.17]);
 const face=new T.Mesh(new T.CircleGeometry(r*1.02,64),new T.MeshBasicMaterial({map:clockTex,toneMapped:false}));face.position.z=.175;
 const hand=(len,w,col,th=.05)=>{const p=new T.Group();p.add(mesh(new T.BoxGeometry(w,len,th),mat(col,{roughness:.4}),[0,len*.38,0],false));p.position.z=.2;return p};
 const hh=hand(r*.55,r*.1,'#1a2236'),mh=hand(r*.8,r*.065,'#1a2236',.06),sh=hand(r*.92,r*.03,'#ff2d4a',.07);sh.position.z=.26;
 const hub=mesh(new T.SphereGeometry(r*.07,16,12),mat('#ff2d4a'),[0,0,.27],false);
 g.add(body,bez,face,hh,mh,sh,hub);g.userData.set=rev=>{sh.rotation.z=-rev*6.2832;mh.rotation.z=-rev*6.2832/12;hh.rotation.z=-rev*6.2832/144};return g}
const mapTex=canvasTex(512,768,(c,w,h)=>{c.fillStyle='#f2ecd8';c.fillRect(0,0,w,h);c.fillStyle='#bfe3a8';c.fillRect(60,500,170,130);c.fillRect(330,90,130,110);
 c.strokeStyle='#8ec9f0';c.lineWidth=46;c.beginPath();c.moveTo(-20,300);c.bezierCurveTo(160,360,300,200,540,330);c.stroke();
 c.strokeStyle='#ffffff';c.lineWidth=16;for(let i=0;i<7;i++){c.beginPath();c.moveTo(i*88+20,0);c.lineTo(i*88-20,h);c.stroke()}for(let i=0;i<9;i++){c.beginPath();c.moveTo(0,i*92+30);c.lineTo(w,i*92+10);c.stroke()}
 c.strokeStyle='#e2d9bd';c.lineWidth=3;for(let i=0;i<14;i++){c.beginPath();c.moveTo(0,i*55);c.lineTo(w,i*55+20);c.stroke()}
 c.strokeStyle='#4a8bff';c.lineWidth=14;c.setLineDash([26,18]);c.beginPath();c.moveTo(90,680);c.lineTo(190,520);c.lineTo(330,470);c.lineTo(400,260);c.stroke();c.setLineDash([]);
 c.fillStyle='#ff2d4a';c.beginPath();c.arc(400,250,30,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(400,250,11,0,7);c.fill();
 c.strokeStyle='rgba(120,100,60,.35)';c.lineWidth=4;c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h);c.moveTo(0,h/2);c.lineTo(w,h/2);c.stroke()});
function mapSheet(){const g=new T.PlaneGeometry(3.4,5,22,22),base=Float32Array.from(g.attributes.position.array);const m=new T.Mesh(g,new T.MeshStandardMaterial({map:mapTex,side:2,roughness:.7}));m.castShadow=true;
 m.userData.flap=(t,a)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=base[i*3],y=base[i*3+1];p.setZ(i,Math.sin(x*1.7+t*9)*.16*a+Math.sin(y*1.2+t*7)*.12*a)}p.needsUpdate=true;g.computeVertexNormals()};return m}
function pin(col=RED,s=1){const g=new T.Group();const m=mat(col,{roughness:.35});const cone=mesh(new T.ConeGeometry(.5,1.3,24),m);cone.rotation.x=Math.PI;cone.position.y=.65;g.add(cone,mesh(new T.SphereGeometry(.62,32,24),m,[0,1.5,0]),mesh(new T.SphereGeometry(.22,16,12),mat('#fff'),[0,1.55,.5]));g.scale.setScalar(s);g.userData.mat=m;return g}
function rings(col=GREEN,n=3,r=.05,vert=false){const g=new T.Group();for(let i=0;i<n;i++){const m=new T.Mesh(new T.TorusGeometry(1,r,10,72),glow(col,1.6,{transparent:true,opacity:0,depthWrite:false}));if(!vert)m.rotation.x=-Math.PI/2;g.add(m)}
 g.run=(t,t0,per=1.1,maxR=3)=>g.children.forEach((m,i)=>{let u=(t-t0)/per-i/n;if(u<0||t0>1e8){m.visible=false;return}u=u%1;m.visible=true;m.scale.setScalar(.15+maxR*u);m.material.opacity=.95*(1-u)});return g}
function beam(a,b,col,r=.02,i=1.2,op=.55){const m=new T.Mesh(new T.CylinderGeometry(r,r,1,6),glow(col,i,{transparent:true,opacity:op,depthWrite:false}));m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(YY,b.clone().sub(a).normalize());m.scale.y=a.distanceTo(b);return m}
const trail=(s,n,col,size)=>[...Array(n)].map((_,i)=>{const q=sprite(col,size*(1-i*.06),.55*(1-i/n));s.add(q);return q});
// city of blocks: pitch 4, block centres at 4i, street centres at 4i+2
function city(s,N,pal,hmul=1,lowZone=true){const corr=lowZone==='x';const B=new T.InstancedMesh(new T.BoxGeometry(1,1,1),mat('#ffffff',{roughness:.6}),N*N*4),o=new T.Object3D(),cc=new T.Color();let n=0;
 for(let i=-N;i<N;i++)for(let j=-N;j<N;j++){const x=i*4,z=j*4,k=n+1;const d=Math.hypot(x,z);let h=(.5+rnd(k*3.1)*1.9*(1+Math.max(0,1-d/38)*1.2))*hmul;if(corr){if(Math.abs(x-2)<=4.5)h*=.2}else if(lowZone&&Math.abs(z-2)<=4.5&&x>-10&&x<24)h*=.3;o.position.set(x,h/2,z);o.scale.set(2.0+rnd(k)*.3,h,2.0+rnd(k+9)*.3);o.updateMatrix();B.setMatrixAt(n,o.matrix);B.setColorAt(n,cc.set(pal[(rnd(k+4)*pal.length)|0]));n++}
 B.count=n;B.castShadow=B.receiveShadow=true;B.frustumCulled=false;s.add(B);return B}
const sky=(s,n,box,col)=>{const p=points(n,box,.2,col,.9);s.add(p);return p};

// ---------- 1 HOOK: a clock, and a paper map flung away ----------
shot(0,()=>{const s=studio({world:'day',floorY:-3.4,keyP:[3,8,6],keyI:1.7,hemi:1});
 const ck=clock(2.7,'#d5a642');ck.position.set(-.3,1.3,0);ck.rotation.set(0,-.18,0);s.add(ck);const hl=sprite('#fff6c8',11,.65);hl.position.set(-.3,.9,-.6);s.add(hl);
 const mp=mapSheet();mp.scale.setScalar(1.25);s.add(mp);const rg=rings('#ffd23f',3,.05,true);rg.position.set(-.3,.9,.3);s.add(rg);const dust=points(180,[16,10,8],.07,'#ffffff',.6);dust.position.y=1.5;s.add(dust);
 const tc=wt(0,5),tm=wt(0,6)-.05;
 return t=>{const k=pr(t,tm,tm+.95),e=k*k;ck.userData.set(t*1.5);ck.scale.setScalar(1+.18*bump(t,tc,6));ck.position.y=.9+.08*Math.sin(t*2);rg.run(t,tc,1,4.2);dust.rotation.y=t*.05;
  mp.position.set(lerp(1.7,-6.5,e)+Math.sin(t*3)*.08,lerp(-1.3,8,e),lerp(3.2,6,k));mp.rotation.set(lerp(-.25,2.4,k)+Math.sin(t*2.2)*.05,lerp(-.35,.8,k),lerp(-.2,-2.4,k));mp.userData.flap(t,1+k*2.5);
  const u=pr(t,0,L[1][0]);look(cam,[lerp(-.8,.9,eio(u)),lerp(1.6,1.2,u),lerp(16,12,eio(u))],[-.1,.5,0],.07*(1-u));draw(s,cam,[.45,.5,.8],1.05)}});

// ---------- 2 SPACE: 20,000 km up ----------
const spaceScene=(sunI=4)=>{const s=new T.Scene();s.background=new T.Color('#0d2f73');s.add(stars());const sun=new T.DirectionalLight('#fff4e0',sunI);sun.position.set(6,5,7);s.add(sun,new T.AmbientLight('#6f8ed8',1.0));return s};
let EA;const earthShared=()=>EA??=earth(20);
shot(L[1][0],()=>{const s=spaceScene();const e=earth(20);e.position.set(0,-21.4,-6);e.rotation.set(-.95,-1.75,0);s.add(e);
 const sats=[[1.3,2.7,-1.2,1.05],[-3.4,4.6,-5,.8],[3.6,5.5,-8,.7]].map(([x,y,z,sc],i)=>{const q=satellite();q.position.set(x,y,z);q.scale.setScalar(sc);q.userData.p=[x,y,z];s.add(q);return q});
 const bar=mesh(new T.BoxGeometry(.05,1,.05),glow('#7ff0ff',1.5),[-.4,0,-1.2],false);s.add(bar);const cap1=mesh(new T.BoxGeometry(.7,.05,.05),glow('#7ff0ff',1.5),[-.4,0,-1.2],false),cap2=cap1.clone();s.add(cap1,cap2);
 const lb=label('20,000 km',2.7,{k:.34,size:150,color:'#fff',bg:'#1b2a6b',stroke:'#071030'});s.add(lb);const a=L[1][0],k0=wt(1,0);
 return t=>{sats.forEach((q,i)=>{q.position.set(q.userData.p[0]+Math.sin(t*.6+i)*.25,q.userData.p[1]+Math.sin(t*.9+i*2)*.12,q.userData.p[2]);q.rotation.set(.45,-.55+t*.12+i,.28)});e.rotation.y=-1.75+t*.04;
  const g=eo(pr(t,k0-.05,k0+.45)),yb=-1.3,yt=lerp(yb,2.1,g);bar.scale.y=Math.max(.01,yt-yb);bar.position.y=(yb+yt)/2;cap1.position.y=yb;cap2.position.y=yt;lb.position.set(1.0,(yb+yt)/2-.4,-1.1);lb.scale.setScalar(Math.max(.01,g)*(1+.12*bump(t,k0+.3,6)));
  const u=pr(t,a,wt(1,4));look(cam,[lerp(-.8,.8,eio(u)),lerp(.2,1.2,u),lerp(12.4,10.4,eio(u))],[0,lerp(.7,1.5,u),0],.05*(1-u));draw(s,cam,[.5,.5,.8],1.05)}});
// satellite close-up, time tags radiating
shot(wt(1,4)-.12,()=>{const s=spaceScene(4.4);const e=earth(20);e.position.set(1,-23.5,-4);e.rotation.set(-.9,-1.7,0);s.add(e);const sat=satellite();sat.scale.setScalar(1.25);sat.position.set(0,1.2,0);s.add(sat);
 const txts=['12:00:00','12:00:01','12:00:02','12:00:03','12:00:04','12:00:05'];const tg=txts.map((x,i)=>{const q=label(x,1.5,{k:.32,color:'#fff',bg:'#1b2a6b',stroke:'#071030'});s.add(q);return q});const rg=rings('#7ff0ff',4,.04,true);rg.position.set(0,1.2,.2);s.add(rg);const a=wt(1,4)-.12;
 return t=>{const q=t-a;sat.rotation.set(.4,-.5+q*.35,.2);sat.position.y=1.2+Math.sin(t*1.2)*.1;rg.run(t,a,1.2,6);
  tg.forEach((m,i)=>{const u=(((q*.75+i/6)%1)+1)%1,an=i*1.05+.4;m.position.set(Math.cos(an)*u*5.2,1.2+Math.sin(an)*u*4.4,1.2+u*2.2);m.material.opacity=Math.sin(Math.PI*Math.min(1,u*1.15))*.95;m.scale.setScalar(.55+u*.6)});
  look(cam,[lerp(-3.2,3,eio(pr(q,0,2.6))),lerp(1.2,2.2,pr(q,0,2.6)),lerp(10.8,9.4,pr(q,0,2.6))],[0,1.1,0],.05);draw(s,cam,[.5,.5,.8],1.05)}});

// ---------- 3 PHONE LISTENS TO FOUR SATELLITES ----------
shot(L[2][0],()=>{const s=studio({world:'mint',floorY:-2.4,keyP:[-3,9,6],keyI:1.6,hemi:1,far:60});const ph=phone();ph.position.set(0,.2,2.4);ph.rotation.set(-.35,.25,0);ph.scale.setScalar(1.15);s.add(ph);
 ph.userData.screen((c,W,H)=>{c.fillStyle='#e8f1e4';c.fillRect(0,0,W,H);c.strokeStyle='#fff';c.lineWidth=26;for(let i=0;i<5;i++){c.beginPath();c.moveTo(i*130,0);c.lineTo(i*130-60,H);c.stroke()}c.strokeStyle='#a9d4f5';c.lineWidth=60;c.beginPath();c.moveTo(0,300);c.bezierCurveTo(150,380,300,200,W,330);c.stroke();c.fillStyle='rgba(66,133,244,.25)';c.beginPath();c.arc(260,640,130,0,7);c.fill();c.fillStyle='#4285f4';c.strokeStyle='#fff';c.lineWidth=14;c.beginPath();c.arc(260,640,48,0,7);c.fill();c.stroke()});
 const tops=[[-5.5,10,-5],[5,11.5,-3],[-1.5,13.5,-8],[3.3,8.5,2]].map(a=>V(...a)),dest=V(0,1.7,2.5);const sats=tops.map((p,i)=>{const q=satellite();q.scale.setScalar(.55);q.position.copy(p);q.rotation.set(.4,i,.3);s.add(q);return q});
 const bs=tops.map(p=>{const b=beam(p,dest,'#7ff0ff',.025,1.4,.35);s.add(b);return b});const NP=7,pu=[...Array(4*NP)].map((_,i)=>{const q=sprite(i%2?'#ffffff':'#7ff0ff',.7,.95);s.add(q);return q});const rg=rings(GREEN,3,.05);rg.position.set(0,.25,2.4);s.add(rg);const a=L[2][0];
 return t=>{const q=t-a;sats.forEach((m,i)=>m.position.copy(tops[i]).add(V(Math.sin(t*.8+i)*.4,Math.sin(t*1.1+i)*.2,0)));
  pu.forEach((m,i)=>{const sI=i%4,k=(((q*.8+((i/4|0)/NP)+sI*.13)%1)+1)%1;m.position.lerpVectors(tops[sI],dest,k);m.scale.setScalar(.45+.5*k)});rg.run(t,a+.4,.9,2);
  look(cam,[lerp(-2.6,1.4,eio(pr(q,0,2.5))),lerp(-1.4,.3,pr(q,0,2.5)),lerp(11,9,pr(q,0,2.5))],[0,lerp(3.4,2.6,pr(q,0,2.5)),0],.06*(1-pr(q,0,2.5)));draw(s,cam,[.5,.5,.8],1.05)}});

// ---------- 4 LIGHT: 30 cm in a billionth of a second ----------
const rulerTex=canvasTex(2048,256,(c,w,h)=>{c.fillStyle='#f6d57a';c.fillRect(0,0,w,h);c.fillStyle='#3a2a00';c.font='900 70px Montserrat, sans-serif';c.textAlign='center';for(let i=0;i<=60;i++){const x=40+i*(w-80)/60,m=i%10==0,mid=i%5==0;c.fillRect(x-3,0,6,m?110:mid?80:50);if(m)c.fillText(''+i/2,x,190)}c.font='900 44px Montserrat, sans-serif';c.fillText('cm',w-120,235)});
shot(L[3][0],()=>{const s=studio({world:'teal',floorY:0,floorC:'#2a8f95',keyP:[-3,8,6],keyI:1.7,hemi:1,far:50});const W=new T.Group();W.rotation.y=1.33;s.add(W);const rl=mesh(new T.BoxGeometry(9,.16,1.7),[mat('#e8b23a',{metalness:.5}),mat('#e8b23a',{metalness:.5}),new T.MeshStandardMaterial({map:rulerTex,roughness:.5}),mat('#e8b23a'),mat('#e8b23a'),mat('#e8b23a')],[0,.08,0]);W.add(rl);
 const X0=-4.05,X1=4.05;const ph=new T.Group();ph.add(mesh(new T.SphereGeometry(.3,24,16),glow('#ffffff',2.4),null,false));const hg=sprite('#9ff6ff',4.2,.95);ph.add(hg);W.add(ph);const tr=trail(W,16,'#7ff0ff',1.2);
 const lb=label('30 cm',2.6,{k:.4,color:'#fff',bg:'#12a85a',stroke:'#05301a'});lb.position.set(1.4,1.5,-3.6);lb.visible=false;s.add(lb);const ns=label('1 NANOSECOND',3.9,{k:.26,size:105,color:'#1a1230',bg:GOLD,stroke:'#fff'});ns.position.set(.3,2.7,-3.0);ns.visible=false;s.add(ns);const rg=rings('#7ff0ff',3,.05);rg.position.set(X1,.2,0);W.add(rg);
 const st=wt(3,1),en=wt(3,6)+.35;const P=tt=>V(lerp(X0,X1,eo(pr(tt,st,en))),.46,0);
 return t=>{ph.position.copy(P(t));ph.visible=t<en+.3;tr.forEach((q,i)=>{q.visible=t>st&&t<en+.05;q.position.copy(P(t-.025*(i+1)))});rg.run(t,en,1,2.6);
  const k=pr(t,en-.05,en+.2);lb.visible=k>0;lb.scale.setScalar(Math.max(.01,eo(k))*(1+.2*Math.sin(Math.PI*k)));ns.visible=t>wt(3,7);ns.scale.setScalar(Math.max(.01,eo(pr(t,wt(3,7),wt(3,7)+.25))));
  const p=P(t),u=pr(t,L[3][0],L[4][0]);look(cam,[lerp(-1.8,-.6,eio(u)),lerp(3.4,4.2,u),lerp(11,9.6,eio(u))],[.2,.3,-.4],.05*(1-u));draw(s,cam,[.55,.5,.8],1.05)}});

// ---------- 5 CITY: a millionth of a second = 300 metres ----------
const PA=V(2,0,2),PB=V(14,0,2);
const cityA=(world,pal,N=9)=>{const s=studio({world,floorY:0,floorC:'#8a7390',keyP:[-6,12,8],keyI:1.5,hemi:1,far:90,near:30});city(s,N,pal);return s};
const palWarm=['#e5a07a','#d9826b','#f0c08a','#c7667a','#b97fa8','#8f7ac2','#f4d9a8'];
shot(L[4][0],()=>{const s=cityA('warm',palWarm);const pn=pin(RED,1.1);pn.position.copy(PA);s.add(pn);const rg=rings(RED,3,.06);rg.position.set(PA.x,.05,PA.z);s.add(rg);const ck=clock(1.1,'#d5a642');ck.position.set(PA.x,4.2,PA.z);s.add(ck);const fl=sprite('#fff6d8',6,0);fl.position.set(PA.x,4.2,PA.z);s.add(fl);const tk=wt(4,6);const a=L[4][0];
 return t=>{pn.position.y=.35*Math.sin(t*3)+.1;rg.run(t,a,1.1,3.2);const stp=Math.floor(Math.max(0,t-tk)*6);ck.userData.set(t<tk?.0:.08+stp*.02);ck.rotation.y=Math.sin(t*1.3)*.3;ck.scale.setScalar(1+.25*bump(t,tk,7));fl.material.opacity=.8*bump(t,tk,8);
  const u=pr(t,a,wt(4,10));look(cam,[lerp(-9,2,eio(u)),lerp(16,10,eio(u)),lerp(24,15,eio(u))],[2.6,.6,2],.1*(1-u));draw(s,cam,[.5,.5,.8],1.05)}});
shot(wt(4,10)-.1,()=>{const s=cityA('warm',palWarm);const gh=pin('#4a8bff',1.1);gh.position.copy(PA);gh.userData.mat.transparent=true;gh.userData.mat.opacity=.55;s.add(gh);const pn=pin(RED,1.1);s.add(pn);const rg=rings(RED,3,.08);rg.position.set(PB.x,.05,PB.z);s.add(rg);const tr=trail(s,14,'#ff6a82',1.2);
 const ln=beam(V(PA.x,.2,PA.z+.9),V(PB.x,.2,PB.z+.9),'#ffd23f',.07,1.4,.9);ln.visible=false;s.add(ln);const lb=label('300 m',3.1,{k:.4,color:'#fff',bg:'#e0243a',stroke:'#4a0612'});lb.position.set((PA.x+PB.x)/2,3.4,PA.z+1.2);lb.visible=false;s.add(lb);
 const j0=wt(4,10),j1=wt(4,14)-.15;const P=tt=>{const k=eio(pr(tt,j0,j1));return V(lerp(PA.x,PB.x,k),Math.sin(Math.PI*k)*3.2,PA.z)};
 return t=>{pn.position.copy(P(t));pn.position.y+=.1;tr.forEach((q,i)=>{q.visible=t>j0&&t<j1+.2;q.position.copy(P(t-.025*(i+1))).add(V(0,1.5,0))});rg.run(t,j1,.9,3.4);
  const k=pr(t,j1-.05,j1+.25);ln.visible=k>0;ln.scale.x=ln.scale.z=1;lb.visible=k>0;lb.scale.setScalar(Math.max(.01,eo(k))*(1+.15*Math.sin(Math.PI*k)));
  const sh=.12*bump(t,j1,8);const u=pr(t,wt(4,10)-.1,L[5][0]);look(cam,[lerp(-1,8,eio(u))+Math.sin(t*80)*sh,lerp(10,16,u),lerp(15,24,eio(u))],[lerp(3,8,eio(u)),.3,2],-.04*(1-u));draw(s,cam,[.5,.5,.8],1.05)}});

// ---------- 6 TWO CLOCKS, ONE RUNS AHEAD ----------
const pair=(s,a0,side)=>{const A=clock(1.7,'#4a8bff'),B=clock(1.7,'#d5a642');A.position.set(-1.2,3.1,0);B.position.set(1.0,-.4,0);if(!side){A.scale.setScalar(.88);B.scale.setScalar(.88)}A.rotation.y=.25;B.rotation.y=-.25;s.add(A,B);
 const la=label('EARTH',2.6,{k:.3,color:'#fff',bg:'#2a5fd0',stroke:'#0a1840'});la.position.set(-1.2,1.3,.4);const lb=label('SATELLITE',3.3,{k:.3,size:130,color:'#1a1230',bg:GOLD,stroke:'#fff'});lb.position.set(1.0,-2.25,.4);s.add(la,lb);la.userData.k=lb.userData.k=1;return{A,B,la,lb}};
shot(L[5][0],()=>{const s=studio({world:'violet',floorY:-5.2,keyP:[-2,9,7],keyI:1.7,hemi:1});const{A,B,la,lb}=pair(s);const a=L[5][0];const g=sprite('#d3a0ff',12,.5);g.position.set(0,.3,-1.5);s.add(g);const d=points(150,[12,12,8],.07,'#fff',.6);d.position.y=.5;s.add(d);
 return t=>{const q=t-a;A.userData.set(q*.55);B.userData.set(q*.55+.1*q*q);la.scale.setScalar(Math.max(.01,eo(pr(q,.1,.4)))*la.userData.k);lb.scale.setScalar(Math.max(.01,eo(pr(q,.35,.65)))*lb.userData.k);
  const u=pr(t,a,L[6][0]);look(cam,[lerp(1.2,-.4,eio(u)),lerp(.8,.9,u),lerp(17,15.5,eio(u))],[0,.7,0],.12*(1-u)-.03);draw(s,cam,[.5,.5,.8],1.05)}});

// ---------- 7 EINSTEIN: speed slows, gravity speeds up ----------
shot(L[6][0],()=>{const s=spaceScene(4.2);const e=earth(20);e.position.set(0,-24.5,-5);e.rotation.set(-.6,-1.2,0);s.add(e);const sat=satellite();sat.scale.setScalar(.75);sat.position.set(-1.6,.4,0);s.add(sat);const ck=clock(1.1,'#4a8bff');ck.position.set(1.7,2.6,.4);ck.rotation.y=-.3;s.add(ck);
 const st=[...Array(26)].map((_,i)=>{const q=sprite('#ffffff',1,.7);q.scale.set(3.2,.07,1);s.add(q);return q});const lb=label('SPEED: SLOWER',3.8,{k:.28,size:105,color:'#fff',bg:'#2a5fd0',stroke:'#0a1840'});lb.position.set(.3,-1.0,1);s.add(lb);const a=L[6][0];
 return t=>{const q=t-a;sat.rotation.set(.35,-.6+Math.sin(t)*.1,.2);sat.position.y=.4+Math.sin(t*3)*.05;e.rotation.y=-1.2+q*.55;ck.userData.set(q*.18);
  st.forEach((m,i)=>{const sp=12+rnd(i)*10;m.position.set(7-((q*sp+rnd(i+3)*30)%16),-1.5+rnd(i+9)*8,-1+rnd(i+20)*3)});lb.scale.setScalar(Math.max(.01,eo(pr(q,wt(6,2)-a-.1,wt(6,2)-a+.2))));
  look(cam,[Math.sin(q*.6)*.5,1.1,11.4],[0,1.2,0],.04);draw(s,cam,[.5,.5,.8],1.05)}});
shot(wt(6,5)-.12,()=>{const s=studio({world:'dusk',floorY:-6,keyP:[-3,9,6],keyI:1.4,hemi:.9,far:60});const sg=new T.PlaneGeometry(26,26,70,70);sg.rotateX(-Math.PI/2);const bp=Float32Array.from(sg.attributes.position.array);const dep=(x,z)=>-5.2/(1+(x*x+z*z)*.32);
 const p=sg.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,dep(bp[i*3],bp[i*3+2]));sg.computeVertexNormals();const sh=new T.Mesh(sg,new T.MeshBasicMaterial({color:new T.Color('#7ff0ff').multiplyScalar(1.3),wireframe:true,transparent:true,opacity:.75}));s.add(sh);
 const fl=new T.Mesh(sg,new T.MeshStandardMaterial({color:'#2a1f66',roughness:.8,side:2,transparent:true,opacity:.7}));fl.position.y=-.03;s.add(fl);const e=earth(1.7);e.position.set(0,-3.6,0);s.add(e);const sat=satellite();sat.scale.setScalar(.8);sat.position.set(2.6,.4,-1);s.add(sat);const ck=clock(1.0,'#d5a642');ck.position.set(2.5,2.5,-.8);s.add(ck);
 const lb=label('GRAVITY: FASTER',3.4,{k:.28,size:92,color:'#1a1230',bg:GOLD,stroke:'#fff'});lb.position.set(1.0,4.1,1);s.add(lb);const bl=sprite('#ffd23f',3.2,.7);bl.position.set(0,-3.6,0);s.add(bl);const a=wt(6,5)-.12;
 return t=>{const q=t-a;e.rotation.y=q*.8;sat.rotation.set(.3,-.5+q*.3,.2);ck.userData.set(q*.55);ck.rotation.y=-.35;lb.scale.setScalar(Math.max(.01,eo(pr(q,.2,.5))));
  look(cam,[lerp(-8,-3,eio(pr(q,0,2.4))),lerp(6,4.2,pr(q,0,2.4)),lerp(13,12,pr(q,0,2.4))],[.8,-.2,-.5],.05);draw(s,cam,[.5,.5,.8],1.05)}});

// ---------- 8 NET RESULT: 38 millionths a day ----------
shot(L[7][0],()=>{const s=studio({world:'mint',floorY:-5.2,keyP:[-2,9,7],keyI:1.7,hemi:1});const{A,B,la,lb}=pair(s,0,1);A.position.set(-2.1,.6,0);B.position.set(2.1,.6,0);A.scale.setScalar(.9);B.scale.setScalar(.9);la.position.set(-2.1,-1.35,.4);lb.position.set(2.1,-1.35,.4);la.userData.k=lb.userData.k=.8;A.rotation.y=.2;B.rotation.y=-.2;const a=L[7][0];
 const gem=new T.Mesh(new T.TorusGeometry(2.1,.12,12,64,0),glow(GOLD,1.6));gem.position.set(2.1,.6,.4);gem.scale.setScalar(.9);s.add(gem);const d=points(130,[12,12,8],.07,'#fff',.6);d.position.y=.5;s.add(d);const tw=wt(7,2);
 return t=>{const q=t-a;A.userData.set(q*.5);B.userData.set(q*.5+.16*Math.min(q,2.6)*q*.5);const k=pr(t,tw,tw+1.7);gem.geometry.dispose();gem.geometry=new T.TorusGeometry(2.1,.12,12,64,Math.max(.01,k*2.2));gem.rotation.z=Math.PI/2-.0;
  const n=Math.round(38*eo(pr(t,tw-.1,tw+.7)));window.HUD={n:'+'+n,sub:'MILLIONTHS OF A SECOND'};look(cam,[lerp(-1.6,1.2,eio(pr(q,0,2.2))),lerp(.9,.4,pr(q,0,2.2)),lerp(20,18,pr(q,0,2.2))],[0,1.2,0],.05*(1-pr(q,0,2.2)));draw(s,cam,[.5,.5,.8],1.05)}});
shot(wt(7,7)-.2,()=>{const s=studio({world:'day',floorY:0,keyP:[-3,9,6],keyI:1.7,hemi:1,far:50});const bars=[...Array(7)].map((_,i)=>{const m=mesh(new T.BoxGeometry(.95,1,.95),mat(i%2?'#ffd23f':'#ffb21f',{roughness:.4}),[(i-3)*1.35,0,0]);s.add(m);const lbl=label('DAY '+(i+1),1.2,{k:.3,color:'#fff',bg:'#2a5fd0',stroke:'#0a1840'});lbl.position.set((i-3)*1.35,-.5,1);s.add(lbl);return m});const a=wt(7,7)-.2;
 const fl=mesh(new T.BoxGeometry(11,.2,2),mat('#7a8aa0'),[0,-.1,0]);s.add(fl);
 return t=>{const q=t-a;bars.forEach((m,i)=>{const k=eo(pr(q,-.35+i*.17,.15+i*.17)),h=Math.max(.01,(i+1)*.7*k);m.scale.y=h;m.position.y=h/2});
  const u=pr(q,0,2);look(cam,[lerp(-1.5,1.5,eio(u)),lerp(3.6,5.2,u),lerp(16,15,u)],[0,2.2,0],.05*(1-u));draw(s,cam,[.4,.5,.85],1.05)}});

// ---------- 9 DRIFT: over ten kilometres a day ----------
const palDusk=['#41457d','#5b3f86','#7b4a9a','#3d5a98','#8a4f8f','#324a7a'];
const bigCity=()=>{const s=studio({world:'dusk',floorY:0,floorC:'#5a4378',keyP:[-6,12,8],keyI:1.5,hemi:1,far:150,near:60});city(s,22,palDusk,.7,'x');const w=points(900,[170,10,170],.3,'#ffd9a0',.9);w.position.y=3;s.add(w);return s};
const dr=tt=>V(2,0,lerp(2,-74,eio(pr(tt,wt(8,3)-.1,wt(8,9)+.5))));
shot(L[8][0],()=>{const s=bigCity();const gh=pin('#4a8bff',1.4);gh.position.set(2,0,2);gh.userData.mat.transparent=true;gh.userData.mat.opacity=.6;s.add(gh);const pn=pin(RED,1.4);s.add(pn);const tr=trail(s,24,'#ff6a82',2.2);const a=L[8][0];
 return t=>{const p=dr(t);pn.position.copy(p);pn.position.y=.1;tr.forEach((q,i)=>{q.position.copy(dr(t-.04*(i+1))).add(V(0,1.8,0))});const n=Math.min(10,Math.round(10.4*eo(pr(t,wt(8,3),wt(8,7)))));window.HUD={n:n>=10?'10+':''+n,sub:'KILOMETRES OFF'};
  const u=pr(t,a,wt(8,6));look(cam,[lerp(-5,5,eio(u)),lerp(9,16,u),lerp(18,p.z+22,eio(u))],[2,1.5,p.z-8],.05*(1-u));draw(s,cam,[.5,.5,.8],1.05)}});
shot(wt(8,6)-.1,()=>{const s=bigCity();const gh=pin('#4a8bff',4);gh.position.set(2,0,2);gh.userData.mat.transparent=true;gh.userData.mat.opacity=.6;s.add(gh);const pn=pin(RED,5);s.add(pn);const hl=sprite('#ff3050',16,.55);s.add(hl);const ln=beam(V(2,.3,2),V(2,.3,-74),'#ffd23f',.16,1.4,.9);s.add(ln);const tr=trail(s,20,'#ff6a82',3);const a=wt(8,6)-.1;
 return t=>{const p=dr(t);pn.position.copy(p);pn.position.y=.1;hl.position.copy(p).add(V(0,5,0));tr.forEach((q,i)=>{q.position.copy(dr(t-.05*(i+1))).add(V(0,2.5,0))});const u=pr(t,a,L[9][0]);window.HUD={n:'10+',sub:'KILOMETRES OFF'};
  look(cam,[lerp(8,-6,eio(u)),lerp(34,42,u),lerp(30,24,u)],[2,0,-34],.04);draw(s,cam,[.5,.5,.8],1.05)}});

// ---------- 10 FIX: set the clocks slow, launch, and your maps run on Einstein ----------
function rocket(){const g=new T.Group();const wh=mat('#f4f6fa',{roughness:.4,metalness:.2}),rd=mat('#e0243a',{roughness:.4});g.add(mesh(new T.CylinderGeometry(.5,.55,3.4,32),wh,[0,1.7,0]),mesh(new T.ConeGeometry(.5,1.2,32),rd,[0,4,0]),mesh(new T.CylinderGeometry(.56,.56,.35,32),rd,[0,.9,0]),mesh(new T.CylinderGeometry(.51,.51,.35,32),rd,[0,2.4,0]));
 for(let i=0;i<4;i++){const f=mesh(new T.BoxGeometry(.08,1.1,.9),rd,[Math.cos(i*1.5708)*.7,.55,Math.sin(i*1.5708)*.7]);f.rotation.y=-i*1.5708;g.add(f)}return g}
shot(L[9][0],()=>{const s=studio({world:'warm',floorY:-3,keyP:[-3,9,6],keyI:1.7,hemi:1});const sat=satellite();sat.scale.setScalar(.6);sat.position.set(-1.9,.9,0);s.add(sat);const stand=mesh(new T.CylinderGeometry(.4,.7,2.4,24),mat('#9aa6b8',{metalness:.7,roughness:.3}),[-1.9,-.6,0]);s.add(stand);
 const ck=clock(1.4,'#d5a642');ck.position.set(1.7,2.9,.2);ck.rotation.y=-.3;s.add(ck);const kn=new T.Group();kn.position.set(1.7,.5,.5);kn.add(mesh(new T.CylinderGeometry(1.0,1.0,.5,40),mat('#2a303b',{metalness:.5,roughness:.35})),mesh(new T.CylinderGeometry(.82,.82,.56,40),mat('#d7dde4',{metalness:.9,roughness:.25})));kn.children.forEach(c=>c.rotation.x=Math.PI/2);
 const ind=mesh(new T.BoxGeometry(.12,.7,.1),mat('#e0243a'),[0,.45,.32],false);const kb=new T.Group();kb.add(kn.children[0],kn.children[1],ind);kb.position.set(1.7,.5,.5);s.add(kb);
 const lb=label('SET SLOW',3.4,{k:.34,color:'#fff',bg:'#12a85a',stroke:'#05301a'});lb.position.set(1.7,-.9,.8);lb.visible=false;s.add(lb);const a=L[9][0],sl=wt(9,5);
 return t=>{const q=t-a;sat.rotation.set(.25,-.5+q*.3,.15);const k=eo(pr(t,sl-.2,sl+.5));kb.rotation.z=lerp(.5,-.7,k);let rev=q*.9;if(t>sl)rev=sl-a>0?(sl-a)*.9+(t-sl)*.45:rev;ck.userData.set(rev);lb.visible=t>sl;lb.scale.setScalar(Math.max(.01,eo(pr(t,sl,sl+.22)))*(1+.1*bump(t,sl+.2,6)));
  const u=pr(t,a,wt(9,6));look(cam,[lerp(-2,1,eio(u)),lerp(2.4,2,u),lerp(17,15.5,u)],[0,.9,0],.05*(1-u));draw(s,cam,[.5,.5,.8],1.05)}});
shot(wt(9,6)-.05,()=>{const s=studio({world:'day',floorY:0,keyP:[3,9,5],keyI:1.7,hemi:1,far:70});const r=rocket();s.add(r);const pad=mesh(new T.CylinderGeometry(2.4,2.6,.5,40),mat('#7a8798',{metalness:.5,roughness:.5}),[0,.25,0]);s.add(pad);
 const fl=[...Array(10)].map((_,i)=>{const q=sprite(i<4?'#ffffff':i<7?'#ffd23f':'#ff7a1a',2.4-i*.18,.9);s.add(q);return q});const sm=[...Array(16)].map((_,i)=>{const q=sprite('#e8edf5',1.6,0);q.material.blending=T.NormalBlending;s.add(q);return q});const a=wt(9,6)-.05,ig=wt(9,7)-.1;
 return t=>{const q=Math.max(0,t-ig),y=.5+q*q*5.5;r.position.y=y;r.rotation.z=Math.sin(t*30)*.01*Math.min(1,q*3);fl.forEach((m,i)=>{m.visible=t>ig-.15;m.position.set((rnd(i+t*9|0)-.5)*.2,y-.2-i*.34*(1+q),0);m.scale.setScalar((2.4-i*.18)*(.8+.3*rnd(i*7+(t*30|0))))});
  sm.forEach((m,i)=>{const k=cl((t-ig-i*.08)/1.2);m.visible=k>0&&k<1;m.position.set((rnd(i)-.5)*(1+k*5),.5+k*1.2,(rnd(i+5)-.5)*2);m.material.opacity=.7*(1-k);m.scale.setScalar(1.5+k*5)});
  look(cam,[Math.sin(t*1.5)*.3+.5,lerp(1.0,y*.55+1,pr(q,0,1.6)),lerp(8,11.5,pr(q,0,1.6))],[0,Math.max(2.4,y+1.5),0],.07);draw(s,cam,[.5,.5,.8],1.05)}});
shot(wt(9,8)-.1,()=>{const s=studio({world:'day',floorY:-3.4,keyP:[3,8,6],keyI:1.7,hemi:1});const ck=clock(2.9,'#d5a642');ck.position.set(0,1.2,-1);s.add(ck);const hl=sprite('#fff6c8',12,.6);hl.position.set(0,1.2,-1.6);s.add(hl);
 const ph=phone();ph.scale.setScalar(1.25);ph.position.set(0,.2,2);s.add(ph);ph.userData.screen((c,W,H)=>{c.fillStyle='#f2ecd8';c.fillRect(0,0,W,H);c.strokeStyle='#fff';c.lineWidth=28;for(let i=0;i<5;i++){c.beginPath();c.moveTo(i*130,0);c.lineTo(i*130-60,H);c.stroke()}c.strokeStyle='#8ec9f0';c.lineWidth=70;c.beginPath();c.moveTo(0,300);c.bezierCurveTo(150,380,300,200,W,330);c.stroke();c.strokeStyle='#4a8bff';c.lineWidth=18;c.beginPath();c.moveTo(90,900);c.lineTo(200,720);c.lineTo(260,560);c.stroke();c.fillStyle='rgba(66,133,244,.28)';c.beginPath();c.arc(260,560,120,0,7);c.fill();c.fillStyle='#4285f4';c.strokeStyle='#fff';c.lineWidth=14;c.beginPath();c.arc(260,560,46,0,7);c.fill();c.stroke()});
 const rg=rings('#ffd23f',3,.05,true);rg.position.set(0,1.2,-.5);s.add(rg);const orb=[0,1,2].map(i=>{const q=satellite();q.scale.setScalar(.38);s.add(q);return q});const a=wt(9,8)-.1,ein=wt(9,12);const lb=new T.Group();
 return t=>{const q=t-a;ck.userData.set(t*1.5);orb.forEach((m,i)=>{const an=q*.9+i*2.0944;m.position.set(Math.cos(an)*5.2,1.2+Math.sin(an)*1.4+Math.sin(an*2)*.3,-1+Math.sin(an)*3);m.rotation.set(.4,an,.2)});rg.run(t,a,1.2,4.4);
  ph.position.y=-.1+.08*Math.sin(t*2);ph.rotation.set(-.18+.05*Math.sin(t),.18*Math.sin(t*.8),0);lb.visible=t>ein-.05;lb.scale.setScalar(Math.max(.01,eo(pr(t,ein-.05,ein+.25))));
  const u=pr(t,a,TOTAL);look(cam,[lerp(.8,-.2,u),lerp(.4,1.3,u),lerp(7.2,12,eio(u))],[0,.7,0],.07*(1-u));draw(s,cam,[.45,.5,.8],1.05)}});

shots.sort((a,b)=>a.a-b.a);
window.SHOTS=shots.map(s=>s.a);
window.render3d=t=>{window.HUD=null;let i=shots.findIndex((s,k)=>t<(shots[k+1]?shots[k+1].a:1e9));const s=shots[Math.max(0,i)];s.r??=s.f();s.r(t);return i};
