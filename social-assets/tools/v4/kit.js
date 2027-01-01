// v4 film kit: accumulated sub-frames (motion blur + depth of field + soft shadows + anti-aliasing), skin shading, projected light, film grade.
import * as T from 'three';
import {EXRLoader} from 'three/examples/jsm/loaders/EXRLoader.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {FullScreenQuad} from 'three/examples/jsm/postprocessing/Pass.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export {T,RoundedBoxGeometry};
export const V=(x,y,z)=>new T.Vector3(x,y,z),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k,pr=(t,a,b)=>cl((t-a)/(b-a)),
 eo=k=>1-Math.pow(1-k,3),ei=k=>k*k*k,eio=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,ss=k=>k*k*(3-2*k),rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
export const wt=(l,i,e=0)=>WORDS.filter(w=>w[3]==l)[i][1+e];
const qp=new URLSearchParams(location.search),ANI=+(qp.get('a')||8),LITE=qp.get('lite');const W=1080,H=1920,Q=+(new URLSearchParams(location.search).get('q')||.75),w3=Math.round(W*Q),h3=Math.round(H*Q); // 3D is drawn at Q size, titles stay full size

export const R=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
R.setPixelRatio(1);R.setSize(W,H);R.toneMapping=T.NoToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;document.body.appendChild(R.domElement);
R.domElement.style.cssText='position:absolute;left:0;top:0';
// ---------- environments ----------
const pm=new T.PMREMGenerator(R),envs={};
export async function env(name,data){const t=await new EXRLoader().loadAsync(data);t.mapping=T.EquirectangularReflectionMapping;envs[name]=pm.fromEquirectangular(t).texture}
export function world(name,o={}){const s=new T.Scene();s.environment=envs[name];s.environmentIntensity=o.env??.5;if(o.color)s.background=new T.Color(o.color);else{s.background=envs[name];s.backgroundBlurriness=o.blur??.35;s.backgroundIntensity=o.bg??.4}
 if(o.rot!=null){s.backgroundRotation.y=o.rot;s.environmentRotation.y=o.rot}return s}
// ---------- materials ----------
export const mat=(color,o={})=>{if(LITE){const{clearcoat,clearcoatRoughness,sheen,sheenColor,sheenRoughness,...r}=o;return new T.MeshStandardMaterial({color,roughness:.5,...r})}return new T.MeshPhysicalMaterial({color,roughness:.5,...o})};
export const glow=(color,i=1,o={})=>new T.MeshBasicMaterial({color:new T.Color(color).multiplyScalar(i),...o});
export const mesh=(g,m,p,sh=true)=>{const o=new T.Mesh(g,m);if(p)o.position.set(...p);o.castShadow=o.receiveShadow=sh;return o};
export function canvasTex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;x.anisotropy=ANI;x.draw=g=>{g(c.getContext('2d'),w,h);x.needsUpdate=true};if(f)x.draw(f);return x}
const soft=canvasTex(128,128,c=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.25,'rgba(255,255,255,.45)');g.addColorStop(.6,'rgba(255,255,255,.08)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,128,128)});
export const flare=(color,s,o=1)=>{const m=new T.Sprite(new T.SpriteMaterial({map:soft,color,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false}));m.scale.setScalar(s);return m};
// ---------- people ----------
const b64=(s,A=Float32Array)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new A(u.buffer)};
const tl=new T.TextureLoader(),texs={};
const load=async(u,srgb=true)=>{const k=u.length+u.slice(-60)+srgb;if(texs[k])return texs[k];const t=await tl.loadAsync(u);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=ANI;return texs[k]=t};
function bend(m,U){const prev=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{prev?.call(m,s,r);Object.assign(s.uniforms,U);
 s.vertexShader='uniform mat3 uHead;uniform vec3 uPiv;uniform vec2 uBend;\n'+s.vertexShader.replace('#include <defaultnormal_vertex>','{float w=smoothstep(uBend.x,uBend.y,position.y);objectNormal=normalize(mix(objectNormal,uHead*objectNormal,w));}\n#include <defaultnormal_vertex>')
 .replace('#include <project_vertex>','{float w=smoothstep(uBend.x,uBend.y,position.y);transformed=mix(transformed,uHead*(transformed-uPiv)+uPiv,w);}\n#include <project_vertex>')}}
