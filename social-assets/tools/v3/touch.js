import {T,nz,V,cl,lerp,pr,eo,eio,rnd,mat,glow,mesh,canvasTex,sprite,points,draw,look,studio,cam3,label,phone,rings} from './kit3d.js';
const wt=(l,i)=>WORDS.filter(w=>w[3]==l)[i][1],L=LINES;
const CY='#35e0ff',GOLD='#ffc54a',RED='#ff3b4f';
const shots=[];const shot=(a,f)=>shots.push({a,f});
const cam=cam3(44);
const hud=(lab,x,y,d=7)=>{const f=new T.Vector3();cam.getWorldDirection(f);const r=new T.Vector3().crossVectors(f,cam.up).normalize(),u=new T.Vector3().crossVectors(r,f).normalize();lab.position.copy(cam.position).addScaledVector(f,d).addScaledVector(r,x).addScaledVector(u,y);lab.quaternion.copy(cam.quaternion)};
const bump=(t,t0,k=9)=>t<t0?0:Math.exp(-(t-t0)*k);
// ---------- reusable: home screen, flat phone with bendable sensor grid, finger ----------
const ICONS=['#ff5f6d','#ffc371','#4facfe','#43e97b','#a18cd1','#f6d365','#fa709a','#30cfd0','#667eea','#f093fb','#5ee7df','#fccb90','#6a11cb','#fd746c','#38f9d7','#ff9a9e','#a1c4fd','#fbc2eb','#84fab0','#ffd89b','#c471f5','#12c2e9','#f5576c','#43cea2'];
const HOT=9,HX=40+1*118+44,HY=100+2*135+44;
function home(ph,o={}){ph.userData.screen((c,W,H)=>{const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#2a1b7a');g.addColorStop(.55,'#c0407a');g.addColorStop(1,'#ff9a5c');c.fillStyle=g;c.fillRect(0,0,W,H);
 for(let r=0;r<6;r++)for(let k=0;k<4;k++){const i=r*4+k,x=40+k*118+44,y=100+r*135+44;const hot=i===HOT?(o.hot||0):0;c.save();c.translate(x,y);const s=1+.3*hot;c.scale(s,s);c.fillStyle=ICONS[i];c.beginPath();c.roundRect(-44,-44,88,88,22);c.fill();if(hot>0){c.strokeStyle='#fff';c.lineWidth=8;c.stroke()}c.restore()}
 c.fillStyle='rgba(255,255,255,.28)';c.beginPath();c.roundRect(30,930,W-60,110,40);c.fill();for(let k=0;k<4;k++){c.fillStyle=ICONS[(k*5+3)%24];c.beginPath();c.roundRect(52+k*112,950,72,72,18);c.fill()}
 if(o.open>0){c.save();c.beginPath();c.arc(HX,HY,o.open*1250,0,7);c.clip();const q=c.createLinearGradient(0,0,0,H);q.addColorStop(0,'#5ee7df');q.addColorStop(1,'#1d6fe8');c.fillStyle=q;c.fillRect(0,0,W,H);if(o.open>.55){c.fillStyle='#fff';c.beginPath();c.arc(W/2,H/2-40,150,0,7);c.fill();c.fillStyle='#1d6fe8';c.beginPath();c.arc(W/2,H/2-40,110,0,7);c.fill();c.fillStyle='#fff';c.font='900 64px Montserrat, sans-serif';c.textAlign='center';c.fillText('Opened',W/2,H/2+230)}c.restore()}})}
function makeGrid(){const tx=canvasTex(512,1056,(c,W,H)=>{c.strokeStyle='#bff9ff';c.lineWidth=5;for(let i=0;i<=12;i++){c.beginPath();c.moveTo(i*W/12,0);c.lineTo(i*W/12,H);c.stroke()}for(let j=0;j<=25;j++){c.beginPath();c.moveTo(0,j*H/25);c.lineTo(W,j*H/25);c.stroke()}});
 const g=new T.PlaneGeometry(1.36,2.96,36,76);const m=new T.Mesh(g,new T.MeshBasicMaterial({map:tx,transparent:true,opacity:0,depthWrite:false,toneMapped:false,color:new T.Color('#7fefff').multiplyScalar(1.5)}));m.position.z=.125;const base=g.attributes.position.array.slice();
 m.userData.bend=(cx,cy,amp,sg)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const bx=base[i*3],by=base[i*3+1],dx=bx-cx,dy=by-cy,f=Math.exp(-(dx*dx+dy*dy)/(sg*sg));p.setXYZ(i,bx-dx*amp*f,by-dy*amp*f,amp*.5*f)}p.needsUpdate=true};return m}
function flatPhone(sc=1.6){const g=new T.Group();const ph=phone();ph.rotation.x=-Math.PI/2;ph.scale.setScalar(sc);g.add(ph);const grid=makeGrid();ph.add(grid);home(ph);g.userData={ph,grid,top:.125*sc};return g}
function finger(sc=1.3){const g=new T.Group();const sk=mat('#efb48f',{roughness:.55});const f=new T.Group();f.add(mesh(new T.CapsuleGeometry(.24,1.9,10,20),sk,[0,1.19,0]));
 const nail=mesh(new T.SphereGeometry(.15,16,12),mat('#f6d2c2',{roughness:.2}),[0,.62,-.2]);nail.scale.set(1.1,1.7,.4);f.add(nail);
 f.add(mesh(new T.SphereGeometry(.34,18,14),sk,[0,2.4,0]));f.add(mesh(new T.CapsuleGeometry(.3,1.6,8,16),sk,[0,3.4,0]));f.add(mesh(new T.SphereGeometry(.7,20,16),sk,[0,4.5,0]));
 g.add(f);f.rotation.x=-.45;g.scale.setScalar(sc);return g}
