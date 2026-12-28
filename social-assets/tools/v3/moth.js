import {T,V,cl,lerp,pr,eo,eio,rnd,nz,mat,glow,mesh,canvasTex,sprite,points,draw,look,lv,studio,cam3,label} from './kit3d.js';
const wt=(l,i)=>WORDS.filter(w=>w[3]==l)[i][1],L=LINES;
const shots=[];const shot=(a,f)=>shots.push({a,f});
const cam=cam3(44);
const bump=(t,t0,k=9)=>t<t0?0:Math.exp(-(t-t0)*k);
const BRASS='#d9a441',COPPER='#c4672f',AMBER='#ffb347',RED='#ff2d4a',INK='#2b2a6a';
const W='dusk';
const pop=(m,t,t0,o=1)=>{const u=pr(t,t0,t0+.35);m.visible=t>=t0;m.scale.setScalar(Math.max(.001,o*(eo(u)*(1+.22*Math.sin(Math.PI*u)))))};

// ================= objects =================
const wingTex=fore=>canvasTex(256,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#a97d4f');g.addColorStop(.6,'#d4b78a');g.addColorStop(1,'#e8d3ac');c.fillStyle=g;c.beginPath();c.moveTo(0,h*.45);c.bezierCurveTo(w*.2,h*.02,w*.8,0,w*.98,h*(fore?.3:.55));c.bezierCurveTo(w*.95,h*.82,w*.5,h*.92,0,h*.62);c.closePath();c.fill();
 c.save();c.clip();c.strokeStyle='rgba(80,52,30,.5)';c.lineWidth=5;for(let i=0;i<7;i++){c.beginPath();c.moveTo(w*.04,h*.52);c.lineTo(w,h*(.04+i*.15));c.stroke()}
 c.fillStyle='rgba(70,42,24,.85)';c.beginPath();c.arc(w*.66,h*.46,w*.085,0,7);c.fill();c.fillStyle='rgba(245,225,175,.95)';c.beginPath();c.arc(w*.66,h*.46,w*.04,0,7);c.fill();c.restore();c.strokeStyle='#5a3a20';c.lineWidth=7;c.stroke()});
let _wf,_wh;
function moth(){const g=new T.Group();const body=mat('#7a5a3a',{roughness:.95});
 const b=mesh(new T.SphereGeometry(1,20,16),body);b.scale.set(.15,.14,.52);g.add(b);const hd=mesh(new T.SphereGeometry(.13,16,12),body,[0,.02,-.52]);g.add(hd);
 for(const s of[-1,1]){const e=mesh(new T.SphereGeometry(.045,10,8),new T.MeshStandardMaterial({color:'#111',roughness:.2}),[s*.08,.06,-.62]);g.add(e);
  const c=new T.CatmullRomCurve3([V(s*.05,.1,-.6),V(s*.18,.3,-.85),V(s*.42,.42,-1.05),V(s*.62,.3,-1.2)]);g.add(mesh(new T.TubeGeometry(c,12,.018,5),mat('#4a3422')))}
 _wf??=wingTex(true);_wh??=wingTex(false);const wm=t=>new T.MeshStandardMaterial({map:t,transparent:true,alphaTest:.35,side:2,roughness:.9});
 const mk=(tex,sz,z,s)=>{const piv=new T.Group();piv.position.set(s*.1,.06,z);const gg=new T.PlaneGeometry(sz,sz);gg.translate(sz/2,0,0);const m=new T.Mesh(gg,wm(tex));m.rotation.x=-Math.PI/2;m.scale.x=s;piv.add(m);g.add(piv);return piv};
 const wp=[mk(_wf,1.5,-.18,1),mk(_wf,1.5,-.18,-1),mk(_wh,1.1,.3,1),mk(_wh,1.1,.3,-1)];
 g.userData.flap=(ph,amp,base=.15)=>{const a=base+amp*Math.sin(ph);wp[0].rotation.z=a;wp[1].rotation.z=-a;wp[2].rotation.z=a*.9;wp[3].rotation.z=-a*.9};g.userData.flap(0,0,0);return g}

function relay(){const g=new T.Group();const steel=mat('#aeb6bd',{metalness:.9,roughness:.3}),br=mat(BRASS,{metalness:.95,roughness:.28});
 g.add(mesh(new T.BoxGeometry(4,.3,2.6),mat('#3a2a24',{roughness:.55}),[0,0,0]));
 const co=mesh(new T.CylinderGeometry(.6,.6,1.9,36),mat(COPPER,{metalness:.8,roughness:.32}),[-.9,.95,0]);co.rotation.z=Math.PI/2;g.add(co);
 for(const x of[-1.9,.1]){const d=mesh(new T.CylinderGeometry(.72,.72,.12,36),steel,[x,.95,0]);d.rotation.z=Math.PI/2;g.add(d)}
 g.add(mesh(new T.BoxGeometry(.2,1.7,1.3),steel,[-2.05,1,0]));
 const arm=new T.Group();arm.position.set(-1.95,1.8,0);const ab=mesh(new T.BoxGeometry(3.4,.14,.9),steel,[1.7,0,0]);arm.add(ab);const tip=mesh(new T.CylinderGeometry(.2,.2,.14,20),br,[3.15,-.14,0]);arm.add(tip);g.add(arm);g.userData.arm=arm;
 g.add(mesh(new T.BoxGeometry(.6,1,.6),mat('#2a2220'),[1.2,.6,0]));const lo=mesh(new T.CylinderGeometry(.2,.2,.18,20),br,[1.2,1.19,0]);g.add(lo);
 for(const[x,z]of[[1.7,.9],[1.7,-.9],[-1.6,.9],[-1.6,-.9]]){g.add(mesh(new T.CylinderGeometry(.13,.13,.35,12),br,[x,.3,z]))}
 return g}