function skinLight(m,U){m.onBeforeCompile=s=>{s.uniforms.uSss=U.uSss; // light bleeds red past the shadow edge, as in real skin
 s.fragmentShader='uniform vec3 uSss;\n'+s.fragmentShader.replace('#include <lights_physical_pars_fragment>',T.ShaderChunk.lights_physical_pars_fragment.replace('vec3 irradiance = dotNL * directLight.color;','vec3 irradiance = saturate((vec3(dot(geometryNormal,directLight.direction))+uSss)/(1.+uSss)) * directLight.color;').replace('directSpecular += irradiance * BRDF_GGX_Multiscatter','directSpecular += dotNL * directLight.color * BRDF_GGX_Multiscatter').replace('directSpecular += irradiance * BRDF_GGX(','directSpecular += dotNL * directLight.color * BRDF_GGX('))}}
export const cast={};
export async function loadPerson(n){const d=PEOPLE[n],mk=p=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(b64(p.p),3));g.setAttribute('normal',new T.BufferAttribute(b64(p.n),3));g.setAttribute('uv',new T.BufferAttribute(b64(p.uv),2));g.setIndex(new T.BufferAttribute(b64(p.i,Uint32Array),1));
  const ks=Object.keys(p.m||{});if(ks.length){g.morphTargetsRelative=true;g.morphAttributes.position=ks.map(k=>new T.BufferAttribute(b64(p.m[k][0]),3));g.morphAttributes.normal=ks.map(k=>new T.BufferAttribute(b64(p.m[k][1]),3))}g.userData.keys=ks;return g};
 const o={d,parts:[],eyes:[]};for(const p of d.parts)o.parts.push({p,g:mk(p),map:await load(p.map),nm:p.normal?await load(p.normal,false):null});for(const e of d.eyes)o.eyes.push({e,g:mk(e)});o.eyeMap=await load(d.eyeMap);cast[n]=o}
export function person(n,o={}){const C=cast[n],d=C.d,G=new T.Group(),ey=(d.eyes[0].c[1]+d.eyes[1].c[1])/2,ez=d.eyes[0].c[2];
 const U={uHead:{value:new T.Matrix3()},uPiv:{value:V(0,ey-1.15,ez-1.15)},uBend:{value:new T.Vector2(ey-2.0,ey-1.0)},uSss:{value:V(.17,.075,.05)}};const ms=[];
 for(const{p,g,map,nm}of C.parts){let m;const cut=p.alpha!='opaque';
  if(p.kind=='skin'){m=new T.MeshPhysicalMaterial({map,color:p.color,roughness:.52,specularIntensity:.75,bumpMap:map,bumpScale:o.bump??2.2});skinLight(m,U)}
  else m=new T.MeshPhysicalMaterial({map,normalMap:nm,color:o[p.kind+'Color']||p.color,roughness:p.kind=='hair'?.42:.85,side:cut?2:0,alphaTest:cut?(p.kind=='hair'?.35:.25):0,...(p.kind=='hair'?{anisotropy:.7,specularIntensity:.7}:{}),...(p.kind=='outfit'?{sheen:.4,sheenRoughness:.6}:{})});
  bend(m,U);const q=mesh(g,m);q.frustumCulled=false;const dm=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:cut?map:null,alphaTest:cut?.35:0});bend(dm,U);q.customDepthMaterial=dm;q.userData.kind=p.kind;G.add(q);ms.push(q)}
 const hg=new T.Group();hg.position.copy(U.uPiv.value);G.add(hg);const eyes=C.eyes.map(({e,g})=>{const q=new T.Group();q.position.set(...e.c).sub(U.uPiv.value);
  const a=mesh(g,new T.MeshPhysicalMaterial({map:C.eyeMap,roughness:.32,alphaTest:.6,envMapIntensity:.6,clearcoat:1,clearcoatRoughness:.03}),null,false);a.receiveShadow=true;q.add(a);hg.add(q);return q});
 const E=new T.Euler();G.userData={U,ms,eyes,eye:V(0,ey,ez),head:hg,
  face(w){for(const q of ms){if(!q.morphTargetInfluences)continue;q.geometry.userData.keys.forEach((k,i)=>q.morphTargetInfluences[i]=w[k]??(k=='blinkL'||k=='blinkR'?w.blink||0:k=='wideL'||k=='wideR'?w.wide||0:0))}},
  turn(yaw,pitch=0,roll=0){E.set(pitch,yaw,roll,'YXZ');const m=new T.Matrix4().makeRotationFromEuler(E);U.uHead.value.setFromMatrix4(m);hg.rotation.copy(E)},gaze(x,y=0){for(const e of eyes)e.rotation.set(-y,x,0,'YXZ')}};
 G.userData.turn(0);G.userData.face({});return G}
