import {T,nz,V,cl,lerp,pr,eo,eio,rnd,mat,glow,mesh,canvasTex,sprite,points,draw,look,lv,studio,cam3,label,rrShape,pulses} from './kit3d.js';
const wt=(l,i)=>WORDS.filter(w=>w[3]==l)[i][1],L=LINES;
const BLUE='#0a6bd6',GREEN='#22e07a',CY='#35e0ff',RED='#ff2d4a',GOLD='#ffd23f';
const shots=[];const shot=(a,f)=>shots.push({a,f});
const cam=cam3(44);
const bump=(t,t0,k=9)=>t<t0?0:Math.exp(-(t-t0)*k);
// ---------- reusable: screens, monitor, plane, file card, worker ----------
const bsTex=canvasTex(512,320,(c,w,h)=>{c.fillStyle=BLUE;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='900 170px Montserrat, sans-serif';c.textAlign='left';c.textBaseline='middle';c.fillText(':(',46,120);c.font='700 30px Montserrat, sans-serif';c.fillText('SYSTEM ERROR',50,236);c.font='600 22px Montserrat, sans-serif';c.fillStyle='#cfe6ff';c.fillText('restarting...',50,276)});
const okTex=canvasTex(512,320,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#e9f3ff');g.addColorStop(1,'#b7d3f0');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(40,40,260,170);c.fillStyle='#4a8bff';c.fillRect(40,40,260,30);c.fillStyle='#d3e2f5';for(let i=0;i<4;i++)c.fillRect(60,92+i*28,200-i*20,14);c.fillStyle='#ffd23f';c.fillRect(330,60,120,80);c.fillStyle='#e9eef6';c.fillRect(0,h-34,w,34)});
const grTex=canvasTex(512,320,(c,w,h)=>{c.fillStyle='#12a85a';c.fillRect(0,0,w,h);c.strokeStyle='#fff';c.lineWidth=34;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(150,170);c.lineTo(228,240);c.lineTo(372,92);c.stroke()});
const offTex=canvasTex(64,40,(c,w,h)=>{c.fillStyle='#05070c';c.fillRect(0,0,w,h)});
const bootTex=canvasTex(512,320,(c,w,h)=>{c.fillStyle='#05070c';c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<4;i++)c.fillRect(196+(i%2)*64,100+(i>>1)*64,58,58);c.fillStyle='#7fe8ff';c.beginPath();c.arc(256,262,10,0,7);c.fill()});
const SM={ok:new T.MeshBasicMaterial({map:okTex,toneMapped:false}),blue:new T.MeshBasicMaterial({map:bsTex,toneMapped:false}),green:new T.MeshBasicMaterial({map:grTex,toneMapped:false}),off:new T.MeshBasicMaterial({map:offTex,toneMapped:false}),boot:new T.MeshBasicMaterial({map:bootTex,toneMapped:false})};
const dark=()=>mat('#1d222b',{roughness:.5,metalness:.3});
function monitor(sc=1){const g=new T.Group();g.add(mesh(new T.BoxGeometry(2.5,1.6,.14),dark()));const scr=new T.Mesh(new T.PlaneGeometry(2.3,1.44),SM.ok);scr.position.z=.075;g.add(scr);g.add(mesh(new T.CylinderGeometry(.12,.16,.7,12),dark(),[0,-1.1,-.05]),mesh(new T.CylinderGeometry(.6,.65,.07,24),dark(),[0,-1.45,-.05]));g.scr=scr;g.set=k=>{scr.material=SM[k]};g.scale.setScalar(sc);g.position.y=1.5*sc;const o=new T.Group();o.add(g);o.set=g.set;o.scr=scr;return o}
function plane(body='#f4f6fa',accent='#ff3b5c'){const g=new T.Group();const m=mat(body,{roughness:.35,metalness:.1}),a=mat(accent,{roughness:.4});
 const fus=mesh(new T.CapsuleGeometry(.55,5.2,8,22),m);fus.rotation.z=Math.PI/2;g.add(fus);g.add(mesh(new T.BoxGeometry(4.6,.1,1.12),mat('#26324a',{roughness:.3}),[.3,.2,0]));
 const wing=mesh(new T.BoxGeometry(1.7,.1,7.4),m,[.1,-.2,0]);wing.rotation.y=0;g.add(wing);
 g.add(mesh(new T.BoxGeometry(1,1.3,.1),a,[-2.9,.95,0]),mesh(new T.BoxGeometry(.8,.07,2.6),m,[-2.85,.3,0]));
 for(const z of[-1.8,1.8]){const e=mesh(new T.CylinderGeometry(.3,.3,1,18),mat('#aab3c0',{metalness:.7,roughness:.3}),[.7,-.55,z]);e.rotation.z=Math.PI/2;g.add(e)}
 for(const x of[1.6,-.8]){g.add(mesh(new T.CylinderGeometry(.09,.09,.55,8),dark(),[x,-.78,0]),mesh(new T.CylinderGeometry(.22,.22,.12,14),dark(),[x,-1.05,0]))}
 return g}
