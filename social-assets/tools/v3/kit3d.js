// Binary Understanding 3D toolkit (three.js, software-rendered in Chromium). Everything is a pure function of time.
import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {ImprovedNoise} from 'three/examples/jsm/math/ImprovedNoise.js';
import {mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
export {T};
const N=new ImprovedNoise();
export const nz=(x,y,z=0)=>N.noise(x,y,z);
export const V=(x,y,z)=>new T.Vector3(x,y,z);
export const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k,pr=(t,a,b)=>cl((t-a)/(b-a)),eo=k=>1-Math.pow(1-k,3),eio=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
export const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
export const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
R.setSize(1080,1920);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.domElement.style.cssText='position:absolute;left:0;top:0';
document.body.prepend(R.domElement);
const env=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;
export const mat=(color,o={})=>new T.MeshStandardMaterial({color,roughness:.6,metalness:0,...o});
export const glow=(color,i=2,o={})=>new T.MeshBasicMaterial({color:new T.Color(color).multiplyScalar(i),toneMapped:true,...o});
export const mesh=(g,m,p,sh=true)=>{const o=new T.Mesh(g,m);if(p)o.position.set(...p);o.castShadow=o.receiveShadow=sh;return o};
export function canvasTex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;x.anisotropy=4;return x}
export const soft=canvasTex(64,64,(c)=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.4,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,64,64)});
export function sprite(color,s,o=1){const m=new T.Sprite(new T.SpriteMaterial({map:soft,color,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false}));m.scale.setScalar(s);return m}
export function points(n,box,size,color,op=.7,add=true){const p=new Float32Array(n*3);for(let i=0;i<n;i++)for(let k=0;k<3;k++)p[i*3+k]=(rnd(i*3+k+n)-.5)*box[k];const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));return new T.Points(g,new T.PointsMaterial({map:soft,color,size,transparent:true,opacity:op,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending}))}
const sandTex=canvasTex(512,512,(c,w,h)=>{const d=c.createImageData(w,h);for(let i=0;i<w*h;i++){const x=i%w,y=i/w|0;const v=170+26*nz(x/9,y/9,1)+34*nz(x/40,y/40,2)+30*(rnd(i)-.5);d.data[i*4]=v;d.data[i*4+1]=v*.95;d.data[i*4+2]=v*.84;d.data[i*4+3]=255}c.putImageData(d,0,0)});sandTex.wrapS=sandTex.wrapT=T.RepeatWrapping;
export const floorY=(x,z)=>.28*nz(x*.22,z*.22,3)+.1*nz(x*.9,z*.9,5)+.03*Math.sin(x*5+3*nz(x*.4,z*.4,8));
export function seabed(o={}){const s=new T.Scene();const col=new T.Color(o.fog||'#04304a');s.background=col;s.fog=new T.FogExp2(col,o.density||.07);s.environment=env;s.environmentIntensity=o.env??.22;
 s.add(new T.HemisphereLight(o.sky||'#4fc3e8','#0a1c26',o.hemi??1.3));
 const g=new T.PlaneGeometry(60,60,200,200);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,floorY(p.getX(i),p.getZ(i)));g.computeVertexNormals();
 const st=sandTex.clone();st.repeat.set(14,14);st.needsUpdate=true;s.add(mesh(g,mat(o.sand||'#b9ad92',{map:st,roughness:1})));
 const L=new T.SpotLight(o.beam||'#d8f6ff',o.power||260,40,.55,.7,1.6);L.position.set(...(o.lamp||[4,7,5]));L.castShadow=true;L.shadow.mapSize.set(1024,1024);L.shadow.bias=-.0006;L.target.position.set(...(o.aim||[0,0,0]));s.add(L,L.target);
 const dust=points(420,[16,8,16],.05,'#bfefff',.55);dust.position.y=3.6;s.add(dust);s.userData={L,dust};
 // rocks
 for(let i=0;i<34;i++){const a=rnd(i+50)*6.28,d=3+rnd(i+90)*12,x=Math.cos(a)*d,z=Math.sin(a)*d;const q=rock(.12+rnd(i+7)*.5,i);q.position.set(x,floorY(x,z)+.02,z);if(!o.noRocks)s.add(q)}
 return s}