// a tip position in the phone's local frame -> grid bend
const tipLocal=(F,ph)=>{ph.updateMatrixWorld(true);return ph.worldToLocal(F.getWorldPosition(new T.Vector3()))};
// ---------- desk scene (shots 1, 7, 11) ----------
function deskScene(){const s=studio({world:'day',floor:false,keyP:[4,8,4],keyI:1.35,hemi:.95,far:70});
 const wood=canvasTex(256,256,(c,w,h)=>{c.fillStyle='#c98b4a';c.fillRect(0,0,w,h);for(let i=0;i<46;i++){c.strokeStyle=`rgba(110,60,20,${.1+rnd(i)*.22})`;c.lineWidth=1+rnd(i+4)*2;c.beginPath();const y=rnd(i+1)*h;c.moveTo(0,y);c.bezierCurveTo(w*.3,y+rnd(i+5)*8-4,w*.6,y+rnd(i+7)*8-4,w,y+rnd(i+9)*6-3);c.stroke()}});wood.wrapS=wood.wrapT=T.RepeatWrapping;wood.repeat.set(3,2);
 s.add(mesh(new T.BoxGeometry(18,1.2,12),mat('#fff',{map:wood,roughness:.5}),[0,-.62,-1]));
 const mug=new T.Group();mug.add(mesh(new T.CylinderGeometry(.62,.55,1.15,28),mat('#f4f1ea',{roughness:.35}),[0,.58,0]));const hd=mesh(new T.TorusGeometry(.32,.09,10,20),mat('#f4f1ea',{roughness:.35}),[.7,.6,0]);mug.add(hd);mug.add(mesh(new T.CylinderGeometry(.5,.5,.04,24),mat('#4a2c1a',{roughness:.2}),[0,1.12,0]));mug.position.set(-3.7,0,-1.2);s.add(mug);
 const plant=new T.Group();plant.add(mesh(new T.CylinderGeometry(.75,.58,1.1,24),mat('#d9694a',{roughness:.6}),[0,.55,0]));for(let i=0;i<9;i++){const l=mesh(new T.SphereGeometry(.5,14,10),mat(i%2?'#2f9e5b':'#45c27a',{roughness:.5}),[Math.cos(i*.7)*.5,1.55+(i%3)*.45,Math.sin(i*.7)*.5]);l.scale.set(.55,1.4,.3);l.rotation.set(Math.sin(i)*.5,i*.7,Math.cos(i)*.6);plant.add(l)}plant.position.set(4.2,0,-3);s.add(plant);
 const nb=mesh(new T.BoxGeometry(2.6,.18,3.4),mat('#4a8bff',{roughness:.5}),[-3.6,.09,1.6]);nb.rotation.y=.35;s.add(nb);s.add(mesh(new T.BoxGeometry(2.4,.06,3.2),mat('#fffdf5'),[-3.6,.21,1.6]).rotateY(.35));
 const lap=new T.Group();lap.add(mesh(new T.BoxGeometry(5,.14,3.4),mat('#9aa6b5',{metalness:.7,roughness:.35}),[0,.07,0]));const sc=mesh(new T.BoxGeometry(5,3.2,.12),mat('#9aa6b5',{metalness:.7,roughness:.35}),[0,1.7,-1.7]);sc.rotation.x=-.18;lap.add(sc);const lcd=mesh(new T.PlaneGeometry(4.6,2.8),new T.MeshBasicMaterial({color:'#3a6fe0',toneMapped:false}),[0,1.7,-1.63]);lcd.rotation.x=-.18;lap.add(lcd);lap.position.set(1.2,0,-5.2);lap.rotation.y=.1;s.add(lap);
 const d=points(120,[16,7,10],.07,'#ffffff',.45);d.position.y=3;s.add(d);
 const pg=flatPhone(1.6);pg.rotation.y=-.35;pg.position.set(.15,.18,.2);s.add(pg);
 const F=finger(1.75);s.add(F);const rg=rings(CY,3,.035);s.add(rg);const fl=sprite('#e8fcff',4.5,0);s.add(fl);
 const arcs=[...Array(44)].map((_,i)=>{const q=sprite(i%2?'#7fefff':'#ffffff',.26,0);s.add(q);return q});
 return{s,F,mug,plant,lap,pg,ph:pg.userData.ph,grid:pg.userData.grid,rg,fl,arcs}}