function fileCard(txt='C-00000291*.sys',col=BLUE,w=2.4,h=3.0){const g=new T.Group();const tx=canvasTex(512,640,(c,W,H)=>{c.fillStyle='#fdfdff';c.beginPath();c.roundRect(10,10,W-20,H-20,34);c.fill();c.fillStyle=col;c.beginPath();c.roundRect(10,10,W-20,150,[34,34,0,0]);c.fill();c.fillStyle='#fff';c.font='900 64px Montserrat, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('FILE',W/2,88);c.fillStyle='#d6dce8';for(let i=0;i<5;i++)c.fillRect(70,210+i*46,W-140-(i%2)*90,18);c.fillStyle='#10213f';c.font='800 44px Montserrat, sans-serif';c.fillText(txt,W/2,H-110)});
 const p=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx,transparent:true,toneMapped:false,side:T.DoubleSide,color:'#cfcfcf'}));g.add(p);const bk=mesh(new T.BoxGeometry(w-.1,h-.1,.1),mat('#e4e8f1'),[0,0,-.06],false);g.add(bk);return g}
function worker(){const g=new T.Group();const vest=mat('#ff8a1f'),pant=mat('#27324a'),skin=mat('#8a5a3a');
 const body=mesh(new T.CapsuleGeometry(.42,.9,6,16),vest,[0,1.6,0]);g.add(body);g.add(mesh(new T.BoxGeometry(.9,.12,.5),mat('#ffe14a'),[0,1.55,.0]));
 g.add(mesh(new T.SphereGeometry(.34,18,14),skin,[0,2.5,0]));const hat=mesh(new T.SphereGeometry(.38,18,10,0,6.283,0,1.45),mat('#ffd23f'),[0,2.58,0]);g.add(hat);
 const lg=[-1,1].map(s=>{const l=new T.Group();l.position.set(s*.2,1.0,0);l.add(mesh(new T.BoxGeometry(.28,1.0,.3),pant,[0,-.5,0]));g.add(l);return l});
 const ar=[-1,1].map(s=>{const a=new T.Group();a.position.set(s*.55,2.0,0);a.add(mesh(new T.BoxGeometry(.2,.85,.22),vest,[0,-.4,0]));a.add(mesh(new T.SphereGeometry(.13,10,8),skin,[0,-.88,0]));g.add(a);return a});
 g.walk=t=>{const w=Math.sin(t*9);lg[0].rotation.x=w*.6;lg[1].rotation.x=-w*.6;ar[0].rotation.x=-w*.5;ar[1].rotation.x=w*.5;g.children[0].position.y=1.6+Math.abs(Math.sin(t*9))*.07};g.ar=ar;return g}
function rings(col=CY,n=3,r=.05){const g=new T.Group();for(let i=0;i<n;i++){const m=new T.Mesh(new T.TorusGeometry(1,r,10,72),glow(col,1.6,{transparent:true,opacity:0,depthWrite:false}));m.rotation.x=-Math.PI/2;g.add(m)}
 g.run=(t,t0,per=1.1,maxR=3)=>g.children.forEach((m,i)=>{let u=(t-t0)/per-i/n;if(u<0||t0>1e8){m.visible=false;return}u=u%1;m.visible=true;m.scale.setScalar(.15+maxR*u);m.material.opacity=.95*(1-u)});return g}
const cities=[['LAGOS','14:05'],['LONDON','14:20'],['TOKYO','14:35'],['DELHI','14:50'],['NEW YORK','15:05'],['AMSTERDAM','15:10'],['DUBAI','15:25'],['NAIROBI','15:40'],['CHICAGO','15:55'],['SYDNEY','16:10']];
const rowTex=(i,blue)=>canvasTex(768,96,(c,w,h)=>{if(blue){c.fillStyle=BLUE;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='900 64px Montserrat, sans-serif';c.textBaseline='middle';c.fillText(':(',24,50);c.font='800 34px Montserrat, sans-serif';c.fillStyle='#cfe6ff';c.fillText(cities[i][0],130,50)}else{c.fillStyle=i%2?'#14213f':'#1a2a52';c.fillRect(0,0,w,h);c.font='800 40px Montserrat, sans-serif';c.textBaseline='middle';c.fillStyle='#ffd23f';c.fillText(cities[i][1],24,50);c.fillStyle='#fff';c.fillText(cities[i][0],210,50);c.fillStyle='#7dffb2';c.font='800 30px Montserrat, sans-serif';c.fillText('ON TIME',590,50)}});
function board(){const g=new T.Group();const n=cities.length;g.add(mesh(new T.BoxGeometry(8.4,n*.98+1.1,.4),mat('#0b1226',{roughness:.5,metalness:.3}),[0,0,-.28]));
 const t0=cities.map((_,i)=>rowTex(i,false)),t1=cities.map((_,i)=>rowTex(i,true));const rows=cities.map((_,i)=>{const m=new T.Mesh(new T.PlaneGeometry(7.8,.92),new T.MeshBasicMaterial({map:t0[i],toneMapped:false}));m.position.set(0,(n/2-.5-i)*.98,0);g.add(m);return m});
 g.flip=(t,t0_)=>rows.forEach((m,i)=>{const d=Math.abs(i-4.5);const on=t>=t0_+.03+d*.045;m.material.map=on?t1[i]:t0[i]});g.rows=rows;g.add(mesh(new T.BoxGeometry(.3,5,.3),dark(),[-3.4,-5.9,-.3]),mesh(new T.BoxGeometry(.3,5,.3),dark(),[3.4,-5.9,-.3]));return g}
