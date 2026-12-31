import {T,nz,V,cl,lerp,pr,eo,eio,rnd,mat,glow,mesh,canvasTex,sprite,points,draw,look,studio,cam3,label,rings,crt,person,calendar,WORLDS} from './kit3d.js';
const wt=(l,i)=>WORDS.filter(w=>w[3]==l)[i][1],L=LINES;
const GREEN='#22e07a',RED='#ff3a55',GOLD='#ffd23f',INK='#2a1c10';
const shots=[];const shot=(a,f)=>shots.push({a,f});
const cam=cam3(44);
const bump=(t,t0,k=9)=>t<t0?0:Math.exp(-(t-t0)*k);
const bb=m=>m.quaternion.copy(cam.quaternion);
const pop=(m,t,t0,p,sc=1)=>{const q=pr(t,t0-.05,t0+.25);m.visible=q>0;m.position.set(...p);m.scale.setScalar(Math.max(.01,eo(q)*(1+.2*Math.sin(Math.PI*q))*sc));bb(m)};
// ---------- new reusable props ----------
function panel(w,h,px,f){const cv=document.createElement('canvas');cv.width=px;cv.height=Math.round(px*h/w);const cx=cv.getContext('2d');const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;
 const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx,transparent:true,toneMapped:false,side:2}));m.userData.redraw=(...a)=>{cx.clearRect(0,0,cv.width,cv.height);f(cx,cv.width,cv.height,...a);tx.needsUpdate=true};m.userData.redraw();return m}
function wobbleDraw(c,txt,cx,cy,size,ink,seed){c.font=`900 ${size}px Montserrat, sans-serif`;c.textBaseline='middle';c.textAlign='left';let tw=0;const ws=[...txt].map(ch=>{const w=c.measureText(ch).width;tw+=w*.96;return w});let x=cx-tw/2;
 [...txt].forEach((ch,i)=>{c.save();c.translate(x+ws[i]/2,cy+(rnd(seed+i*3)-.5)*size*.28);c.rotate((rnd(seed+i)-.5)*.62);c.scale(1,.75+rnd(seed+i+9)*.55);c.fillStyle=ink;c.textAlign='center';c.fillText(ch,0,0);c.restore();x+=ws[i]*.96});
 c.strokeStyle=ink;c.lineWidth=size*.06;c.beginPath();for(let i=0;i<=24;i++){const px=cx-tw/2-10+(tw+20)*i/24,py=cy+Math.sin(i*.9+seed)*size*.14;i?c.lineTo(px,py):c.moveTo(px,py)}c.stroke()}
function wobbleWord(txt,w,seed=1,paper=true,ink=INK){return panel(w,w*.36,768,(c,W,H)=>{if(paper){c.fillStyle='#f6edd2';c.beginPath();c.roundRect(10,10,W-20,H-20,H*.14);c.fill();c.strokeStyle='#b9a770';c.lineWidth=8;c.stroke()}wobbleDraw(c,txt,W/2,H/2,H*.5,ink,seed)})}
function pageTex(seed){return canvasTex(512,640,(c,w,h)=>{c.fillStyle='#ecdcae';c.fillRect(0,0,w,h);for(let i=0;i<40;i++){c.fillStyle='rgba(120,80,30,.07)';c.beginPath();c.arc(rnd(i+seed)*w,rnd(i+seed+50)*h,20+rnd(i)*50,0,7);c.fill()}
 c.fillStyle='#5a4630';for(let r=0;r<17;r++){let x=46;const y=64+r*32;while(x<w-80){const ww=22+rnd(r*31+x+seed)*64;c.fillRect(x,y,Math.min(ww,w-46-x),9);x+=ww+13}}})}
function oldBook(sc=1){const g=new T.Group();const pm=(s)=>[mat('#e8dcb8'),mat('#e8dcb8'),new T.MeshBasicMaterial({map:pageTex(s),toneMapped:false}),mat('#e8dcb8'),mat('#e8dcb8'),mat('#e8dcb8')];
 g.add(mesh(new T.BoxGeometry(4.9,.22,3.5),mat('#7a1f2a',{roughness:.5}),[0,.11,0]));
 const l=mesh(new T.BoxGeometry(2.1,.34,3.1),pm(1),[-1.08,.38,0]),r=mesh(new T.BoxGeometry(2.1,.34,3.1),pm(2),[1.08,.38,0]);l.rotation.z=.07;r.rotation.z=-.07;g.add(l,r);g.add(mesh(new T.BoxGeometry(.24,.5,3.3),mat('#5a1520'),[0,.24,0]));
 g.scale.setScalar(sc);g.userData.spot=[1.15*sc,.62*sc,.15*sc];return g}