let D1;const desk=()=>D1??=deskScene();
const FSTART=V(-1.6,6.6,-2.6);
function fingerAt(F,tipW,tilt=-.45){F.position.copy(tipW)}
function arcFlow(S,F,t,on,spd=1.4){const tip=F.getWorldPosition(new T.Vector3());S.arcs.forEach((q,i)=>{const u=((t*spd*(.8+rnd(i)*.5)+rnd(i+7))%1);const a=rnd(i+3)*6.28,r=(.2+rnd(i+11)*1.3)*(1-u*.9);const sx=tip.x+Math.cos(a)*r,sz=tip.z+Math.sin(a)*r*1.3;q.position.set(sx,lerp(.26,tip.y+.15,u*u),sz);q.material.opacity=on*.95*Math.sin(Math.PI*u);q.visible=on>.01})}
// ---------- 1 HOOK: a giant finger crashes onto a phone on a desk ----------
shot(0,()=>{const S=desk(),F=S.F;const tap=.9,tipY=S.pg.userData.top+.18+.06;
 return t=>{const k=pr(t,-.7,tap),e=k*k*(1.5-.5*k);const hit=bump(t,tap,5);const lift=eio(pr(t,1.55,2.5));
  const tx=lerp(-1.2,.1,e),tz=lerp(-3.2,.5,e);const ty=t<tap?lerp(2.9,tipY,Math.min(1,e)):lerp(tipY-.05*bump(t,tap,14),tipY+2.2,lift);const ox=lerp(0,.1,lift);F.position.set(tx,ty,tz);F.rotation.set(0,lerp(.3,-.1,e),0);
  const loc=tipLocal(F,S.ph);S.grid.userData.bend(loc.x,loc.y,t<tap?0:.55*Math.exp(-(t-tap)*1.1)*(1-.5*lift)*(1+.12*Math.sin((t-tap)*22)),.45);S.grid.material.opacity=t<tap?0:.9*Math.exp(-(t-tap-.4)*.8);
  S.pg.position.y=.18-.07*bump(t,tap,14)+.0;S.mug.position.y=.5*bump(t,tap,4)*Math.abs(Math.sin((t-tap)*13));S.mug.rotation.z=.12*bump(t,tap,5)*Math.sin((t-tap)*25);S.plant.rotation.z=.07*bump(t,tap,5)*Math.sin((t-tap)*18);S.lap.position.y=.25*bump(t,tap,5)*Math.abs(Math.sin((t-tap)*11));S.pg.rotation.z=.012*bump(t,tap,8)*Math.sin((t-tap)*40);
  S.rg.position.set(tx,S.pg.userData.top+.2,tz);S.rg.run(t,tap,.9,3.6);S.fl.position.set(tx,.7,tz);S.fl.material.opacity=1*bump(t,tap,7);S.fl.scale.setScalar(4.5+3*bump(t,tap,6));
  home(S.ph,{hot:t>=tap?Math.min(1,(t-tap)*8):0,open:cl((t-tap-.25)/.8)*eo(1)});arcFlow(S,F,t,t>tap&&t<2.0?1:0,1.8);
  const c=pr(t,0,2.2);look(cam,[lerp(4.2,1.0,eio(c))+Math.sin(t*70)*.12*bump(t,tap,8),lerp(4.4,2.8,c)+Math.cos(t*60)*.09*bump(t,tap,8),lerp(10.5,6.4,eio(c))],[.1,.5,0],.12*(1-c));draw(S.s,cam,[.55,.5,.75],1.05)}});