export function rock(r,seed=0,color='#4d5558'){let g=new T.IcosahedronGeometry(r,9);g.deleteAttribute('uv');g.deleteAttribute('normal');g=mergeVertices(g,r*1e-3);const p=g.attributes.position,v=V(),cs=[],cc=new T.Color(),c0=new T.Color(color);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const k=1+.5*nz(v.x/r*1.1+seed*3.1,v.y/r*1.1,v.z/r*1.1)+.2*Math.abs(nz(v.x/r*2.6,v.y/r*2.6+seed,v.z/r*2.6))+.07*nz(v.x/r*8,v.y/r*8+seed,v.z/r*8);cc.copy(c0).multiplyScalar(.62+.75*cl(.5+nz(v.x/r*5+seed,v.y/r*5,v.z/r*5)));cs.push(cc.r,cc.g,cc.b);v.multiplyScalar(k);p.setXYZ(i,v.x,v.y*.8,v.z)}g.setAttribute('color',new T.Float32BufferAttribute(cs,3));g.computeVertexNormals();const o=mesh(g,mat('#ffffff',{vertexColors:true,roughness:.95}));o.userData.r=r;return o}
export function rays(s,n=7,col='#8fe8ff',h=16){const g=new T.Group(),tx=canvasTex(64,256,(c,w,hh)=>{for(let x=0;x<w;x++){const a=Math.pow(Math.sin(Math.PI*x/w),2);const G=c.createLinearGradient(0,0,0,hh);G.addColorStop(0,`rgba(255,255,255,${a})`);G.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=G;c.fillRect(x,0,1,hh)}});
 for(let i=0;i<n;i++){const m=new T.Mesh(new T.PlaneGeometry(1+rnd(i)*2.2,h),new T.MeshBasicMaterial({map:tx,color:col,transparent:true,opacity:.16,blending:T.AdditiveBlending,depthWrite:false,side:2,fog:false}));m.position.set((i-n/2)*1.5+rnd(i+3),h*.28,-3-rnd(i+8)*5);m.rotation.z=.22+rnd(i)*.12;g.add(m)}s.add(g);return g}