// wall of relay racks: cols along z, rows up y; returns group with lamp flicker api
function rack(cols,rows){const g=new T.Group();const n=cols*rows;const o=new T.Object3D();
 const panel=mesh(new T.BoxGeometry(.4,rows*1.15+.6,cols*1.1+.4),mat('#3b4a46',{roughness:.6,metalness:.4}),[-.45,rows*1.15/2,0]);g.add(panel);
 const A=new T.InstancedMesh(new T.BoxGeometry(.8,.95,.8),mat('#e9dcc0',{roughness:.5}),n),B=new T.InstancedMesh(new T.CylinderGeometry(.27,.27,.7,16),mat(COPPER,{metalness:.8,roughness:.35}),n),C=new T.InstancedMesh(new T.BoxGeometry(.16,.5,.5),mat(BRASS,{metalness:.9,roughness:.3}),n),D=new T.InstancedMesh(new T.SphereGeometry(.09,10,8),new T.MeshBasicMaterial({color:'#fff'}),n);
 for(let i=0;i<n;i++){const c=i%cols,r=i/cols|0;const x=0,y=.6+r*1.15,z=(c-(cols-1)/2)*1.1;
  o.rotation.set(0,0,0);o.position.set(x,y,z);o.updateMatrix();A.setMatrixAt(i,o.matrix);
  o.rotation.set(0,0,Math.PI/2);o.position.set(x+.42,y,z);o.updateMatrix();B.setMatrixAt(i,o.matrix);
  o.rotation.set(0,0,0);o.position.set(x+.5,y+.12,z+.18);o.updateMatrix();C.setMatrixAt(i,o.matrix);
  o.position.set(x+.42,y-.33,z);o.updateMatrix();D.setMatrixAt(i,o.matrix);D.setColorAt(i,new T.Color('#331a0a'))}
 for(const m of[A,B,C,D]){m.frustumCulled=false;g.add(m)}
 const cc=new T.Color();g.userData.lamps=(t,err=0)=>{for(let i=0;i<n;i++){const on=Math.sin(t*(2.5+rnd(i)*7)+rnd(i+9)*40)>.2;const bad=err>0&&rnd(i+3)<.35*err;D.setColorAt(i,bad?cc.set(RED).multiplyScalar(2.2):on?cc.set(AMBER).multiplyScalar(1.7):cc.set('#2b1608'))}D.instanceColor.needsUpdate=true};return g}

const fontW="italic 600 64px 'FreeSerif','Liberation Serif',serif";
function logbook(){const g=new T.Group();const cover=mesh(new T.BoxGeometry(12.6,.5,8.6),mat('#6b1f1a',{roughness:.7}),[0,0,0]);g.add(cover);
 const mkpage=(right)=>{const cv=document.createElement('canvas');cv.width=1024;cv.height=1400;const c=cv.getContext('2d');const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;
  const base=()=>{const gr=c.createLinearGradient(0,0,1024,0);gr.addColorStop(right?0:1,'#b9ab86');gr.addColorStop(right?.12:.88,'#efe3c2');gr.addColorStop(1-(right?0:1),'#eadcb6');c.fillStyle=gr;c.fillRect(0,0,1024,1400);c.strokeStyle='rgba(60,90,140,.35)';c.lineWidth=3;for(let y=170;y<1400;y+=82){c.beginPath();c.moveTo(60,y);c.lineTo(980,y);c.stroke()}c.strokeStyle='rgba(180,60,60,.5)';c.beginPath();c.moveTo(190,60);c.lineTo(190,1340);c.stroke();c.strokeStyle='rgba(50,45,40,.55)';c.lineWidth=7;c.lineCap='round';for(let r=0;r<(right?3:11);r++){const y=190+r*82*(right?1:1.0);c.beginPath();c.moveTo(220,y);let x=220;const len=200+rnd(r+(right?3:20))*560;while(x<220+len){x+=18+rnd(x+r)*20;c.lineTo(x,y+(rnd(x*3+r)-.5)*14)}c.stroke()}};
  const px=g.userData;const page=mesh(new T.PlaneGeometry(6,8.2),new T.MeshStandardMaterial({map:tx,roughness:.85}),[right?3.05:-3.05,.27,0]);page.rotation.x=-Math.PI/2;page.receiveShadow=true;g.add(page);return{c,tx,base,page}};
 const R=mkpage(true),Lf=mkpage(false);Lf.base();Lf.tx.needsUpdate=true;g.add(mesh(new T.BoxGeometry(.25,.4,8.3),mat('#4a1612'),[0,.3,0]));
 let last=-1;const txt1='Relay #70  Panel F',txt2='First actual case of bug being found.';
 g.userData.write=p=>{p=Math.round(cl(p)*60);if(p==last)return g.userData.nib;last=p;const c=R.c;R.base();c.font=fontW;c.fillStyle='#1d2b5a';c.textBaseline='alphabetic';
  const n1=Math.round(txt1.length*cl(p/14)),n2=Math.round(txt2.length*cl((p-14)/46));const y1=190+3*82+60,y2=y1+82+10;c.font="italic 600 52px 'FreeSerif','Liberation Serif',serif";
  c.fillText(txt1.slice(0,n1),215,y1);c.fillText(txt2.slice(0,n2),215,y2+30);let nx,ny;if(n2>0){nx=215+c.measureText(txt2.slice(0,n2)).width;ny=y2+30}else{nx=215+c.measureText(txt1.slice(0,n1)).width;ny=y1}
  if(p>=60){c.strokeStyle='rgba(200,40,40,.85)';c.lineWidth=5;const w=c.measureText('bug').width,x0=215+c.measureText('First actual case of ').width;c.beginPath();c.ellipse(x0+w/2,y2+10,w/2+14,34,-.04,0,7);c.stroke()}
  R.tx.needsUpdate=true;
  g.userData.nib=V(3.05+(nx/1024-.5)*6,.3,(ny/1400-.5)*8.2);return g.userData.nib};
 g.userData.write(0);g.userData.right=R.page;return g}