// ---------- 2 pressure gauge stays at zero ----------
shot(L[1][0],()=>{const s=studio({world:'day',floorY:-.8,keyP:[-3,8,6],keyI:1.4,hemi:.95});const ped=mesh(new T.CylinderGeometry(2.4,2.6,1.6,40),mat('#f2f4f8',{roughness:.35}),[.4,-.8,0]);s.add(ped);
 const pg=flatPhone(1.45);pg.position.set(.4,.18,.2);pg.rotation.y=.28;s.add(pg);const F=finger(1.3);s.add(F);
 const dial=new T.Group();const face=canvasTex(512,512,(c,W,H)=>{c.fillStyle='#fffdf5';c.beginPath();c.arc(256,256,250,0,7);c.fill();c.strokeStyle='#1c2440';c.lineWidth=10;c.stroke();c.fillStyle='#ff3b4f';c.beginPath();c.moveTo(256,256);c.arc(256,256,225,.1,.78);c.closePath();c.fill();c.fillStyle='#fffdf5';c.beginPath();c.arc(256,256,160,0,7);c.fill();c.strokeStyle='#1c2440';c.lineWidth=7;for(let i=0;i<=10;i++){const a=Math.PI*(.75+1.5*i/10);c.beginPath();c.moveTo(256+Math.cos(a)*170,256+Math.sin(a)*170);c.lineTo(256+Math.cos(a)*215,256+Math.sin(a)*215);c.stroke()}c.fillStyle='#1c2440';c.font='900 52px Montserrat, sans-serif';c.textAlign='center';c.fillText('FORCE',256,370);c.font='900 40px Montserrat';c.fillText('0',108,330)});
 dial.add(mesh(new T.CylinderGeometry(1.6,1.6,.3,48),mat('#1c2440',{roughness:.4}),[0,0,0]).rotateX(Math.PI/2));const fm=new T.Mesh(new T.CircleGeometry(1.5,48),new T.MeshBasicMaterial({map:face,toneMapped:false}));fm.position.z=.17;dial.add(fm);
 const needle=new T.Group();needle.add(mesh(new T.BoxGeometry(1.25,.09,.06),mat('#ff3b4f',{roughness:.3}),[.62,0,0]));needle.add(mesh(new T.CylinderGeometry(.14,.14,.1,16),mat('#1c2440'),[0,0,0]).rotateX(Math.PI/2));needle.position.z=.25;dial.add(needle);dial.position.set(-1.7,3.5,-.6);dial.rotation.y=.3;s.add(dial);
 const x=label('0',1.0,{k:1,color:'#fff',bg:'#1c2440',size:700});x.visible=false;s.add(x);
 const rg=rings(CY,3,.035);s.add(rg);const fl=sprite('#e8fcff',4,0);s.add(fl);const pk=wt(1,2);
 return t=>{const a=L[1][0],hits=[a+.15,a+.85,pk+.6];let ty=6.5,hx=0;const per=.7;const cyc=((t-a)/per);const ph=cyc%1,step=Math.floor(cyc);const down=ph<.35?eo(ph/.35):1-eo((ph-.35)/.65);ty=lerp(5,pg.userData.top+.18,down);const press=Math.min(1,down);
  F.position.set(.4+.2*Math.sin(step),ty,.3);F.rotation.y=.3;const loc=tipLocal(F,pg.userData.ph);pg.userData.grid.userData.bend(loc.x,loc.y,.5*press*press,.5);pg.userData.grid.material.opacity=.85*press*press;pg.position.y=.18-.1*press*press;ped.position.y=-.8-.04*press*press;
  rg.position.set(.4,pg.userData.top+.2,.3);rg.run(t,a+.3,.8,2.4);needle.rotation.z=-Math.PI*.75+.04*Math.sin(t*50)*press*press;x.visible=t>pk;x.position.set(-1.0,2.2,0);x.scale.setScalar(Math.max(.01,eo(pr(t,pk,pk+.18))));x.rotation.z=.1*Math.sin(t*8);
  fl.position.set(.4,.8,.3);fl.material.opacity=.5*bump(t-per*step,0,0)*0+.7*Math.exp(-ph*9)*(ph>.3&&ph<.5?1:0);
  const c=pr(t,a,L[2][0]);look(cam,[lerp(-3.8,3.6,eio(c)),lerp(2.8,4.0,c),lerp(9,9.2,c)],[lerp(-.6,.2,c),1.5,0],lerp(.1,-.06,c));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- the wires under the glass ----------
function wireScene(bgc='#0b2a5e'){const s=studio({bg:bgc,floor:false,hemi:.9,keyI:1.2,keyP:[2,8,5],fog:.012});s.fog=new T.Fog(bgc,14,48);
 s.add(mesh(new T.BoxGeometry(60,.3,70),new T.MeshStandardMaterial({color:'#a8dcff',transparent:true,opacity:.2,roughness:.05,metalness:.3}),[0,.15,0],false));
 s.add(mesh(new T.BoxGeometry(60,.3,70),mat('#123a80',{roughness:.6}),[0,-1.1,0],false));
 const wm=mat('#8fdcff',{emissive:'#35b6ff',emissiveIntensity:.55,metalness:.4,roughness:.3});const rows=[],cols=[];
 for(let i=0;i<31;i++){const z=-22+i*.75;const w=mesh(new T.BoxGeometry(30,.06,.06),wm,[0,-.3,z],false);s.add(w);rows.push({z})}
 for(let j=0;j<31;j++){const x=-11.25+j*.75;const w=mesh(new T.BoxGeometry(.06,.06,46),wm,[x,-.55,0],false);s.add(w);cols.push({x})}
 const pl=[];for(let i=0;i<70;i++){const q=sprite(i%3?CY:'#ffffff',.4,.95);s.add(q);pl.push({q,row:i%2==0,idx:(i*7)%31,sp:.18+rnd(i)*.22,ph:rnd(i+3)})}
 const upd=(t,boost=1)=>pl.forEach(p=>{const u=((t*p.sp*boost+p.ph)%1);if(p.row)p.q.position.set(lerp(-11,11,u),-.3,rows[p.idx].z);else p.q.position.set(cols[p.idx].x,-.55,lerp(-20,10,u))});
 const hair=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(-8,-.02,-5),V(-3,.0,-1.4),V(1,-.03,.3),V(4,-.01,2.2),V(8,-.03,3.6)]),50,.13,10),mat('#4a2c1a',{roughness:.45}));hair.castShadow=true;hair.visible=false;s.add(hair);
 const d=points(160,[16,8,24],.06,'#9fe8ff',.5);d.position.y=2;s.add(d);return{s,rows,cols,pl,upd,hair}}
// 3 dive down to the wires, with a hair for scale
shot(L[2][0],()=>{const S=wireScene();const lab=label('HUMAN HAIR',2.1,{k:.3,size:125,color:'#fff',bg:'#4a2c1a',stroke:'#2a1308'});lab.visible=false;S.s.add(lab);const hw=wt(2,11);
 return t=>{const a=L[2][0],u=pr(t,a,L[3][0]);S.upd(t,.4);S.hair.visible=t>wt(2,7);const gp=eo(pr(t,wt(2,7),wt(2,7)+.45));S.hair.scale.setScalar(1);S.hair.position.y=lerp(3,0,gp);
  lab.visible=t>hw-.5;lab.position.set(-.5,1.3,.3);lab.scale.setScalar(Math.max(.01,eo(pr(t,hw-.5,hw-.2))));lab.quaternion.copy(cam.quaternion);
  look(cam,[lerp(2.5,-1.6,eio(u)),lerp(12,5.2,eo(u)),lerp(7,5.6,eio(u))],[lerp(0,-.4,u),-.3,lerp(0,.3,u)],lerp(.1,-.05,u));hud(lab,0,.7);draw(S.s,cam,[.4,.5,.9],1.0)}});