export const tube=(pts,r,m,seg=160,rs=18)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),seg,r,rs),m);
// jacket texture for a submarine cable
const jt=canvasTex(1024,64,(c,w,h)=>{c.fillStyle='#17191c';c.fillRect(0,0,w,h);for(let i=0;i<w;i+=16){c.strokeStyle=i%32?'#24282d':'#0d0f11';c.lineWidth=6;c.beginPath();c.moveTo(i,0);c.lineTo(i+30,h);c.stroke()}c.fillStyle='#b8901f';for(let i=0;i<w;i+=256)c.fillRect(i,0,26,h)});jt.wrapS=jt.wrapT=T.RepeatWrapping;
export const jacket=(rep=6)=>{const x=jt.clone();x.repeat.set(rep,1);x.needsUpdate=true;return mat('#ffffff',{map:x,roughness:.55})};
export function pulses(curve,n,color,size=.5){const g=new T.Group();for(let i=0;i<n;i++){const a=sprite(color,size,.95),b=sprite('#ffffff',size*.4,1);const q=new T.Group();q.add(a,b);g.add(q)}g.run=(t,sp=.4)=>g.children.forEach((q,i)=>{const u=((i/n+t*sp)%1+1)%1;q.position.copy(curve.getPointAt(u))});return g}
// message bubble
export function bubble(text,w=2.6,col='#22c55e'){const tx=canvasTex(1024,440,(c)=>{c.fillStyle=col;c.beginPath();c.roundRect(12,12,1000,330,110);c.fill();c.beginPath();c.moveTo(800,320);c.lineTo(955,428);c.lineTo(935,280);c.fill();c.fillStyle='#fff';c.font='800 150px Montserrat, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(text,512,186)});
 return new T.Mesh(new T.PlaneGeometry(w,w*.43),new T.MeshBasicMaterial({map:tx,transparent:true,fog:false,side:2,toneMapped:false}))}
export function shark(){const g=new T.Group();const L=4.4,ns=60,nr=28,pos=[],col=[],idx=[];const top=new T.Color('#3f5666'),bot=new T.Color('#b9c6ca'),cc=new T.Color();
 const rad=u=>{const nose=Math.pow(cl(u/.33),.62),tail=Math.pow(cl((1-u)/.67),1.25);return .56*nose*(u<.33?1:.09+.91*tail)};
 for(let i=0;i<=ns;i++){const u=i/ns,z=L*(.5-u),r=rad(u);for(let j=0;j<nr;j++){const a=j/nr*6.2832,x=Math.cos(a)*r*.86,y=Math.sin(a)*r*(Math.sin(a)<0?.92:1)-(u<.12?.05*(1-u/.12):0);pos.push(x,y,z);cc.copy(bot).lerp(top,cl(.5+(Math.sin(a)+.12)*5));col.push(cc.r,cc.g,cc.b)}}
 for(let i=0;i<ns;i++)for(let j=0;j<nr;j++){const a=i*nr+j,b=i*nr+(j+1)%nr,c=a+nr,d=b+nr;idx.push(a,b,c,b,d,c)}
 const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(pos,3));bg.setAttribute('color',new T.Float32BufferAttribute(col,3));bg.setIndex(idx);bg.computeVertexNormals();
 const skin=mat('#ffffff',{vertexColors:true,roughness:.42,side:2}),grey=mat('#3a4f5d',{roughness:.45,side:2});const body=mesh(bg,skin);g.add(body);
 const fin=(pts,th=.07)=>{const s=new T.Shape();s.moveTo(...pts[0]);s.quadraticCurveTo(...pts[1],...pts[2]);s.quadraticCurveTo(...pts[3],...pts[4]);s.closePath();const e=new T.ExtrudeGeometry(s,{depth:th,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:2,curveSegments:14});e.translate(0,0,-th/2);return e};
 const d=mesh(fin([[0,0],[-.45,.5],[-.82,.92],[-.62,.4],[-.8,0]]),grey);d.rotation.y=-Math.PI/2;d.position.set(0,.46,.42);d.scale.set(1,.8,1.1);d.rotation.y=Math.PI/2*-1;g.add(d);
 for(const s of[-1,1]){const p=mesh(fin([[0,0],[-.35,.8],[-.9,1.35],[-.68,.5],[-.72,0]]),grey);p.rotation.set(0,-Math.PI/2,0);const h=new T.Group();h.add(p);h.rotation.z=-s*1.95;h.position.set(s*.38,-.22,.85);g.add(h)}
 const tail=new T.Group();const t1=mesh(fin([[0,0],[-.35,.55],[-.85,1.05],[-.5,.35],[-.42,-.02]],.05),grey);t1.rotation.y=-Math.PI/2;const t2=mesh(fin([[0,0],[-.25,-.3],[-.55,-.62],[-.4,-.2],[-.4,.02]],.05),grey);t2.rotation.y=-Math.PI/2;tail.add(t1,t2);tail.position.set(0,0,-L/2+.12);g.add(tail);
 for(const s of[-1,1]){const e=mesh(new T.SphereGeometry(.05,16,12),mat('#050708',{roughness:.08}));e.position.set(s*.262,.09,1.6);g.add(e);for(let i=0;i<4;i++){const q=mesh(new T.BoxGeometry(.012,.3,.022),mat('#33444f'));q.position.set(s*(.475+.004*i),-.03,1.08-i*.09);q.rotation.x=.2;g.add(q)}}
 // mouth
 const mouth=new T.Group();const cav=mesh(new T.SphereGeometry(.27,24,16),mat('#4a0f14',{roughness:.5}));cav.scale.set(1,.42,1.05);mouth.add(cav);const jaw=mesh(new T.SphereGeometry(.31,24,12,0,6.3,Math.PI/2,Math.PI/2),mat('#dfe8ea',{roughness:.5}));jaw.scale.set(1,.5,1.1);const jg=new T.Group();jg.add(jaw);jaw.position.z=.22;jg.position.z=-.22;
 const tooth=new T.ConeGeometry(.03,.1,5),tm=mat('#ffffff',{roughness:.3});for(let i=0;i<13;i++){const a=(i/12-.5)*2.5;const up=mesh(tooth,tm);up.rotation.x=Math.PI;up.position.set(Math.sin(a)*.25,-.0,Math.cos(a)*.26);mouth.add(up);const dn=mesh(tooth,tm);dn.position.set(Math.sin(a)*.27,.04,Math.cos(a)*.29+.22);jg.add(dn)}
 mouth.add(jg);mouth.position.set(0,-.27,1.62);mouth.rotation.x=.12;g.add(mouth);
 const base=Float32Array.from(pos);g.userData.swim=(t,open=0,amp=1)=>{const p=bg.attributes.position;const b=z=>Math.sin(t*5+z*1.1)*.16*amp*Math.pow(cl((1.2-z)/3.4),1.6);for(let i=0;i<p.count;i++){const z=base[i*3+2];p.setX(i,base[i*3]+b(z))}p.needsUpdate=true;tail.position.x=b(-L/2+.12);tail.rotation.y=Math.cos(t*5-2.2)*.38*amp;jg.rotation.x=open*.75;cav.scale.y=.3+open*.5;mouth.position.y=-.25-open*.05};
 return g}
const comp={};
export function draw(s,cam,b=[.55,.5,.75],exp=1){R.toneMappingExposure=exp;if(!comp.c){comp.c=new EffectComposer(R);comp.r=new RenderPass(s,cam);comp.b=new UnrealBloomPass(new T.Vector2(540,960),...b);comp.c.addPass(comp.r);comp.c.addPass(comp.b);comp.c.addPass(new OutputPass())}comp.r.scene=s;comp.r.camera=cam;[comp.b.strength,comp.b.radius]=b;comp.b.threshold=b[3]??1.02;comp.c.render()}
export const camera=(f=42)=>new T.PerspectiveCamera(f,9/16,.03,300);
export function look(cam,p,a,roll=0){cam.position.set(...p);cam.up.set(Math.sin(roll),Math.cos(roll),0);cam.lookAt(...a)}
export const lv=(a,b,k)=>a.map((x,i)=>lerp(x,b[i],k));

// ===== v3 additions (deleted-photo story): studio stage, photo, bin, phone, hard drive, cabinet, flash chip, SD card, keycap =====
export const ENV=env;
export const cam3=(f=42,off=150)=>{const c=camera(f);c.setViewOffset(1080,1920,0,off,1080,1920);return c}; // shifts the subject above the caption zone
// Lit backdrops, so a shot is never an object floating in a black void: studio({world:'dusk'}). [sky top, sky middle, horizon (also the fog), floor, grid]
export const WORLDS={dusk:['#16225c','#8f3f78','#e07f4e','#4a2a45','#ffb27a'],day:['#1f6cc0','#5fa9de','#a9cfe2','#5f8296','#ffffff'],teal:['#063a4d','#0f7f8c','#4fb8aa','#124a52','#8ff0e0'],violet:['#1d0c50','#5a2bb0','#b562d0','#321a63','#d3a0ff'],warm:['#5a1c0e','#c4581f','#e8a855','#6a3118','#ffdca8'],mint:['#0a4a3b','#2a9a77','#93cfa6','#226a53','#eafff2']};
const _bd={};export const backdrop=k=>_bd[k]??=canvasTex(16,1024,(c,w,h)=>{const[a,b,d]=WORLDS[k];const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.3,a);g.addColorStop(.42,b);g.addColorStop(.5,d);g.addColorStop(1,d);c.fillStyle=g;c.fillRect(0,0,w,h)}); // wraps a sky dome: .5 = horizon
export function studio(o={}){const W=WORLDS[o.world];if(W)o={bg:W[2],sky:W[1],floorC:W[3],grid:W[4],hemi:.9,env:.3,keyI:1.7,...o};const s=new T.Scene();const bg=new T.Color(o.bg||'#05070f');s.background=bg;s.fog=W?new T.Fog(bg,o.near??12,o.far??42):new T.FogExp2(bg,o.fog??.03);if(W){const d=new T.Mesh(new T.SphereGeometry(140,32,64),new T.MeshBasicMaterial({map:backdrop(o.world),side:1,fog:false,depthWrite:false}));d.renderOrder=-9;s.add(d)}s.environment=env;s.environmentIntensity=o.env??.35;
 s.add(new T.HemisphereLight(o.sky||'#8fb4ff','#10131c',o.hemi??.8));const k=new T.DirectionalLight(o.key||'#fff2dc',o.keyI??2.2);k.position.set(...(o.keyP||[4,7,5]));k.castShadow=true;k.shadow.mapSize.set(1024,1024);const sc=k.shadow.camera;sc.left=sc.bottom=-12;sc.right=sc.top=12;sc.far=40;k.shadow.bias=-.0005;s.add(k);
 if(o.floor!==false){const f=mesh(new T.PlaneGeometry(90,90),mat(o.floorC||'#0b0f1a',{roughness:.4,metalness:.55}));f.rotation.x=-Math.PI/2;f.position.y=o.floorY??0;s.add(f);const gr=new T.GridHelper(90,90,o.grid||'#1c3a6a','#0f1c36');gr.position.y=(o.floorY??0)+.01;gr.material.transparent=true;gr.material.opacity=.45;s.add(gr)}return s}
