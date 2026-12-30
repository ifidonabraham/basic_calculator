import {T,nz,V,cl,lerp,pr,eo,eio,rnd,mat,glow,mesh,canvasTex,sprite,points,draw,look,studio,cam3,label,phone,rings,bubble,person,note,featurePhone,calendar,hills} from './kit3d.js';
const wt=(l,i)=>WORDS.filter(w=>w[3]==l)[i][1],L=LINES;
const GREEN='#22c55e',GOLD='#ffd23f',RED='#ff2d4a';
const shots=[];const shot=(a,f)=>shots.push({a,f});
const cam=cam3(44);
const bump=(t,t0,k=9)=>t<t0?0:Math.exp(-(t-t0)*k);
const bb=(m)=>m.quaternion.copy(cam.quaternion);
// ---------- shared pieces ----------
const mpScreen=(ph,st)=>{if(ph.userData.st===st)return;ph.userData.st=st;ph.userData.screen((c,W,H)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c8a3c');g.addColorStop(1,'#054a20');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#fff';c.font='900 100px Montserrat, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('M-PESA',W/2,300);
 c.fillStyle=st?GOLD:'rgba(255,255,255,.2)';c.beginPath();c.roundRect(50,520,W-100,160,76);c.fill();c.fillStyle=st?'#2a1c00':'#fff';c.font='900 84px Montserrat, sans-serif';c.fillText(st||'SEND',W/2,602);
 c.fillStyle='rgba(255,255,255,.45)';for(let i=0;i<3;i++)c.fillRect(70,780+i*76,W-140-i*100,28)})};
const notesPool=(s,n)=>{const a=[...Array(n)].map((_,i)=>{const m=note(i%2?'#3aa56b':'#e2a43a');m.visible=false;s.add(m);return m});
 return{a,run:(t,t0,o,sp=3,up=4,life=2)=>a.forEach((m,i)=>{const d=t-t0-i*.02;m.visible=d>0&&d<life;if(!m.visible)return;const an=rnd(i)*6.28,v=sp*(.5+rnd(i+5));m.position.set(o[0]+Math.cos(an)*v*d,o[1]+up*(.6+rnd(i+9))*d-4.5*d*d,o[2]+Math.sin(an)*v*d*.6);m.rotation.set(d*(3+rnd(i)*4),d*(2+rnd(i+2)*3),d*3)})}};
const trail=(s,n,col='#bff5cf')=>[...Array(n)].map((_,i)=>{const q=sprite(col,1.5-i*.1,.5*(1-i/n));s.add(q);return q});
function bulbs(s,y=5.4,z=-1.2,n=8){for(let i=0;i<n;i++){const x=-7+i*2,yy=y-Math.sin(i/(n-1)*Math.PI)*.5;s.add(mesh(new T.SphereGeometry(.2,12,10),glow('#fff0c0',1.5),[x,yy,z],false));const sp=sprite('#ffd890',2.2,.6);sp.position.set(x,yy,z);s.add(sp)}}
function duka(){const s=studio({world:'dusk',floorY:-1.4,floorC:'#5b3a2a',grid:'#8a5a3a',keyP:[3,8,6],keyI:1.5,hemi:.9,far:60});
 s.add(mesh(new T.BoxGeometry(10,1.4,3.2),mat('#b8773c',{roughness:.55}),[0,-.7,0]));
 s.add(mesh(new T.BoxGeometry(18,8,.3),mat('#1f8f7a',{roughness:.7}),[0,2.6,-4]));s.add(mesh(new T.BoxGeometry(18,.9,.34),mat('#ffd23f',{roughness:.7}),[0,.5,-4]));
 const cols=['#e84a5f','#ffd23f','#35c9a4','#4a8bff','#ff9a3c','#b86cff'];for(let r=0;r<3;r++){s.add(mesh(new T.BoxGeometry(14,.14,1.2),mat('#7a4a24'),[0,1.6+r*1.5,-3.4]));for(let i=0;i<13;i++){const h=.6+rnd(i+r*20)*.7;s.add(mesh(new T.BoxGeometry(.7,h,.6),mat(cols[(i+r*2)%6],{roughness:.5}),[-6+i*.98,1.7+r*1.5+h/2,-3.4]))}}
 const roof=mesh(new T.BoxGeometry(18,.25,7),mat('#8e96a2',{metalness:.6,roughness:.45}),[0,6.6,-1]);roof.rotation.x=.1;s.add(roof);
 const sg=label('DUKA',4,{k:.34,color:'#2a1200',bg:GOLD});sg.position.set(-5.2,5.6,-.1);s.add(sg);
 bulbs(s);s.add(points(120,[16,7,9],.07,'#fff3dd',.45));return s}