// where the moth is taped: right page, row 4
const MOTH_SPOT=V(3.0,.33,-8.2/2+ (190+3*82-30)/1400*8.2-.3);

function tape(){const t=mesh(new T.BoxGeometry(1.9,.03,.6),new T.MeshStandardMaterial({color:'#f3dd8a',transparent:true,opacity:.58,roughness:.25}),null,false);return t}

function pencil(){const g=new T.Group();g.add(mesh(new T.CylinderGeometry(.09,.09,3,10),mat('#e0b020',{roughness:.5}),[0,1.8,0]));g.add(mesh(new T.ConeGeometry(.09,.3,10),mat('#e8c9a0'),[0,.15,0]));g.add(mesh(new T.ConeGeometry(.03,.1,8),mat('#222'),[0,.02,0]));g.add(mesh(new T.CylinderGeometry(.095,.095,.18,10),mat('#d9645a'),[0,3.35,0]));return g}

const calTex=(a,b,sub)=>canvasTex(512,640,(c,w,h)=>{c.fillStyle='#fbf6e6';c.fillRect(0,0,w,h);c.fillStyle='#b32a22';c.fillRect(0,0,w,120);c.fillStyle='#fff';c.font='900 64px Montserrat';c.textAlign='center';c.fillText(a,w/2,84);c.fillStyle='#1d2433';c.font='900 250px Montserrat';c.fillText(b,w/2,370);c.font='800 100px Montserrat';c.fillStyle=sub=='1947'?'#b32a22':'#576074';c.fillText(sub,w/2,520)});
function calendar(days){const g=new T.Group();const wood=mat('#6a3b1f',{roughness:.6});g.add(mesh(new T.BoxGeometry(5.6,.3,.4),wood,[0,3.55,-.05]));g.add(mesh(new T.BoxGeometry(5,6.7,.14),mat('#e9dfc7'),[0,.1,-.12]));
 const pages=days.map((d,i)=>{const p=new T.Group();p.position.set(0,3.25,.0+.006*(days.length-i));const m=mesh(new T.PlaneGeometry(4.6,5.75),new T.MeshStandardMaterial({map:calTex('SEPTEMBER',''+d,d==9?'1947':'1947'),roughness:.8}));m.position.y=-2.9;p.add(m);g.add(p);return p});
 g.userData.pages=pages;return g}

function bulb(){const g=new T.Group();const gl=mesh(new T.SphereGeometry(1,32,24),new T.MeshStandardMaterial({color:'#fff3d0',transparent:true,opacity:.22,roughness:.05,metalness:0,emissive:'#ffb347',emissiveIntensity:.35}),null,false);gl.scale.set(1,1.15,1);g.add(gl);
 g.add(mesh(new T.CylinderGeometry(.42,.5,.9,20),mat('#b8a47a',{metalness:.9,roughness:.35}),[0,-1.55,0],false));
 const fil=new T.Mesh(new T.TorusGeometry(.28,.025,8,24,Math.PI*1.4),glow('#ffcf70',3));fil.position.y=-.2;g.add(fil);const sp=sprite('#ffb347',5,.5);sp.position.y=-.1;g.add(sp);g.userData.sp=sp;return g}

function table(s,y){const t=mesh(new T.BoxGeometry(26,.5,16),mat('#6a3f22',{roughness:.5,metalness:.1}),[0,y-.25,0]);s.add(t);return t}

// ================= shared hall (racks both sides, glowing end) =================
let _hall;const hall=()=>_hall??=(()=>{const s=studio({world:W,floorY:0,keyP:[3,9,6],keyI:1.0,hemi:1.2,near:20,far:70,floorC:'#5a3a46'});
 const rl=rack(30,8),rr=rack(30,8);rl.position.set(-4.2,0,-14);rr.position.set(4.2,0,-14);rr.rotation.y=Math.PI;rl.rotation.y=0;s.add(rl,rr);
 const end=new T.Mesh(new T.PlaneGeometry(14,10),new T.MeshBasicMaterial({color:new T.Color('#ffc47a').multiplyScalar(1.15),toneMapped:true,fog:false}));end.position.set(0,5,-31);s.add(end);
 const ceil=mesh(new T.BoxGeometry(9.6,.3,40),mat('#4a2e3e',{roughness:.8}),[0,9.9,-14],false);s.add(ceil);
 for(let i=0;i<8;i++){const st=new T.Mesh(new T.BoxGeometry(1.2,.1,.5),glow('#ffd9a0',1.2));st.position.set(0,9.7,-i*4.2+2);s.add(st)}
 const pl=new T.PointLight('#ffb27a',90,26);pl.position.set(0,8,0);s.add(pl);
 const m=moth();s.add(m);const dust=points(160,[8,8,36],.07,'#ffe6b8',.55);dust.position.set(0,5,-12);s.add(dust);
 const big=label('2 + 2 = 5',5.6,{k:.3,size:230,color:'#fff',bg:'#c81e3a',stroke:'#3a0510'});big.visible=false;s.add(big);
 return{s,rl,rr,m,pl,dust,big}})();