export function rrShape(w,h,r){const s=new T.Shape(),x=w/2,y=h/2;s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.quadraticCurveTo(x,-y,x,-y+r);s.lineTo(x,y-r);s.quadraticCurveTo(x,y,x-r,y);s.lineTo(-x+r,y);s.quadraticCurveTo(-x,y,-x,y-r);s.lineTo(-x,-y+r);s.quadraticCurveTo(-x,-y,-x+r,-y);return s}
const _pt={};
export function photoTex(seed=0){return _pt[seed]??=canvasTex(512,512,(c,w,h)=>{const pal=[['#2f6bdc','#ff9a5c','#ffe3a0'],['#5b3fb8','#ff6f91','#ffd0a0'],['#1d7fd1','#ffc16b','#fff0c0']][seed%3];
 const g=c.createLinearGradient(0,0,0,h*.62);g.addColorStop(0,pal[0]);g.addColorStop(.75,pal[1]);g.addColorStop(1,pal[2]);c.fillStyle=g;c.fillRect(0,0,w,h);
 const sx=w*(.55+.08*(seed%3)),sy=h*.52,sg=c.createRadialGradient(sx,sy,0,sx,sy,h*.3);sg.addColorStop(0,'rgba(255,250,220,.95)');sg.addColorStop(.25,'rgba(255,230,160,.5)');sg.addColorStop(1,'rgba(255,200,120,0)');c.fillStyle=sg;c.fillRect(0,0,w,h);c.fillStyle='#fffbe6';c.beginPath();c.arc(sx,sy,h*.055,0,7);c.fill();
 c.fillStyle='#35508c';c.beginPath();c.moveTo(0,h*.64);for(let x=0;x<=w;x+=8)c.lineTo(x,h*(.57+.05*Math.sin(x/70+seed)+.03*Math.sin(x/21)));c.lineTo(w,h*.64);c.fill();
 const wg=c.createLinearGradient(0,h*.62,0,h);wg.addColorStop(0,pal[1]);wg.addColorStop(1,'#0f3b66');c.fillStyle=wg;c.fillRect(0,h*.62,w,h*.38);
 c.fillStyle='rgba(255,240,200,.55)';for(let i=0;i<14;i++){const y=h*(.63+.33*i/14),ww=h*(.05+.12*i/14)*(1-Math.abs(Math.sin(i*3.1))*.4);c.fillRect(sx-ww/2,y,ww,3+i*.4)}
 c.strokeStyle='#08201c';c.lineWidth=11;c.lineCap='round';c.beginPath();c.moveTo(w*.14,h*.95);c.quadraticCurveTo(w*.21,h*.62,w*.17,h*.38);c.stroke();c.lineWidth=7;for(let i=0;i<7;i++){const a=-2.6+i*.55;c.beginPath();c.moveTo(w*.17,h*.38);c.quadraticCurveTo(w*.17+Math.cos(a)*70,h*.38+Math.sin(a)*60-30,w*.17+Math.cos(a)*130,h*.38+Math.sin(a)*100+20);c.stroke()}})}