// 4 signal racing along every wire (low, fast)
shot(L[3][0],()=>{const S=wireScene('#0b2a5e');
 return t=>{const u=pr(t,L[3][0],L[4][0]);S.upd(t,2.4);const x=lerp(-5,5,eio(u));look(cam,[x,lerp(2.4,1.2,u),lerp(6,2.6,u)],[x+lerp(.5,2.5,u),-.4,lerp(-3,-6,u)],lerp(.12,-.1,u));draw(S.s,cam,[.6,.55,.7],1.05)}});
// ---------- 5 you are a conductor ----------
function person(){const g=new T.Group();const sk=mat('#cfeaff',{roughness:.35,emissive:'#2aa7ff',emissiveIntensity:.55});const add=(geo,p,r=[0,0,0],sc=[1,1,1])=>{const m=mesh(geo,sk,p);m.rotation.set(...r);m.scale.set(...sc);g.add(m)};
 add(new T.SphereGeometry(.5,24,18),[0,3.85,0]);add(new T.CylinderGeometry(.18,.22,.3,12),[0,3.38,0]);add(new T.CapsuleGeometry(.52,1.35,10,20),[0,2.35,0],[0,0,0],[1,1,.62]);
 add(new T.CapsuleGeometry(.17,1.25,8,14),[-.88,2.3,0],[0,0,.14]);add(new T.CapsuleGeometry(.17,1.25,8,14),[.88,2.3,0],[0,0,-.14]);add(new T.CapsuleGeometry(.22,1.5,8,14),[-.3,.85,0],[0,0,.03]);add(new T.CapsuleGeometry(.22,1.5,8,14),[.3,.85,0],[0,0,-.03]);return g}
shot(L[4][0],()=>{const s=studio({bg:'#07163a',floorC:'#0a2257',grid:'#3fd0ff',floorY:0,hemi:.9,keyI:1.2,keyP:[3,8,5],fog:.02});s.fog=new T.Fog('#07163a',12,40);const P=person();s.add(P);P.scale.setScalar(1);
 const aura=sprite('#4cc9ff',9,.5);aura.position.y=2.4;s.add(aura);const rg=rings(CY,3,.05);rg.position.y=.05;s.add(rg);
 const bands=[...Array(4)].map(()=>{const m=new T.Mesh(new T.TorusGeometry(1,.035,8,64),glow('#7fefff',1.8,{transparent:true,opacity:0,depthWrite:false}));m.rotation.x=-Math.PI/2;s.add(m);return m});
 const mo=[...Array(60)].map((_,i)=>{const q=sprite(i%2?'#7fefff':'#ffffff',.22,0);s.add(q);return q});const gl=label('YOU',2.2,{k:.5,size:300,color:'#fff',bg:'#1264d6',stroke:'#041b4a'});gl.visible=false;s.add(gl);const cw=wt(4,5);
 return t=>{const a=L[4][0],u=pr(t,a,L[5][0]);rg.run(t,a,1.1,3.6);bands.forEach((m,i)=>{const v=((t*.55+i/4)%1);m.position.y=.2+v*4.3;m.scale.setScalar(.85+.25*Math.sin(v*6));m.material.opacity=.95*Math.sin(Math.PI*v)});
  mo.forEach((q,i)=>{const v=((t*(.5+rnd(i)*.6)+rnd(i+9))%1),an=rnd(i+2)*6.28+t*1.4;const r=.9+.4*rnd(i+4);q.position.set(Math.cos(an)*r,v*4.4,Math.sin(an)*r*.7);q.material.opacity=.9*Math.sin(Math.PI*v)});
  aura.material.opacity=.4+.12*Math.sin(t*6)+.3*bump(t,cw,4);gl.visible=t>cw-.2;gl.position.set(0,4.9,0);gl.quaternion.copy(cam.quaternion);gl.scale.setScalar(Math.max(.01,eo(pr(t,cw-.2,cw+.1))));
  const an=lerp(.9,-.7,eio(u));look(cam,[Math.sin(an)*11,lerp(1.2,3.2,u),Math.cos(an)*11],[0,lerp(2.5,2.3,u),0],lerp(.1,-.06,u));draw(s,cam,[.65,.55,.65],1.05)}});
// ---------- 6 finger lands on the wires: the crossing lights up ----------
let W6;const w6=()=>W6??=(()=>{const S=wireScene('#06183a');const nx=1,nz=-1,xi=6,zi=7;const X=S.cols[xi].x,Z=S.rows[zi].z;
 const rl=mesh(new T.BoxGeometry(15,.13,.13),glow(GOLD,1.6,{transparent:true,opacity:0}),[0,-.3,Z],false),cl2=mesh(new T.BoxGeometry(.13,.13,23),glow(GOLD,1.6,{transparent:true,opacity:0}),[X,-.55,0],false);S.s.add(rl,cl2);
 const node=sprite('#ffd24a',2.4,0);node.position.set(X,-.1,Z);S.s.add(node);const nd=mesh(new T.SphereGeometry(.22,18,14),glow(GOLD,2),[X,-.2,Z],false);nd.visible=false;S.s.add(nd);
 const rg=rings(GOLD,3,.04);rg.position.set(X,.0,Z);S.s.add(rg);const F=finger(1.2);S.s.add(F);const ret=new T.Group();for(let i=0;i<4;i++){const b=mesh(new T.BoxGeometry(.7,.05,.1),glow('#ffffff',1.6),[0,0,0],false);b.position.set(Math.cos(i*1.5708)*1.15,0,Math.sin(i*1.5708)*1.15);b.rotation.y=-i*1.5708;ret.add(b)}ret.position.set(X,.05,Z);ret.visible=false;S.s.add(ret);
 const lab=label('CHANGE',3,{k:.3,color:'#1c1300',bg:GOLD});lab.visible=false;S.s.add(lab);return{...S,X,Z,rl,cl2,node,nd,rg,F,ret,lab}})();