// ---- 1 HOOK: a giant moth beats its wings in front of the lens, hall glowing behind
shot(0,()=>{const H=hall(),{s,m,rl,rr,pl}=H;
 return t=>{H.big.visible=false;rl.userData.lamps(t,0);rr.userData.lamps(t+3,0);const k=pr(t,-.3,L[1][0]);m.visible=true;
  const x=lerp(.7,.4,eo(pr(t,0,2.2)))+Math.sin(t*3)*.25,y=lerp(3.5,3.9,eo(k))+Math.sin(t*5)*.15,z=lerp(-4.6,-2.4,eo(pr(t,0,1.5)))+ (t>1.5?-pr(t,1.5,L[1][0])*1.2:0);
  m.position.set(x,y,z);m.rotation.set(-.3-.15*Math.sin(t*4),lerp(.4,-.3,k),Math.sin(t*3)*.15,'YXZ');m.scale.setScalar(1.15);m.userData.flap(t*34,.62,.12);pl.position.set(0,7,z+3);
  H.dust.rotation.y=t*.05;look(cam,[lerp(1.2,-.5,k),lerp(2.8,3.4,k),lerp(2.8,.8,k)],[0,lerp(3.8,3.6,k),-8],lerp(.08,-.04,k));draw(s,cam,[.5,.5,.8],1.05)}});

// ---- 2 CALENDAR: pages flip to September 9, 1947
shot(L[1][0],()=>{const s=studio({world:W,floorY:-4,keyP:[-3,6,8],keyI:1.5,hemi:1});const wall=mesh(new T.PlaneGeometry(40,24),mat('#c79f78',{roughness:.9}),[0,2,-.8],false);s.add(wall);
 const cal=calendar([5,6,7,8,9]);cal.position.y=1;s.add(cal);const lbl=label('1947',2.5,{k:.35,size:300,color:'#fff',bg:'#b32a22',stroke:'#3a0510'});lbl.position.set(.9,-1.7,.7);s.add(lbl);const d=points(90,[10,8,6],.06,'#ffe6b8',.5);d.position.set(0,1,2);s.add(d);
 const a=L[1][0],y=wt(1,2);const pg=cal.userData.pages;
 return t=>{pg.forEach((p,i)=>{const t0=a-.05+i*.22;const u=eo(pr(t,t0,t0+.34));p.rotation.x=-u*Math.PI*.97;p.position.z=.006*(pg.length-i)+.25*Math.sin(Math.PI*u)});pg[4].rotation.x=0;pg[4].position.z=.006;pg[4].visible=true;
  pop(lbl,t,y-.05,1);const k=pr(t,a,L[1][0]+2.7);look(cam,[lerp(-3.4,1.0,eio(k)),lerp(1.4,.6,k),lerp(17,13.5,eio(k))],[0,.1,0],lerp(.1,-.02,k));draw(s,cam,[.4,.5,.8],1.05)}});

// ---- 3 HALL: Mark II, wrong answers
shot(wt(1,5)-.1,()=>{const H=hall(),{s,rl,rr,m,pl,big}=H;const wr=wt(1,9);const dv=new T.Vector3();
 return t=>{big.visible=t>=wr;const e=pr(t,wr,wr+.25);rl.userData.lamps(t,e);rr.userData.lamps(t+3,e);m.visible=false;pl.color.set(e>0?'#ff5a5a':'#ffb27a');pl.position.set(0,7,-3);
  const a=wt(1,5)-.1,k=pr(t,a,L[2][0]);
  look(cam,[lerp(-2.2,1.6,eio(k)),lerp(2.4,3.4,k),lerp(4.5,-3.4,k)],[0,3.4,-14],lerp(.12,-.05,k)+Math.sin(t*80)*.01*bump(t,wr,6));cam.updateMatrixWorld();cam.getWorldDirection(dv);big.position.copy(cam.position).addScaledVector(dv,7.5);big.position.y+=1.3+.08*Math.sin(t*6);big.quaternion.copy(cam.quaternion);pop(big,t,wr,.55);draw(s,cam,[.5,.5,.8],1.05)}});

// ---- 4 CLICKING RELAYS: a giant relay clicks, rack behind
shot(L[2][0],()=>{const s=studio({world:W,floorY:-1.7,keyP:[-4,8,6],keyI:1.6,hemi:1.1,floorC:'#5a3a46'});const r=relay();r.scale.setScalar(1);s.add(r);
 const rk=rack(9,7);rk.position.set(0,-1.7,-9);rk.rotation.y=Math.PI/2;s.add(rk);rk.scale.setScalar(1.4);rk.position.x=0;
 const lb=label('25 TONS',3.6,{k:.3,size:270,color:'#fff',bg:'#1b2a6b',stroke:'#071030'});lb.position.set(0,4.6,2.2);s.add(lb);const sp=[...Array(24)].map((_,i)=>{const q=sprite('#ffe9a0',.45,0);s.add(q);return q});const ton=wt(2,2);
 return t=>{rk.userData.lamps(t,0);const f=Math.floor(t*7),ph=(t*7)%1;const click=ph<.45?Math.sin(Math.PI*ph/.45):0;r.userData.arm.rotation.z=-.1*click;
  pop(lb,t,ton-.05,1);lb.position.y=4.6+.3*bump(t,ton,5);sp.forEach((q,i)=>{const u=ph;q.visible=click>.3&&i<6+(f%3)*6&&i>=(f%3)*6;q.position.set(3.15+(rnd(i+f)-.5)*1.4,1.7+rnd(i+f+4)*1.5*u,(rnd(i+f+9)-.5)*1.6);q.material.opacity=.9*(1-u)});
  const k=pr(t,L[2][0],L[3][0]);r.rotation.y=lerp(-.7,.1,eio(k));look(cam,[lerp(-4,3.5,eio(k)),lerp(3.4,2.1,k),lerp(9,8,k)],[0,1,0],lerp(.06,-.04,k));draw(s,cam,[.5,.5,.8],1.05)}});