export function photo(seed=0,o={}){const g=new T.Group();const fm=mat('#f4f1ea',{roughness:.5,transparent:true});const fr=mesh(new T.BoxGeometry(1.8,2.15,.06),fm);const im=new T.Mesh(new T.PlaneGeometry(1.52,1.52),new T.MeshBasicMaterial({map:photoTex(seed),color:'#e6e6e6',transparent:true}));im.position.set(0,.2,.032);
 const halo=sprite(o.halo||'#ff8fb8',5,0);halo.position.z=-.15;g.add(fr,im,halo);g.userData={im,halo,fm};g.userData.fade=a=>{fm.opacity=a;im.material.opacity=a};return g}
export function label(text,w=3,o={}){const k=o.k||.3;const tx=canvasTex(1024,Math.round(1024*k),(c,W,H)=>{c.font=`900 ${o.size||H*.62}px Montserrat, sans-serif`;c.textAlign='center';c.textBaseline='middle';if(o.bg){c.fillStyle=o.bg;c.beginPath();c.roundRect(8,8,W-16,H-16,H*.2);c.fill()}if(o.stroke){c.strokeStyle=o.stroke;c.lineWidth=H*.09;c.lineJoin='round';c.strokeText(text,W/2,H/2+H*.03)}c.fillStyle=o.color||'#fff';c.fillText(text,W/2,H/2+H*.03)});
 return new T.Mesh(new T.PlaneGeometry(w,w*k),new T.MeshBasicMaterial({map:tx,transparent:true,side:2,fog:false,toneMapped:false,depthWrite:false}))}
export function bin(){const g=new T.Group();const rt=canvasTex(256,64,(c,w,h)=>{c.fillStyle='#8d97a3';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){c.fillStyle='#3d444d';c.fillRect(x,0,5,h);c.fillStyle='#d0d8e2';c.fillRect(x+5,0,3,h)}});
 const pts=[[0,0],[1,0],[1.1,.1],[1.45,2.7],[1.55,2.8],[1.47,2.8],[1.4,2.65],[1.0,.2],[0,.2]].map(([x,y])=>new T.Vector2(x,y));
 g.add(mesh(new T.LatheGeometry(pts,48),mat('#fff',{map:rt,metalness:.75,roughness:.42,side:2})));
 const rim=mesh(new T.TorusGeometry(1.5,.07,10,48),mat('#c5ccd5',{metalness:.9,roughness:.25}));rim.rotation.x=Math.PI/2;rim.position.y=2.8;g.add(rim);
 const lid=new T.Group();lid.position.set(0,2.86,-1.55);const d=mesh(new T.CylinderGeometry(1.62,1.62,.12,48),mat('#4a525c',{metalness:.15,roughness:.8}));d.position.z=1.55;const hd=mesh(new T.TorusGeometry(.32,.07,10,24),mat('#c5ccd5',{metalness:.9,roughness:.25}));hd.rotation.x=Math.PI/2;hd.position.set(0,.16,1.55);lid.add(d,hd);g.add(lid);g.userData.lid=lid;return g}
export function phone(){const g=new T.Group();const W=1.5,H=3.1;const geo=new T.ExtrudeGeometry(rrShape(W,H,.24),{depth:.16,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:3,curveSegments:12});geo.translate(0,0,-.08);g.add(mesh(geo,mat('#2b2f38',{metalness:.9,roughness:.28})));
 const cv=document.createElement('canvas');cv.width=512;cv.height=1056;const cx=cv.getContext('2d');const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;
 const sw=W-.14,sh=H-.14,sg=new T.ShapeGeometry(rrShape(sw,sh,.17),10);const p=sg.attributes.position,uv=sg.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/sw+.5,p.getY(i)/sh+.5);
 const scr=new T.Mesh(sg,new T.MeshBasicMaterial({map:tx,toneMapped:false}));scr.position.z=.113;g.add(scr);g.userData.screen=f=>{f(cx,512,1056);tx.needsUpdate=true};return g}
