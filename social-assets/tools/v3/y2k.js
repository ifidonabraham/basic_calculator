import {T,nz,V,cl,lerp,pr,eo,eio,rnd,mat,glow,mesh,canvasTex,sprite,points,draw,look,studio,cam3,label,rings,note,calendar,toolbox,crt,person,WORLDS} from './kit3d.js';
const wt=(l,i)=>WORDS.filter(w=>w[3]==l)[i][1],L=LINES;
const RED='#ff2d4a',GOLD='#ffd23f',GREEN='#22e07a';
WORLDS.shop=['#0a1a66','#2a58d0','#8fb8ff','#16245c','#9fd0ff'];
WORLDS.paper=['#3b1a52','#a2508a','#f4b890','#4a2848','#ffe6c8'];
WORLDS.cash=['#05403a','#168a6a','#b8f0c0','#0d4a3a','#e8fff0'];
WORLDS.night=['#060c34','#1b34a0','#5a86f0','#0e1a4a','#8ab0ff'];
const shots=[];const shot=(a,f)=>shots.push({a,f});
const cam=cam3(44);
const bump=(t,t0,k=9)=>t<t0?0:Math.exp(-(t-t0)*k);
const bb=m=>m.quaternion.copy(cam.quaternion);
const pop=(m,t,t0,p,sc=1)=>{const q=pr(t,t0-.05,t0+.25);m.visible=q>0;m.position.set(...p);m.scale.setScalar(Math.max(.01,eo(q)*(1+.2*Math.sin(Math.PI*q))*sc));bb(m)};
// ---------- shared props ----------
function vhs(){const g=new T.Group();g.add(mesh(new T.BoxGeometry(2.4,.38,1.3),mat('#1b1d24',{roughness:.5})));
 const top=new T.Mesh(new T.PlaneGeometry(2.3,1.2),new T.MeshStandardMaterial({map:canvasTex(512,256,(c,w,h)=>{c.fillStyle='#1b1d24';c.fillRect(0,0,w,h);c.fillStyle='#f3efe0';c.fillRect(60,16,392,112);c.fillStyle='#d8362b';c.fillRect(60,16,392,28);c.fillStyle='#222';c.font='900 52px Montserrat, sans-serif';c.textAlign='center';c.fillText('VIDEO',256,106);c.fillStyle='#0b0c10';for(const x of[150,362]){c.beginPath();c.arc(x,192,36,0,7);c.fill();c.strokeStyle='#aaa';c.lineWidth=6;c.stroke()}}),roughness:.5}));
 top.rotation.x=-Math.PI/2;top.position.y=.2;g.add(top);return g}
function shop(){const s=studio({world:'shop',floorY:0,floorC:'#1d2b6a',grid:'#4a70d0',keyP:[3,9,8],keyI:1.5,hemi:1,near:16,far:60});
 s.add(mesh(new T.BoxGeometry(11,1.6,3.2),mat('#ffd23f',{roughness:.5}),[0,.8,0]));s.add(mesh(new T.BoxGeometry(11.4,.16,3.6),mat('#1a1d3a',{roughness:.4}),[0,1.68,0]));
 s.add(mesh(new T.BoxGeometry(26,10,.3),mat('#1a3a9a',{roughness:.7}),[0,5,-5.5]));
 const B=new T.InstancedMesh(new T.BoxGeometry(1,1,1),mat('#ffffff',{roughness:.5}),66),o=new T.Object3D(),cc=new T.Color();const pal=['#e84a5f','#ffd23f','#35c9a4','#ff9a3c','#b86cff','#f4f4f4','#4aa8ff'];
 for(let r=0;r<3;r++){s.add(mesh(new T.BoxGeometry(24,.16,1.4),mat('#d0d6e8',{roughness:.5}),[0,2.9+r*2.4,-4.7]));for(let i=0;i<22;i++){const h=1.3+rnd(i+r*30)*.35;o.position.set(-10.5+i*.98,2.98+r*2.4+h/2,-4.8);o.scale.set(.42,h,1);o.updateMatrix();B.setMatrixAt(r*22+i,o.matrix);B.setColorAt(r*22+i,cc.set(pal[(i*3+r)%7]))}}
 B.castShadow=true;s.add(B);
 const sg=label('VIDEO',5.2,{k:.34,color:'#fff',bg:'#ff2d6f',stroke:'#3a0a1e'});sg.position.set(-9.5,9.6,-5.2);s.add(sg);s.add(points(100,[18,8,10],.07,'#dff0ff',.45));return s}