// ---- 5 INSIDE ONE: the moth, trapped between the contacts
shot(L[3][0],()=>{const s=studio({world:W,floorY:-.4,keyP:[-4,7,7],keyI:1.4,hemi:1.0,floorC:'#5a3a46'});const r=relay();r.position.y=0;s.add(r);const m=moth();m.scale.setScalar(.8);m.position.set(1.2,1.4,0);m.rotation.set(0,.5,0);s.add(m);r.userData.arm.rotation.z=-.03;
 const gl=sprite('#ffcf70',3,.2);gl.position.set(2.6,1.2,1.3);s.add(gl);const d=points(70,[7,5,5],.05,'#ffe6b8',.6);d.position.set(2,1.5,0);s.add(d);const a=L[3][0],tr=wt(3,3);
 return t=>{const w=bump(t,tr+.12,3);m.userData.flap(t*40,.35*w,.05);m.position.y=1.4+.02*Math.sin(t*50)*w;gl.material.opacity=.15+.08*Math.sin(t*3);const k=pr(t,a,L[4][0]);
  look(cam,[lerp(-1.2,1.0,eio(k)),lerp(3.8,2.8,k),lerp(9,6.2,eio(k))],[lerp(.2,1.0,k),1.3,0],lerp(.1,-.05,k));draw(s,cam,[.5,.5,.8],1.05)}});

// ---- 6 TAPE IT IN: moth lands on the page, tape lays over it
shot(L[4][0],()=>{const s=studio({world:W,floorY:-.5,keyP:[-3,9,5],keyI:1.7,hemi:1.0,floorC:'#5a3a46'});s.add(mesh(new T.BoxGeometry(30,.4,20),mat('#6a3f22',{roughness:.5}),[0,-.7,0]));const lb=logbook();s.add(lb);lb.userData.write(0);
 const m=moth();m.scale.setScalar(.6);s.add(m);const tp=tape();s.add(tp);const a=L[4][0],tT=wt(4,1),in_=wt(4,4);const pen=pencil();pen.position.set(-8,.4,-3);pen.rotation.set(.3,0,-1.2);s.add(pen);
 return t=>{const k=pr(t,a-.1,tT+.05),fk=eo(k);m.position.set(MOTH_SPOT.x+lerp(-5,0,fk),lerp(5,.36,fk*fk),MOTH_SPOT.z+lerp(2,0,fk));m.rotation.set(0,lerp(.5,-.1,fk),0);const land=k>=1;m.userData.flap(t*36,land?0:.55,land?.02:.15);
  const u=eo(pr(t,tT+.1,in_+.12));tp.position.set(MOTH_SPOT.x+lerp(4,0,u),.38+.5*(1-u),MOTH_SPOT.z+.05);tp.rotation.y=-.35;tp.visible=t>tT+.08;const kk=pr(t,a,L[5][0]);
  look(cam,[lerp(-4,2.2,eio(kk)),lerp(9.5,8,kk),lerp(7.5,5.4,kk)],[MOTH_SPOT.x,0,MOTH_SPOT.z+.4],lerp(.1,-.04,kk));draw(s,cam,[.4,.5,.8],1.05)}});

// ---- 7 THE NOTE is written
shot(L[5][0],()=>{const s=studio({world:W,floorY:-.5,keyP:[-4,8,4],keyI:1.7,hemi:1.0,floorC:'#5a3a46'});s.add(mesh(new T.BoxGeometry(30,.4,20),mat('#6a3f22',{roughness:.5}),[0,-.7,0]));const lb=logbook();s.add(lb);const m=moth();m.scale.setScalar(.6);m.position.copy(MOTH_SPOT);m.userData.flap(0,0,.02);s.add(m);const tp=tape();tp.position.set(MOTH_SPOT.x,.38,MOTH_SPOT.z+.05);tp.rotation.y=-.35;s.add(tp);const pen=pencil();s.add(pen);
 const a=L[5][0],w0=wt(5,1)+.1,w1=wt(5,8)+.35;
 return t=>{const p=pr(t,w0,w1);const nib=lb.userData.write(p);pen.position.set(nib.x+.05,.3,nib.z+.0);pen.rotation.set(.0,0,-.5);pen.position.y=.3;pen.position.x=nib.x+Math.sin(t*30)*.01;const k=pr(t,a,L[6][0]);
  look(cam,[lerp(1.5,5.4,eio(k)),lerp(3.2,4.2,k),lerp(3.6,2.6,k)],[lerp(2.7,4.1,k),.3,lerp(-.6,-.3,k)],lerp(.1,-.06,k));draw(s,cam,[.4,.5,.8],1.05)}});