export function hdd(){const g=new T.Group();const sil=mat('#aab3bd',{metalness:.9,roughness:.32});g.add(mesh(new T.BoxGeometry(4.2,.3,3.6),sil));
 for(const[x,z,w,d]of[[0,-1.75,4.2,.2],[0,1.75,4.2,.2],[-2,0,.2,3.3],[2,0,.2,3.3]])g.add(mesh(new T.BoxGeometry(w,.35,d),sil,[x,.3,z]));g.add(mesh(new T.BoxGeometry(3.8,.02,3.3),mat('#171c24',{metalness:.7,roughness:.5}),[0,.16,0]));
 const R=1.45,TH=.62,PH=0;const tex=canvasTex(1024,1024,(c,W,H)=>{const cx=W/2,cy=H/2,RR=W/2;const gg=c.createRadialGradient(cx,cy,0,cx,cy,RR);gg.addColorStop(0,'#59606c');gg.addColorStop(.5,'#2c313b');gg.addColorStop(1,'#3d4350');c.fillStyle=gg;c.fillRect(0,0,W,H);
  const P=(rho,th)=>[cx+rho*RR*Math.cos(th),cy-rho*RR*Math.sin(th)];const wedge=(r0,r1,a0,a1,col)=>{c.fillStyle=col;c.beginPath();let q=P(r0,a0);c.moveTo(...q);for(let i=0;i<=8;i++){q=P(r1,a0+(a1-a0)*i/8);c.lineTo(...q)}for(let i=8;i>=0;i--){q=P(r0,a0+(a1-a0)*i/8);c.lineTo(...q)}c.closePath();c.fill()};
  for(let k=0;k<44;k++){const r0=.3+k*.0155;for(let j=0;j<6;j++){const a=rnd(k*7+j)*6.28,l=.15+rnd(k*3+j+50)*.9;if(rnd(k+j*13)>.35)wedge(r0,r0+.011,a,a+l,['#2e6fb8','#5b4fd1','#2fb5c9','#3c7fe0'][(k+j)%4])}}
  wedge(TH-.07,TH+.07,-.55,-.15,'#ff3d8f');c.fillStyle='#0d0f14';c.beginPath();c.arc(cx,cy,RR*.2,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=3;c.beginPath();c.arc(cx,cy,RR*.98,0,7);c.stroke()});
 const pl=new T.Group();pl.position.set(-.25,.4,0);const dm=mat('#fff',{map:tex,metalness:.55,roughness:.3});const side=mat('#9aa3ad',{metalness:.9,roughness:.3});const disk=mesh(new T.CylinderGeometry(R,R,.07,96),[side,dm,side]);pl.add(disk);
 const hub=mesh(new T.CylinderGeometry(.3,.3,.14,32),mat('#cfd6de',{metalness:.95,roughness:.2}));pl.add(hub);const mk=sprite('#ff5fa8',1.1,.95);const th=-.35;mk.position.set(Math.sin(th)*TH*R*0+TH*R*Math.sin(th),.12,TH*R*Math.cos(th));pl.add(mk);g.add(pl);
 const ar=new T.Group();ar.position.set(1.6,.42,1.3);const a1=mesh(new T.BoxGeometry(.16,.05,2.6),mat('#d7dde4',{metalness:.9,roughness:.25}),[0,0,1.3]);const a2=mesh(new T.BoxGeometry(.5,.14,.6),mat('#3a4049',{metalness:.7}),[0,0,-.25]);const a3=mesh(new T.BoxGeometry(.1,.05,.35),mat('#b99a4a',{metalness:.9,roughness:.3}),[0,-.02,2.7]);ar.add(a1,a2,a3);g.add(ar);
 g.userData={pl,ar,mk,R,TH};g.userData.run=t=>{pl.rotation.y=t*1.1;ar.rotation.y=Math.atan2(-1.85,-1.3)+.06*Math.sin(t*2.3)};return g}
export function cabinet(cols=5,rows=8){const g=new T.Group();const wood=canvasTex(256,256,(c,w,h)=>{c.fillStyle='#7a4a24';c.fillRect(0,0,w,h);for(let i=0;i<60;i++){c.strokeStyle=`rgba(${40+rnd(i)*40|0},${20+rnd(i)*20|0},8,${.15+rnd(i+3)*.25})`;c.lineWidth=1+rnd(i+9)*2;c.beginPath();const y=rnd(i+1)*h;c.moveTo(0,y);c.bezierCurveTo(w*.3,y+rnd(i+5)*10-5,w*.6,y+rnd(i+7)*10-5,w,y+rnd(i+11)*8-4);c.stroke()}});
 const wm=mat('#fff',{map:wood,roughness:.5}),brass=mat('#d5a642',{metalness:.95,roughness:.28}),dw=1.1,dh=.62,dd=1.8;g.add(mesh(new T.BoxGeometry(cols*dw+.3,rows*dh+.3,.2),mat('#120a05',{roughness:.9}),[0,0,-.12]));
 const names=['A–C','D–F','G–I','J–L','M–O','P–R','S–U','V–Z'];const lab=canvasTex(128,64,(c,w,h)=>{c.fillStyle='#f3ead2';c.fillRect(0,0,w,h);c.fillStyle='#3a2a14';c.fillRect(6,h/2-2,w-12,4);c.fillRect(6,h/2+12,w-40,3)});
 const dr={};for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const d=new T.Group();d.position.set((c-(cols-1)/2)*dw,(r-(rows-1)/2)*dh,0);d.add(mesh(new T.BoxGeometry(dw-.04,dh-.04,.1),wm,[0,0,.05]));const pl=mesh(new T.BoxGeometry(.52,.2,.03),brass,[0,.1,.12]);const ca=new T.Mesh(new T.PlaneGeometry(.4,.13),new T.MeshStandardMaterial({map:lab,roughness:.8}));ca.position.set(0,.1,.136);const kn=mesh(new T.SphereGeometry(.07,14,10),brass,[0,-.12,.14]);d.add(pl,ca,kn);g.add(d);dr[r+','+c]=d}
 g.userData.dr=dr;return g}