function library(s,z=-8,w=34){s.add(mesh(new T.BoxGeometry(w,15,.4),mat('#5e3f27',{roughness:.8}),[0,7.5,z]));const pal=['#b8352f','#2f6ab8','#d6a02f','#2f8a5a','#7a3fa8','#e8e0cc','#c8662a','#3a4a6a'];const items=[];
 for(let r=0;r<5;r++){s.add(mesh(new T.BoxGeometry(w,.18,1.4),mat('#8a5a34'),[0,1.0+r*2.8,z+.7]));let x=-w/2+.8,i=0;while(x<w/2-.8){const bw=.28+rnd(r*97+i)*.32,bh=1.35+rnd(r*57+i+3)*.7;items.push([x+bw/2,1.1+r*2.8+bh/2,z+.7,bw,bh,pal[Math.floor(rnd(r*13+i+5)*8)]]);x+=bw+.03;i++}}
 const im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),mat('#fff',{roughness:.7}),items.length),o=new T.Object3D(),cc=new T.Color();items.forEach((b,i)=>{o.position.set(b[0],b[1],b[2]);o.scale.set(b[3],b[4],1);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,cc.set(b[5]))});im.castShadow=true;s.add(im)}
function desk(s,y=.8){s.add(mesh(new T.BoxGeometry(14,.5,8),mat('#9a6a3c',{roughness:.55}),[0,y-.25,-1]));for(const sx of[-1,1])s.add(mesh(new T.BoxGeometry(.6,y,6),mat('#7a4a28'),[sx*6.4,y/2-.25,-1]))}
function lamp(s,x,z,y=.8){s.add(mesh(new T.CylinderGeometry(.5,.6,.15,20),mat('#2a2a34'),[x,y+.08,z]));s.add(mesh(new T.CylinderGeometry(.06,.06,2.4,10),mat('#2a2a34'),[x,y+1.3,z]));const sh=mesh(new T.ConeGeometry(.8,.8,24,1,true),mat('#ffd86a',{side:2}),[x,y+2.6,z]);s.add(sh);s.add(mesh(new T.SphereGeometry(.28,16,12),glow('#fff0b0',1.4),[x,y+2.45,z],false))}
const tile=()=>new T.InstancedMesh(new T.BoxGeometry(.55,.36,.05),new T.MeshBasicMaterial({color:'#fff6dc',toneMapped:true}),1);
// ---------- 1 HOOK: an old book slams on a desk, a wobbly word lifts off into a web box ----------
shot(0,()=>{const s=studio({world:'mint',floorY:0,floorC:'#226a53',grid:'#eafff2',keyP:[3,9,8],keyI:1.5,hemi:1,near:22,far:70});library(s,-8);desk(s);lamp(s,-4.6,-2.4);
 s.add(mesh(new T.CylinderGeometry(.45,.4,.7,20),mat('#e8573a'),[4.4,1.15,-1.6]));
 const bk=oldBook(1);s.add(bk);const wd=wobbleWord('winter',1.7,3);s.add(wd);
 const box=panel(3.8,1.9,768,(c,W,H,txt='',ok=0)=>{c.fillStyle='#fff';c.beginPath();c.roundRect(10,10,W-20,H-20,34);c.fill();c.strokeStyle=ok?GREEN:'#9aa3b5';c.lineWidth=12;c.stroke();c.fillStyle='#5a6070';c.font='700 38px Montserrat, sans-serif';c.textAlign='left';c.fillText('Type the word:',50,70);
  c.fillStyle='#eef1f7';c.beginPath();c.roundRect(46,100,W-92,H*.42,18);c.fill();c.fillStyle='#14102e';c.font='900 80px Montserrat, sans-serif';c.fillText(txt,70,H*.62);if(ok){c.strokeStyle=GREEN;c.lineWidth=22;c.lineCap='round';c.beginPath();c.moveTo(W-190,H*.52);c.lineTo(W-150,H*.64);c.lineTo(W-86,H*.42);c.stroke()}});
 box.position.set(.2,4.9,-1.2);s.add(box);const rg=rings(GREEN,3);rg.position.set(0,.85,0);s.add(rg);const dust=sprite('#fff3d0',5,0);dust.position.set(0,1.2,.4);s.add(dust);
 let lastTxt=null;const sp=bk.userData.spot;
 return t=>{const k=pr(t,-.3,.62),e=k*k;bk.position.set(lerp(-1.6,-.2,k),.9+lerp(1.9,0,e)+Math.sin(Math.PI*Math.min(1,k))*.9,lerp(6.2,.9,k));bk.rotation.set(lerp(-.5,0,k),lerp(1.6,0,k*k),lerp(.7,0,k));
  dust.material.opacity=.7*bump(t,.62,5);rg.run(t,.65,.8,3);
  const up=eio(pr(t,.95,1.9)),px=bk.position.x+sp[0],py=bk.position.y+sp[1],pz=bk.position.z+sp[2];
  if(t<.95){wd.position.set(px,py+.03,pz);wd.rotation.set(-Math.PI/2,0,0);wd.scale.setScalar(.8)}else{wd.position.set(lerp(px,.2,up)+Math.sin(up*3.1)*-1.1,lerp(py,4.9,up)+Math.sin(up*3.1)*.9,lerp(pz,-.9,up));bb(wd);wd.scale.setScalar(lerp(.8,1.2,up))}
  wd.visible=t<1.9||false;const n=Math.floor(pr(t,1.95,2.45)*6);const txt='winter'.slice(0,n);const key=txt+(t>2.55?1:0);if(key!==lastTxt){lastTxt=key;box.userData.redraw(txt,t>2.55)}
  if(t>=1.9&&t<2.55)wd.visible=false;
  const u=pr(t,0,2.95);look(cam,[lerp(-3,1.6,eio(u)),lerp(4.2,4.6,u),lerp(12.5,10.5,eio(u))],[.1,2.8,-.3],lerp(.07,-.03,u));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 2 the two wobbly words ----------
shot(2.95,()=>{const s=studio({world:'warm',floorY:0,floorC:'#6a3118',grid:'#ffdca8',keyP:[3,9,8],keyI:1.5,hemi:1,near:24,far:70});s.add(points(120,[22,10,16],.08,'#fff3dd',.5));
 const card=mesh(new T.BoxGeometry(5.2,5,.25),mat('#fdfaf0',{roughness:.5}),[0,4.2,0]);s.add(card);
 const top=panel(4.5,1.5,768,(c,W,H)=>{c.fillStyle='#fffdf4';c.fillRect(0,0,W,H)}),w1=wobbleWord('garden',4.2,7),w2=wobbleWord('winter',4.2,3);
 w1.position.set(0,5.2,.2);w2.position.set(0,3.35,.2);s.add(w1,w2);
 const hd=label('TYPE BOTH WORDS',4.4,{k:.2,size:88,color:'#fff',bg:'#3a6ad8',stroke:'#0a1a50'});hd.position.set(0,7.0,.2);s.add(hd);
 const lb=label('THE REAL TEST',3.6,{k:.28,size:96,color:'#fff',bg:'#12a85a',stroke:'#032a12'});lb.visible=false;s.add(lb);const rg=rings(GREEN,3);rg.position.set(0,.05,1.5);s.add(rg);
 const lets=[...Array(16)].map((_,i)=>{const m=wobbleWord('abcdefghijklmnop'[i]+'e',1.1,i*5,false,'#ffd9a0');m.position.set((rnd(i)-.5)*13,1+rnd(i+4)*9,-3-rnd(i+8)*6);s.add(m);return m});
 const tk=panel(1.3,1.3,256,(c,W,H)=>{c.fillStyle=GREEN;c.beginPath();c.arc(W/2,H/2,W*.46,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=26;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(W*.27,H*.52);c.lineTo(W*.44,H*.68);c.lineTo(W*.74,H*.33);c.stroke()});tk.visible=false;s.add(tk);
 return t=>{const u=pr(t,2.95,6.65);card.rotation.y=lerp(-.35,.3,eio(u));card.position.y=4.2+Math.sin(t*2)*.1;const ry=card.rotation.y,cs=Math.cos(ry),sn=Math.sin(ry);for(const[w,y]of[[w1,5.2],[w2,3.35]]){w.position.set(sn*.16,y+Math.sin(t*2)*.1,cs*.16);w.rotation.y=ry;const q=1+.05*Math.sin(t*9+y)*(t<wt(1,3)+.6?1:.2);w.scale.setScalar(q)}
  hd.position.set(sn*.2,7.2+Math.sin(t*2)*.1,cs*.2);hd.quaternion.copy(cam.quaternion);
  lets.forEach((m,i)=>{m.quaternion.copy(cam.quaternion);m.position.y+=Math.sin(t*1.5+i)*.003});
  const tT=wt(1,3);pop(lb,t,tT,[sn*.6,4.28+Math.sin(t*2)*.1,cs*.6+.3],.75);const kk=t>=wt(1,4);tk.visible=kk;if(kk){tk.position.set(sn*.5+cs*1.95,5.2,cs*.5-sn*1.95+.4);bb(tk);tk.scale.setScalar(.7*Math.max(.01,eo(pr(t,wt(1,4),wt(1,4)+.3))*(1+.2*Math.sin(Math.PI*pr(t,wt(1,4),wt(1,4)+.3)))))}
  rg.run(t,wt(1,4),.9,4);look(cam,[lerp(-2.6,2.6,eio(u)),lerp(4.6,5.4,u),lerp(15,12.6,u)],[0,4.6,0],lerp(.08,-.05,u));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 3 the scan computers could not read ----------
WORLDS.scan=['#06202e','#0f6a8a','#6ab8cc','#0a2f40','#9ae8ff'];
shot(6.7,()=>{const s=studio({world:'scan',floorY:0,floorC:'#0a3a50',grid:'#9ae8ff',keyP:[3,9,8],keyI:1.4,hemi:1,near:22,far:60});s.add(points(100,[16,8,12],.07,'#c8f4ff',.45));
 s.add(mesh(new T.BoxGeometry(4.8,.5,3.7),mat('#eef1f5',{roughness:.4}),[0,.25,0]));const gl=mesh(new T.BoxGeometry(4.2,.06,3.1),mat('#2a5a7a',{roughness:.1,metalness:.5}),[0,.53,0],false);s.add(gl);
 const np=panel(3.2,3.9,512,(c,W,H)=>{c.fillStyle='#e6d29a';c.fillRect(0,0,W,H);for(let i=0;i<30;i++){c.fillStyle='rgba(120,80,30,.08)';c.beginPath();c.arc(rnd(i)*W,rnd(i+30)*H,20+rnd(i+9)*40,0,7);c.fill()}c.fillStyle='#4a3a28';c.font='900 52px Georgia, serif';c.textAlign='center';c.fillText('THE GAZETTE',W/2,60);c.fillRect(30,80,W-60,5);
  for(let r=0;r<16;r++){let x=34;const y=118+r*20;if(r>=7&&r<=8)continue;while(x<W-60){const ww=20+rnd(r*31+x)*50;c.fillRect(x,y,Math.min(ww,W-34-x),7);x+=ww+10}}
  c.save();c.filter='blur(9px)';c.fillStyle='#3a2a1a';c.font='900 96px Georgia, serif';c.fillText('winter',W/2,H*.52);c.restore()});np.rotation.x=-Math.PI/2;np.position.set(0,.6,0);s.add(np);
 const bar=mesh(new T.BoxGeometry(4.4,.1,.22),glow('#9ae8ff',2),[0,.66,0],false);s.add(bar);const bs=sprite('#7ae0ff',3.5,.6);s.add(bs);
 const pc=crt();pc.scale.setScalar(.85);pc.position.set(0,2.3,-3.6);s.add(pc);let last=-1;
 const scr=n=>{if(last===n)return;last=n;pc.userData.screen((c,W,H)=>{c.fillStyle=n==2?'#3a0810':'#0b1a14';c.fillRect(0,0,W,H);c.fillStyle=n==2?RED:'#7dffa0';c.font='900 150px Montserrat, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(n==2?'???':n==1?'...':'OK',W/2,H/2)})};
 const lb=label('CAN\u2019T READ',3.6,{k:.28,size:100,color:'#fff',bg:RED,stroke:'#3a0510'});lb.visible=false;s.add(lb);const rg=rings(RED,3);rg.position.set(0,.05,-3.4);s.add(rg);
 return t=>{const dp=eo(pr(t,6.7,7.3));np.position.y=.6+(1-dp)*5;np.rotation.z=(1-dp)*.6;const sw=pr(t,7.35,8.7);bar.position.z=lerp(-1.6,1.6,sw);bar.visible=sw>0&&sw<1;bs.visible=bar.visible;bs.position.set(0,.9,bar.position.z);
  scr(t>wt(2,8)?2:t>7.4?1:0);pc.position.x=t>wt(2,8)?.07*Math.sin(t*50)*bump(t,wt(2,8),4):0;pop(lb,t,wt(2,8),[0,5.9,-1.2],1);rg.run(t,wt(2,8),.9,4);
  const u=pr(t,6.7,10.05);look(cam,[lerp(-5,3.5,eio(u)),lerp(8,5.5,u),lerp(9,8.6,u)],[0,1.6,-.8],lerp(.1,-.06,u));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 4 crowd: millions of words typed ----------
const fmt=n=>Math.round(n).toLocaleString('en-US');
shot(10.05,()=>{const s=studio({world:'day',floorY:0,floorC:'#3f7a5a',grid:'#ffffff',keyP:[3,12,8],keyI:1.5,hemi:1,near:30,far:90});s.add(points(120,[30,12,22],.08,'#ffffff',.45));
 const P=[],cols=['#e8573a','#3aa5e8','#ffd23f','#6a5be0','#35c9a4','#ff7ab8'],sk=['#8a5a3c','#c9966c','#e0b48c','#5b3a28'];
 for(let i=0;i<54;i++){const p=person(cols[i%6],sk[(i*7)%4]);const x=(i%9-4)*1.9+(rnd(i)-.5)*.6,z=-Math.floor(i/9)*2.1+(rnd(i+5)-.5)*.6;p.position.set(x,0,z);p.rotation.y=(rnd(i+2)-.5)*.5;p.scale.setScalar(1.15);s.add(p);P.push([x,z]);
  const lt=mesh(new T.BoxGeometry(.7,.06,.5),mat('#cfd6e0'),[x,1.2,z+.75]);s.add(lt)}
 const N=240,tm=tile();const im=new T.InstancedMesh(new T.BoxGeometry(.7,.45,.06),new T.MeshBasicMaterial({color:'#fff6dc'}),N),o=new T.Object3D();s.add(im);
 const lb=label('IT WORKED',3.4,{k:.3,size:104,color:'#fff',bg:'#12a85a',stroke:'#032a12'});lb.visible=false;s.add(lb);const rg=rings(GREEN,3);rg.position.set(0,.05,-3);s.add(rg);
 const E=[0,10,-9];
 return t=>{for(let k=0;k<N;k++){const pi=k%54,t0=10.15+Math.floor(k/54)*.42+rnd(k)*.4,q=(t-t0)/1.1;if(q<0||q>1){o.scale.set(0,0,0);o.position.set(0,-9,0)}else{const e=q*q*(3-2*q),sx=P[pi][0],sz=P[pi][1]+.75;o.position.set(lerp(sx,E[0],e),lerp(1.4,E[1],e)+Math.sin(Math.PI*q)*4,lerp(sz,E[2],e));o.scale.setScalar(1);o.rotation.set(0,(1-q)*3,q*2)}o.updateMatrix();im.setMatrixAt(k,o.matrix)}im.instanceMatrix.needsUpdate=true;
  P.length&&0;pop(lb,t,wt(3,2),[0,4.4,-3.5],1.1);if(t>11.1)lb.visible=false;rg.run(t,wt(3,2),.9,5);
  const n=eo(pr(t,wt(3,4)-.1,wt(3,4)+.7))*440e6;window.HUD=t>wt(3,3)?{n:fmt(n),sub:'WORDS DECIPHERED'}:null;
  const u=pr(t,10.05,12.1);look(cam,[lerp(-5,1.5,eio(u)),lerp(2.6,3.6,u),lerp(10,5,u)],[0,3.2,-7],lerp(-.08,.05,u));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 5 pile of words in one year ----------
shot(12.1,()=>{const s=studio({world:'teal',floorY:0,floorC:'#0f5a66',grid:'#9aeaf0',keyP:[3,10,8],keyI:1.5,hemi:1,near:22,far:70});s.add(points(110,[20,14,14],.08,'#dffcff',.45));
 const N=1500,im=new T.InstancedMesh(new T.BoxGeometry(.7,.45,.07),new T.MeshStandardMaterial({color:'#fff6dc',roughness:.6}),N),o=new T.Object3D(),cc=new T.Color();im.castShadow=true;s.add(im);
 const tg=[];for(let i=0;i<N;i++){const r=Math.sqrt(rnd(i))*4.2,a=rnd(i+7)*6.28;tg.push([Math.cos(a)*r+1.2,.25+Math.pow(1-r/4.2,1.4)*3.4+rnd(i+3)*.25,Math.sin(a)*r*.8,rnd(i+9)*3,rnd(i+11)*.6]);im.setColorAt(i,cc.set(i%7?'#fff6dc':'#ffd9a0'))}
 const cal=calendar();cal.visible=false;const MO=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];let lm=-1;
 const lb=label('IN ONE YEAR',3.8,{k:.28,size:96,color:'#1b1140',bg:GOLD,stroke:'#fff4c0'});lb.visible=false;s.add(lb);const rg=rings(GOLD,3);rg.position.set(1.2,.05,0);s.add(rg);
 return t=>{for(let i=0;i<N;i++){const ts=12.1+i/N*1.5,q=pr(t,ts,ts+.45),g=tg[i];if(t<ts){o.scale.set(0,0,0);o.position.set(0,-9,0)}else{o.scale.setScalar(1);o.position.set(g[0],g[1]+(1-eo(q))*13,g[2]);o.rotation.set(-Math.PI/2+(1-eo(q))*g[3]+(g[4]-.3)*.3,g[3],0)}o.updateMatrix();im.setMatrixAt(i,o.matrix)}im.instanceMatrix.needsUpdate=true;
  const mi=Math.min(11,Math.floor(pr(t,12.2,13.7)*12));if(mi!==lm){lm=mi;cal.userData.set(MO[mi],'')}
  lb.visible=false;window.HUD={n:fmt(440e6),sub:'WORDS IN ONE YEAR'};
  const u=pr(t,12.1,14.0);look(cam,[lerp(5,-1,eio(u)),lerp(4.5,7,u),lerp(15,13.5,u)],[.2,3,0],lerp(-.08,.05,u));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 6 17,600 books: wall of books ----------
shot(14.0,()=>{const s=studio({world:'mint',floorY:0,floorC:'#226a53',grid:'#eafff2',keyP:[3,16,10],keyI:1.4,hemi:1,near:26,far:90});
 const pal=['#b8352f','#2f6ab8','#d6a02f','#2f8a5a','#7a3fa8','#e8e0cc','#c8662a','#3a4a6a'],rows=26,per=60,N=rows*per,im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),mat('#fff',{roughness:.7}),N),o=new T.Object3D(),cc=new T.Color(),data=[];
 for(let r=0;r<rows;r++){let x=-7.2;for(let i=0;i<per;i++){const bw=.2+rnd(r*97+i)*.08,bh=.95+rnd(r*57+i+3)*.45;data.push([x+bw/2,r*1.3+.5,bw,bh,r]);im.setColorAt(r*per+i,cc.set(pal[Math.floor(rnd(r*13+i+5)*8)]));x+=bw+.02}}
 im.castShadow=true;s.add(im);for(let r=0;r<rows;r++)s.add(mesh(new T.BoxGeometry(15,.12,.9),mat('#8a5a34'),[0,r*1.3-.08,0]));
 const lb=label('17,600 BOOKS',3.8,{k:.28,size:96,color:'#fff',bg:'#7a2ee0',stroke:'#1b0a4a'});lb.visible=false;s.add(lb);const rg=rings(GOLD,3);rg.position.set(0,.05,3);s.add(rg);
 return t=>{data.forEach((d,i)=>{const q=eo(pr(t,14.0+d[4]*.06+rnd(i)*.15,14.35+d[4]*.06+rnd(i)*.15));o.position.set(d[0],d[1]-.5+d[3]*.5*q,0);o.scale.set(d[2],Math.max(.001,d[3]*q),.7);o.updateMatrix();im.setMatrixAt(i,o.matrix)});im.instanceMatrix.needsUpdate=true;
  rg.run(t,wt(4,2),.9,4);window.HUD=t>wt(4,2)-.1&&t<15.95?{n:'17,600',sub:'BOOKS WORTH OF WORDS'}:null;
  const u=pr(t,14.0,15.95);look(cam,[lerp(-5,5,eio(u)),lerp(2,22,eio(u)),lerp(11,9.5,u)],[lerp(-1,1,u),lerp(3,17,eio(u)),0],lerp(.08,-.08,u));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 7 99 out of 100 right ----------
shot(15.95,()=>{const s=studio({world:'warm',floorY:0,floorC:'#6a3118',grid:'#ffdca8',keyP:[3,10,8],keyI:1.5,hemi:1,near:24,far:70});s.add(points(100,[18,10,12],.07,'#fff3dd',.45));
 const cells=[];const gm=[...Array(100)].map((_,i)=>{const m=mesh(new T.BoxGeometry(.78,.78,.3),mat('#e8dcb8',{roughness:.4}),[((i%10)-4.5)*.92,8.6-Math.floor(i/10)*.92,0]);s.add(m);return m});
 const bad=57,lb=label('99% RIGHT',3.6,{k:.28,size:100,color:'#fff',bg:'#12a85a',stroke:'#032a12'});lb.visible=false;s.add(lb);const rg=rings(GREEN,3);rg.position.set(0,.05,1);s.add(rg);
 const wr=label('1 WRONG',2.8,{k:.28,size:96,color:'#fff',bg:RED,stroke:'#3a0510'});wr.visible=false;s.add(wr);
 const cG=new T.Color(GREEN),cR=new T.Color(RED),cB=new T.Color('#e8dcb8');
 return t=>{gm.forEach((m,i)=>{const t0=16.05+i*.0145,q=pr(t,t0,t0+.18);m.material.color.copy(cB).lerp(i==bad?cR:cG,eo(q));m.rotation.x=Math.sin(Math.PI*q)*.9;m.position.z=Math.sin(Math.PI*q)*.7});
  rg.run(t,wt(4,5),.9,4);window.HUD={n:'99%',sub:'ACCURACY'};
  const u=pr(t,15.95,17.9);look(cam,[lerp(-3,2.5,eio(u)),lerp(8,6.5,u),lerp(15,11.5,u)],[0,5.6,0],lerp(.07,-.04,u));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 8 old newspapers from 1851 ----------
shot(17.9,()=>{const s=studio({world:'day',floorY:0,floorC:'#8a6a44',grid:'#ffe9c0',keyP:[3,12,8],keyI:1.5,hemi:1,near:24,far:70});desk(s,.8);s.add(points(80,[16,8,10],.07,'#fff3dd',.4));
 const NP=9,pg=[];for(let i=0;i<NP;i++){const m=panel(3.4,4.3,512,(c,W,H)=>{c.fillStyle=['#e8d6a0','#e2cf96','#ecdcae'][i%3];c.fillRect(0,0,W,H);for(let k=0;k<28;k++){c.fillStyle='rgba(120,80,30,.08)';c.beginPath();c.arc(rnd(k+i)*W,rnd(k+30+i)*H,20+rnd(k+9)*40,0,7);c.fill()}c.fillStyle='#4a3a28';c.font='900 56px Georgia, serif';c.textAlign='center';c.fillText('THE GAZETTE',W/2,64);c.fillRect(30,84,W-60,5);c.fillRect(30,100,W*.6,18);
  for(let r=0;r<14;r++){let x=34;const y=150+r*21;while(x<W-60){const ww=20+rnd(r*31+x+i)*50;c.fillRect(x,y,Math.min(ww,W-34-x),7);x+=ww+10}}});m.rotation.x=-Math.PI/2;m.position.set(0,.82+i*.05,-1);s.add(m);pg.push(m)}
 const lbN=label('NEW YORK TIMES',4.6,{k:.22,size:96,color:'#1b1140',bg:'#fff',stroke:'#cfd6e0'});lbN.visible=false;s.add(lbN);
 const yr=label('1851',3.4,{k:.3,size:150,color:'#fff',bg:'#c8321f',stroke:'#3a0a05'});yr.visible=false;s.add(yr);const rg=rings(GOLD,3);rg.position.set(0,.85,-1);s.add(rg);
 return t=>{pg.forEach((m,i)=>{const t0=17.95+i*.22,q=eo(pr(t,t0,t0+.4)),sd=i%2?1:-1;m.position.set(lerp(sd*9,(rnd(i)-.5)*.5,q),.82+i*.05+(1-q)*3,-1+(rnd(i+3)-.5)*.4);m.rotation.z=(1-q)*sd*.9+(rnd(i+7)-.5)*.2;m.visible=t>t0-.02});
  pop(lbN,t,wt(5,3)-.2,[0,3.6,2.4],.55);if(t>wt(5,6)-.1)lbN.visible=false;pop(yr,t,wt(5,6),[0,3.8,2.4],.7);rg.run(t,wt(5,6),.9,4);
  const u=pr(t,17.9,20.5);look(cam,[lerp(-1,1.5,eio(u)),lerp(9,9,u),lerp(12.5,10,eio(u))],[0,.9,-1],lerp(.1,-.08,u));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 9 finale: you were digitizing history (loops to shot 1) ----------
shot(20.5,()=>{const s=studio({world:'mint',floorY:0,floorC:'#226a53',grid:'#eafff2',keyP:[3,9,8],keyI:1.5,hemi:1,near:22,far:70});library(s,-8);desk(s);lamp(s,-4.6,-2.4);s.add(mesh(new T.CylinderGeometry(.45,.4,.7,20),mat('#e8573a'),[4.4,1.15,-1.6]));
 const lp=new T.Group();lp.add(mesh(new T.BoxGeometry(4,.18,2.8),mat('#8f98ac',{metalness:.1,roughness:.65}),[0,.09,0]));const sc=new T.Group();sc.position.set(0,.18,-1.4);sc.rotation.x=-.18;lp.add(sc);sc.add(mesh(new T.BoxGeometry(4,2.7,.14),mat('#8f98ac',{metalness:.1,roughness:.65}),[0,1.35,0]));
 let lk=-9;const scrn=panel(3.7,2.4,768,(c,W,H,st=0,sp=0)=>{c.fillStyle='#b4c2dc';c.fillRect(0,0,W,H);c.fillStyle='#d8e0ee';c.beginPath();c.roundRect(60,H*.3,W-120,H*.4,16);c.fill();c.strokeStyle='#d0d6e0';c.lineWidth=5;c.stroke();
  c.strokeStyle='#8a93a6';c.lineWidth=7;if(st==0){c.strokeRect(100,H*.38,H*.24,H*.24)}else if(st==1){c.strokeStyle='#3a6ad8';c.beginPath();c.arc(100+H*.12,H*.5,H*.1,sp,sp+4.2);c.stroke()}else{c.fillStyle=GREEN;c.fillRect(100,H*.38,H*.24,H*.24);c.strokeStyle='#fff';c.lineWidth=14;c.lineCap='round';c.beginPath();c.moveTo(118,H*.5);c.lineTo(140,H*.57);c.lineTo(172,H*.43);c.stroke()}
  c.fillStyle='#14102e';c.font='800 50px Montserrat, sans-serif';c.textAlign='left';c.textBaseline='middle';c.fillText('I\u2019m not a robot',100+H*.3,H*.5)});scrn.material.color.setScalar(.6);scrn.position.set(0,1.35,.09);sc.add(scrn);
 lp.position.set(.4,.8,.2);lp.scale.setScalar(1.05);s.add(lp);
 const stack=[...Array(10)].map((_,i)=>{const b=mesh(new T.BoxGeometry(3.4+rnd(i)*.8,.32,2.4),mat(['#7a1f2a','#2f6ab8','#2f8a5a','#d6a02f','#7a3fa8'][i%5],{roughness:.55}),[0,0,0]);s.add(b);return b});
 const bk=oldBook(1);s.add(bk);
 const lb=label('DIGITIZED',3.8,{k:.28,size:100,color:'#fff',bg:'#7a2ee0',stroke:'#1b0a4a'});lb.visible=false;s.add(lb);const rg=rings(GOLD,3);rg.position.set(0,.85,.4);s.add(rg);
 const tL=TOTAL-.7;
 return t=>{const rise=eio(pr(t,20.5,21.4));lp.position.y=.8+stack.length*.0+rise*0;stack.forEach((b,i)=>{b.position.set(-4+ (i%2)*.15+ (rnd(i+3)-.5)*.2,.85+i*.33,.5+(i%3)*.05);b.visible=false});
  lp.position.set(.4,.8,.2);
  const st=t>wt(6,5)+.1?2:t>20.9?1:0,spn=Math.floor(t*6);const kk=st+'/'+(st==1?spn:0);if(kk!==lk){lk=kk;scrn.userData.redraw(st,spn*1.2)}
  const d=pr(t,wt(6,5),wt(6,5)+.3);
  bk.position.set(lerp(3.2,3.2,0),.9,1.4);bk.rotation.set(0,-.5,0);
  const fl=pr(t,tL,TOTAL+.05);if(fl>0){bk.position.set(lerp(3.2,-9,fl*fl),.9+fl*fl*5.5,lerp(1.4,5,fl));bk.rotation.set(-fl*.7,-.5+fl*2.2,fl*.9)}
  pop(lb,t,wt(6,8),[0,4.3,1.2],.85);rg.run(t,wt(6,8),.9,4);rg.run(t,wt(6,5),.9,3);
  const u=pr(t,20.5,TOTAL);look(cam,[lerp(2.6,-.4,eio(u)),lerp(3.4,4.8,u),lerp(9.5,13.5,eio(u))],[.3,lerp(2.2,2.8,u),0],lerp(-.05,.05,u));draw(s,cam,[.55,.5,.75],1.05)}});
shots.sort((a,b)=>a.a-b.a);
window.SHOTS=shots.map(s=>s.a);
window.render3d=t=>{window.HUD=null;let i=shots.findIndex((s,k)=>t<(shots[k+1]?shots[k+1].a:1e9));const s=shots[Math.max(0,i)];s.r??=s.f();s.r(t);return i};