// ---- 8 THE WORD WAS OLD: years rewind
shot(L[6][0],()=>{const s=studio({world:W,floor:false,keyP:[2,6,6],keyI:1.4,hemi:1.2});const N=18;const sheets=[...Array(N)].map((_,i)=>{const yr=1947-Math.round(i*(69/(N-1)));const m=new T.Mesh(new T.PlaneGeometry(2.4,3.0),new T.MeshStandardMaterial({map:canvasTex(256,320,(c,w,h)=>{c.fillStyle=i%2?'#e6d3a6':'#d9c08f';c.fillRect(0,0,w,h);c.strokeStyle='rgba(60,40,20,.35)';c.lineWidth=2;for(let y=60;y<h;y+=24){c.beginPath();c.moveTo(24,y);c.lineTo(w-24,y);c.stroke()}c.fillStyle='rgba(60,30,20,.75)';c.font='900 78px Montserrat';c.textAlign='center';c.fillText(''+yr,w/2,48+0)}),side:2,roughness:.9}));s.add(m);return m});
 const cn=document.createElement('canvas');cn.width=1024;cn.height=420;const cc=cn.getContext('2d');const ctx=new T.CanvasTexture(cn);ctx.colorSpace=T.SRGBColorSpace;const cnt=new T.Mesh(new T.PlaneGeometry(6,2.46),new T.MeshBasicMaterial({map:ctx,transparent:true,fog:false,toneMapped:false,depthWrite:false,depthTest:false}));cnt.renderOrder=20;s.add(cnt);let lastY=-1;
 const st=points(260,[26,18,60],.12,'#ffe6b8',.7);s.add(st);const a=L[6][0],old=wt(6,6)-.1;
 return t=>{const u=pr(t,a,old+.5);const yr=Math.round(lerp(1947,1878,eio(u)));if(yr!=lastY){lastY=yr;cc.clearRect(0,0,1024,420);cc.fillStyle='rgba(27,17,64,.82)';cc.beginPath();cc.roundRect(10,10,1004,400,90);cc.fill();cc.fillStyle='#ffd23f';cc.font='900 300px Montserrat';cc.textAlign='center';cc.textBaseline='middle';cc.fillText(''+yr,512,218);ctx.needsUpdate=true}
  const ph=(t-a)*14;sheets.forEach((m,i)=>{const z=((i*3.2-ph)%(N*3.2)+N*3.2)%(N*3.2)-N*3.2+6;m.position.set(Math.sin(i*2.1)*2.6,Math.cos(i*1.7)*2.1+1,z);m.rotation.set(Math.sin(i)*.4+t*.5,Math.cos(i*1.3)*.5,i+t*.8)});
  st.position.z=((t*30)%60)-30;cam.position.set(0,1,6);cam.up.set(0,1,0);cam.lookAt(0,1,-10);cnt.position.set(0,2.05,1);cnt.scale.setScalar(.32*(1+.04*Math.sin(t*8)));cnt.lookAt(cam.position);draw(s,cam,[.5,.5,.8],1.05)}});

// ---- 9 EDISON 1878: bulb, desk, letter
shot(L[7][0],()=>{const s=studio({world:W,floorY:-1,keyP:[-3,7,6],keyI:.9,hemi:1.1,floorC:'#5a3a46'});table(s,0);
 const pt=new T.CanvasTexture((()=>{const cv=document.createElement('canvas');cv.width=1024;cv.height=1400;return cv})());pt.colorSpace=T.SRGBColorSpace;pt.anisotropy=8;const cv=pt.image,c=cv.getContext('2d');let lastP=-1;
 const draw0=p=>{const k=Math.round(p*30);if(k==lastP)return;lastP=k;const gr=c.createLinearGradient(0,0,0,1400);gr.addColorStop(0,'#f4ead0');gr.addColorStop(1,'#e8d9b4');c.fillStyle=gr;c.fillRect(0,0,1024,1400);c.fillStyle='#22305a';c.font="italic 600 54px 'FreeSerif','Liberation Serif',serif";c.textAlign='left';c.fillText('Menlo Park, Nov. 13, 1878',110,170);
  const lines=["…the first step is an intuition,","and comes with a burst, then","difficulties arise — this thing","gives out and then that —","'Bugs' — as such little faults and","difficulties are called — show","themselves, and months of intense","watching, study and labor are","requisite…"];lines.forEach((t,i)=>{if(i!=4&&i!=5)c.fillText(t,110,300+i*100);else c.fillText(t,110,300+i*100)});
  if(p>0){c.strokeStyle='rgba(210,40,40,.9)';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(110,300+4*100+16);c.lineTo(110+300*p,300+4*100+16+Math.sin(p*9)*4);c.stroke()};pt.needsUpdate=true};
 const paper=mesh(new T.PlaneGeometry(5.6,7.6),new T.MeshStandardMaterial({map:pt,roughness:.9}),[0,.02,1.6]);paper.rotation.set(-Math.PI/2,0,-.1);s.add(paper);
 const b=bulb();b.position.set(0,3.4,-1.8);b.scale.setScalar(1.2);s.add(b);const bl=new T.PointLight('#ffb347',60,18);bl.position.set(0,3.9,-1);s.add(bl);
 const ink=mesh(new T.CylinderGeometry(.55,.65,.8,20),mat('#1a1d2b',{roughness:.2,metalness:.3}),[-3.4,.4,1.2]);s.add(ink);const pn=pencil();pn.position.set(3.2,.4,3.4);pn.rotation.set(0,.5,Math.PI/2.15);s.add(pn);
 const yr=label('1878',3,{k:.34,size:260,color:'#fff',bg:'#1b2a6b',stroke:'#071030'});yr.position.set(.9,2.1,1.9);s.add(yr);const a=L[7][0],e0=wt(7,0),e4=wt(7,4);
 return t=>{draw0(pr(t,e0+.1,e4));b.userData.sp.material.opacity=.45+.08*Math.sin(t*9)*Math.sin(t*3.3);pop(yr,t,e4-.05,1);yr.position.y=2.1+.1*Math.sin(t*3);const k=pr(t,a,L[8][0]);
  look(cam,[lerp(3,-1.2,eio(k)),lerp(5.6,6.4,k),lerp(12.2,11.2,k)],[0,lerp(1.8,1.6,k),.6],lerp(-.05,.04,k));draw(s,cam,[.5,.5,.8],1.02)}});