const stripTex=canvasTex(256,256,(c,w,h)=>{c.fillStyle='#e9eef6';c.fillRect(0,0,w,h);c.fillStyle='#cfd8e6';for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2)c.fillRect(i*32,j*32,32,32)});stripTex.wrapS=stripTex.wrapT=T.RepeatWrapping;
// ---------- 1 HOOK: a blue panel slams the departures board ----------
shot(0,()=>{const s=studio({world:'teal',floorY:-1.6,keyP:[3,9,6],keyI:1.5,hemi:.9,far:70});
 const fl=mesh(new T.BoxGeometry(60,.1,60),mat('#fff',{map:(()=>{const x=stripTex.clone();x.repeat.set(18,18);x.needsUpdate=true;return x})(),roughness:.35}),[0,-1.68,-10],false);fl.receiveShadow=true;s.add(fl);
 const B=board();B.position.set(0,3.6,-9);s.add(B);
 for(const x of[-3.7,3.9]){const d=mesh(new T.BoxGeometry(3.6,1.3,1.6),mat('#d8dee9'),[x,-.95,3]);s.add(d);}
 const m1=monitor(.8),m2=monitor(.8);m1.position.set(-3.7,-.3,3);m1.rotation.y=.25;m2.position.set(3.9,-.3,3);m2.rotation.y=-.25;s.add(m1,m2);
 for(const x of[-9,9])s.add(mesh(new T.BoxGeometry(.5,12,.5),mat('#cdd5e2'),[x,4,-8]));
 const pl=plane();pl.position.set(-12,-.1,-16);pl.rotation.y=.4;pl.scale.setScalar(1.7);s.add(pl);const pl2=plane('#f4f6fa','#35c9a4');pl2.position.set(12,-.1,-22);pl2.rotation.y=-2.7;pl2.scale.setScalar(1.7);s.add(pl2);
 const P=new T.Group();P.add(mesh(new T.BoxGeometry(3.2,2.1,.2),mat('#222a36',{roughness:.4})));const ps=new T.Mesh(new T.PlaneGeometry(3,1.9),SM.blue);ps.position.z=.11;P.add(ps);const psb=ps.clone();psb.rotation.y=Math.PI;psb.position.z=-.11;P.add(psb);s.add(P);
 const shock=sprite('#7fc4ff',12,0);shock.position.set(0,3.6,-8.4);s.add(shock);const rg=rings('#5fb4ff',3,.07);rg.rotation.x=Math.PI/2;rg.position.set(0,3.6,-8.5);s.add(rg);
 const sp=[...Array(30)].map((_,i)=>{const q=sprite(i%2?'#9fd0ff':'#ffffff',.4,0);s.add(q);return q});const dust=points(150,[20,10,16],.07,'#e8f4ff',.45);dust.position.y=3;s.add(dust);
 const hit=.8;
 return t=>{const k=pr(t,-.3,hit);const e=k*k;P.visible=t<hit+.02;P.position.set(lerp(-.7,0,e),lerp(5.4,3.6,e)+Math.sin(Math.PI*k)*.7,lerp(10,-8.3,e));P.rotation.set(lerp(-.3,0,e),lerp(.7,0,e),lerp(.4,0,e));P.scale.setScalar(2.1);
  B.flip(t,hit);const sh=bump(t,hit,5);shock.material.opacity=.9*bump(t,hit,7);rg.run(t,hit,1.1,5.5);
  sp.forEach((q,i)=>{const d=t-hit;q.visible=d>0&&d<.9;if(q.visible){const an=rnd(i)*6.28,v=2+rnd(i+9)*5;q.position.set(Math.cos(an)*v*d,3.6+Math.sin(an)*v*d-d*d*3,-8+rnd(i+3)*2.5*d);q.material.opacity=1-d/.9}});
  const m=t>=hit+.5?'blue':'ok';m1.set(m);m2.set(t>=hit+.7?'blue':'ok');
  const u=pr(t,0,3.575);look(cam,[lerp(3.6,.4,eio(Math.min(1,u*1.5)))+Math.sin(t*70)*.12*sh,lerp(1.2,2.6,u),lerp(15,11.5,eio(u))],[0,3.0,-8],.05*(1-u));draw(s,cam,[.5,.5,.8],1.05)}});
// ---------- 2 an office of screens turning blue ----------
const NX=11,NZ=9;let OFF;const office=()=>OFF??=(()=>{const s=studio({world:'day',floorY:-1.5,keyP:[-3,10,6],keyI:1.5,hemi:.9,far:80});const N=NX*NZ;
 const M=new T.InstancedMesh(new T.BoxGeometry(2.1,1.3,.1),new T.MeshBasicMaterial({color:'#fff',toneMapped:false}),N),D=new T.InstancedMesh(new T.BoxGeometry(2.4,.12,1.5),mat('#c8a06a',{roughness:.5}),N),S=new T.InstancedMesh(new T.BoxGeometry(.18,.6,.18),dark(),N),o=new T.Object3D(),cc=new T.Color();M.frustumCulled=D.frustumCulled=S.frustumCulled=false;
 for(let i=0;i<N;i++){const x=((i%NX)-(NX-1)/2)*2.9,z=-(i/NX|0)*3.2;o.position.set(x,.15,z);o.rotation.set(0,0,0);o.scale.set(1,1,1);o.updateMatrix();D.setMatrixAt(i,o.matrix);o.position.set(x,.35,z-.2);o.updateMatrix();S.setMatrixAt(i,o.matrix);o.position.set(x,.95,z-.35);o.updateMatrix();M.setMatrixAt(i,o.matrix);M.setColorAt(i,cc.set('#cfe4fa'))}
 s.add(D,S,M);const fl=new T.Mesh(new T.PlaneGeometry(80,80),new T.MeshStandardMaterial({color:'#dfe6f0',roughness:.5}));fl.rotation.x=-Math.PI/2;fl.position.y=-1.4;s.add(fl);
 const lb=label('JULY 19, 2024',3.8,{k:.3,size:120,color:'#fff',bg:'#0a2a66',stroke:'#041433'});lb.position.set(0,3.4,-8);s.add(lb);return{s,M,cc,N,lb}})();