const land=()=>{const s=studio({world:'dusk',floor:false,keyP:[-5,10,6],keyI:1.7,hemi:1,near:22,far:95});const H=hills(160,110,2.6);s.add(H.mesh);const tr=new T.InstancedMesh(new T.CylinderGeometry(.08,.12,1.4,6),mat('#4a3020'),90),cn=new T.InstancedMesh(new T.SphereGeometry(1,10,8),mat('#2d6a3a',{roughness:.9}),90),o=new T.Object3D();for(let i=0;i<90;i++){const x=(rnd(i+5)-.5)*70,z=-rnd(i+77)*64+16,y=H.h(x,z),sc=.7+rnd(i+9)*.8;o.position.set(x,y+.7*sc,z);o.scale.set(sc,sc,sc);o.rotation.set(0,0,0);o.updateMatrix();tr.setMatrixAt(i,o.matrix);o.position.set(x,y+1.7*sc,z);o.scale.set(1.5*sc,.45*sc,1.5*sc);o.updateMatrix();cn.setMatrixAt(i,o.matrix)}tr.castShadow=cn.castShadow=true;s.add(tr,cn);return{s,h:H.h}};
const pin=(col,hgt=2.2)=>{const g=new T.Group();g.add(mesh(new T.CylinderGeometry(.06,.06,hgt,8),mat('#ddd'),[0,hgt/2,0]),mesh(new T.SphereGeometry(.38,20,16),glow(col,1.3),[0,hgt,0],false));const sp=sprite(col,3.2,.7);sp.position.y=hgt;g.add(sp);return g};
// ---------- 1 HOOK: a phone slams on a kiosk counter and cash jumps out ----------
shot(0,()=>{const s=duka();const ph=phone();ph.scale.setScalar(1.25);s.add(ph);mpScreen(ph,'');const np=notesPool(s,26);const tr=trail(s,10);const rg=rings(GREEN,3);rg.position.set(.4,.05,.5);s.add(rg);const fl=sprite('#d8ffd8',9,0);fl.position.set(.4,.8,.5);s.add(fl);
 const hit=.85,from=[-.3,3.0,3.6],to=[.4,.14,.5];const pos=t=>{const k=pr(t,-.1,hit),e=Math.pow(k,1.6);return[lerp(from[0],to[0],e),lerp(from[1],to[1],e)+Math.sin(Math.PI*Math.min(1,k))*.6,lerp(from[2],to[2],e)]};
 return t=>{const k=pr(t,-.1,hit);const p=t<hit?pos(t):[to[0],to[1]+.18*bump(t,hit+.03,7)*Math.sin((t-hit)*20),to[2]];ph.position.set(...p);ph.rotation.set(lerp(-.25,-Math.PI/2,eo(k)),lerp(.7,.35,eo(k)),t<hit?.5*(1-k):0);
  mpScreen(ph,t>hit+.1?'SENT':'');tr.forEach((q,i)=>{q.visible=t<hit&&t>0;const pp=pos(t-.025*(i+1));q.position.set(...pp)});
  np.run(t,hit,[.4,.4,.5],3.4,5.8,2.4);rg.run(t,hit,1,3);fl.material.opacity=.9*bump(t,hit,8);
  const u=pr(t,0,L[1][0]);look(cam,[lerp(3.6,2.4,eio(u))+Math.sin(t*70)*.06*bump(t,hit,8),lerp(2.7,2.9,u),lerp(8.6,7.6,eio(u))],[.3,1.3,.5],.07*(1-u));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 2 small loans, by phone ----------
shot(L[1][0],()=>{const s=studio({world:'dusk',floorY:0,floorC:'#6a4630',grid:'#a87a52',keyP:[-3,8,6],keyI:1.7,far:50});const ph=phone();ph.scale.setScalar(1.0);s.add(ph);mpScreen(ph,'LOAN');
 const lb=label('LOANS',2.6,{k:.34,color:'#fff',bg:'#0e7a3a',stroke:'#032a12'});s.add(lb);s.add(points(120,[14,7,8],.07,'#fff3dd',.45));
 const st=[...Array(14)].map((_,i)=>{const m=note(i%2?'#3aa56b':'#e2a43a');m.visible=false;s.add(m);return m});const a=L[1][0],t0=wt(1,2);
 return t=>{ph.position.set(-1.1,1.9+.12*Math.sin(t*2.2),-.3);ph.rotation.set(-.1,.5+.25*Math.sin(t*1.1),0);
  st.forEach((m,i)=>{const d=t-(t0+i*.13);m.visible=d>0;if(!m.visible)return;const k=cl(d/.45),bx=.2+rnd(i)*3.4,bz=.2+rnd(i+3)*2.2,by=.02+Math.floor(i/4)*.035;m.position.set(bx,by+5.5*Math.pow(1-eo(k),1.5),bz);m.rotation.set(0,rnd(i+7)*3+(1-k)*4,0)});
  const q=pr(t,wt(1,4)-.05,wt(1,4)+.25);lb.visible=q>0;lb.position.set(1.0,2.7,.4);lb.scale.setScalar(Math.max(.01,eo(q)*(1+.2*Math.sin(Math.PI*q))));bb(lb);
  const u=pr(t,a,L[2][0]);look(cam,[lerp(4.6,-2.6,eio(u)),lerp(2.6,2.8,u),lerp(11.5,10,u)],[.4,1.9,.4],-.05*(1-u));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 3 Thika, north of Nairobi ----------
shot(L[2][0],()=>{const{s,h}=land();const N=pin('#6fc3ff',1.8),Th=pin(GOLD,2.4);N.position.set(-1.6,h(-1.6,4),4);Th.position.set(1.4,h(1.4,-6),-6);s.add(N,Th);
 const ph=phone();ph.scale.setScalar(.9);s.add(ph);mpScreen(ph,'');const lt=label('THIKA',3.2,{k:.3,color:'#2a1200',bg:GOLD});const ln=label('NAIROBI',3.2,{k:.3,color:'#fff',bg:'#1e5fb0',stroke:'#071a3a'});s.add(lt,ln);const rg=rings(GOLD,3);rg.position.set(1.4,h(1.4,-6)+.1,-6);s.add(rg);
 const dots=[...Array(16)].map((_,i)=>{const k=i/15;const m=mesh(new T.SphereGeometry(.14,10,8),glow('#ffffff',1.4),[lerp(-1.6,1.4,k),h(lerp(-1.6,1.4,k),lerp(4,-6,k))+.5,lerp(4,-6,k)],false);s.add(m);return m});
 const a=L[2][0],tT=wt(2,4),tN=wt(2,7);
 return t=>{const q=pr(t,tT-.05,tT+.3);lt.visible=q>0;lt.position.set(1.4,h(1.4,-6)+4.7,-6);lt.scale.setScalar(Math.max(.01,eo(q)*(1+.2*Math.sin(Math.PI*q))));bb(lt);
  const q2=pr(t,tN-.1,tN+.3);ln.visible=q2>0;ln.position.set(-1.6,h(-1.6,4)+3.2,4);ln.scale.setScalar(Math.max(.01,eo(q2)));bb(ln);
  ph.position.set(1.4,h(1.4,-6)+3.0+.15*Math.sin(t*3),-6);ph.rotation.set(0,t*1.6,.1);dots.forEach((m,i)=>m.visible=pr(t,tT,tN)>i/15);rg.run(t,tT,1,3);
  const u=pr(t,a,L[3][0]);look(cam,[lerp(6,-2.5,eio(u)),lerp(4.5,6.5,u),lerp(15,13,u)],[lerp(.5,0,u),lerp(2,2.6,u),-2],-.06*(1-u));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 4 the loan people did something else ----------
shot(L[3][0],()=>{const s=studio({world:'dusk',floorY:0,floorC:'#3b2a48',grid:'#7a5aa0',keyP:[3,9,7],keyI:1.7,far:50});const p=person('#e8573a');p.scale.setScalar(1.3);s.add(p);const ph=phone();ph.scale.setScalar(.42);ph.position.set(.05,-.8,.2);p.userData.arm.add(ph);mpScreen(ph,'');
 const n1=[...Array(18)].map((_,i)=>{const m=note(i%2?'#3aa56b':'#e2a43a');m.visible=false;s.add(m);return m});const q1=label('?',2.6,{k:1,color:'#fff',stroke:'#3a0e5a',size:900});q1.visible=false;s.add(q1);s.add(points(120,[14,8,8],.07,'#fff3dd',.45));
 const tg=wt(3,3),td=wt(3,7);const rest=i=>{const an=rnd(i)*6.28,r=1.4+rnd(i+4)*2.4;return[Math.cos(an)*r,.03+(i%3)*.03,Math.sin(an)*r*.7+.6]};
 return t=>{p.rotation.y=.2*Math.sin(t*1.4);p.userData.arm.rotation.x=-1.25*eo(pr(t,td-.25,td+.2));
  n1.forEach((m,i)=>{const d=t-(tg+i*.06),r=rest(i);m.visible=d>0;if(!m.visible)return;const k=cl(d/.6);m.position.set(r[0],r[1]+9*Math.pow(1-k,2),r[2]);m.rotation.set(0,rnd(i+2)*5+(1-k)*5,(1-k)*3);
   const f=pr(t,td+i*.04,td+i*.04+1.1);if(f>0){const e=eio(f);m.position.set(lerp(r[0],10+rnd(i)*3,e),r[1]+e*3+Math.sin(Math.PI*f)*2.5,lerp(r[2],-8,e));m.rotation.set(f*9,f*6,f*4);m.visible=f<1}});
  const qq=pr(t,wt(3,8)-.05,wt(3,8)+.3);q1.visible=qq>0;q1.position.set(-1.7,5.4,.8);q1.scale.setScalar(Math.max(.01,eo(qq)*(1+.3*Math.sin(Math.PI*qq))*1.6));bb(q1);
  const u=pr(t,L[3][0],L[4][0]);look(cam,[lerp(-3.6,2.4,eio(u)),lerp(1.6,2.8,u),lerp(11,8.6,eio(u))],[0,lerp(1.8,2.3,u),0],lerp(.14,-.05,u));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 5 money flies hundreds of miles ----------
shot(L[4][0],()=>{const{s,h}=land();const A=[-3,h(-3,12),12],B=[5,h(5,-40),-40];const mk=(x,y,z)=>{const g=phone();g.scale.setScalar(1.3);g.position.set(x,y+2.2,z);s.add(g);mpScreen(g,'');const sp=sprite('#7dffb2',5,.4);sp.position.set(x,y+2.6,z+.3);s.add(sp);return g};
 const pa=mk(...A),pb=mk(...B);const curve=new T.CatmullRomCurve3([V(A[0],A[1]+4.4,A[2]),V(-5,6,-2),V(2,8,-16),V(7,8,-28),V(B[0],B[1]+4.4,B[2])]);const nn=[...Array(14)].map((_,i)=>{const m=note(i%2?'#3aa56b':'#e2a43a');m.scale.setScalar(1.3);m.visible=false;s.add(m);return m});const tl=[...Array(14)].map(()=>{const q=sprite('#9dffc0',1.6,.5);q.visible=false;s.add(q);return q});
 const rg=rings(GREEN,3);rg.position.set(B[0],B[1]+4.4,B[2]);rg.rotation.x=0;s.add(rg);const lb=label('HUNDREDS OF MILES',7,{k:.22,color:'#fff',bg:'#0e7a3a',stroke:'#032a12'});lb.visible=false;s.add(lb);
 const t0=wt(4,1),t1=wt(4,9)+.1;const P=u=>curve.getPointAt(cl(u));
 return t=>{nn.forEach((m,i)=>{const u=eio(pr(t-i*.07,t0,t1));m.visible=u>0&&u<1;m.position.copy(P(u));m.rotation.set(t*5+i,t*4,i);tl[i].visible=m.visible;tl[i].position.copy(P(u-.01))});
  const uc=eio(pr(t,t0-.1,t1));const c0=P(uc*.96),c1=P(uc*.96+.05);const arrive=pr(t,t1-.2,t1+.2);
  look(cam,[c0.x-4.5,c0.y+3.2+arrive*1.0,c0.z+11],[c1.x,c1.y-.4,c1.z],.08*(1-uc));
  mpScreen(pb,t>t1?'PAID':'');rg.run(t,t1,1,3);const q=pr(t,wt(4,6)-.05,wt(4,6)+.3);lb.visible=q>0;lb.position.set(B[0]-1,B[1]+9.4,B[2]+1);lb.scale.setScalar(Math.max(.01,eo(q)*(1+.15*Math.sin(Math.PI*q))*1.4));bb(lb);draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 6 from one phone to another ----------
shot(L[5][0],()=>{const s=studio({world:'dusk',floorY:0,floorC:'#2a2f5a',grid:'#6a78d0',keyP:[0,9,7],keyI:1.7,far:50});const a=phone(),b=phone();a.scale.setScalar(1.0);b.scale.setScalar(1.0);a.position.set(-1.9,1.9,0);b.position.set(1.9,1.9,0);a.rotation.y=.55;b.rotation.y=-.55;s.add(a,b);mpScreen(a,'SEND');mpScreen(b,'');
 const nn=[...Array(7)].map((_,i)=>{const m=note(i%2?'#3aa56b':'#e2a43a');m.scale.setScalar(1.2);m.visible=false;s.add(m);return m});const rg=rings(GREEN,3);rg.position.set(1.9,.2,0);s.add(rg);s.add(points(100,[14,7,8],.07,'#fff3dd',.45));
 const t0=wt(5,1),t1=wt(5,4)-.05;
 return t=>{nn.forEach((m,i)=>{const u=pr(t-i*.06,t0,t1);m.visible=u>0&&u<1;const e=eio(u);m.position.set(lerp(-1.9,1.9,e),2.2+Math.sin(Math.PI*e)*2.0,0);m.rotation.set(u*8,u*5,u*3)});
  mpScreen(a,t>t0+.1?'SENT':'SEND');mpScreen(b,t>t1?'PAID':'');rg.run(t,t1,.9,3);const u=pr(t,L[5][0],L[6][0]);look(cam,[lerp(-6,1.2,eio(u)),lerp(1.8,3,u),lerp(10.5,11.5,u)],[0,2.1,0],lerp(-.1,.03,u));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 7 the team rebuilds everything around sending ----------
shot(L[6][0],()=>{const s=studio({world:'dusk',floorY:0,floorC:'#243a4a',grid:'#4aa0b8',keyP:[3,9,8],keyI:1.7,far:50});
 const blk=(txt,col,w)=>{const g=new T.Group();g.add(mesh(new T.BoxGeometry(w,1.9,1.9),mat(col,{roughness:.45,metalness:.1})));const l=label(txt,w*.92,{k:.4,color:'#fff',stroke:'#00000077'});l.position.z=.96;g.add(l);return g};
 const lo=blk('LOANS','#8a5a2a',3.2),se=blk('SEND','#12a85a',3.6);lo.position.set(0,.95,0);s.add(lo,se);s.add(mesh(new T.BoxGeometry(6.4,.3,3.4),mat('#3a4a5a',{roughness:.6}),[0,-.15,0]));
 const bricks=[...Array(9)].map((_,i)=>{const m=mesh(new T.BoxGeometry(.9,.9,.9),mat(['#e8573a','#ffd23f','#35c9a4','#4a8bff'][i%4],{roughness:.5}));m.visible=false;s.add(m);return m});const rg=rings(GOLD,3);rg.position.set(0,.05,0);s.add(rg);const fl=sprite('#fff2c0',12,0);fl.position.set(0,1.2,1);s.add(fl);
 const hit=wt(6,2)+.12,tb=wt(6,3);const sp=[...Array(24)].map(()=>{const q=sprite('#ffe9a0',.5,0);s.add(q);return q});
 return t=>{const d=Math.max(0,t-hit);const k=pr(t,hit-.5,hit);se.position.set(lerp(16,0,k*k),.95+(d>0?Math.abs(Math.sin(d*11))*.5*Math.exp(-d*5):0),0);se.rotation.z=(1-k)*-.4;
  lo.position.set(-d*13,.95+d*5-d*d*14,d*7);lo.rotation.set(d*7,d*9,d*5);lo.visible=d<1.2;
  bricks.forEach((m,i)=>{const e=t-(tb+i*.1);m.visible=e>0;if(!m.visible)return;const k2=cl(e/.4),a=i/9*Math.PI*2;const rx=Math.cos(a)*2.7,rz=Math.sin(a)*1.5;m.position.set(rx,.45+8*Math.pow(1-eo(k2),1.6),rz);m.rotation.y=a+(1-k2)*3});
  rg.run(t,hit,.9,4);fl.material.opacity=.9*bump(t,hit,8);sp.forEach((q,i)=>{const dd=t-hit;q.visible=dd>0&&dd<.8;if(q.visible){const an=rnd(i)*6.28,v=2+rnd(i+9)*4;q.position.set(Math.cos(an)*v*dd,1.4+Math.abs(Math.sin(an))*v*dd-dd*dd*3,Math.sin(an)*v*dd*.5+1.2);q.material.opacity=1-dd/.8}});
  const u=pr(t,L[6][0],L[7][0]);look(cam,[lerp(-1.5,1.8,eio(u))+Math.sin(t*80)*.07*bump(t,hit,8),lerp(2.8,3.4,u),lerp(15,13.5,u)],[0,1.4,0],lerp(.08,-.04,u));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 8 no smartphone, just a text message ----------
shot(L[7][0],()=>{const s=studio({world:'dusk',floorY:0,floorC:'#40305a',grid:'#8a70c0',keyP:[-3,9,7],keyI:1.7,far:50});const sm=phone();sm.scale.setScalar(1.3);s.add(sm);mpScreen(sm,'');const fp=featurePhone();fp.scale.setScalar(1.35);s.add(fp);
 fp.userData.screen((c,W,H)=>{c.fillStyle='#a6d98f';c.fillRect(0,0,W,H);c.fillStyle='#1c3a12';c.font='900 40px Montserrat, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('NEW SMS',W/2,56);c.fillRect(24,100,W-48,14);c.fillRect(24,132,W-110,14);c.fillRect(24,164,W-80,14)});
 const X=label('X',3.2,{k:1,color:RED,stroke:'#fff',size:880});X.visible=false;s.add(X);const bs=bubble('SMS',2.4,'#22a35a');bs.visible=false;s.add(bs);const b2=bubble('SENT',2.2,'#1e6bd8');b2.visible=false;s.add(b2);const rg=rings(GREEN,3);s.add(rg);s.add(points(100,[14,7,8],.07,'#fff3dd',.45));
 const tX=wt(7,1)+.1,tK=wt(7,2)+.1,tF=wt(7,2)+.2,tB=wt(7,6),tB2=wt(7,7)+.05;
 return t=>{const d=Math.max(0,t-tK);sm.position.set(-d*11,2+.1*Math.sin(t*2)+d*3-d*d*16,d*3);sm.rotation.set(d*4,.5+t*.6+d*5,d*6);sm.visible=d<.9;
  const q=pr(t,tX,tX+.2);X.visible=q>0&&d<.5;X.position.set(sm.position.x+.3,2.4,1.6);X.scale.setScalar(Math.max(.01,eo(q)*(1+.3*Math.sin(Math.PI*q))*1.7));bb(X);
  const f=pr(t,tF,tF+.5);fp.visible=f>0;fp.position.set(0,lerp(-3,1.75,eo(f))+(f>=1?.1*Math.sin((t-tF)*2.4):0),0);fp.rotation.set(0,.4*Math.sin(t*1.3),0);rg.position.set(0,.05,0);rg.run(t,tF+.3,1,3);
  const qb=pr(t,tB-.05,tB+.25);bs.visible=qb>0;bs.position.set(-.8,3.9,.8);bs.scale.setScalar(Math.max(.01,eo(qb)*(1+.2*Math.sin(Math.PI*qb))));bb(bs);const qc=pr(t,tB2,tB2+.25);b2.visible=qc>0;b2.position.set(.9,4.8,.8);b2.scale.setScalar(Math.max(.01,eo(qc)*(1+.2*Math.sin(Math.PI*qc))));bb(b2);
  const u=pr(t,L[7][0],L[8][0]);look(cam,[lerp(3.6,-2.2,eio(u)),lerp(2.6,3.1,u),lerp(11,9.6,u)],[0,2.3,0],-.05*(1-u));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 9 launch day, March 2007 ----------
shot(L[8][0],()=>{const s=studio({world:'dusk',floorY:0,floorC:'#2c3a5a',grid:'#5a78c0',keyP:[3,9,7],keyI:1.7,far:50});const cal=calendar();cal.scale.setScalar(1.1);s.add(cal);const lk=label('KENYA',2.8,{k:.3,color:'#fff',bg:'#12804a',stroke:'#03301a'});s.add(lk);
 const cf=[...Array(46)].map((_,i)=>{const q=sprite(['#ffd23f','#22c55e','#ffffff','#ff4f6e'][i%4],.45,0);s.add(q);return q});s.add(points(100,[14,7,8],.07,'#fff3dd',.45));const rg=rings(GOLD,3);rg.position.set(0,.05,0);s.add(rg);
 const tIn=L[8][0]+.05,tK=wt(8,3),tF=wt(8,5)-.08;
 return t=>{const k=cl((t-tIn)/.5);cal.position.set(0,2.0+9*Math.pow(1-eo(k),1.6),0);cal.rotation.y=.25*Math.sin(t*1.1)-.2;const fq=pr(t,tF,tF+.28);cal.userData.flap.visible=false;
  const q=pr(t,tK-.05,tK+.25);lk.visible=q>0;lk.position.set(0,4.7,.8);lk.scale.setScalar(Math.max(.01,eo(q)*(1+.2*Math.sin(Math.PI*q))));bb(lk);rg.run(t,tIn+.45,.9,3.4);
  cf.forEach((q,i)=>{const d=t-tIn-.45;q.visible=d>0&&d<1.5;if(q.visible){const an=rnd(i)*6.28,v=2+rnd(i+9)*5;q.position.set(Math.cos(an)*v*d*.8,4+Math.sin(an*.5)*v*d*.7+2*d-d*d*3.5,Math.sin(an)*v*d*.5+1);q.material.opacity=1-d/1.5}});
  const u=pr(t,L[8][0],L[9][0]);look(cam,[lerp(-3.4,2.6,eio(u))+Math.sin(t*80)*.05*bump(t,tIn+.5,7),lerp(2.8,3.8,u),lerp(14,12.5,u)],[0,2.4,0],lerp(.06,-.03,u));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 10 31.8 million ----------
const hudAt=(t)=>{const a=wt(9,5),b=wt(9,9)+.15;if(t<a)window.HUD={n:'2019',sub:'M-PESA IN KENYA'};else{const n=31.8*eo(pr(t,a,b));window.HUD={n:n.toFixed(1)+'M',sub:'ACTIVE USERS IN KENYA'}}};
shot(L[9][0],()=>{const s=studio({world:'dusk',floorY:0,floorC:'#1d2350',grid:'#3a4a9a',keyP:[-6,12,8],keyI:1.5,hemi:1,far:75,near:20});
 const B=new T.InstancedMesh(new T.BoxGeometry(1,1,1),mat('#ffffff',{roughness:.6}),520),o=new T.Object3D(),cc=new T.Color();const pal=['#41457d','#5b3f86','#7b4a9a','#35507a','#6a4a6a'];
 for(let i=0;i<520;i++){const x=(rnd(i)-.5)*34,z=-rnd(i+400)*70+10;if(Math.abs(x)<2.4){o.position.set(0,-50,0);o.scale.set(0,0,0);o.updateMatrix();B.setMatrixAt(i,o.matrix);B.setColorAt(i,cc.set('#000'));continue}const h=1+rnd(i+90)*7*(1+(1-Math.abs(x)/17)*.4);o.position.set(x,h/2,z);o.scale.set(1.2+rnd(i+3)*1.5,h,1.2+rnd(i+7)*1.5);o.updateMatrix();B.setMatrixAt(i,o.matrix);B.setColorAt(i,cc.set(pal[i%5]))}B.castShadow=B.receiveShadow=true;s.add(B);
 const win=points(500,[34,8,70],.22,'#ffd9a0',.9);win.position.set(0,4,-28);s.add(win);const g=[...Array(8)].map((_,i)=>{const p=points(260,[30,7,70],.8,'#7dffb2',.95);p.position.set(0,3.2+rnd(i)*.5,-26);p.visible=false;s.add(p);return p});
 return t=>{hudAt(t);g.forEach((p,i)=>{p.visible=t>L[9][0]+.1+i*.22;p.position.y=3.3+.3*Math.sin(t*2+i)});
  const u=pr(t,L[9][0],wt(9,10));look(cam,[lerp(-.6,.8,u),lerp(5.5,8,eio(u)),lerp(10,-10,eio(u))],[0,lerp(1.4,2.2,u),lerp(-14,-40,u)],lerp(.05,-.05,u));draw(s,cam,[.5,.5,.75],1.05)}});
shot(wt(9,10),()=>{const s=studio({world:'dusk',floorY:0,floorC:'#243060',grid:'#4a5ac0',keyP:[3,12,8],keyI:1.6,far:80,near:25});const ps=[],gl=[];const cols=['#e8573a','#35c9a4','#ffd23f','#4a8bff','#ff4f9a','#b86cff'];
 for(let r=0;r<6;r++)for(let c=-3;c<=3;c++){const p=person(cols[(r*7+c+3)%6],['#8a5a3c','#6b4128','#a8714a'][(r+c+9)%3]);p.position.set(c*1.9+(r%2)*.9,0,-r*2.3);p.scale.setScalar(1.2);p.userData.arm.rotation.x=-2.6;s.add(p);const q=sprite('#7dffb2',2.4,0);q.position.set(c*1.9+(r%2)*.9+.5*1.2,3.1,-r*2.3+.3);s.add(q);ps.push(p);gl.push([q,Math.hypot(c*1.9,r*2.3-5)])}
 s.add(points(120,[24,9,16],.08,'#fff3dd',.4));const t0=wt(9,10);
 return t=>{hudAt(t);ps.forEach((p,i)=>p.position.y=Math.max(0,Math.sin(t*3+i)*.05));gl.forEach(([q,d],i)=>{const k=pr(t-t0,d*.1,d*.1+.3);q.material.opacity=.7*k;q.scale.setScalar(1.7+.3*Math.sin(t*4+i))});
  const u=pr(t,t0,L[10][0]);look(cam,[lerp(-4,3.5,eio(u)),lerp(1.3,13,eio(u)),lerp(8,15,eio(u))],[0,lerp(1.8,.4,u),-5],lerp(.1,-.04,u));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 11 punchline, back to the counter ----------
shot(L[10][0],()=>{const s=duka();const ph=phone();ph.scale.setScalar(1.25);ph.position.set(.4,.14,.5);ph.rotation.set(-Math.PI/2,.35,0);s.add(ph);mpScreen(ph,'SEND');const np=notesPool(s,30);const rg=rings(GREEN,3);rg.position.set(.4,.05,.5);s.add(rg);
 const px=[-4.2,-2.2,-0.2,1.8,3.8],ps=px.map((x,i)=>{const p=person(['#e8573a','#4a8bff','#ffd23f','#b86cff','#35c9a4'][i],['#8a5a3c','#6b4128','#a8714a','#8a5a3c','#6b4128'][i]);p.position.set(x,-1.4,2.9);p.rotation.y=Math.PI;p.scale.setScalar(1.15);s.add(p);return p});
 const tU=wt(10,4),tEnd=TOTAL-.1;
 return t=>{const up=eo(pr(t,tU-.1,tU+.3));ps.forEach((p,i)=>{p.userData.arm.rotation.x=-.2-1.6*up;p.position.y=-1.4+.1*Math.abs(Math.sin(Math.max(0,t-tU)*6+i))*(t>tU?1:0)});
  mpScreen(ph,t>tU?'SENT':'SEND');np.run(t,tU,[.4,.4,.5],4.2,5.8,2.4);rg.run(t,tU,1,3.4);
  const u=pr(t,L[10][0],tEnd),w=eio(pr(u,.35,1));look(cam,[lerp(5.4,.2,w),lerp(3,1.5,w),lerp(10,3.3,w)],[lerp(0,.4,w),lerp(.6,.2,w),.5],lerp(.05,0,w));draw(s,cam,[.55,.5,.75],1.05)}});
shots.sort((a,b)=>a.a-b.a);
window.SHOTS=shots.map(s=>s.a);
window.render3d=t=>{window.HUD=null;let i=shots.findIndex((s,k)=>t<(shots[k+1]?shots[k+1].a:1e9));const s=shots[Math.max(0,i)];s.r??=s.f();s.r(t);return i};