const trailFor=(s,n,col='#cfe3ff')=>[...Array(n)].map((_,i)=>{const q=sprite(col,1.8-i*.12,.5*(1-i/n));s.add(q);return q});
const notesPool=(s,n)=>{const a=[...Array(n)].map((_,i)=>{const m=note(i%2?'#3aa56b':'#e2a43a');m.visible=false;s.add(m);return m});
 return{a,run:(t,t0,o,sp=3,up=4,life=2.4)=>a.forEach((m,i)=>{const d=t-t0-i*.02;m.visible=d>0&&d<life;if(!m.visible)return;const an=rnd(i)*6.28,v=sp*(.5+rnd(i+5));m.position.set(o[0]+Math.cos(an)*v*d,o[1]+up*(.6+rnd(i+9))*d-4.5*d*d,o[2]+Math.sin(an)*v*d*.6);m.rotation.set(d*(3+rnd(i)*4),d*(2+rnd(i+2)*3),d*3)})}};
const crtScreen=(g,st)=>{if(g.userData.st===st)return;g.userData.st=st;g.userData.screen((c,W,H)=>{c.fillStyle='#0c4a26';c.fillRect(0,0,W,H);c.textAlign='left';c.textBaseline='middle';c.font='700 40px monospace';c.fillStyle='#6dff9a';c.fillText('VIDEO RENTAL',34,50);c.fillText('RETURNED 01-01-00',34,130);c.fillStyle='rgba(109,255,154,.5)';c.fillRect(34,180,W-68,5);
 if(st){c.fillStyle=RED;c.fillRect(24,215,W-48,150);c.fillStyle='#fff';c.font='900 70px Montserrat, sans-serif';c.textAlign='center';c.fillText('100 YEARS',W/2,262);c.fillText('OVERDUE',W/2,332)}else{c.fillStyle='#6dff9a';c.font='700 40px monospace';c.textAlign='left';c.fillText('CHECKING...',34,260)}})};