// ---- 10 A JOKE?: the word circled, moth circling it
shot(L[8][0],()=>{const s=studio({world:W,floorY:-1,keyP:[-3,8,6],keyI:1.7,hemi:1.0,floorC:'#5a3a46'});table(s,0);
 const cvn=document.createElement('canvas');cvn.width=1024;cvn.height=640;const cn=cvn.getContext('2d');const tx=new T.CanvasTexture(cvn);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;let lastP=-1;
 const redraw=p=>{const k=Math.round(p*40);if(k==lastP)return;lastP=k;cn.fillStyle='#efe3c2';cn.fillRect(0,0,1024,640);cn.strokeStyle='rgba(60,90,140,.3)';cn.lineWidth=3;for(let y=90;y<640;y+=70){cn.beginPath();cn.moveTo(40,y);cn.lineTo(984,y);cn.stroke()}cn.fillStyle='#1d2b5a';cn.font="italic 600 66px 'FreeSerif','Liberation Serif',serif";cn.fillText('First actual case of',70,210);cn.fillText('bug being found.',70,310);
  if(p>0){cn.strokeStyle='rgba(210,40,40,.92)';cn.lineWidth=11;cn.lineCap='round';cn.beginPath();const cx=170,cy=292,rx=120,ry=52;const n=Math.round(60*p);for(let i=0;i<=n;i++){const a=-.6+i/60*7.2;const x=cx+Math.cos(a)*(rx+i*.25),y=cy+Math.sin(a)*(ry+i*.1);i?cn.lineTo(x,y):cn.moveTo(x,y)}cn.stroke()}tx.needsUpdate=true};
 const note=mesh(new T.PlaneGeometry(3.9,2.44),new T.MeshStandardMaterial({map:tx,roughness:.9}),[0,.02,0]);note.rotation.set(-Math.PI/2,0,.06);s.add(note);
 const m=moth();m.scale.setScalar(.36);s.add(m);const jk=label('A JOKE?',2.6,{k:.3,size:240,color:'#fff',bg:'#c81e3a',stroke:'#3a0510'});jk.position.set(-.1,1.7,-1.3);s.add(jk);const a=L[8][0],jw=wt(8,6),pw=wt(8,4);
 return t=>{redraw(pr(t,wt(8,2)-.2,pw+.5));const ph=t*2.1;m.position.set(-1.0+Math.cos(ph)*.8,1.0+Math.sin(ph*1.7)*.2,.8+Math.sin(ph)*.6);m.rotation.set(0,-ph+Math.PI/2,Math.cos(ph)*.2,'YXZ');m.userData.flap(t*30,.55,.15);
  pop(jk,t,jw-.05,1);jk.position.y=1.7+.08*Math.sin(t*4);const k=pr(t,a,L[9][0]);look(cam,[lerp(-1.0,.9,eio(k)),lerp(6.2,5.4,k),lerp(6.0,5.5,k)],[0,.4,-.1],lerp(.08,-.06,k));draw(s,cam,[.5,.5,.8],1.05)}});