// ---------- phone ----------
export function phone(o={}){const g=new T.Group(),w=.72,h=1.5,d=.08;const metal=mat(o.color||'#30343c',{metalness:1,roughness:.28});
 g.add(mesh(new RoundedBoxGeometry(w,h,d,6,.04),metal));const sh=(a,b,r)=>{const s=new T.Shape(),x=a/2,y=b/2;s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.absarc(x-r,-y+r,r,-Math.PI/2,0);s.lineTo(x,y-r);s.absarc(x-r,y-r,r,0,Math.PI/2);s.lineTo(-x+r,y);s.absarc(-x+r,y-r,r,Math.PI/2,Math.PI);s.lineTo(-x,-y+r);s.absarc(-x+r,-y+r,r,Math.PI,Math.PI*1.5);const q=new T.ShapeGeometry(s,16),p=q.attributes.position,u=q.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/a+.5,p.getY(i)/b+.5);return q};
 const tx=canvasTex(720,1500);const scr=mesh(sh(w-.045,h-.045,.09),new T.MeshBasicMaterial({map:tx}),[0,0,d/2+.002],false);g.add(scr);const gl=mesh(sh(w-.03,h-.03,.095),new T.MeshPhysicalMaterial({color:'#000',roughness:.03,transparent:true,blending:T.AdditiveBlending,depthWrite:false}),[0,0,d/2+.004],false);g.add(gl);
 const back=mesh(sh(w-.03,h-.03,.095),mat(o.back||'#22262e',{roughness:.35,metalness:.3,clearcoat:.6}),[0,0,-d/2-.002]);back.rotation.y=Math.PI;g.add(back);const bump=mesh(new RoundedBoxGeometry(.32,.32,.05,5,.03),mat('#1b1e25',{roughness:.3,metalness:.4}),[.17,.55,-d/2-.02]);g.add(bump);
 for(const[x,y]of[[.24,.62],[.24,.48],[.1,.55]]){const c=mesh(new T.CylinderGeometry(.056,.056,.03,32),mat('#0a0b0e',{metalness:.8,roughness:.2}),[x,y,-d/2-.05]);c.rotation.x=Math.PI/2;g.add(c);const l=mesh(new T.SphereGeometry(.036,24,16),mat('#101830',{roughness:.02,clearcoat:1}),[x,y,-d/2-.052]);l.scale.z=.4;g.add(l)}
 g.userData={tx,scr,emit:V(0,h/2-.09,d/2+.02)};return g}