// ---------- 1 HOOK: a tape slams on the counter ----------
shot(0,()=>{const s=shop();const tp=vhs();tp.scale.setScalar(2.1);s.add(tp);const tr=trailFor(s,9);const rg=rings(RED,3);rg.position.set(.3,1.8,.5);s.add(rg);const ov=label('OVERDUE',3.7,{k:.3,color:'#fff',bg:RED,stroke:'#3a0510'});ov.visible=false;s.add(ov);const fl=sprite('#ffe8e8',9,0);fl.position.set(.3,2.2,.5);s.add(fl);
 const ex=[...Array(5)].map((_,i)=>{const m=vhs();m.scale.setScalar(.8);m.position.set(-3.5+i*1.8,1.95,-.9);s.add(m);return m});
 const hit=.8,from=[-.6,3.9,6.2],to=[.3,2.3,.5];const pos=t=>{const k=pr(t,-.1,hit),e=Math.pow(k,1.5);return[lerp(from[0],to[0],e),lerp(from[1],to[1],e)+Math.sin(Math.PI*Math.min(1,k))*.9,lerp(from[2],to[2],e)]};
 return t=>{const k=pr(t,-.1,hit);const p=t<hit?pos(t):[to[0],to[1]+.2*bump(t,hit+.03,7)*Math.sin((t-hit)*22),to[2]];tp.position.set(...p);tp.rotation.set(lerp(.5,0,eo(k)),lerp(1.2,.25,eo(k)),lerp(.4,0,eo(k)));
  tr.forEach((q,i)=>{q.visible=t<hit&&t>0;q.position.set(...pos(t-.025*(i+1)))});ex.forEach((m,i)=>{const b=bump(t,hit,6);m.position.y=1.95+Math.abs(Math.sin((t-hit)*(12+i)))*.5*b*(t>hit?1:0);m.rotation.y=.25*b*(i%2?1:-1)*(t>hit?1:0)});
  rg.run(t,hit,.9,3.6);fl.material.opacity=.9*bump(t,hit,8);pop(ov,t,hit+.05,[.3,4.6,.8],1);
  const u=pr(t,0,L[1][0]-2.35+2.35);look(cam,[lerp(3.4,-1.8,eio(pr(t,0,2.35)))+Math.sin(t*70)*.07*bump(t,hit,8),lerp(5.2,4.8,pr(t,0,2.35)),lerp(10.2,11,pr(t,0,2.35))],[0,3.1,.3],.08*(1-pr(t,0,2.35)));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 2 the register says: 100 years overdue ----------
shot(2.35,()=>{const s=shop();const cr=crt();cr.scale.setScalar(1.35);cr.position.set(.6,1.76+1.5*1.35,.2);cr.rotation.y=-.2;s.add(cr);const tp=vhs();tp.position.set(-2.8,2.0,1.6);tp.rotation.y=.5;tp.scale.setScalar(1);s.add(tp);
 const rg=rings(RED,3);rg.position.set(.6,1.8,1.6);s.add(rg);const lb=label('100 YEARS',3.4,{k:.3,size:120,color:'#fff',bg:RED,stroke:'#3a0510'});lb.visible=false;s.add(lb);const tH=wt(0,10);
 return t=>{crtScreen(cr,t>tH-.02?1:0);const u=pr(t,2.35,L[1][0]);tp.position.y=2.0+.08*Math.sin(t*3);rg.run(t,tH,.9,3);pop(lb,t,tH,[.6,8.1,1.4],1);
  look(cam,[lerp(-3,1.6,eio(u))+Math.sin(t*80)*.05*bump(t,tH,8),lerp(5.6,5.0,u),lerp(13.5,11.5,eio(u))],[.4,3.9,.3],lerp(-.1,.03,u));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 3 the bill ----------
const billTex=()=>canvasTex(512,768,(c,w,h)=>{c.fillStyle='#fbf7ea';c.fillRect(0,0,w,h);c.fillStyle='#1a3a9a';c.fillRect(0,0,w,110);c.fillStyle='#fff';c.font='900 70px Montserrat, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('LATE FEE',w/2,58);
 c.fillStyle='#8a8a96';for(let i=0;i<5;i++)c.fillRect(50,170+i*46,w-100-(i%2)*90,14);c.fillStyle=RED;c.font='900 128px Montserrat, sans-serif';c.fillText('$91,000',w/2,520);c.fillStyle='#1b1140';c.font='900 56px Montserrat, sans-serif';c.fillText('PAY NOW',w/2,660)});
shot(4.855,()=>{const s=studio({world:'paper',floorY:0,floorC:'#5a2a50',grid:'#ffb890',keyP:[3,9,7],keyI:1.7,hemi:1,near:16,far:60});const bill=new T.Mesh(new T.PlaneGeometry(4,6),new T.MeshStandardMaterial({map:billTex(),side:2,roughness:.7}));bill.castShadow=true;s.add(bill);
 const np=notesPool(s,40);const rg=rings(GOLD,3);rg.position.set(0,.05,0);s.add(rg);const fl=sprite('#fff2c0',12,0);fl.position.set(0,3.4,.5);s.add(fl);s.add(points(100,[16,8,8],.07,'#fff3dd',.45));
 const tIn=4.855+.35,tCnt=wt(1,2);
 return t=>{const k=pr(t,4.855,tIn);const e=1-Math.pow(1-k,3);const d=Math.max(0,t-tIn);bill.position.set(lerp(-9,0,e),3.6+lerp(2,0,e)+.12*Math.sin(t*2.4),lerp(5,0,e));bill.rotation.set(.1*Math.sin(t*1.5),lerp(-1.4,.14,e)+.1*Math.sin(t*1.3),lerp(.9,0,e));bill.scale.setScalar(1+.08*bump(t,tIn,8));
  np.run(t,tIn,[0,3.4,.6],4.6,5.4,2.8);rg.run(t,tIn,.9,4);fl.material.opacity=.8*bump(t,tIn,8);
  const n=Math.round(91000*eo(pr(t,tCnt-.1,wt(1,3)+.35)));window.HUD={n:t<tCnt-.1?'':'$'+n.toLocaleString('en-US'),sub:'LATE FEE'};
  const u=pr(t,4.855,8.195);look(cam,[lerp(5,-3.4,eio(u))+Math.sin(t*80)*.06*bump(t,tIn,8),lerp(2.2,4.6,u),lerp(10.5,12.5,u)],[0,3.6,0],lerp(.1,-.05,u));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 4 punch card: two digits of the year ----------
shot(8.195,()=>{const s=studio({world:'paper',floorY:-2.2,floorC:'#3a2650',grid:'#d6a0ff',keyP:[-3,9,7],keyI:1.6,hemi:1,near:16,far:60});
 const card=new T.Group();card.add(mesh(new T.BoxGeometry(8,3.6,.1),new T.MeshStandardMaterial({map:canvasTex(1024,460,(c,w,h)=>{c.fillStyle='#f0d9a0';c.fillRect(0,0,w,h);c.fillStyle='#3a2a18';for(let x=0;x<80;x++)for(let y=0;y<12;y++)if(rnd(x*13+y*7)>.55)c.fillRect(24+x*12.2,60+y*28,7,17);c.fillStyle='#c0392b';c.fillRect(0,0,w,34)}),roughness:.8})));s.add(card);
 const dg=['1','9','9','9'].map((ch,i)=>{const m=label(ch,1.9,{k:1,color:'#1b1140',stroke:'#fff4d8',size:760});m.position.set(-2.8+i*1.9,0,.18);card.add(m);return m});
 const lb=label('ONLY 2 DIGITS',4.2,{k:.3,size:96,color:'#fff',bg:'#7a2ee0',stroke:'#1b0a4a'});lb.visible=false;s.add(lb);const rg=rings('#ff8ac0',3);rg.position.set(0,-2.1,0);s.add(rg);s.add(points(100,[16,8,8],.07,'#fff3dd',.4));
 const tK=wt(2,3),tD=wt(2,4);
 return t=>{card.position.set(0,2.8+.1*Math.sin(t*2),0);card.rotation.set(-.12,.45*Math.sin(t*.8)-.3,.05*Math.sin(t*1.3));
  dg.forEach((m,i)=>{if(i>1){m.position.x=lerp(-2.8+i*1.9,(i==2?-1:1)*1.1,eio(pr(t,tD+.4,tD+.9)));m.scale.setScalar(1+.18*eio(pr(t,tD+.4,tD+.9)));return}const d=Math.max(0,t-tD-i*.08);const fl=t>tK&&d==0?1+.12*Math.sin(t*40):1;m.scale.setScalar(fl);m.position.set(-2.8+i*1.9+d*-2.5,d*3-d*d*14,.18+d*5);m.rotation.set(d*6,d*5,d*4);m.visible=d<1.1});
  pop(lb,t,tK,[0,6.4,1.5],.9);rg.run(t,tK,.9,3.5);
  const u=pr(t,8.195,10.8);look(cam,[lerp(-5,3.2,eio(u)),lerp(1.2,4.6,u),lerp(16.5,14.5,u)],[0,2.8,0],lerp(-.09,.05,u));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 5 odometer 99 -> 00, calendar says 1900 ----------
const dig=()=>{const cv=document.createElement('canvas');cv.width=256;cv.height=320;const cx=cv.getContext('2d');const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;const g=new T.Group();g.add(mesh(new T.BoxGeometry(2.2,2.8,.8),mat('#20243a',{roughness:.4,metalness:.3})));const f=new T.Mesh(new T.PlaneGeometry(2,2.6),new T.MeshBasicMaterial({map:tx,toneMapped:false}));f.position.z=.41;g.add(f);
 g.userData.set=(ch,col)=>{const k=ch+col;if(g.userData.k===k)return;g.userData.k=k;cx.fillStyle='#04140a';cx.fillRect(0,0,256,320);cx.fillStyle=col;cx.font='900 260px Montserrat, sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(ch,128,170);tx.needsUpdate=true};g.userData.set('9','#7dffb2');return g};
shot(10.8,()=>{const s=studio({world:'night',floorY:0,floorC:'#1a2a6a',grid:'#5a80ff',keyP:[3,10,8],keyI:1.5,hemi:1,near:16,far:60});const a=dig(),b=dig();a.position.set(-1.4,1.6,0);b.position.set(1.4,1.6,0);s.add(a,b);
 const cal=calendar();cal.scale.setScalar(1.15);cal.position.set(0,6.4,-1.5);cal.userData.set('JAN','2000');cal.userData.flap.visible=false;s.add(cal);const rg=rings(RED,3);rg.position.set(0,.05,0);s.add(rg);const lb=label('1900?!',3.6,{k:.34,color:'#fff',bg:RED,stroke:'#3a0510'});lb.visible=false;s.add(lb);s.add(points(100,[16,8,8],.07,'#cfe0ff',.45));
 const tZ=wt(2,9),tC=wt(2,12);let sw=false;
 return t=>{const k=pr(t,tZ,tZ+.45);const flip=eio(k);a.rotation.x=flip*Math.PI*2;b.rotation.x=eio(pr(t,tZ+.1,tZ+.55))*Math.PI*2;const z=t>tZ+.22;a.userData.set(z?'0':'9',z?RED:'#7dffb2');b.userData.set(t>tZ+.32?'0':'9',t>tZ+.32?RED:'#7dffb2');
  const y1900=t>tC;cal.userData.set('JAN',y1900?'1900':'2000');const q=pr(t,tC-.02,tC+.3);cal.scale.setScalar(1.15*(1+.18*Math.sin(Math.PI*q)));cal.rotation.set(0,.25*Math.sin(t*1.1)-.15,.04*Math.sin(t*2));rg.run(t,tZ,.9,3.4);pop(lb,t,tC+.02,[0,10.3,.5],1.1);
  const u=pr(t,10.8,14.035);look(cam,[lerp(-3.8,2.4,eio(u))+Math.sin(t*80)*.05*bump(t,tC,8),lerp(3.4,6.2,u),lerp(14,12.6,u)],[0,3.7,0],lerp(.08,-.04,u));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 6 a hundred billion dollars ----------
shot(14.035,()=>{const s=studio({world:'cash',floorY:0,floorC:'#0f4a3a',grid:'#8affc0',keyP:[-4,12,8],keyI:1.6,hemi:1,near:20,far:80});
 const bt=canvasTex(128,128,(c,w,h)=>{c.fillStyle='#2f9e5e';c.fillRect(0,0,w,h);c.fillStyle='#e9f5d0';c.fillRect(0,48,w,32);c.fillStyle='#1d6e3e';c.font='900 40px Montserrat, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('$',w/2,66);c.fillStyle='#1d6e3e';for(let y=0;y<h;y+=16)if(y<40||y>84)c.fillRect(0,y,w,3)});const N=36,B=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({map:bt,roughness:.5}),N),o=new T.Object3D(),cc=new T.Color();for(let i=0;i<N;i++)B.setColorAt(i,cc.set(i%3?'#ffffff':'#ffe9a0'));B.castShadow=true;s.add(B);
 const np=notesPool(s,36);const tH=wt(3,6),tB=wt(3,7);const rg=rings(GOLD,3);rg.position.set(0,.05,-2);s.add(rg);s.add(points(120,[24,12,20],.08,'#eaffd8',.45));
 return t=>{for(let i=0;i<N;i++){const x=(i%6-2.5)*2.1,z=-Math.floor(i/6)*2.3-1,h=.6+(2+rnd(i)*7.5)*eo(pr(t,14.1+rnd(i+3)*.9,15.7+rnd(i+3)*.6));o.position.set(x,h/2,z);o.scale.set(1.5,h,1.5);o.updateMatrix();B.setMatrixAt(i,o.matrix)}B.instanceMatrix.needsUpdate=true;
  np.run(t,14.2,[0,9,-2],4,-1,3);rg.run(t,tB,.9,5);
  const n=Math.round(100*eo(pr(t,tH-.1,tB+.3)));window.HUD={n:t<tH-.1?'':'$'+n+' BILLION',sub:'SPENT IN THE US ON Y2K'};
  const u=pr(t,14.035,16.8);look(cam,[lerp(7,-5,eio(u)),lerp(1.8,9,eio(u)),lerp(10,14,u)],[0,lerp(2,3.4,u),-5],lerp(-.12,.07,u));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 7 fixing it ----------
shot(16.8,()=>{const s=studio({world:'night',floorY:0,floorC:'#14305a',grid:'#6aa0ff',keyP:[3,9,8],keyI:1.6,hemi:1,near:16,far:60});const tb=toolbox();tb.scale.setScalar(1.5);tb.position.set(0,0,0);s.add(tb);const cr=crt();cr.scale.setScalar(.9);cr.position.set(0,1.5*.9+.1,-4.4);s.add(cr);
 cr.userData.screen((c,W,H)=>{c.fillStyle='#03140a';c.fillRect(0,0,W,H);c.fillStyle='#6dff9a';c.font='900 120px Montserrat, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('2000',W/2,170);c.font='900 60px Montserrat, sans-serif';c.fillText('OK',W/2,300)});
 const lb=label('FIXED',3.6,{k:.34,color:'#fff',bg:'#12a85a',stroke:'#032a12'});lb.visible=false;s.add(lb);const rg=rings(GREEN,3);rg.position.set(0,.05,0);s.add(rg);s.add(points(100,[16,8,8],.07,'#cfe0ff',.45));const tO=16.85;
 return t=>{tb.userData.open(eo(pr(t,tO,tO+.4)));tb.userData.tools.position.y=.6*eo(pr(t,tO+.1,tO+.6))+.08*Math.sin(t*3);rg.run(t,tO+.3,.9,3.5);pop(lb,t,tO+.55,[0,5.2,0],1);
  const u=pr(t,16.8,18.075);look(cam,[lerp(-6,3.4,eio(u)),lerp(3.4,5.4,u),lerp(13,12,u)],[0,2.6,-1.5],lerp(.1,-.05,u));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 8 January 19, 2038 ----------
shot(18.075,()=>{const s=studio({world:'paper',floorY:0,floorC:'#40285a',grid:'#ffb0e0',keyP:[-3,10,8],keyI:1.6,hemi:1,near:16,far:60});const cal=calendar();cal.scale.setScalar(1.6);s.add(cal);cal.userData.flap.visible=false;
 const rg=rings(RED,3);rg.position.set(0,.05,0);s.add(rg);const lb=label('JAN 19',3.4,{k:.34,color:'#fff',bg:RED,stroke:'#3a0510'});lb.visible=false;s.add(lb);const cf=[...Array(40)].map((_,i)=>{const q=sprite(['#ffd23f','#ff4f6e','#ffffff','#7a6bff'][i%4],.45,0);s.add(q);return q});s.add(points(100,[14,7,8],.07,'#fff3dd',.45));
 const tIn=18.2,tY=wt(4,6);
 return t=>{const k=cl((t-tIn)/.45);cal.position.set(0,2.9+11*Math.pow(1-eo(k),1.6),0);cal.rotation.set(0,.25*Math.sin(t*1.1)-.2,0);cal.userData.set(t>wt(4,4)?'JAN 19':'JANUARY',t>tY-.02?'2038':'????');
  rg.run(t,tIn+.4,.9,4);lb.visible=false;const q=pr(t,tY-.02,tY+.3);cal.scale.setScalar(1.6*(1+.15*Math.sin(Math.PI*q)));
  cf.forEach((q2,i)=>{const d=t-tY;q2.visible=d>0&&d<1.3;if(q2.visible){const an=rnd(i)*6.28,v=2+rnd(i+9)*5;q2.position.set(Math.cos(an)*v*d*.8,4+Math.sin(an*.5)*v*d*.7+2*d-d*d*3.5,Math.sin(an)*v*d*.5+1);q2.material.opacity=1-d/1.3}});
  const u=pr(t,18.075,20.9);look(cam,[lerp(-4,3,eio(u))+Math.sin(t*80)*.05*bump(t,tIn+.45,7),lerp(3.2,4.4,u),lerp(15,12.4,u)],[0,3.2,0],lerp(.07,-.04,u));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 9 corridor of years: eleven to go ----------
shot(20.9,()=>{const s=studio({world:'night',floorY:0,floorC:'#101c58',grid:'#6a90ff',keyP:[2,10,8],keyI:1.5,hemi:1,near:30,far:100});const ys=[];
 for(let i=0;i<12;i++){const yr=2027+i,last=i==11;const lb=label(''+yr,last?5:3.2,{k:.4,color:last?'#1b1140':'#fff',bg:last?GOLD:'#2a52c8',stroke:'#0a1240'});lb.position.set(last?0:(i%2?2.7:-2.7),last?3.4:2.4,-8-i*6.4);s.add(lb);s.add(mesh(new T.BoxGeometry(.18,last?3:2,.18),mat('#9ab6ff'),[lb.position.x,last?1.5:1,lb.position.z],false));ys.push(lb)}
 const rg=rings(GOLD,3);rg.position.set(0,.05,-8-11*6.4+1.5);s.add(rg);const tY=wt(4,6);s.add(points(200,[14,8,90],.09,'#cfe0ff',.5).translateZ(-40));
 return t=>{const u=pr(t,20.9,22.25);ys.forEach(m=>{m.quaternion.copy(cam.quaternion)});rg.run(t,21.8,.9,5);
  look(cam,[lerp(1.4,0,u)+Math.sin(t*60)*.03,lerp(3.6,3.4,u),lerp(10,-8-11*6.4+12,eio(u))],[0,3,lerp(-14,-8-11*6.4,u)],lerp(.1,0,u));draw(s,cam,[.6,.5,.7],1.05)}});
// ---------- 10 32 boxes fill up ----------
shot(22.39,()=>{const s=studio({world:'cash',floorY:0,floorC:'#0c3a4a',grid:'#6affd0',keyP:[-3,12,8],keyI:1.5,hemi:1,near:16,far:70});const cubes=[],off=mat('#27415a',{roughness:.4,metalness:.3}),on=glow('#58e090',.85),red=glow('#ff2d4a',.9);
 for(let i=0;i<32;i++){const m=mesh(new T.BoxGeometry(.8,.8,.8),off,[(i%4-1.5)*1.1,.4,Math.floor(i/4)*1.1-4]);s.add(m);cubes.push(m)}
 const lb=label('32 BITS FULL',3.4,{k:.3,size:96,color:'#fff',bg:RED,stroke:'#3a0510'});lb.visible=false;s.add(lb);const rg=rings(RED,3);rg.position.set(0,.05,0);s.add(rg);s.add(points(100,[16,8,8],.07,'#dfffe8',.45));const tF=wt(5,3);
 return t=>{const full=t>tF;cubes.forEach((m,i)=>{const k=t>22.4+i*.034;m.material=full?red:k?on:off;m.position.y=.4+(full?.3*bump(t,tF,6)*Math.abs(Math.sin((t-tF)*18+i)):(k?.15:0))});
  rg.run(t,tF,.9,5);pop(lb,t,tF+.05,[0,3.6,1.2],1);
  const u=pr(t,22.39,24.6);look(cam,[lerp(-3.4,3.4,eio(u))+Math.sin(t*80)*.05*bump(t,tF,8),lerp(7.4,8.4,u),lerp(14,13,u)],[0,.5,-1.2],lerp(.1,-.06,u));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 11 the clock runs backwards, 1901 ----------
shot(24.6,()=>{const s=studio({world:'paper',floorY:0,floorC:'#4a2a5a',grid:'#ffb0e0',keyP:[3,10,8],keyI:1.6,hemi:1,near:16,far:60});
 const face=new T.Mesh(new T.CircleGeometry(3.2,64),new T.MeshBasicMaterial({map:canvasTex(512,512,(c,w,h)=>{c.fillStyle='#fffaf0';c.beginPath();c.arc(256,256,250,0,7);c.fill();c.strokeStyle='#1b1140';c.lineWidth=16;c.stroke();c.fillStyle='#1b1140';for(let i=0;i<12;i++){const a=i*Math.PI/6;c.fillRect(256+Math.sin(a)*205-6,256-Math.cos(a)*205-6,12,12)}}),toneMapped:false}));face.position.set(0,6.4,-2);s.add(face);
 const mkHand=(len,w,col)=>{const p=new T.Group();p.add(mesh(new T.BoxGeometry(w,len,.1),new T.MeshBasicMaterial({color:col}),[0,len/2,0],false));p.position.set(0,6.4,-1.9);s.add(p);return p},hm=mkHand(2.9,.16,'#1b1140'),hh=mkHand(2,.24,'#1b1140');
 const cal=calendar();cal.scale.setScalar(1.15);cal.position.set(0,1.9,.5);cal.userData.flap.visible=false;cal.userData.set('JAN 19','2038');s.add(cal);
 const lb=label('1901',3.2,{k:.34,color:'#fff',bg:RED,stroke:'#3a0510'});lb.visible=false;s.add(lb);const rg=rings(RED,3);rg.position.set(0,.05,.5);s.add(rg);s.add(points(100,[16,8,8],.07,'#fff3dd',.45));
 const tJ=wt(5,7),tY=wt(5,10)-.05;
 return t=>{const bk=pr(t,tJ-.1,tY+.4);const ang=t<tJ-.1?t*.4:-(bk)*30+(tJ-.1)*.4;hm.rotation.z=-ang*3;hh.rotation.z=-ang/4;const y=t>tY;cal.userData.set(y?'DEC 13':'JAN 19',y?'1901':'2038');const q=pr(t,tY,tY+.3);cal.scale.setScalar(1.15*(1+.2*Math.sin(Math.PI*q)));cal.rotation.set(0,.2*Math.sin(t*1.2)-.15,0);
  rg.run(t,tY,.9,4);lb.visible=false;const u=pr(t,24.6,27.0);look(cam,[lerp(5,-3,eio(u))+Math.sin(t*80)*.06*bump(t,tY,8),lerp(4.6,5.2,u),lerp(17,15.5,u)],[0,4.2,0],lerp(-.08,.04,u));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 12 punchline, back to the counter ----------
shot(L[6][0],()=>{const s=shop();const tp=vhs();tp.scale.setScalar(1.25);s.add(tp);const lb=label('11 YEARS LEFT',3.3,{k:.3,size:92,color:'#1b1140',bg:GOLD,stroke:'#fff4c0'});lb.visible=false;s.add(lb);const rg=rings(GOLD,3);rg.position.set(.3,1.8,.5);s.add(rg);const tr=trailFor(s,9);
 const tL=TOTAL-.55,to=[.3,2.05,.5],from=[-2.6,3.6,6.4];const pos=t=>{const k=pr(t,tL,TOTAL+.05),e=Math.pow(k,1.8);return[lerp(to[0],from[0]-1,e),lerp(to[1],from[1]+1.2,e)+Math.sin(Math.PI*Math.min(1,k))*.5,lerp(to[2],from[2]+2.4,e)]};
 return t=>{tp.position.set(...pos(t));const k=pr(t,tL,TOTAL+.05);tp.rotation.set(lerp(0,.5,eo(k)),lerp(.25,1.2,eo(k)),lerp(0,.4,eo(k)));tr.forEach((q,i)=>{q.visible=t>tL;q.position.set(...pos(t+.025*(i+1)))});
  rg.run(t,L[6][0]+.1,.9,3.6);pop(lb,t,wt(6,0),[.3,4.9,.8],1);const u=pr(t,L[6][0],TOTAL);look(cam,[lerp(-1.8,3,eio(u)),lerp(4.2,3.6,u),lerp(13.4,12,u)],[.2,2.6,.2],lerp(.03,.08,u));draw(s,cam,[.55,.5,.75],1.05)}});
shots.sort((a,b)=>a.a-b.a);
window.SHOTS=shots.map(s=>s.a);
window.render3d=t=>{window.HUD=null;let i=shots.findIndex((s,k)=>t<(shots[k+1]?shots[k+1].a:1e9));const s=shots[Math.max(0,i)];s.r??=s.f();s.r(t);return i};