const offAnim=(t)=>{const{s,M,cc,N}=office();const t0=wt(1,3);for(let i=0;i<N;i++){const x=((i%NX)-(NX-1)/2)*2.9,z=-(i/NX|0)*3.2,d=Math.hypot(x,z+12)*.075;const on=t>=t0+d;cc.set(on?'#1673e6':'#cfe4fa');if(on&&t<t0+d+.15)cc.set('#ffffff');M.setColorAt(i,cc)}M.instanceColor.needsUpdate=true;return s};
shot(L[1][0],()=>t=>{const s=offAnim(t),u=pr(t,L[1][0],wt(1,6));const{lb}=office();lb.scale.setScalar(.3+.7*eo(pr(t,L[1][0]+.15,L[1][0]+.5)));look(cam,[lerp(-5,4,eio(u)),lerp(8.5,6.5,u),lerp(10,5,u)],[0,1.2,-10],.06*(1-u));draw(s,cam,[.4,.5,.85],1.0)});
shot(wt(1,6)-.1,()=>t=>{const s=offAnim(t),u=pr(t,wt(1,6)-.1,L[2][0]);const{lb}=office();lb.visible=false;look(cam,[1.45,lerp(2.2,2.8,u),lerp(8,-12,eio(u))],[1.45+Math.sin(t*.9)*.6,.4,lerp(-8,-34,eio(u))],.07*Math.sin(t*1.3));draw(s,cam,[.4,.5,.85],1.0)});
// ---------- 3 the restart loop ----------
shot(L[2][0],()=>{const s=studio({world:'violet',floorY:-2.6,keyP:[3,8,7],keyI:1.6,far:60});const m=monitor(1.7);m.position.set(0,-2.5,0);s.add(m);
 const ring=new T.Group();s.add(ring);ring.add(new T.Mesh(new T.TorusGeometry(3.7,.14,12,80,5.3),glow(CY,1.7)));for(let i=0;i<3;i++){const a=i*2.1;const c=new T.Mesh(new T.ConeGeometry(.42,.9,16),glow('#9ff4ff',1.8));c.position.set(Math.cos(a)*3.7,Math.sin(a)*3.7,0);c.rotation.z=a-Math.PI/2+Math.PI;ring.add(c)}ring.position.set(0,.4,.2);
 const fl=sprite('#9fd0ff',9,0);fl.position.set(0,.4,1);s.add(fl);const d=points(140,[16,9,10],.07,'#e2d8ff',.5);d.position.y=1;s.add(d);const a=L[2][0];
 return t=>{const p=(t-a)%1.25;const k=p<.62?'blue':p<.78?'off':'boot';m.set(k);fl.material.opacity=.7*bump(p,0,9)*(t>a+.05?1:0);ring.rotation.z=-(t-a)*5;ring.scale.setScalar(1+.04*Math.sin(t*12));
  const u=pr(t,a,L[3][0]);look(cam,[lerp(-3,3.5,eio(u)),lerp(1,2.2,u),lerp(11,9,u)],[0,.4,0],.06*Math.sin(t*2));draw(s,cam,[.5,.5,.8],1.05)}});
// ---------- 4 the culprit: one file drops from the cloud into a rack ----------
const ledTex=canvasTex(128,256,(c,w,h)=>{c.fillStyle='#10152a';c.fillRect(0,0,w,h);for(let y=8;y<h;y+=12)for(let x=10;x<w-10;x+=14){c.fillStyle=rnd(x*7+y)>.5?'#35e0ff':rnd(x+y*3)>.5?'#7dffb2':'#22304f';c.fillRect(x,y,8,6)}});
const redTex=canvasTex(128,256,(c,w,h)=>{c.fillStyle='#240a10';c.fillRect(0,0,w,h);for(let y=8;y<h;y+=12)for(let x=10;x<w-10;x+=14){c.fillStyle=rnd(x*7+y)>.3?'#ff2d4a':'#4a1018';c.fillRect(x,y,8,6)}});
shot(L[3][0],()=>{const s=studio({world:'dusk',floorY:-3.4,keyP:[-3,9,6],keyI:1.6,far:60});
 const cloud=new T.Group();for(const[x,y,r]of[[-1.6,0,1.5],[0,.5,2],[1.8,0,1.6],[.2,-.3,2.2],[-.5,1,1.5]])cloud.add(mesh(new T.SphereGeometry(r,24,18),new T.MeshStandardMaterial({color:'#fff',emissive:'#cfe0ff',emissiveIntensity:.5,roughness:.9}),[x,y,0],false));cloud.position.set(0,7.2,-1);s.add(cloud);
 const rm=mat('#fff',{map:ledTex,roughness:.4,metalness:.3,emissive:'#fff',emissiveMap:ledTex,emissiveIntensity:.9}),rr=mat('#fff',{map:redTex,roughness:.4,metalness:.3,emissive:'#fff',emissiveMap:redTex,emissiveIntensity:1});
 const rack=mesh(new T.BoxGeometry(2.8,5.6,2.2),rm,[0,-.6,0]);s.add(rack);for(const x of[-3.2,3.2]){const r2=mesh(new T.BoxGeometry(2.8,5.6,2.2),rm,[x,-.6,-.8]);r2.rotation.y=x>0?-.25:.25;s.add(r2)}
 const F=fileCard('C-00000291*.sys');s.add(F);const rg=rings(RED,3,.07);rg.position.set(0,2.3,0);s.add(rg);const fl=sprite('#ff4a64',10,0);fl.position.set(0,2.5,1);s.add(fl);const tr=[...Array(10)].map((_,i)=>{const q=sprite('#9fd0ff',1.8-i*.15,.5*(1-i/10));s.add(q);return q});
 const a=L[3][0],land=wt(3,6)-.05;const P=tt=>{const k=eio(pr(tt,a+.05,land));return V(lerp(-.6,0,k),lerp(6.3,3.8,k),lerp(.8,1.3,k))};
 return t=>{const p=P(t),d=Math.max(0,t-land);F.position.copy(p);F.position.y-=d*0;F.rotation.set(.15*Math.sin(t*3)*(d>0?0:1),Math.sin(t*2.2)*.5*(1-pr(t,a,land)),.1);F.scale.setScalar(1+.12*bump(t,land,7));
  tr.forEach((q,i)=>{const pp=P(t-.025*(i+1));q.position.copy(pp);q.visible=t<land});rack.material=t>=land?rr:rm;rg.run(t,land,.9,3.6);fl.material.opacity=.85*bump(t,land,7);
  const u=pr(t,a,L[4][0]);look(cam,[lerp(-5,1.5,eio(u))+Math.sin(t*80)*.07*bump(t,land,8),lerp(1.2,3.8,eio(u)),lerp(13,8.5,eio(u))],[0,lerp(2.4,3,u),0],.05*(1-u));draw(s,cam,[.5,.5,.8],1.05)}});
