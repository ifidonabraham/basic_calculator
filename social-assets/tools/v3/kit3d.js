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