export function chip(){const g=new T.Group();g.add(mesh(new T.BoxGeometry(5,.35,5),mat('#101319',{roughness:.35,metalness:.5})));const gold=mat('#d5a642',{metalness:.95,roughness:.28});const pins=new T.InstancedMesh(new T.BoxGeometry(.3,.06,.14),gold,56),o=new T.Object3D();let n=0;for(let s=0;s<4;s++)for(let i=0;i<14;i++){const u=(i-6.5)*.34;o.rotation.set(0,s*Math.PI/2,0);const x=s%2==0?u:(s==1?-2.65:2.65),z=s%2==0?(s==0?2.65:-2.65):u;o.position.set(x,-.05,z);if(s%2==0){o.rotation.y=Math.PI/2}else o.rotation.y=0;o.updateMatrix();pins.setMatrixAt(n++,o.matrix)}g.add(pins);
 g.add(mesh(new T.BoxGeometry(3.7,.06,3.7),mat('#0a1a33',{metalness:.8,roughness:.25}),[0,.2,0]));const cells=new T.InstancedMesh(new T.BoxGeometry(.27,.1,.27),new T.MeshBasicMaterial({color:'#fff',toneMapped:true}),100);const c0=new T.Color();for(let i=0;i<100;i++){o.rotation.set(0,0,0);o.position.set(((i%10)-4.5)*.355,.29,((i/10|0)-4.5)*.355);o.updateMatrix();cells.setMatrixAt(i,o.matrix);cells.setColorAt(i,c0.set('#2aa8ff'))}g.add(cells);g.userData.cells=cells;return g}