shot(L[5][0],()=>{const S=w6(),a=L[5][0],lt=wt(5,3),cg=wt(5,5),ex=wt(5,10);
 return t=>{S.upd(t,1.1);const k=pr(t,a-.1,lt),e=k*k;const hit=t>=lt;const ty=hit?.12+.02*Math.sin((t-lt)*30)*bump(t,lt,10):lerp(6.5,.12,e);S.F.position.set(S.X+lerp(-1.4,0,e),ty,S.Z+lerp(-3,0,e));S.F.rotation.y=.2;S.F.visible=true;
  const on=hit?1:0;S.rl.material.opacity=S.cl2.material.opacity=on*(.7+.3*Math.sin(t*14));S.nd.visible=hit;S.node.material.opacity=hit?.9:0;S.rg.run(t,lt,.9,2.4);
  S.lab.visible=t>cg-.1;S.lab.position.set(S.X-2.4,1.9,S.Z-.8);S.lab.quaternion.copy(cam.quaternion);S.lab.scale.setScalar(Math.max(.01,eo(pr(t,cg-.1,cg+.12))));
  const u=pr(t,a,ex);look(cam,[lerp(S.X-5,S.X+3,eio(u)),lerp(8.5,6,u),lerp(S.Z+7,S.Z+4.5,u)],[S.X,-.2,S.Z],lerp(.1,-.05,u));draw(S.s,cam,[.6,.55,.65],1.1)}});
shot(wt(5,10)-.15,()=>{const S=w6(),a=wt(5,10)-.15,lt=wt(5,3);
 return t=>{S.upd(t,1.1);const u=pr(t,a,L[6][0]);S.F.visible=u<.25;S.F.position.set(S.X,.12+lerp(0,3,eo(pr(u,.15,.3))),S.Z);S.lab.visible=false;S.ret.visible=true;S.ret.rotation.y=t*1.2;const sc=lerp(2.4,.8,eo(pr(u,0,.45)));S.ret.scale.setScalar(sc);S.rg.run(t,lt,.9,2.4);S.nd.scale.setScalar(1+.25*Math.sin(t*12));
  look(cam,[lerp(S.X+1.2,S.X-.4,eio(u)),lerp(3.2,6.2,eio(u)),lerp(S.Z+1.8,S.Z+.4,u)],[S.X,-.2,S.Z],lerp(-.1,.2,u));draw(S.s,cam,[.65,.55,.65],1.1)}});
// ---------- 7 the phone finds the spot: the app opens ----------
shot(L[6][0],()=>{const S=desk(),F=S.F;const a=L[6][0],tap=a+.55;
 return t=>{S.fl.material.opacity=0;const lt=t-tap;const k=pr(t,a-.2,tap),e=k*k;const ty=t<tap?lerp(5.5,S.pg.userData.top+.24,e):lerp(S.pg.userData.top+.24,S.pg.userData.top+2.5,eio(pr(t,tap+.7,tap+1.4)));F.position.set(lerp(-.9,.05,e),ty,lerp(-2.2,.4,e));F.rotation.y=.1;
  const loc=tipLocal(F,S.ph);S.grid.userData.bend(loc.x,loc.y,t<tap?0:.5*Math.exp(-lt*1.4),.4);S.grid.material.opacity=t<tap?0:.85*Math.exp(-lt*.9);
  home(S.ph,{hot:t>=tap?Math.min(1,lt*8):0,open:cl((t-tap-.15)/.55)});S.rg.position.set(.05,S.pg.userData.top+.2,.4);S.rg.run(t,tap,.8,2.3);arcFlow(S,F,t,t>tap&&t<tap+.9?1:0,1.6);
  const c=pr(t,a,L[7][0]);look(cam,[lerp(-1.8,1.4,eio(c)),lerp(6.2,4.4,c),lerp(2.8,3.2,c)],[0,0,.2],lerp(.2,-.08,c));draw(S.s,cam,[.5,.5,.75],1.05)}});