// ---- 11 LECTURE: spotlight, microphone, audience, screen
shot(L[9][0],()=>{const s=studio({world:W,floorY:0,keyP:[0,12,10],keyI:.7,hemi:.8,floorC:'#4a2e3e',near:16,far:60});
 const scr=new T.Mesh(new T.PlaneGeometry(5,2.9),new T.MeshBasicMaterial({map:canvasTex(512,300,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,10,w/2,h/2,w*.6);g.addColorStop(0,'#ffe9b0');g.addColorStop(1,'#d79a52');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#2b1a14';c.font='900 40px Montserrat';c.textAlign='center';c.fillText('FIRST ACTUAL CASE OF BUG',w/2,h-26)}),toneMapped:true,fog:false}));scr.position.set(0,8.7,-7);s.add(scr);
 const mm=moth();mm.scale.setScalar(.95);mm.position.set(0,8.8,-6.9);mm.rotation.set(Math.PI/2,0,0);s.add(mm);mm.userData.flap(0,0,0);
 const lect=new T.Group();lect.add(mesh(new T.BoxGeometry(2.4,3.2,1.6),mat('#5a3a22',{roughness:.5}),[0,1.6,0]),mesh(new T.BoxGeometry(2.8,.2,2),mat('#7a4a2a'),[0,3.3,0]));const mic=new T.Group();mic.add(mesh(new T.CylinderGeometry(.04,.04,1.3,8),mat('#aaa',{metalness:.9,roughness:.3}),[0,.65,0]),mesh(new T.SphereGeometry(.22,16,12),mat('#222',{roughness:.4}),[0,1.4,0]));mic.position.set(0,3.4,.2);lect.add(mic);lect.position.set(0,0,-2);s.add(lect);
 const nm=label('GRACE HOPPER',3.0,{k:.26,size:112,color:'#fff',bg:'#1b2a6b',stroke:'#071030'});nm.position.set(0,5.9,-1.2);s.add(nm);
 const ob=mat('#1c1226',{roughness:.9});const hs=[],bs=[];const AUD=[];for(let r=0;r<5;r++)for(let c=0;c<9;c++)AUD.push([(c-4)*1.7+(r%2?.8:0),r]);
 const heads=new T.InstancedMesh(new T.SphereGeometry(.36,14,10),ob,AUD.length),bods=new T.InstancedMesh(new T.CylinderGeometry(.5,.6,1.2,12),ob,AUD.length),o=new T.Object3D();heads.frustumCulled=bods.frustumCulled=false;s.add(heads,bods);
 const sp=new T.SpotLight('#fff1cf',260,40,.5,.5,1);sp.position.set(0,13,2);sp.target.position.set(0,2,-2);s.add(sp,sp.target);const cone=sprite('#fff1cf',9,.0);const a=L[9][0],fm=wt(9,5);const hm=points(120,[8,10,6],.06,'#fff1cf',.5);hm.position.set(0,5,-2);s.add(hm);
 return t=>{AUD.forEach(([x,r],i)=>{const z=4+r*2.2,b=Math.sin(t*2+i)*.03;o.position.set(x,.65+b,z);o.scale.set(1,1,1);o.rotation.set(0,0,0);o.updateMatrix();bods.setMatrixAt(i,o.matrix);o.position.set(x,1.55+b+(r%2?0:.03),z);o.updateMatrix();heads.setMatrixAt(i,o.matrix)});heads.instanceMatrix.needsUpdate=bods.instanceMatrix.needsUpdate=true;
  pop(nm,t,wt(9,0)-.05,1);mm.rotation.z=Math.sin(t*3)*.05;mm.position.y=8.8+Math.sin(t*2)*.08;const k=pr(t,a,L[10][0]);
  look(cam,[lerp(-1.6,1.4,eio(k)),lerp(2.8,4,eio(k)),lerp(16,14,k)],[0,lerp(4.6,5.4,k),-3],lerp(.06,-.04,k));draw(s,cam,[.5,.5,.8],1.02)}});

// ---- 12 SMITHSONIAN: the page in a glass case
shot(L[10][0],()=>{const s=studio({world:W,floorY:0,keyP:[-2,10,6],keyI:.35,hemi:.45,floorC:'#3a2a3a',near:14,far:50});
 for(const x of[-7,7])for(const z of[-6,-12,-18]){s.add(mesh(new T.CylinderGeometry(.7,.8,10,20),mat('#e6dcc8',{roughness:.7}),[x,5,z]))}
 const wl=mesh(new T.PlaneGeometry(40,14),mat('#9a6b6a',{roughness:.9}),[0,7,-22],false);s.add(wl);
 const ped=mesh(new T.BoxGeometry(4.6,2.2,6.4),mat('#8d7f6c',{roughness:.6}),[0,1.1,0]);s.add(ped);const lb=logbook();lb.position.set(0,2.45,0);lb.rotation.y=Math.PI/2;lb.scale.setScalar(.4);s.add(lb);lb.userData.write(1);
 const m=moth();m.scale.setScalar(.6);m.position.copy(MOTH_SPOT);m.userData.flap(0,0,.02);lb.add(m);const tp=tape();tp.position.set(MOTH_SPOT.x,.38,MOTH_SPOT.z+.05);tp.rotation.y=-.35;lb.add(tp);
 const gl=mesh(new T.BoxGeometry(4.8,2.4,6.6),new T.MeshStandardMaterial({color:'#bfe6ff',transparent:true,opacity:.09,roughness:.05,metalness:.2,depthWrite:false}),[0,3.4,0],false);s.add(gl);
 const sp=new T.SpotLight('#ffe3b0',9,30,.5,.7,1);sp.position.set(0,12,5);sp.target.position.set(0,2.5,0);s.add(sp,sp.target);const pl=label('SMITHSONIAN',3.6,{k:.26,size:92,color:'#fff',bg:'#1b2a6b',stroke:'#071030'});pl.position.set(0,1.1,3.3);s.add(pl);
 const a=L[10][0],sm=wt(10,8);const dd=points(100,[10,8,8],.06,'#fff1cf',.4);dd.position.set(0,5,0);s.add(dd);
 return t=>{pop(pl,t,sm-.1,1);const k=pr(t,a,L[11][0]);look(cam,[lerp(-2.6,1.2,eio(k)),lerp(8.2,9.6,k),lerp(9.5,7.6,k)],[0,2.4,-.3],lerp(.06,-.04,k));draw(s,cam,[.5,.5,.8],1.02)}});

// ---- 13 FINALE: the moth flies off down the hall, loops to shot 1
shot(L[11][0],()=>{const H=hall(),{s,m,rl,rr,pl}=H;
 return t=>{H.big.visible=false;rl.userData.lamps(t,0);rr.userData.lamps(t+3,0);pl.color.set('#ffb27a');const a=L[11][0],k=pr(t,a,TOTAL-.05);m.visible=true;
  m.position.set(lerp(.3,-.3,k)+Math.sin(t*3)*.3,lerp(3.6,4.6,eo(k))+Math.sin(t*5)*.15,lerp(-2.4,-13,eo(k)));m.rotation.set(-.15,Math.PI+Math.sin(t*2)*.1,Math.sin(t*3)*.2,'YXZ');m.scale.setScalar(1.35);m.userData.flap(t*32,.6,.12);pl.position.set(0,7,m.position.z+4);
  look(cam,[lerp(-.3,.3,k),lerp(2.8,3.2,k),lerp(2.6,-.5,eio(k))],[0,lerp(3.6,4.0,k),-14],lerp(-.04,.06,k));draw(s,cam,[.5,.5,.8],1.05)}});

shots.sort((a,b)=>a.a-b.a);
window.SHOTS=shots.map(s=>s.a);
window.render3d=t=>{window.HUD=null;let i=shots.findIndex((s,k)=>t<(shots[k+1]?shots[k+1].a:1e9));const s=shots[Math.max(0,i)];s.r??=s.f();s.r(t);return i};
