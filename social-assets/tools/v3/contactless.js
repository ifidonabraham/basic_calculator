import {T,nz,V,cl,lerp,pr,eo,eio,rnd,mat,glow,mesh,canvasTex,sprite,points,draw,look,studio,cam3,label,rrShape,pulses,rings,payReader,bankCard,battery,marketStall} from './kit3d.js';
const wt=(l,i)=>WORDS.filter(w=>w[3]==l)[i][1],L=LINES;
const GREEN='#22e07a',CY='#35e0ff',GOLD='#ffc54a',RED='#ff2d4a';
const shots=[];const shot=(a,f)=>shots.push({a,f});
const cam=cam3(44);
const bump=(t,t0,k=9)=>t<t0?0:Math.exp(-(t-t0)*k);
const PAD=(r)=>{r.updateMatrixWorld(true);return r.localToWorld(V(0,r.userData.padY+.02,r.userData.padZ))};
// ---------- stall scene (shots 1 and 11) ----------
function stallScene(){const s=studio({world:'warm',floor:false,keyP:[3,9,6],keyI:1.55,hemi:.85,far:60});const st=marketStall(s);
 const rd=payReader();rd.scale.setScalar(1.45);rd.position.set(.9,0,-.3);rd.rotation.y=-.18;s.add(rd);const pad=PAD(rd);
 const card=bankCard();card.scale.setScalar(1.25);s.add(card);const rg=rings(GREEN,3);rg.position.copy(pad);s.add(rg);const fl=sprite('#fff6d8',11,0);fl.position.copy(pad);fl.position.y+=.3;s.add(fl);
 const tr=[...Array(14)].map((_,i)=>{const q=sprite('#ffe6b0',1.1-i*.06,.28*(1-i/14));s.add(q);return q});
 const bat=battery();bat.position.set(-.2,3.7,1.2);bat.scale.setScalar(.01);s.add(bat);
 const d=points(140,[14,7,9],.07,'#fff3dd',.45);d.position.y=2.6;s.add(d);return{s,st,rd,pad,card,rg,fl,tr,bat}}
const P0=V(1.6,4.8,5.6);
const cardPose=(S,t,t0,tap)=>{const k=pr(t,t0,tap),e=k*k;const p=P0.clone().lerp(S.pad.clone().add(V(0,.06,0)),e);p.y+=Math.sin(Math.PI*Math.min(1,k))*.5;return{p,e,k}};
function flyIn(S,t,t0,tap){const{p,e,k}=cardPose(S,t,t0,tap);const c=S.card;c.position.copy(p);c.rotation.set(lerp(-.55,-Math.PI/2,e),lerp(.85,-.18,eo(k)),lerp(.55,0,e));S.tr.forEach((q,i)=>{const q2=cardPose(S,t-.03*(i+1),t0,tap);q.visible=t<tap&&t>t0+.05;q.position.copy(q2.p)})}
let S1;shot(0,()=>{S1=stallScene();const S=S1,tap=.92;
 return t=>{flyIn(S,t,-.25,tap);if(t>=tap)S.card.position.copy(S.pad).add(V(0,.06+.18*bump(t,tap,7)*Math.abs(Math.sin((t-tap)*16)),0));
  const hit=bump(t,tap,5);S.rd.scale.setScalar(1.45*(1+.07*bump(t,tap,8)));S.card.userData.power(t>=tap?.55+.9*hit:0);S.rg.run(t,tap,1,4.2);S.fl.material.opacity=.9*bump(t,tap,9);S.rd.userData.set(t>=tap+.1?'PAID':'READY',t>=tap+.1?'#12a85a':'#10213f',t>=tap+.1?'#fff':'#7fe8ff');S.rd.userData.pad.material.color.set(t>=tap?'#7dffb2':'#9fd8ff').multiplyScalar(1+.8*hit);
  S.st.piles.forEach((g,i)=>g.position.y=.25*bump(t,tap,6)*Math.abs(Math.sin((t-tap)*20+i)));
  const bt=wt(0,5)-.05,q=pr(t,bt,bt+.28);S.bat.scale.setScalar(Math.max(.01,eo(pr(t,bt-.15,bt+.1))*1.0));S.bat.position.set(-.2,3.7+.08*Math.sin(t*6),1.2);S.bat.rotation.set(0,.25*Math.sin(t*3),.06*Math.sin(t*5));S.bat.userData.setX(q);
  const k=pr(t,0,2.5);look(cam,[lerp(5.2,2.0,eio(k))+Math.sin(t*70)*.16*bump(t,tap,8),lerp(5.0,3.8,k)+Math.cos(t*60)*.12*bump(t,tap,8),lerp(15.5,11.6,eio(k))],[.6,1.3,0],lerp(.14,0,pr(t,0,1.4)));draw(S.s,cam,[.55,.5,.75],1.05)}});