// ---------- 8 a woolly glove slams down in the snow: nothing ----------
const knit=canvasTex(256,256,(c,w,h)=>{c.fillStyle='#d8334a';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=32){c.fillStyle=(y/32)%2?'#f6f2ea':'#d8334a';c.fillRect(0,y,w,16)}c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=3;for(let x=0;x<w;x+=12){c.beginPath();c.moveTo(x,0);c.lineTo(x+6,h);c.stroke()}});knit.wrapS=knit.wrapT=T.RepeatWrapping;
const knitM=()=>mat('#fff',{map:knit,roughness:1});
function mitten(){const g=new T.Group();const k=knitM();const m=new T.Group();m.add(mesh(new T.CapsuleGeometry(.62,1.5,10,20),k,[0,1.3,0]));m.add(mesh(new T.CapsuleGeometry(.3,.8,8,14),k,[.62,1.1,.15]).rotateZ(-.7));m.add(mesh(new T.CylinderGeometry(.7,.66,.9,24),mat('#f6f2ea',{map:knit,roughness:1}),[0,3.0,0]));m.add(mesh(new T.SphereGeometry(.75,18,14),mat('#f6f2ea',{roughness:1}),[0,3.65,0]));g.add(m);m.rotation.x=-.4;return g}
shot(L[7][0],()=>{const s=studio({world:'day',floor:false,keyP:[-3,9,5],keyI:1.6,hemi:1.0,far:60});
 const snow=mesh(new T.PlaneGeometry(90,90),mat('#f4f9ff',{roughness:.9}),[0,-2.2,0]);snow.rotation.x=-Math.PI/2;s.add(snow);
 const bench=new T.Group();bench.add(mesh(new T.BoxGeometry(11,.5,4.2),mat('#8a5a30',{roughness:.7}),[0,-.25,0]));for(const x of[-4.6,4.6])bench.add(mesh(new T.BoxGeometry(.5,1.9,3.6),mat('#3b2a1e'),[x,-1.2,0]));const cap=mesh(new T.BoxGeometry(11.2,.25,4.4),mat('#ffffff',{roughness:.9}),[0,.05,0]);cap.scale.set(.96,1,.8);bench.add(cap);s.add(bench);
 for(let i=0;i<5;i++){const t2=new T.Group();t2.add(mesh(new T.CylinderGeometry(.18,.28,1.4+i*.3,10),mat('#5a3d28'),[0,.9+i*.15,0]));for(let j=0;j<3;j++)t2.add(mesh(new T.ConeGeometry(1.2-j*.25,1.6,10),mat('#2d6a4f',{roughness:.8}),[0,2+j*.9+i*.15,0]));t2.position.set(-9+i*4.5,-2.2,-8-rnd(i)*4);t2.scale.setScalar(1.3);s.add(t2)}
 const pg=flatPhone(1.5);pg.position.set(0,.15,.1);pg.rotation.y=.3;s.add(pg);pg.userData.grid.material.opacity=.0;const M=mitten();s.add(M);
 const sn=points(600,[22,14,16],.11,'#ffffff',.85);sn.position.y=4;s.add(sn);const lab=label('NOTHING',1.5,{k:.3,size:150,color:'#fff',bg:'#5a6578',stroke:'#2a3140'});lab.visible=false;s.add(lab);const rg=rings('#9fb4cc',2,.03);s.add(rg);
 const go=wt(7,4)-.05;
 return t=>{const a=L[7][0];const e=pr(t,a-.05,go),ee=e*e;const hit=t>=go;M.position.set(lerp(-1.2,.05,ee),hit?pg.userData.top+.05+.0*0+.12*bump(t,go,12)*Math.abs(Math.sin((t-go)*22)):lerp(7.5,pg.userData.top+.05,ee),lerp(-2.6,.2,ee));M.rotation.y=.3;
  sn.position.y=4-((t*1.4)%7)*0;const p=sn.geometry.attributes.position;
  pg.position.y=.15-.06*bump(t,go,12);lab.visible=false;lab.position.set(2.0,2.4,1.2);lab.quaternion.copy(cam.quaternion);lab.scale.setScalar(Math.max(.01,eo(pr(t,go+.15,go+.4))));rg.position.set(.05,pg.userData.top+.2,.2);rg.run(t,go,.8,1.8);
  const c=pr(t,a,L[8][0]);look(cam,[lerp(-5.5,4.2,eio(c)),lerp(2.8,3.4,c),lerp(6.8,6.2,c)],[0,.7,0],lerp(.1,-.06,c));hud(lab,.95,.8);draw(s,cam,[.4,.5,.85],1.0)}});
// ---------- 9 cross-section: the signal stops at the cloth ----------
shot(L[8][0],()=>{const S=wireScene('#07183a');const F=finger(1.2);const sleeve=mesh(new T.CapsuleGeometry(.33,1.9,10,20),knitM(),[0,1.19,0]);const sg=new T.Group();sg.add(sleeve);F.add(sg);S.s.add(F);F.position.set(0,.34,0);F.rotation.set(0,0,0);
 const arcs=[...Array(36)].map((_,i)=>{const q=sprite(i%2?'#7fefff':'#ffffff',.3,0);S.s.add(q);return q});const x=label('X',1.3,{k:1,color:'#ff3b4f',bg:'#101a33',size:760});x.visible=false;S.s.add(x);const rg=rings('#6a7a96',2,.03);rg.position.set(0,.31,0);S.s.add(rg);const cgt=wt(8,2),a=L[8][0];
 return t=>{S.upd(t,.9);const d=Math.exp(-0);const dn=eo(pr(t,a-.1,a+.35));F.position.y=lerp(2.2,.34,dn);arcs.forEach((q,i)=>{const u=((t*(1.1+rnd(i)*.7)+rnd(i+5))%1);const an=rnd(i+8)*6.28,r=rnd(i+2)*.9;const ys=-.3+u*.62;q.position.set(Math.cos(an)*r,ys,Math.sin(an)*r);q.material.opacity=(u<.99?.9:0)*Math.sin(Math.PI*Math.min(1,u*1.1))*(dn>.9?1:0)});
  rg.run(t,a+.35,.9,1.4);x.visible=t>cgt;x.position.set(1.7,1.7,.5);x.quaternion.copy(cam.quaternion);x.scale.setScalar(Math.max(.01,eo(pr(t,cgt,cgt+.2))*(1+.1*Math.sin(t*9))));
  const c=pr(t,a,L[9][0]);look(cam,[lerp(-2.6,2.2,eio(c)),lerp(.7,1.5,c),lerp(4.6,3.4,c)],[0,.5,0],lerp(.08,-.05,c));draw(S.s,cam,[.6,.55,.65],1.1)}});