export function sdcard(){const g=new T.Group();const s=new T.Shape();s.moveTo(-.8,-1.1);s.lineTo(.8,-1.1);s.lineTo(.8,.7);s.lineTo(.4,1.1);s.lineTo(-.8,1.1);s.closePath();const geo=new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:true,bevelSize:.025,bevelThickness:.02,bevelSegments:2});geo.translate(0,0,-.035);g.add(mesh(geo,mat('#15181d',{roughness:.45,metalness:.3})));
 const lb=new T.Mesh(new T.PlaneGeometry(1.3,1.0),new T.MeshStandardMaterial({map:canvasTex(256,200,(c,w,h)=>{const q=c.createLinearGradient(0,0,w,h);q.addColorStop(0,'#2a5fff');q.addColorStop(1,'#6a3bff');c.fillStyle=q;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='900 110px Montserrat, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('SD',w/2,h/2+6)}),roughness:.4}));lb.position.set(0,.18,.07);g.add(lb);
 const gold=mat('#d5a642',{metalness:.95,roughness:.28});for(let i=0;i<8;i++)g.add(mesh(new T.BoxGeometry(.1,.4,.02),gold,[-.56+i*.16,-.82,.065]));return g}
export function keycap(txt='DELETE'){const g=new T.Group();g.add(mesh(new T.BoxGeometry(3.9,.25,3.9),mat('#10131a',{roughness:.5,metalness:.4}),[0,-.13,0]));const cap=new T.Group();const geo=new T.ExtrudeGeometry(rrShape(2.7,2.7,.35),{depth:.8,bevelEnabled:true,bevelSize:.1,bevelThickness:.1,bevelSegments:4,curveSegments:10});geo.rotateX(-Math.PI/2);cap.add(mesh(geo,mat('#2a303b',{roughness:.38,metalness:.35})));
 const lg=label(txt,2.1,{k:.4,color:'#e9eef7'});lg.rotation.x=-Math.PI/2;lg.position.y=.93;cap.add(lg);cap.position.y=.45;g.add(cap);g.userData.cap=cap;return g}

// ===== v3 additions (QR story): real QR matrix (qrcode-generator), 3D per-cell QR, flat QR drawing, toolbox, retro CRT =====
import qrcodeGen from 'qrcode-generator';
const _qm={};
export const qrMatrix=(text='binary understanding')=>_qm[text]??=(()=>{const q=qrcodeGen(0,'H');q.addData(text);q.make();return{N:q.getModuleCount(),d:(r,c)=>q.isDark(r,c)}})();
export function qrDraw(c,x,y,s,o={}){const{N,d}=qrMatrix(o.text),q=o.quiet??2,m=s/(N+2*q);c.fillStyle=o.bg||'#f6f7f9';c.fillRect(x,y,s,s);c.fillStyle=o.fg||'#10131c';for(let r=0;r<N;r++)for(let k=0;k<N;k++)if(d(r,k))c.fillRect(x+(k+q)*m,y+(r+q)*m,m+.6,m+.6)}
// every module is its own box: g.userData.set(cell=>({p:[x,y,z],r:[rx,ry,rz],s:scale,col:Color,wcol:Color})) restyles all cells for the frame. Faces +z, unit cells, M=N+4 cells wide
export function qrCode(o={}){const{N,d}=qrMatrix(o.text),M=N+4,g=new T.Group(),cells=[];let bi=0;
 for(let r=0;r<M;r++)for(let c=0;c<M;c++){const rr=r-2,cc=c-2,dark=rr>=0&&cc>=0&&rr<N&&cc<N&&d(rr,cc);cells.push({r,c,dark,x:c-(M-1)/2,y:-(r-(M-1)/2),k:cells.length,rn:rnd(r*91+c+7),rn2:rnd(r*37+c*5+3),bi:dark?bi++:-1,u:r/M,v:c/M})}
 const W=new T.InstancedMesh(new T.BoxGeometry(1,1,.3),mat('#ffffff',{roughness:.55}),cells.length),B=new T.InstancedMesh(new T.BoxGeometry(.93,.93,.45),mat('#ffffff',{roughness:.4}),bi);
 W.castShadow=W.receiveShadow=B.castShadow=B.receiveShadow=true;W.frustumCulled=B.frustumCulled=false;
 const base=new T.Color('#10131c'),wb=new T.Color('#f6f7f9'),lb=new T.Matrix4().makeTranslation(0,0,.37),oo=new T.Object3D(),mm=new T.Matrix4();g.add(W,B);
 g.userData={M,N,cells,set(f){for(const c of cells){const s=f(c)||{},p=s.p||[0,0,0],r=s.r||[0,0,0];oo.position.set(c.x+p[0],c.y+p[1],p[2]);oo.rotation.set(r[0],r[1],r[2]);oo.scale.setScalar(Math.max(1e-4,s.s??1));oo.updateMatrix();W.setMatrixAt(c.k,oo.matrix);W.setColorAt(c.k,s.wcol||wb);if(c.dark){B.setMatrixAt(c.bi,mm.multiplyMatrices(oo.matrix,lb));B.setColorAt(c.bi,s.col||base)}}
  W.instanceMatrix.needsUpdate=B.instanceMatrix.needsUpdate=true;W.instanceColor.needsUpdate=B.instanceColor.needsUpdate=true}};g.userData.set(()=>null);return g}
export function toolbox(){const g=new T.Group();const red=mat('#d8362b',{metalness:.35,roughness:.4}),dk=mat('#23272f',{roughness:.7,metalness:.3}),steel=mat('#cfd6de',{metalness:.9,roughness:.25}),gold=mat('#d5a642',{metalness:.95,roughness:.28}),yel=mat('#ffc928',{roughness:.45});
 g.add(mesh(new T.BoxGeometry(3.4,1.1,1.7),red,[0,.55,0]));g.add(mesh(new T.BoxGeometry(3.1,.04,1.4),dk,[0,1.11,0]));for(const x of[-1.45,1.45])g.add(mesh(new T.BoxGeometry(.28,.5,.06),gold,[x,.55,.86]));
 const tools=new T.Group();const wr=new T.Group();wr.add(mesh(new T.CylinderGeometry(.08,.08,1.7,12),steel,[0,.85,0]));wr.add(mesh(new T.TorusGeometry(.26,.1,10,20),steel,[0,1.78,0]));wr.position.set(-1.0,1.05,.1);wr.rotation.z=.22;
 const ha=new T.Group();ha.add(mesh(new T.CylinderGeometry(.09,.09,1.6,12),mat('#8a5a2b',{roughness:.7}),[0,.8,0]));ha.add(mesh(new T.BoxGeometry(.8,.34,.34),dk,[0,1.65,0]));ha.position.set(0,1.05,-.25);ha.rotation.z=-.12;
 const sd=new T.Group();sd.add(mesh(new T.CylinderGeometry(.14,.14,.7,14),yel,[0,.35,0]));sd.add(mesh(new T.CylinderGeometry(.04,.04,1.0,8),steel,[0,1.05,0]));sd.position.set(.95,1.05,.2);sd.rotation.z=.3;
 tools.add(wr,ha,sd);g.add(tools);const lid=new T.Group();lid.position.set(0,1.1,-.85);lid.add(mesh(new T.BoxGeometry(3.4,.12,1.7),red,[0,.06,.85]));const hd=mesh(new T.TorusGeometry(.5,.07,8,20,Math.PI),steel,[0,.2,.85]);hd.rotation.set(0,0,0);lid.add(hd);g.add(lid);
 g.userData={lid,tools,open:a=>{lid.rotation.x=-a*1.95}};return g}
export function crt(){const g=new T.Group();const beige=mat('#d9d0b8',{roughness:.6}),dk=mat('#1a1d22',{roughness:.5});g.add(mesh(new T.BoxGeometry(3.3,2.9,2.0),beige,[0,0,0]));g.add(mesh(new T.BoxGeometry(2.4,2.2,1.6),beige,[0,-.1,-1.7]));g.add(mesh(new T.BoxGeometry(2.7,2.2,.12),dk,[0,.1,1.02]));g.add(mesh(new T.BoxGeometry(1.2,.12,1.2),beige,[0,-1.5,0]));
 g.add(mesh(new T.BoxGeometry(.9,.1,.06),dk,[.6,-1.2,1.02]));const cv=document.createElement('canvas');cv.width=512;cv.height=420;const cx=cv.getContext('2d');const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;
 const sc=new T.Mesh(new T.PlaneGeometry(2.4,1.97),new T.MeshBasicMaterial({map:tx,toneMapped:false}));sc.position.set(0,.1,1.09);g.add(sc);const led=sprite('#7dff9a',.5,.9);led.position.set(-.9,-1.2,1.1);g.add(led);
 g.userData.screen=f=>{f(cx,512,420);tx.needsUpdate=true};return g}