// ---------- 2 the sleeping card ----------
shot(L[1][0],()=>{const s=studio({world:'day',floorY:-1.5,keyP:[-3,8,6],keyI:1.6});const tb=mesh(new T.BoxGeometry(12,1.5,6),mat('#c98b4a',{roughness:.55}),[0,-.75,0]);s.add(tb);
 const rd=payReader();rd.scale.setScalar(1.45);rd.position.set(2.5,0,-.2);rd.rotation.y=-.3;s.add(rd);const pad=PAD(rd);
 const card=bankCard();card.scale.setScalar(.95);card.rotation.set(-Math.PI/2+.04,.5,.1);card.position.set(-2.2,.1,.6);s.add(card);
 const zs=[...Array(4)].map((_,i)=>{const z=label(i%2?'z':'Z',.9,{k:1,color:'#fff',stroke:'#2a3f8c',size:860});s.add(z);return z});const q=label('?',2.4,{k:1,color:'#ffd23f',stroke:'#3a1b00',size:900});q.visible=false;s.add(q);
 const rg=rings(GREEN,2);rg.position.copy(pad);s.add(rg);const go=wt(1,7)-.1,a=L[1][0];
 return t=>{zs.forEach((z,i)=>{const u=((t*.55+i/4)%1);z.position.set(-2.2+.5*u+i*.15,.9+u*2.2,.8);z.material.opacity=1;z.scale.setScalar(.6+.6*u);z.visible=t<go});
  const wk=pr(t,wt(1,2)-.05,wt(1,2)+.3);q.visible=wk>0&&t<go+.5;q.position.set(-.4,3.0,1);q.scale.setScalar(Math.max(.01,eo(wk)*(1+.25*Math.sin(Math.PI*wk))*1.0));q.rotation.z=.12*Math.sin(t*6);
  const m=eo(pr(t,go,go+.28));card.position.set(lerp(-2.2,pad.x,m),lerp(.1,pad.y+.06,m)+Math.sin(Math.PI*m)*.7,lerp(.6,pad.z,m));card.rotation.set(lerp(-Math.PI/2+.04,-Math.PI/2,m),lerp(.5,-.3,m),lerp(.1,0,m));card.userData.power(0);rg.run(t,go+.28,.8,2.2);
  rd.userData.pad.material.color.set('#9fd8ff').multiplyScalar(1+.6*bump(t,go+.28,5));
  const k=pr(t,a,L[2][0]);look(cam,[lerp(-6.5,1.8,eio(k)),lerp(3.4,5.2,k),lerp(10.5,12.5,eio(k))],[lerp(-2,.6,k),.3,0],lerp(.12,-.03,k));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 3 the invisible field ----------
let FS;const fieldScene=()=>FS??=(()=>{const s=studio({world:'violet',floorY:-.01,keyP:[2,9,5],keyI:1.4,hemi:.9});const pod=mesh(new T.CylinderGeometry(3.4,3.7,.9,48),mat('#2a2150',{metalness:.5,roughness:.35}),[0,-.45,0]);s.add(pod);
 const rd=payReader();rd.scale.setScalar(1.45);rd.rotation.y=.35;s.add(rd);const pad=PAD(rd);const fg=new T.Group();fg.position.copy(pad);s.add(fg);const pu=[];
 const cols=['#35e0ff','#8f9bff','#7dffb2'];[1.5,2.6,3.9].forEach((Lq,li)=>{for(let m=0;m<8;m++){const pts=[];for(let i=0;i<=60;i++){const th=.12+(Math.PI-.24)*i/60;pts.push(V(Lq*Math.pow(Math.sin(th),3),Lq*Math.pow(Math.sin(th),2)*Math.cos(th),0))}const cv=new T.CatmullRomCurve3(pts);const g=new T.Group();g.rotation.y=m/8*Math.PI*2+li*.2;g.add(mesh(new T.TubeGeometry(cv,60,.035,6),glow(cols[li],1.0),null,false));const p=pulses(cv,3,'#ffffff',.5);g.add(p);pu.push(p);fg.add(g)}});
 const rg=rings(CY,4,.04);rg.position.copy(pad);s.add(rg);const sp=sprite('#7fe8ff',4,.2);sp.position.copy(pad);s.add(sp);
 const card=bankCard();card.scale.setScalar(.95);card.visible=false;s.add(card);const d=points(220,[16,9,16],.06,'#d8c8ff',.55);d.position.y=3;s.add(d);
 const st=[...Array(30)].map((_,i)=>{const q=sprite(i%2?'#7fe8ff':'#ffffff',.3,0);s.add(q);return q});
 return{s,rd,pad,fg,pu,rg,sp,card,st}})();
shot(L[2][0],()=>{const S=fieldScene(),a=L[2][0];
 return t=>{const g=eo(pr(t,a+.1,a+1.6));S.fg.scale.setScalar(Math.max(.01,g));S.pu.forEach((p,i)=>p.run(t+i*.07,.55));S.rg.run(t,a+.1,1.2,5.4);S.sp.material.opacity=.14+.06*Math.sin(t*9);
  const u=pr(t,a,L[3][0]),an=lerp(.5,3.6,eio(u));look(cam,[Math.sin(an)*lerp(11,9.5,u),lerp(1.6,7.6,eio(u)),Math.cos(an)*lerp(11,9.5,u)],[0,lerp(1.2,1.6,u),0],.06*(1-u));draw(S.s,cam,[.5,.5,.8],.95)}});
// ---------- 4 the plastic turns see-through: a coil ----------
shot(L[3][0],()=>{const s=studio({world:'teal',floorY:-2.6,keyP:[-3,8,6],keyI:1.55,hemi:.9});const card=bankCard();card.scale.setScalar(1.2);s.add(card);const d=points(200,[14,9,10],.06,'#d8fff6',.5);d.position.y=1;s.add(d);const rg=rings('#7ff0ff',2,.04);rg.position.set(0,-2.55,0);s.add(rg);
 const a=L[3][0],cw=wt(3,7)-.12;
 return t=>{const x=eo(pr(t,cw,cw+.55));card.userData.xray(x);card.userData.coilPower(.3+.5*x);card.userData.pulses.visible=x>.5;card.userData.pulses.run(t,.2);card.userData.power(0);
  const u=pr(t,a,L[4][0]);card.position.set(0,.2+.15*Math.sin(t*2),0);card.rotation.set(lerp(-.2,-.45,u)+.05*Math.sin(t*1.7),lerp(-.7,.5,eio(u)),Math.PI/2+lerp(.15,-.1,u));rg.run(t,cw,1,3.4);
  look(cam,[lerp(-3,1.2,eio(u)),lerp(1.8,2.4,u),lerp(12.5,9,eio(u))],[0,0,0],lerp(.08,-.04,u));draw(s,cam,[.5,.5,.8],1.05)}});
// ---------- 5 electricity wakes the chip ----------
let CS;const coilScene=()=>CS??=(()=>{const s=studio({world:'dusk',floorY:-3,keyP:[-2,8,6],keyI:1.45,hemi:.9});const card=bankCard();card.scale.setScalar(1.35);card.rotation.set(-.5,.3,Math.PI/2);card.userData.xray(1);s.add(card);
 const dn=[...Array(70)].map((_,i)=>{const q=sprite(i%3?'#7fe8ff':'#ffffff',.34,.8);s.add(q);return q});const fl=sprite('#fff0c0',9,0);s.add(fl);const rg=rings(GOLD,3,.05);s.add(rg);const d=points(180,[14,9,10],.06,'#ffd9b0',.5);d.position.y=1;s.add(d);
 const sp=[...Array(34)].map((_,i)=>{const q=sprite(i%2?'#ffd36b':'#ffffff',.3,0);s.add(q);return q});return{s,card,dn,fl,rg,sp}})();
shot(L[4][0],()=>{const S=CS??coilScene(),a=L[4][0],ee=wt(4,3);
 return t=>{const{card}=S;card.userData.coilPower(lerp(.2,1.3,pr(t,a,ee+.5)));card.userData.pulses.run(t,lerp(.25,.9,pr(t,a,ee+.4)));card.userData.power(0);card.position.set(0,0,0);card.rotation.set(-.5,.3+.35*Math.sin(t*.8),Math.PI/2);
  S.dn.forEach((q,i)=>{const u=((t*(.9+rnd(i)*.8)+rnd(i+5))%1);q.position.set((rnd(i+9)-.5)*5.6,lerp(6,.4,u*u),(rnd(i+3)-.5)*3.6+1.2*(1-u));q.material.opacity=.85*Math.sin(Math.PI*u)});S.fl.material.opacity=0;S.sp.forEach(q=>q.visible=false);
  const u=pr(t,a,wt(4,6)-.2);look(cam,[lerp(-5.5,3.5,eio(u)),lerp(3.6,2.0,u),lerp(9.5,8,u)],[lerp(-.8,.5,u),0,0],lerp(-.1,.06,u));draw(S.s,cam,[.55,.5,.75],1.05)}});
shot(wt(4,6)-.2,()=>{const S=CS??coilScene(),a=wt(4,6)-.2,wk=wt(4,9),ch=wt(4,11);
 return t=>{const{card}=S;const pw=eo(pr(t,wk-.1,ch+.05));card.userData.coilPower(.8);card.userData.pulses.run(t,.9);card.userData.power(Math.min(1.25,pw*.9+.5*bump(t,ch,5)*(t>=ch)));
  S.dn.forEach((q,i)=>{const u=((t*(.9+rnd(i)*.8)+rnd(i+5))%1);q.position.set((rnd(i+9)-.5)*5.6,lerp(6,.4,u*u),(rnd(i+3)-.5)*3.6+1.2*(1-u));q.material.opacity=.7*Math.sin(Math.PI*u)});
  card.updateMatrixWorld(true);const cp=V(-.95,.2,.06);card.localToWorld(cp);S.fl.position.copy(cp);S.fl.scale.setScalar(3.6);S.fl.material.opacity=.55*bump(t,ch,7)*(t>=ch);S.rg.position.set(cp.x,cp.y,cp.z);S.rg.rotation.set(0,0,0);S.rg.run(t,ch,.9,2.2);
  const d=Math.max(0,t-ch);S.sp.forEach((q,i)=>{q.visible=d>0&&d<.8;if(q.visible){const an=rnd(i)*6.28,v=1+rnd(i+9)*3;q.position.set(cp.x+Math.cos(an)*v*d,cp.y+Math.abs(Math.sin(an))*v*d-d*d*2,cp.z+(rnd(i+3)-.5)*v*d);q.material.opacity=1-d/.8}});
  const u=pr(t,a,L[5][0]);look(cam,[lerp(-1.2,-2.8,eio(u))+Math.sin(t*80)*.07*bump(t,ch,7)*(t>=ch),lerp(1.4,.4,u),lerp(6.2,5.0,eio(u))],[cp.x*.8,cp.y*.8,0],lerp(.1,-.08,u));draw(S.s,cam,[.45,.5,.85],.95)}});
// ---------- 6 thirteen point five six million swings ----------
let TUN;const tunnel=()=>TUN??=(()=>{const s=studio({world:'mint',floor:false,keyP:[0,6,4],keyI:1.1,hemi:1.0,far:70});const N=40,rs=[];for(let i=0;i<N;i++){const m=new T.Mesh(new T.TorusGeometry(2.8,.07,10,72),glow(i%3?'#35e0ff':i%3==1?'#ffffff':'#ffd23f',1.5));s.add(m);rs.push(m)}
 const bars=[...Array(24)].map((_,i)=>{const b=mesh(new T.BoxGeometry(.12,.12,60),glow('#7fe8ff',1.0),[Math.cos(i/24*6.283)*2.8,Math.sin(i/24*6.283)*2.8,-20],false);s.add(b);return b});return{s,rs,N}})();
shot(L[5][0],()=>{const S=tunnel(),a=L[5][0];
 return t=>{const u=t-a,sp=26;S.rs.forEach((m,i)=>{const z=-((i*2.2-u*sp)%(S.N*2.2))+6;m.position.set(Math.sin(z*.1)*.35,Math.cos(z*.13)*.3,z);const ph=Math.sin(t*60+i*.9);m.scale.setScalar(1+.14*ph)});
  const n=Math.round(13560000*eo(pr(t,a+.1,wt(5,6))));window.HUD={n:n.toLocaleString('en-US'),sub:'SWINGS A SECOND'};look(cam,[0,0,5],[Math.sin(t*3)*.3,Math.cos(t*2)*.2,-20],.12*Math.sin(t*2.2));draw(S.s,cam,[.65,.55,.7],1.0)}});
let WV;const waves=()=>WV??=(()=>{const s=studio({world:'violet',floorY:-3,keyP:[0,9,4],keyI:1.1,far:80});const NX=34,NZ=40,I=new T.InstancedMesh(new T.BoxGeometry(.5,.3,.5),new T.MeshStandardMaterial({color:'#ffffff',roughness:.4}),NX*NZ);I.frustumCulled=false;I.castShadow=true;s.add(I);return{s,I,NX,NZ,o:new T.Object3D(),cc:new T.Color()}})();
shot(wt(5,6)-.05,()=>{const S=waves(),a=wt(5,6)-.05;
 return t=>{const{I,NX,NZ,o,cc}=S;for(let i=0;i<NX;i++)for(let j=0;j<NZ;j++){const x=(i-NX/2)*.62,z=(j-NZ/2)*.62,h=Math.sin(t*9-Math.hypot(x,z)*1.6)*1.2*Math.exp(-Math.hypot(x,z)*.045);o.position.set(x,h,z);o.scale.set(1,1+Math.abs(h)*1.2,1);o.updateMatrix();I.setMatrixAt(i*NZ+j,o.matrix);I.setColorAt(i*NZ+j,cc.setHSL(.5+.17*h,.95,.42+.2*h))}I.instanceMatrix.needsUpdate=I.instanceColor.needsUpdate=true;
  window.HUD={n:'13,560,000',sub:'SWINGS A SECOND'};const u=pr(t,a,L[6][0]);look(cam,[lerp(-9,6,eio(u)),lerp(2.6,5.4,u),lerp(8,5,u)],[0,0,-2],lerp(.1,-.08,u));draw(S.s,cam,[.5,.5,.75],1.05)}});
// ---------- 7 ten centimetres ----------
let DM;const domeScene=()=>DM??=(()=>{const s=studio({world:'warm',floor:false,keyP:[-3,9,6],keyI:1.5,hemi:.85});const g=new T.Mesh(new T.PlaneGeometry(90,90),mat('#7a4a26',{roughness:.9}));g.rotation.x=-Math.PI/2;g.position.y=-.01;g.receiveShadow=true;s.add(g);s.add(mesh(new T.BoxGeometry(12,.9,6),mat('#c98b4a',{roughness:.55}),[0,-.46,0]));
 const rd=payReader();rd.scale.setScalar(1.45);rd.position.set(0,0,.4);s.add(rd);const pad=PAD(rd);const R=3.8;
 const dm=new T.Mesh(new T.SphereGeometry(R,48,24,0,Math.PI*2,0,Math.PI/2),new T.MeshBasicMaterial({color:'#35e0ff',transparent:true,opacity:.13,depthWrite:false,side:2}));dm.position.copy(pad);s.add(dm);
 const wf=new T.Mesh(new T.SphereGeometry(R,24,12,0,Math.PI*2,0,Math.PI/2),new T.MeshBasicMaterial({color:new T.Color('#7ff0ff').multiplyScalar(1.4),wireframe:true,transparent:true,opacity:.28,depthWrite:false}));wf.position.copy(pad);s.add(wf);
 const rt=canvasTex(64,512,(c,w,h)=>{c.fillStyle='#ffd23f';c.fillRect(0,0,w,h);c.fillStyle='#3a2a00';for(let i=0;i<=20;i++){const y=h-i*(h/20);c.fillRect(0,y-3,i%5==0?44:24,5)}});const rl=mesh(new T.BoxGeometry(.4,R,.1),mat('#fff',{map:rt,roughness:.5}),[2.5,R/2,pad.z+.5]);s.add(rl);
 const lb=label('10 CM',2.6,{k:.4,color:'#fff',bg:'#12a85a',stroke:'#05301a'});lb.position.set(0,R+1.2,pad.z+.7);lb.visible=false;s.add(lb);const bad=label('TOO FAR',2.6,{k:.4,color:'#fff',bg:RED,stroke:'#400',size:170});bad.visible=false;s.add(bad);
 const card=bankCard();card.scale.setScalar(.95);s.add(card);const rg=rings(GREEN,3);rg.position.copy(pad);s.add(rg);const d=points(140,[14,7,9],.07,'#fff3dd',.45);d.position.y=2.6;s.add(d);return{s,rd,pad,dm,wf,lb,bad,card,rg,R}})();
const domeAnim=t=>{const S=domeScene(),pad=S.pad,pull=wt(6,5)-.05,out=wt(6,10);const k=eio(pr(t,pull,out+.25));const y=lerp(2.1,5.4,k)+(t<pull?.18*Math.sin(t*5):0);S.card.position.set(pad.x,pad.y+y,pad.z);S.card.rotation.set(-Math.PI/2+1.05+.08*Math.sin(t*2),.35*Math.sin(t*.9),.1*Math.sin(t*1.7));
 const inside=y<S.R*.9,pw=inside?1:Math.max(0,1-pr(t,out-.1,out+.2));S.card.userData.power(pw*.9);S.rd.userData.pad.material.color.set(inside?'#7dffb2':'#9fd8ff').multiplyScalar(inside?1.4:1);S.rg.run(t,inside?L[6][0]:1e9,1,3.2);S.dm.material.opacity=inside?.13:.05;S.wf.material.opacity=inside?.28:.08;
 S.lb.visible=t>wt(6,3)-.05&&inside;S.lb.scale.setScalar(Math.max(.01,eo(pr(t,wt(6,3)-.05,wt(6,3)+.2))*(1+.2*bump(t,wt(6,3),6))));S.bad.visible=!inside&&t>out;S.bad.position.set(pad.x,pad.y+y-1.7,pad.z+1.2);S.bad.scale.setScalar(1+.06*Math.sin(t*14));S.rd.userData.set(inside?'TAP':'WAIT',inside?'#12a85a':'#10213f',inside?'#fff':'#7fe8ff');return S};
shot(L[6][0],()=>t=>{const S=domeAnim(t),u=pr(t,L[6][0],wt(6,5));look(cam,[lerp(-6.5,-2.2,eio(u)),lerp(3.2,4.0,u),lerp(11,12.5,u)],[0,lerp(1.8,2.6,u),S.pad.z],lerp(.1,-.04,u));draw(S.s,cam,[.55,.5,.75],1.05)});
shot(wt(6,5)-.05,()=>t=>{const S=domeAnim(t),u=pr(t,wt(6,5)-.05,L[7][0]);look(cam,[lerp(5.5,-1.5,eio(u)),lerp(4,5.4,u),lerp(13,15.5,u)],[0,lerp(2.6,5.2,eio(u)),S.pad.z],lerp(-.08,.06,u));draw(S.s,cam,[.55,.5,.75],1.05)});
// ---------- 8 the show floor: cards with lights ----------
let EX;const expo=()=>EX??=(()=>{const s=studio({world:'dusk',floorY:0,keyP:[-4,9,6],keyI:1.4,hemi:.9,far:80});const cards=[];
 [[-2.9,'#3b6dff','#9a3bff',1],[2.9,'#ff8a3c','#ff3c8a',-1]].forEach(([x,c1,c2,sd])=>{for(let k=0;k<3;k++){const z=-k*8;s.add(mesh(new T.CylinderGeometry(.8,1.0,2.2,32),mat('#e9edf5',{metalness:.3,roughness:.35}),[x,1.1,z]));s.add(mesh(new T.BoxGeometry(2.4,5.6,.2),mat(c1,{roughness:.5}),[x-sd*1.9,2.8,z-1.2]));s.add(mesh(new T.CylinderGeometry(1.5,1.5,.12,32),glow(c1,.8),[x,.06,z],false));
  const c=bankCard({leds:true,c1,c2,c3:'#ffffff'});c.scale.setScalar(.85);c.position.set(x,3.1,z);s.add(c);cards.push({c,sd})}});
 const bn=label('PARIS',6.5,{k:.36,color:'#fff',bg:'#1b1140',stroke:'#000'});bn.position.set(0,8.4,-14);s.add(bn);const dt=label('DEC 2026',4.2,{k:.3,color:'#ffd23f',bg:'#1b1140',stroke:'#000'});dt.position.set(0,6.4,-14);s.add(dt);
 for(let i=0;i<30;i++){const x=(rnd(i)-.5)*30,z=-rnd(i+3)*40;const l=sprite('#ffd9a0',2.4,.7);l.position.set(x,7+rnd(i+8)*2,z);s.add(l)}const d=points(220,[18,8,40],.07,'#ffe6cf',.5);d.position.set(0,3,-12);s.add(d);return{s,cards}})();
const expoAnim=t=>{const S=expo();S.cards.forEach(({c,sd},i)=>{c.position.y=3.1+.12*Math.sin(t*2+i);c.rotation.set(-.12,sd*.5+Math.sin(t*.8+i)*.15,-sd*.05);const lt=wt(7,9);c.userData.leds(i<2?pr(t,lt,lt+.55):0)});return S};
shot(L[7][0],()=>t=>{const S=expoAnim(t),u=pr(t,L[7][0],wt(7,8));look(cam,[lerp(-.3,.4,u),lerp(3.4,4.2,u),lerp(12.5,2.5,eio(u))],[0,3.3,lerp(-2,-12,eio(u))],.07*Math.sin(t*1.5));draw(S.s,cam,[.5,.5,.75],1.0)});
shot(wt(7,8),()=>t=>{const S=expoAnim(t),u=pr(t,wt(7,8),L[8][0]),c=S.cards[0].c;const cp=c.position;look(cam,[lerp(-.6,-1.2,eio(u)),lerp(3.9,3.5,u),lerp(6.8,5.2,eio(u))],[cp.x-.3,cp.y-.3,cp.z],lerp(.12,-.05,u));draw(S.s,cam,[.5,.5,.7],.95)});
// ---------- 9 lit only by the field, no battery ----------
let LE;shot(L[8][0],()=>{const s=studio({world:'teal',floorY:-.01,keyP:[2,9,5],keyI:1.15,hemi:.7});s.add(mesh(new T.CylinderGeometry(3.6,3.9,.9,48),mat('#23424f',{metalness:.4,roughness:.4}),[0,-.45,0]));const rd=payReader();rd.scale.setScalar(1.45);rd.rotation.y=-.35;s.add(rd);const pad=PAD(rd);
 const card=bankCard({leds:true,c1:'#1c4fd0',c2:'#5a2fc8',c3:'#ff5fa8'});card.scale.setScalar(1.05);s.add(card);const rg=rings(GOLD,3,.05);rg.position.copy(pad);s.add(rg);const rg2=rings(CY,3,.04);rg2.position.copy(pad);s.add(rg2);const bat=battery();bat.scale.setScalar(.01);s.add(bat);const hl=sprite('#fff6e0',6,0);s.add(hl);
 const a=L[8][0],no=wt(8,6),bt=wt(8,7);
 return t=>{card.position.set(pad.x,pad.y+1.9+.15*Math.sin(t*2.4),pad.z);card.rotation.set(-Math.PI/2+1.0,.3*Math.sin(t*.9)-.2,.08*Math.sin(t*1.3));card.userData.power(.6);card.userData.leds(pr(t,a,a+.4));rg.run(t,a,1.1,4);rg2.run(t+.4,a,1.1,3);
  const q=pr(t,no-.25,no+.3),fall=eo(q);bat.position.set(pad.x,lerp(10,pad.y+4.9,fall)+Math.abs(Math.sin(pr(t,no+.3,no+.9)*Math.PI*2))*.45*(t>no+.3),pad.z+1.2);bat.scale.setScalar(Math.max(.01,q>0?1.0:0));bat.rotation.set(0,.2,lerp(.6,0,fall)+.05*Math.sin(t*5));bat.userData.setX(pr(t,bt-.02,bt+.28));
  hl.position.set(card.position.x+.8,card.position.y-.4,card.position.z+.3);hl.material.opacity=.0;
  const u=pr(t,a,L[9][0]);look(cam,[Math.sin(lerp(-.5,.7,eio(u)))*11.5,lerp(3.2,6.4,u),Math.cos(lerp(-.5,.7,eio(u)))*11.5],[0,lerp(2.6,3.4,u),0],lerp(.07,-.05,u));draw(s,cam,[.45,.5,.8],.95)}});
// ---------- 10 it borrows it ----------
shot(L[9][0],()=>{const S=fieldScene(),a=L[9][0];
 return t=>{const{card,pad}=S;card.visible=true;const q=pr(t,a,wt(9,6));card.position.set(pad.x,pad.y+lerp(1.4,3.1,eio(q))+.12*Math.sin(t*3),pad.z);card.rotation.set(-Math.PI/2+1.0,.5*Math.sin(t*1.1),.1*Math.sin(t*1.7));card.userData.power(.7+.3*Math.sin(t*9));
  S.fg.scale.setScalar(1);S.pu.forEach((p,i)=>p.run(t+i*.07,.55));S.rg.run(t,a,1.0,4.5);S.st.forEach((p,i)=>{const u=((t*.8+rnd(i))%1);const an=rnd(i+4)*6.28,r=(1-u)*2.4;p.position.set(pad.x+Math.cos(an)*r,pad.y+.2+u*(card.position.y-pad.y),pad.z+Math.sin(an)*r);p.material.opacity=.95*Math.sin(Math.PI*u)});
  const u=pr(t,a,wt(9,6));look(cam,[lerp(7.5,-4.6,eio(u)),lerp(3.4,5,u),lerp(10,10.5,u)],[0,lerp(1.8,2.6,u),0],lerp(-.1,.07,u));draw(S.s,cam,[.5,.5,.8],.95)}});
let S11;shot(wt(9,6),()=>{S11=stallScene();const S=S11,a=wt(9,6),tap=wt(9,8)+.1,back=wt(9,9)+.2,end=TOTAL-.12;
 return t=>{const k=pr(t,back,end),e=eio(k);if(t<tap){flyIn(S,t,a-.35,tap)}else{const p=S.pad.clone().add(V(0,.06,0)).lerp(P0,e);p.y+=Math.sin(Math.PI*k)*.5;S.card.position.copy(p);S.card.rotation.set(lerp(-Math.PI/2,-.55,e),lerp(-.18,.85,e),lerp(0,.55,e));S.tr.forEach(q=>q.visible=false)}
  const hit=bump(t,tap,5);S.card.userData.power(t>=tap?(.55+.9*hit)*(1-e):0);S.rg.run(t,tap,1,3.4);S.fl.material.opacity=.9*bump(t,tap,9);S.rd.userData.set(t>=tap+.1?'PAID':'READY',t>=tap+.1?'#12a85a':'#10213f',t>=tap+.1?'#fff':'#7fe8ff');S.rd.userData.pad.material.color.set(t>=tap?'#7dffb2':'#9fd8ff').multiplyScalar(1+.8*hit);
  S.st.piles.forEach((g,i)=>g.position.y=.25*bump(t,tap,6)*Math.abs(Math.sin((t-tap)*20+i)));S.bat.scale.setScalar(.01);
  const u=pr(t,a,TOTAL);look(cam,[lerp(-1.5,3.2,eio(u)),lerp(3.6,4.4,u),lerp(12,14.5,eio(u))],[.6,1.4,0],lerp(-.06,.07,u));draw(S.s,cam,[.55,.5,.75],1.05)}});
shots.sort((a,b)=>a.a-b.a);
window.SHOTS=shots.map(s=>s.a);
window.render3d=t=>{window.HUD=null;let i=shots.findIndex((s,k)=>t<(shots[k+1]?shots[k+1].a:1e9));const s=shots[Math.max(0,i)];s.r??=s.f();s.r(t);return i};