// ---------- 10 one drop of water sets it off ----------
shot(L[9][0],()=>{const s=studio({world:'day',floor:false,keyP:[3,9,4],keyI:1.5,hemi:1.0,far:60});const tbl=mesh(new T.BoxGeometry(16,1,12),mat('#e8edf3',{roughness:.5}),[0,-.5,0]);s.add(tbl);
 const pg=flatPhone(1.5);pg.position.set(0,.2,0);pg.rotation.y=-.2;s.add(pg);const w=mesh(new T.SphereGeometry(.5,28,20),new T.MeshStandardMaterial({color:'#5fc8ff',emissive:'#2a8fe0',emissiveIntensity:.5,transparent:true,opacity:.9,roughness:.03,metalness:0,envMapIntensity:2.2}),null,false);s.add(w);
 const sp=[...Array(14)].map((_,i)=>{const q=mesh(new T.SphereGeometry(.07,10,8),new T.MeshStandardMaterial({color:'#cfeeff',transparent:true,opacity:.7,roughness:.05}),null,false);s.add(q);return q});
 const rg=rings(GOLD,3,.04);s.add(rg);const fl=sprite('#fff6d8',4,0);s.add(fl);const go=wt(9,2)+.05,a=L[9][0],top=pg.userData.top;
 for(let i=0;i<3;i++){const r=mesh(new T.CylinderGeometry(.015,.015,2.2,6),glow('#e8f6ff',1.2,{transparent:true,opacity:.5}),[(i-1)*2.5,5,-3-i],false);s.add(r);r.userData.sp=i}
 return t=>{const e=pr(t,a-.05,go);const hit=t>=go;w.position.set(.1,hit?top+.07:lerp(4.6,top+.5,e*e),.2);const sq=hit?1-eo(pr(t,go,go+.12))*.78:1;w.scale.set(hit?1+.7*(1-sq):1,hit?sq*.7+.3:1.15,hit?1+.7*(1-sq):1.15);
  const loc=tipLocal(w,pg.userData.ph);pg.userData.grid.userData.bend(loc.x,loc.y,hit?.5*Math.exp(-(t-go)*1.2):0,.5);pg.userData.grid.material.opacity=hit?.9*Math.exp(-(t-go-.3)*.9):0;
  sp.forEach((q,i)=>{const u=pr(t,go,go+.6),an=i*.45+rnd(i)*.3,r=.25+u*1.4*(.5+rnd(i+2)),h=Math.sin(Math.PI*u)*(.7+rnd(i+6)*1.1);q.visible=hit&&u<1;q.position.set(.1+Math.cos(an)*r,top+.1+h,.2+Math.sin(an)*r)});
  rg.position.set(.1,top+.2,.2);rg.run(t,go,.8,2.4);fl.position.set(.1,top+.6,.2);fl.material.opacity=.9*bump(t,go,8);home(pg.userData.ph,{hot:hit?Math.min(1,(t-go)*8):0,open:0});
  const c=pr(t,a,L[10][0]);look(cam,[lerp(3.4,-2.4,eio(c)),lerp(2.2,4.4,eio(c)),lerp(5.4,4.6,c)],[.1,.8,.2],lerp(.12,-.1,c));draw(s,cam,[.5,.5,.8],1.05)}});
// ---------- 11 loop: the same finger, now shown as electricity ----------
shot(L[10][0],()=>{const S=desk(),F=S.F;const a=L[10][0],tipY=S.pg.userData.top+.24;
 return t=>{S.fl.material.opacity=0;const q=pr(t,a,wt(10,6)+.6),lf=eio(pr(t,wt(10,6)+.7,TOTAL-.15));const ty=tipY+lf*(4.0-tipY);F.position.set(lerp(.1,-.86,lf),ty,lerp(.5,-2.2,lf));F.rotation.y=lerp(-.1,.22,lf);
  const loc=tipLocal(F,S.ph);S.grid.userData.bend(loc.x,loc.y,.3+.12*Math.sin(t*9),.45);S.grid.material.opacity=.9*(1-lf);S.rg.position.set(F.position.x,S.pg.userData.top+.2,F.position.z);S.rg.run(t,a,.9,2.4);
  home(S.ph,{hot:.6*(1-lf),open:0});arcFlow(S,F,t,1-lf,1.7);
  const c=pr(t,a,TOTAL);look(cam,[lerp(.8,2.4,eio(c)),lerp(3.6,3.6,c),lerp(6.5,9.2,eio(c))],[.1,.5,0],lerp(-.06,.05,c));draw(S.s,cam,[.55,.5,.75],1.05)}});
shots.sort((a,b)=>a.a-b.a);
window.SHOTS=shots.map(s=>s.a);
window.render3d=t=>{window.HUD=null;let i=shots.findIndex((s,k)=>t<(shots[k+1]?shots[k+1].a:1e9));const s=shots[Math.max(0,i)];s.r??=s.f();s.r(t);return i};