// ---------- 5 sea of screens: 8.5 million ----------
let SEA;const sea=()=>SEA??=(()=>{const s=studio({world:'mint',floorY:-.6,keyP:[0,10,4],keyI:1.3,far:100});const NX2=56,NZ2=60,N=NX2*NZ2,I=new T.InstancedMesh(new T.BoxGeometry(.95,.1,.7),new T.MeshBasicMaterial({color:'#fff',toneMapped:false}),N),o=new T.Object3D(),cc=new T.Color();I.frustumCulled=false;
 for(let i=0;i<N;i++){o.position.set((i%NX2-NX2/2)*1.1,0,-(i/NX2|0)*1.1+6);o.updateMatrix();I.setMatrixAt(i,o.matrix);I.setColorAt(i,cc.set('#d6e8fa'))}s.add(I);return{s,I,cc,N,NX2}})();
const seaAnim=(t)=>{const{s,I,cc,N,NX2}=sea();const a=L[4][0];for(let i=0;i<N;i++){const x=(i%NX2-NX2/2)*1.1,z=-(i/NX2|0)*1.1+6,d=(Math.hypot(x*.8,z+4))*.06;const on=t>=a+.05+d;cc.set(on?(rnd(i)>.97?'#ffffff':'#1673e6'):'#d6e8fa');I.setColorAt(i,cc)}I.instanceColor.needsUpdate=true;return s};
shot(L[4][0],()=>t=>{const s=seaAnim(t),u=pr(t,L[4][0],L[5][0]);const n=8.5*eo(pr(t,wt(4,0)-.05,wt(4,3)+.35));window.HUD={n:n.toFixed(1)+'M',sub:'WINDOWS COMPUTERS'};look(cam,[lerp(-6,6,eio(u)),lerp(2.4,13,eio(u)),lerp(8,-6,eio(u))],[0,-.5,lerp(-8,-30,eio(u))],.1*(1-u));draw(s,cam,[.35,.5,.9],.95)});
// ---------- 6 79 minutes: a clock and the fix ----------
shot(L[5][0],()=>{const s=studio({world:'warm',floorY:-3.2,keyP:[-3,9,7],keyI:1.6,far:60});const g=new T.Group();s.add(g);
 const dial=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#f6f8fb';c.beginPath();c.arc(256,256,250,0,7);c.fill();c.strokeStyle='#1a2236';c.fillStyle='#1a2236';for(let i=0;i<60;i++){const a=i/60*6.2832,r0=i%5?222:200;c.lineWidth=i%5?4:9;c.beginPath();c.moveTo(256+Math.sin(a)*r0,256-Math.cos(a)*r0);c.lineTo(256+Math.sin(a)*236,256-Math.cos(a)*236);c.stroke()}c.font='900 44px Montserrat, sans-serif';c.textAlign='center';c.textBaseline='middle';for(let i=0;i<12;i+=3){const a=i/12*6.2832;c.fillText(String(i*5||60),256+Math.sin(a)*165,256-Math.cos(a)*165)}c.fillStyle='#ff2d4a';c.beginPath();c.arc(256,256,16,0,7);c.fill()});
 const fc=mesh(new T.CylinderGeometry(2.6,2.6,.5,64),[mat('#c9ced6',{metalness:.8,roughness:.25}),new T.MeshStandardMaterial({map:dial,roughness:.3}),mat('#c9ced6',{metalness:.8,roughness:.25})]);fc.rotation.x=Math.PI/2;g.add(fc);const hand=new T.Group();hand.add(mesh(new T.BoxGeometry(.1,2.1,.05),glow('#ff2d4a',1.3),[0,.9,.3],false));g.add(hand);g.position.set(-.7,0,0);
 const F=fileCard('FIX',GREEN,1.5,1.9);s.add(F);F.visible=false;const rg=rings(GREEN,3,.07);rg.rotation.x=0;rg.children.forEach(m=>m.rotation.x=0);rg.position.set(-.7,0,.5);s.add(rg);const tr=[...Array(9)].map((_,i)=>{const q=sprite('#7dffb2',.8-i*.06,.22*(1-i/9));s.add(q);return q});
 const a=L[5][0],end=wt(5,6),fix=wt(5,6)-.9;const P=tt=>{const k=eio(pr(tt,fix,end+.7));return V(lerp(-.7,4.6,k),lerp(0,3.6,k)+Math.sin(Math.PI*k)*.8,lerp(.6,1.6,k))};
 return t=>{const k=pr(t,a,end);hand.rotation.z=-(1.317*eo(k))*6.2832;const n=Math.round(79*eo(k));window.HUD={n:''+n,sub:'MINUTES'};rg.run(t,fix,.8,2.6);F.visible=t>fix&&t<end+1.5;F.position.copy(P(t));F.rotation.set(0,.3+Math.sin(t*3)*.5,.2*Math.sin(t*8));F.scale.setScalar(Math.max(.01,eo(pr(t,fix,fix+.35))));tr.forEach((q,i)=>{q.visible=t>fix&&t<end+.8;q.position.copy(P(t-.03*(i+1)))});
  g.rotation.set(.18*Math.sin(t*1.2)-.1,lerp(-.5,.3,k),0);look(cam,[lerp(.6,-1.6,k),lerp(1,1.8,k),lerp(15.5,13.5,k)],[-.5,.5,0],.05);draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 7 the fix cannot reach a dead machine ----------
shot(L[6][0],()=>{const s=studio({world:'violet',floorY:-2.4,keyP:[2,9,7],keyI:1.6,far:60});const m=monitor(1.5);m.position.set(2.1,-2.3,0);m.rotation.y=-.35;m.set('blue');s.add(m);
 const wallC=canvasTex(256,256,(c,w,h)=>{c.fillStyle='rgba(255,60,90,.14)';c.fillRect(0,0,w,h);c.strokeStyle='rgba(255,120,140,.5)';c.lineWidth=3;for(let i=0;i<=8;i++){c.beginPath();c.moveTo(i*32,0);c.lineTo(i*32,h);c.moveTo(0,i*32);c.lineTo(w,i*32);c.stroke()}});
 const wall=new T.Mesh(new T.PlaneGeometry(4.6,4.6),new T.MeshBasicMaterial({map:wallC,transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false}));wall.position.set(.2,.2,.6);wall.rotation.y=-.35;s.add(wall);
 const F=fileCard('FIX',GREEN,1.5,1.9);s.add(F);const X=label('X',2.6,{k:1,color:RED,stroke:'#fff',size:880});X.visible=false;s.add(X);const sh=sprite('#ff4a64',8,0);s.add(sh);const rg=rings(RED,3,.07);rg.rotation.x=0;rg.children.forEach(m2=>m2.rotation.x=0);s.add(rg);rg.rotation.y=-.35;const tr=[...Array(9)].map((_,i)=>{const q=sprite('#7dffb2',1.3-i*.1,.5*(1-i/9));s.add(q);return q});
 const a=L[6][0],go=wt(6,0)+.05,hit=wt(6,6)-.1;const P=tt=>{if(tt<hit){const k=eio(pr(tt,go,hit));return V(lerp(-6.5,-.6,k),lerp(1.4,.6,k),lerp(2.5,1.2,k))}const d=tt-hit;return V(-.6-d*5.2,.6+Math.sin(d*5)*.3-d*d*1.8,1.2+d*1.2)};
 return t=>{const p=P(t);F.position.copy(p);F.rotation.set(0,t<hit?.25:.25+(t-hit)*7,t<hit?0:(t-hit)*5);F.scale.setScalar(1);tr.forEach((q,i)=>{q.visible=t<hit+.4;q.position.copy(P(t-.03*(i+1)))});
  const d=t-hit;const q=pr(t,hit,hit+.22);X.visible=q>0&&d<1.6;X.position.set(1.3,2.0,2.4);X.scale.setScalar(Math.max(.01,eo(q)*(1+.3*Math.sin(Math.PI*q))*.6));sh.position.set(.2,.4,1.2);sh.material.opacity=.9*bump(t,hit,6);rg.position.set(.2,.4,.7);rg.run(t,hit,.9,3.2);wall.material.opacity=1;
  m.position.x=2.1+(d>0?Math.sin(t*60)*.06*bump(t,hit,6):0);
  const u=pr(t,a,L[7][0]);look(cam,[lerp(-1.8,1.2,eio(u))+Math.sin(t*90)*.08*bump(t,hit,8),lerp(1.2,2,u),lerp(10.8,9.3,u)],[.5,-.3,0],-.05*(1-u));draw(s,cam,[.5,.5,.8],1.05)}});
// ---------- 8 a technician walks the row and fixes each by hand ----------
shot(L[7][0],()=>{const s=studio({world:'teal',floorY:0,keyP:[-3,9,7],keyI:1.6,far:60});const NM=9,xs=[...Array(NM)].map((_,i)=>-9.6+i*2.5);const ms=xs.map(x=>{const d=mesh(new T.BoxGeometry(2.2,.12,1.4),mat('#c8a06a'),[x,1.1,0]);s.add(d);s.add(mesh(new T.BoxGeometry(.12,1.1,.12),dark(),[x-.9,.55,0]),mesh(new T.BoxGeometry(.12,1.1,.12),dark(),[x+.9,.55,0]));const m=monitor(.62);m.position.set(x,1.17,-.1);m.set('blue');s.add(m);return m});
 const w=worker();w.scale.setScalar(1.15);s.add(w);w.rotation.y=Math.PI/2-.7;const rg=rings(GREEN,2,.06);s.add(rg);const sp=[...Array(20)].map((_,i)=>{const q=sprite(i%2?'#7dffb2':'#ffffff',.3,0);s.add(q);return q});const a=L[7][0],b=L[8][0]-.15;
 const wp=tt=>lerp(-10,10.5,pr(tt,a-.05,b));
 return t=>{const x=wp(t);w.position.set(x,0,1.6);w.walk(t);ms.forEach((m,i)=>{const done=x>xs[i]-.2;m.set(done?'green':'blue')});
  const last=xs.map((px,i)=>[i,x-px]).filter(([i,d])=>d>0&&d<.5);rg.run(t,1e9);sp.forEach((q,i)=>{const j=i%NM;const d=(x-xs[j]);q.visible=d>0&&d<.9;if(q.visible){const dd=d/6;const an=rnd(i)*6.28;q.position.set(xs[j]+Math.cos(an)*dd*3,2.2+Math.abs(Math.sin(an))*dd*3,.2+(rnd(i+3)-.5)*dd*3);q.material.opacity=1-d/.9}});
  look(cam,[x-3.5,lerp(2.4,3.2,pr(t,a,b)),lerp(13,12,pr(t,a,b))],[x+1.8,1.6,0],.04*Math.sin(t*3));draw(s,cam,[.5,.5,.8],1.05)}});
// ---------- 9 money rains on the skyline ----------
let CITY;const city=()=>CITY??=(()=>{const s=studio({world:'day',floorY:0,keyP:[-6,12,8],keyI:1.5,hemi:1,far:90});const B=new T.InstancedMesh(new T.BoxGeometry(1,1,1),mat('#ffffff',{roughness:.5}),260),o=new T.Object3D(),cc=new T.Color();const pal=['#4a8bff','#35c9a4','#ff9a3c','#b86cff','#ff6f91','#e7eef7'];
 for(let i=0;i<260;i++){const x=(rnd(i)-.5)*40,z=-rnd(i+400)*60+6;if(Math.abs(x)<2.6&&z>-56)continue;const h=2+rnd(i+90)*12*(1+(1-Math.abs(x)/20)*.5);o.position.set(x,h/2,z);o.scale.set(1.6+rnd(i+3)*2,h,1.6+rnd(i+7)*2);o.updateMatrix();B.setMatrixAt(i,o.matrix);B.setColorAt(i,cc.set(pal[i%6]))}B.castShadow=B.receiveShadow=true;s.add(B);
 const NC=120,C=new T.InstancedMesh(new T.CylinderGeometry(.5,.5,.12,18),mat(GOLD,{metalness:.9,roughness:.25,emissive:'#6a4a00',emissiveIntensity:.5}),NC);C.frustumCulled=false;s.add(C);const mound=new T.InstancedMesh(new T.CylinderGeometry(.5,.5,.12,18),mat(GOLD,{metalness:.9,roughness:.25,emissive:'#6a4a00',emissiveIntensity:.5}),260);mound.frustumCulled=false;s.add(mound);
 const o2=new T.Object3D();for(let i=0;i<260;i++){const r=rnd(i)*2.4,an=rnd(i+5)*6.28;o2.position.set(Math.cos(an)*r,Math.max(0,1.2-r*.5)*rnd(i+9)+.06+rnd(i+3)*.25,Math.sin(an)*r);o2.rotation.set(rnd(i+1)*.8,0,rnd(i+2)*.8);o2.scale.setScalar(1);o2.updateMatrix();mound.setMatrixAt(i,o2.matrix)}mound.position.set(0,0,2);return{s,C,NC,o:o2,mound}})();
const rain=(t,cx,cz,spread)=>{const{C,NC,o}=city();for(let i=0;i<NC;i++){const sp=7+rnd(i+30)*6,h=(rnd(i+60)*26-t*sp)%26;const y=h<0?h+26:h;o.position.set(cx+(rnd(i)-.5)*spread,y,cz+(rnd(i+90)-.5)*spread*.9);o.rotation.set(t*(2+rnd(i)*4),0,t*(1+rnd(i+2)*3));o.scale.setScalar(.45+rnd(i+11)*.3);o.updateMatrix();C.setMatrixAt(i,o.matrix)}C.instanceMatrix.needsUpdate=true};
const cashHUD=(t,a,b)=>{const n=5.4*eo(pr(t,a,b));window.HUD={n:'$'+n.toFixed(1)+'B',sub:'LOST BY BIG US FIRMS'}};
shot(L[8][0],()=>t=>{const{s,mound}=city();mound.visible=false;rain(t,0,-6,12);cashHUD(t,wt(8,6),wt(8,8)+.3);const u=pr(t,L[8][0],wt(8,8));look(cam,[lerp(-3.5,3.5,eio(u)),lerp(3,11,eio(u)),lerp(10,-4,eio(u))],[0,lerp(4,5,u),lerp(-8,-26,eio(u))],.06*(1-u));draw(s,cam,[.5,.5,.8],1.05)});
shot(wt(8,8)-.3,()=>t=>{const{s,mound}=city();mound.visible=true;mound.position.set(0,0,-1);rain(t,0,-1,6);cashHUD(t,wt(8,6),wt(8,8)+.3);const u=pr(t,wt(8,8)-.3,L[9][0]);look(cam,[lerp(-2.4,2.4,u),lerp(.5,2.3,u),lerp(5,6.4,u)],[0,lerp(2,6,eio(u)),-1],.12*(1-u));draw(s,cam,[.5,.5,.8],1.05)});
// ---------- 10 a grounded plane ----------
let APR;const apron=()=>APR??=(()=>{const s=studio({world:'dusk',floorY:-1.6,keyP:[-5,10,8],keyI:1.6,hemi:.95,far:90});const fl=mesh(new T.BoxGeometry(80,.1,80),mat('#3a3f57',{roughness:.6}),[0,-1.68,-10],false);s.add(fl);
 for(let i=0;i<9;i++)s.add(mesh(new T.BoxGeometry(.3,.02,3),mat('#ffd23f'),[0,-1.6,6-i*7],false));
 const P0=plane('#f4f6fa','#ff3b5c');P0.position.set(0,0,0);s.add(P0);const row=[...Array(6)].map((_,i)=>{const p=plane('#f4f6fa',['#ff3b5c','#35c9a4','#ffd23f','#4a8bff','#b86cff','#ff9a3c'][i]);p.position.set(i%2?-9:9,0,-8-i*9);p.rotation.y=i%2?.5:Math.PI-.5;s.add(p);return p});
 const lb=label('~$500M',3.8,{k:.4,color:'#fff',bg:'#c01830',stroke:'#4a0612'});s.add(lb);const NC=60,C=new T.InstancedMesh(new T.CylinderGeometry(.34,.34,.08,16),mat(GOLD,{metalness:.9,roughness:.25,emissive:'#6a4a00',emissiveIntensity:.5}),NC);C.frustumCulled=false;s.add(C);
 return{s,P0,row,lb,C,NC,o:new T.Object3D()}})();
const coinsOut=(t,t0)=>{const{C,NC,o}=apron();for(let i=0;i<NC;i++){const d=((t-t0)*1.1+rnd(i)*2)%2.4;const sx=(rnd(i+9)-.5)*3.5;o.position.set(sx+Math.sin(d*3+i)*.3,-.4-d*d*1.6+d*.9,(rnd(i+3)-.5)*3);o.rotation.set(d*6+i,0,d*4);o.scale.setScalar(d<2?1:0);o.updateMatrix();C.setMatrixAt(i,o.matrix)}C.instanceMatrix.needsUpdate=true};
shot(L[9][0],()=>t=>{const{s,P0,row,lb}=apron();const a=L[9][0],u=pr(t,a,wt(9,6));P0.rotation.y=lerp(.4,-.5,eio(u));row.forEach(p=>p.visible=false);lb.visible=false;coinsOut(t,a);const n=Math.round(500*eo(pr(t,wt(9,5),wt(9,7)+.2)));window.HUD={n:'$'+n+'M',sub:'ONE AIRLINE'};
 look(cam,[lerp(-13,9,eio(u)),lerp(2,4.2,u),lerp(10,15,u)],[0,.2,0],.07*(1-u));draw(s,cam,[.5,.5,.8],1.05)});
shot(wt(9,6)-.1,()=>t=>{const{s,P0,row,lb}=apron();const a=wt(9,6)-.1,u=pr(t,a,L[10][0]);row.forEach(p=>p.visible=true);P0.rotation.y=-.5;lb.visible=false;coinsOut(t,a);window.HUD={n:'$500M',sub:'ONE AIRLINE'};
 look(cam,[lerp(-2,3,eio(u)),lerp(1.4,2.6,u),lerp(7,-6,eio(u))],[lerp(0,.5,u),.4,lerp(-6,-40,eio(u))],.05*Math.sin(t*1.2));draw(s,cam,[.5,.5,.8],1.05)});
// ---------- 11 loop: one file, the board blue again ----------
shot(L[10][0],()=>{const s=studio({world:'teal',floorY:-1.6,keyP:[3,9,6],keyI:1.5,hemi:.9,far:70});
 const fl=mesh(new T.BoxGeometry(60,.1,60),mat('#fff',{map:(()=>{const x=stripTex.clone();x.repeat.set(18,18);x.needsUpdate=true;return x})(),roughness:.35}),[0,-1.68,-10],false);s.add(fl);
 const B=board();B.position.set(0,3.6,-9);s.add(B);B.flip(1e9,0);const F=fileCard('C-00000291*.sys',BLUE,1.9,2.4);s.add(F);const rg=rings('#5fb4ff',3,.07);rg.rotation.x=Math.PI/2;rg.position.set(0,3.6,-8.5);s.add(rg);const gl=sprite('#ff4a64',7,0);s.add(gl);const dust=points(150,[20,10,16],.07,'#e8f4ff',.45);dust.position.y=3;s.add(dust);const a=L[10][0];
 return t=>{const u=pr(t,a,TOTAL);F.scale.setScalar(.95);F.position.set(0,lerp(.5,1.1,eo(u))+.12*Math.sin(t*3),lerp(2.4,3,u));F.rotation.set(.05*Math.sin(t*2),lerp(.5,-.2,u),.04*Math.sin(t*2.6));gl.position.copy(F.position);gl.material.opacity=.45+.2*Math.sin(t*6);rg.run(t,a,1.4,5.5);
  look(cam,[lerp(1.6,.2,eio(u)),lerp(.8,2.1,u),lerp(15,11,eio(u))],[0,lerp(2.1,3.1,u),-8],.04*(1-u));draw(s,cam,[.5,.5,.8],1.05)}});
shots.sort((a,b)=>a.a-b.a);
window.SHOTS=shots.map(s=>s.a);
window.render3d=t=>{window.HUD=null;let i=shots.findIndex((s,k)=>t<(shots[k+1]?shots[k+1].a:1e9));const s=shots[Math.max(0,i)];s.r??=s.f();s.r(t);return i};