// phone screens
export const ui={lock(c,w,h,o={}){const g=c.createLinearGradient(0,0,w*.6,h);g.addColorStop(0,'#1b2a6b');g.addColorStop(.5,'#6a3fa0');g.addColorStop(1,'#e0705a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.textAlign='center';c.font='600 44px Inter,Montserrat,sans-serif';c.fillText('Thursday 31 December',w/2,270);c.font='700 190px Inter,Montserrat,sans-serif';c.fillText('9:41',w/2,440);ui.isle(c,w)},
 isle(c,w){c.fillStyle='#000';c.beginPath();c.roundRect(w/2-120,34,240,66,33);c.fill()},
 scan(c,w,h,k,ok=0,col='#fff'){ // k 0..1 progress of a face-scan square; ok 1 = accepted, -1 = refused
  const x=w/2,y=h*.5,r=150;c.save();c.fillStyle='rgba(8,10,20,.72)';c.beginPath();c.roundRect(x-230,y-230,460,460,90);c.fill();c.strokeStyle=ok>0?'#35e07d':ok<0?'#ff4358':col;c.lineWidth=20;c.lineCap='round';c.lineJoin='round';
  if(ok>0){c.beginPath();c.arc(x,y,r,0,7);c.stroke();c.beginPath();c.moveTo(x-70,y+5);c.lineTo(x-18,y+58);c.lineTo(x+78,y-56);c.stroke()}else if(ok<0){c.beginPath();c.arc(x,y,r,0,7);c.stroke();c.beginPath();c.moveTo(x-55,y-55);c.lineTo(x+55,y+55);c.moveTo(x+55,y-55);c.lineTo(x-55,y+55);c.stroke()}
  else{for(let i=0;i<4;i++){c.save();c.translate(x,y);c.rotate(i*Math.PI/2);c.beginPath();c.moveTo(-r,-r+80);c.lineTo(-r,-r+50);c.quadraticCurveTo(-r,-r,-r+50,-r);c.lineTo(-r+80,-r);c.stroke();c.restore()}c.lineWidth=16;c.beginPath();c.moveTo(x-52,y-45);c.lineTo(x-52,y-15);c.moveTo(x+52,y-45);c.lineTo(x+52,y-15);c.moveTo(x+4,y-45);c.lineTo(x+4,y+18);c.lineTo(x-14,y+18);c.stroke();c.beginPath();c.arc(x,y+18,62,.5,2.64);c.stroke();
   c.fillStyle='rgba(255,255,255,.8)';c.fillRect(x-r,y-r+2*r*k-4,2*r,8)}c.restore()},
 pass(c,w,h,n,ok,press=-1){const g=c.createLinearGradient(0,0,w*.6,h);g.addColorStop(0,'#141c4a');g.addColorStop(1,'#5a2f78');c.fillStyle=g;c.fillRect(0,0,w,h);ui.isle(c,w);c.textAlign='center';c.fillStyle='#fff';c.font='600 52px Inter,Montserrat,sans-serif';c.fillText(ok?'Unlocked':'Enter Passcode',w/2,300);
  for(let i=0;i<6;i++){c.beginPath();c.arc(w/2+(i-2.5)*62,390,17,0,7);c.strokeStyle=c.fillStyle=ok?'#35e07d':'#fff';c.lineWidth=5;i<n?c.fill():c.stroke()}
  for(let i=0;i<10;i++){const q=i==9?10:i,x=w/2+(q%3-1)*200,y=560+Math.floor(q/3)*200;c.fillStyle=press==i?'rgba(255,255,255,.75)':'rgba(255,255,255,.17)';c.beginPath();c.arc(x,y,80,0,7);c.fill();c.fillStyle=press==i?'#222':'#fff';c.font='500 78px Inter,Montserrat,sans-serif';c.fillText((i+1)%10,x,y+28)}}};
// ---------- infrared dot projector: a real light with a dot pattern, so dots wrap and shadow correctly ----------
let _dt;export const dotTex=()=>_dt??=canvasTex(2048,2048,(c,w,h)=>{c.fillStyle='#000';c.fillRect(0,0,w,h);const n=74,s=w/n;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=x*131+y*977,px=(x+.5+(y%2)*.5+(rnd(a)-.5)*.62)*s,py=(y+.5+(rnd(a+7)-.5)*.62)*s,r=s*(.17+.05*rnd(a+3));const g=c.createRadialGradient(px,py,0,px,py,r*1.5);g.addColorStop(0,'#fff');g.addColorStop(.55,'#fff');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(px-r*2,py-r*2,r*4,r*4)}});
export function projector(s,o={}){const l=new T.SpotLight(o.color||'#ff2f5a',o.i??900,0,o.angle??.42,.25,2);l.map=dotTex();l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.camera.near=.4;l.shadow.camera.far=30;l.shadow.bias=-.002;l.shadow.normalBias=.02;s.add(l,l.target);return l}
// ---------- camera + frame ----------
export const cam=new T.PerspectiveCamera(30,W/H,.05,300);
export const view={focus:10,aperture:.08,roll:0,shift:0,fov:30};
export function look(p,a,o={}){cam.position.set(...p);cam.up.set(Math.sin(o.roll||0),Math.cos(o.roll||0),0);cam.lookAt(...a);cam.fov=o.fov||30;view.focus=o.focus||cam.position.distanceTo(V(...a));view.aperture=o.ap??.06;view.shift=o.shift??150}
const hf={type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter};const rt=new T.WebGLRenderTarget(w3,h3,hf),acc=new T.WebGLRenderTarget(w3,h3,{...hf,type:T.FloatType,depthBuffer:false}),out=new T.WebGLRenderTarget(w3,h3,{...hf,depthBuffer:false});
const add=new FullScreenQuad(new T.ShaderMaterial({uniforms:{t:{value:rt.texture},k:{value:1}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D t;uniform float k;varying vec2 u;void main(){gl_FragColor=vec4(min(texture2D(t,u).rgb,vec3(5.))*k,1.);}',blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,depthTest:false,depthWrite:false}));
const bloom=new UnrealBloomPass(new T.Vector2(W/2,H/2),.35,.6,1.0);
export const grade={exp:1.16,ir:0,irX:1,sat:.97,tint:[1,1,1],lift:[.004,.006,.014],vig:.55,flash:0,ca:1,fade:0};
const fin=new FullScreenQuad(new T.ShaderMaterial({uniforms:{t:{value:out.texture},time:{value:0},exp:{value:1},ir:{value:0},irX:{value:1},sat:{value:1},tint:{value:V(1,1,1)},lift:{value:V(0,0,0)},vig:{value:.5},flash:{value:0},ca:{value:1},fade:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`uniform sampler2D t;uniform float time,exp,ir,irX,sat,vig,flash,ca,fade;uniform vec3 tint,lift;varying vec2 u;
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);} float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+time*7.13)*43758.5453);}
 void main(){vec2 c=u-.5;float r=dot(c,c);vec2 o=c*r*.006*ca;vec3 x=vec3(texture2D(t,u+o).r,texture2D(t,u).g,texture2D(t,u-o).b);x*=tint;float inIr=ir*step(u.x,irX);
 if(inIr>.5){float l=dot(x,vec3(.75,.2,.12));l=pow(l*exp*1.5,.85);x=mix(vec3(.03,.0,.09),vec3(1.05,.62,1.0),l)+vec3(1.,.75,1.)*max(0.,l-.8);x*=.93+.07*sin(u.y*1920.*1.4);x+=.05*(h(floor(u*vec2(540.,960.)))-.5);x=aces(x*.8);}
 else{x=aces(x*exp*.72);float l=dot(x,vec3(.2126,.7152,.0722));x=mix(vec3(l),x,sat);x+=lift*(1.-l);}
 x*=1.-vig*smoothstep(.12,.62,r*1.15);x=pow(max(x,0.),vec3(1./2.2));x+=(h(u*vec2(1080.,1920.))-.5)*.028;x=mix(x,vec3(1.),flash);x*=1.-fade;gl_FragColor=vec4(x,1.);}`,depthTest:false,depthWrite:false}));
const hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r};
export let N=+(new URLSearchParams(location.search).get('n')||10);
export function film(scene,t,anim,o={}){ // anim(time) poses the scene and camera; called once per sub-frame
 const sh=(o.shutter??.4)/30;R.setRenderTarget(acc);R.setClearColor(0,1);R.clear();const L=[];scene.traverse(x=>{if(x.isDirectionalLight||(x.isSpotLight&&x.userData.soft))L.push([x,x.position.clone()])});
 for(let i=0;i<N;i++){const a=hal(i+1,2),b=hal(i+1,3),c=hal(i+1,5);anim(t+(i/N-.5)*sh);const p0=cam.position.clone(),f=view.focus,q=cam.quaternion.clone(),th=2.4*i,ra=Math.sqrt((i+.5)/N)*view.aperture;
  const off=V(Math.cos(th)*ra,Math.sin(th)*ra,0).applyQuaternion(q),fw=V(0,0,-1).applyQuaternion(q).multiplyScalar(f);const tgt=p0.clone().add(fw);cam.position.add(off);const up=V(0,1,0).applyQuaternion(q);cam.up.copy(up);cam.lookAt(tgt);
  cam.setViewOffset(w3,h3,a-.5,b-.5+view.shift*Q,w3,h3);cam.updateProjectionMatrix();for(const[l,p]of L){const s=l.userData.soft??.35;l.position.copy(p).add(V((a-.5)*s,(b-.5)*s,(c-.5)*s))}
  R.setRenderTarget(rt);R.clear();R.render(scene,cam);R.setRenderTarget(acc);add.material.uniforms.k.value=1/N;R.autoClear=false;add.render(R);R.autoClear=true;for(const[l,p]of L)l.position.copy(p)}
 R.autoClear=false;bloom.strength=o.bloom??.35;bloom.threshold=o.thr??1;bloom.radius=o.rad??.65;const cp=new T.Mesh();R.setRenderTarget(out);R.clear();add.material.uniforms.t.value=acc.texture;add.material.uniforms.k.value=1;add.render(R);add.material.uniforms.t.value=rt.texture;
 bloom.render(R,null,out,0,false);const u=fin.material.uniforms;for(const k in grade)Array.isArray(grade[k])?u[k].value.set(...grade[k]):u[k].value=grade[k];u.time.value=Math.floor(t*30)%97;R.setRenderTarget(null);fin.render(R);R.autoClear=true}
