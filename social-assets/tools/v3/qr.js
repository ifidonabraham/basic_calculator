import {T,V,cl,lerp,pr,eo,eio,rnd,nz,mat,glow,mesh,canvasTex,sprite,points,draw,look,studio,cam3,label,phone,qrCode,qrDraw,toolbox,crt} from './kit3d.js';
const wt=(l,i)=>WORDS.filter(w=>w[3]==l)[i][1],L=LINES;
const GREEN='#22e07a',RED='#ff2d4a',GOLD='#ffd23f',CY='#35e0ff';
const shots=[];const shot=(a,f)=>shots.push({a,f});
const cam=cam3(44);
const bump=(t,t0,k=9)=>t<t0?0:Math.exp(-(t-t0)*k);
const C=(h,m=1)=>new T.Color(h).multiplyScalar(m);
function rings(col=GREEN,n=3,r=.05){const g=new T.Group();for(let i=0;i<n;i++){const m=new T.Mesh(new T.TorusGeometry(1,r,10,72),glow(col,1.6,{transparent:true,opacity:0,depthWrite:false}));g.add(m)}
 g.run=(t,t0,per=1.1,maxR=3)=>g.children.forEach((m,i)=>{let u=(t-t0)/per-i/n;if(u<0){m.visible=false;return}u=u%1;m.visible=true;m.scale.setScalar(.15+maxR*u);m.material.opacity=.95*(1-u)});return g}
// phone showing a scanner: st 0 scanning, 1 opened, 2 cannot read
const scanScreen=(ph,st)=>ph.userData.screen((c,W,H)=>{c.fillStyle='#10161f';c.fillRect(0,0,W,H);qrDraw(c,46,200,420,{});const col=st==1?GREEN:st==2?RED:GOLD;c.strokeStyle=col;c.lineWidth=14;c.lineCap='round';
 for(const[x,y,dx,dy]of[[30,184,1,1],[482,184,-1,1],[30,636,1,-1],[482,636,-1,-1]]){c.beginPath();c.moveTo(x+dx*80,y);c.lineTo(x,y);c.lineTo(x,y+dy*80);c.stroke()}
 c.fillStyle=col;c.beginPath();c.arc(W/2,820,92,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=24;c.lineJoin='round';c.beginPath();
 if(st==1){c.moveTo(W/2-46,822);c.lineTo(W/2-10,858);c.lineTo(W/2+52,786)}else if(st==2){c.moveTo(W/2-44,776);c.lineTo(W/2+44,864);c.moveTo(W/2+44,776);c.lineTo(W/2-44,864)}else{c.arc(W/2,820,40,0,7)}c.stroke();
 c.fillStyle='#fff';c.font='800 50px Montserrat, sans-serif';c.textAlign='center';c.fillText(st==1?'OPENED':st==2?'NO READ':'SCANNING',W/2,980)});
const chunk=c=>c.r>=22&&c.c>=22; // bottom-right corner, 11x11 cells (no finder pattern there)
const fling=(c,u)=>({p:[(7+c.rn*5)*u,(5+c.rn2*5)*u-3*u*u,(12+c.rn*10)*u],r:[u*(3+c.rn*6),u*(4-c.rn2*4),u*(2+c.rn*5)]});
const sceneQR=(world,o={})=>{const s=studio({world,floorY:o.floorY??-1.6,keyP:o.keyP||[3,8,6],keyI:1.6});const q=qrCode();q.scale.setScalar(.15);q.position.set(0,1.3,0);s.add(q);return{s,q}};
const dustFor=(s,col='#ffffff')=>{const d=points(120,[14,7,8],.06,col,.5);d.position.y=1.5;s.add(d);return d};
// ---------- 1 HOOK: a corner is torn off, it still scans ----------
let H1;shot(0,()=>{const{s,q}=sceneQR('mint');dustFor(s);const ph=phone();ph.scale.setScalar(.62);ph.position.set(-1.55,-.1,3.6);ph.rotation.set(-.12,.3,.08);s.add(ph);scanScreen(ph,0);const rg=rings(GREEN,3);rg.position.set(-1.55,-.1,3.7);s.add(rg);const ok=wt(0,10),T0=-.2,T1=1.5;let last=-1;
 return t=>{const u=eo(pr(t,T0,T1));q.userData.set(c=>chunk(c)?fling(c,u):null);const st=t>=ok?1:0;if(st!=last){scanScreen(ph,st);last=st}rg.run(t,ok,1,1.6);ph.position.y=-.1+.04*Math.sin(t*3);ph.scale.setScalar(.62*(1+.08*bump(t,ok,8)));
  const k=pr(t,0,L[1][0]);look(cam,[lerp(-3.2,2.4,eio(k)),lerp(1.6,2.1,k),lerp(14.2,12.4,k)+Math.sin(t*70)*.05*bump(t,.5,8)],[0,.9,0],.05*(1-k));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 2 more than your link: the surface ripples, a link label lifts out ----------
shot(L[1][0],()=>{const s=studio({world:'day',floorY:-.05,keyP:[-4,8,5],keyI:1.7});const q=qrCode();q.scale.setScalar(.16);q.rotation.x=-Math.PI/2;q.position.set(0,.05,0);s.add(q);
 const pill=label('YOUR LINK',2.8,{k:.3,size:125,color:'#fff',bg:'#1b2a6b',stroke:'#071030'});pill.position.set(0,2.5,0);s.add(pill);const beam=sprite('#ffffff',4.5,0);s.add(beam);const rg=rings(CY,3,.04);rg.rotation.x=-Math.PI/2;rg.position.set(0,.4,0);s.add(rg);
 const a=L[1][0],sq=wt(1,3),lk=wt(1,7)-.1;
 return t=>{q.userData.set(c=>{const d=Math.hypot(c.x,c.y);const k=t-sq-d*.05;const w=k>0&&k<1.3?Math.sin(Math.PI*k/1.3)*(1.6-d*.04):0;return{p:[0,0,Math.max(0,w)]}});
  const u=eo(pr(t,lk,lk+.7));pill.visible=t>lk;pill.position.set(0,.6+u*1.6,0);pill.scale.setScalar(Math.max(.01,u*(1+.2*Math.sin(Math.PI*pr(t,lk,lk+.4)))));beam.position.set(0,1.2,0);beam.material.opacity=.7*bump(t,lk,3);rg.run(t,sq,1.2,5);
  const k=pr(t,a,L[2][0]);look(cam,[lerp(-5.5,3.8,eio(k)),lerp(1.3,3.0,k),lerp(8,8.4,k)],[0,.9,0],.08*(1-k));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 3 the backup is spread across everything ----------
shot(L[2][0],()=>{const{s,q}=sceneQR('violet',{floorY:-1.7,keyP:[-3,8,6]});const d=dustFor(s,'#d9c2ff');const a=L[2][0],sp=wt(2,6),gold=C(GOLD,1.5),hot=C('#ffffff',2.4);const rg=rings(GOLD,3,.05);rg.position.set(0,1,.8);s.add(rg);
 return t=>{q.userData.set(c=>{const dd=Math.hypot(c.x,c.y);const k=eo(pr(t,a-.05+dd*.012,a+.75+dd*.012));const o={p:[(1-k)*(c.rn-.5)*26,(1-k)*(c.rn2-.5)*26,-(1-k)*(14+c.rn*20)],r:[(1-k)*c.rn*5,(1-k)*c.rn2*5,0]};
   if(c.rn<.4){const w=(t-sp)*17-dd;if(w>0){const h=Math.exp(-w*.35);o.p[2]+=1.4*Math.exp(-w*.9)*(w<9?1:0);o.col=C(GOLD,1.3).lerp(hot,h*.6);o.wcol=C('#fff1c4',1).lerp(C('#ffffff'),0);if(c.dark)o.col=C(GOLD,1.2+1.4*h)}}return o});
  rg.run(t,sp,1.3,5);const k=pr(t,a,L[3][0]);look(cam,[lerp(-3.4,3,eio(k)),lerp(.5,2.0,k),lerp(14,12,k)],[0,1.3,0],.06*(1-k));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 4 Reed-Solomon: the toolbox opens ----------
shot(L[3][0],()=>{const s=studio({world:'dusk',floorY:0,keyP:[-3,8,6],keyI:1.6});const tb=toolbox();tb.scale.setScalar(1.0);s.add(tb);const pl=label('REED-SOLOMON',4.2,{k:.22,size:92,color:'#fff',bg:'#1b2a6b',stroke:'#071030'});s.add(pl);const sp=sprite('#ffd9a0',8,0);sp.position.set(0,1.8,0);s.add(sp);const d=points(100,[10,5,8],.06,'#ffe3b8',.5);d.position.y=2;s.add(d);const rg=rings(GOLD,3,.05);rg.rotation.x=-Math.PI/2;rg.position.set(0,.1,0);s.add(rg);
 const a=L[3][0],op=a+.15,nm=wt(3,4);const base=tb.userData.tools.children.map(m=>m.position.clone());
 return t=>{const k=eo(pr(t,op,op+.8));tb.userData.open(k);tb.userData.tools.children.forEach((m,i)=>{const h=eo(pr(t,op+.3+i*.12,op+1+i*.12));m.position.y=base[i].y-1.2+1.2*h+.12*Math.sin(t*3+i);m.rotation.y=t*.8*(i-1)});
  const u=eo(pr(t,nm,nm+.5));pl.visible=t>=nm-.02;pl.position.set(0,lerp(1.8,3.9,u),.6);pl.scale.setScalar(Math.max(.01,u*(1+.15*Math.sin(Math.PI*pr(t,nm,nm+.35)))));sp.material.opacity=.7*bump(t,op,3)+.5*bump(t,nm,5);rg.run(t,nm,1,4);
  const g=pr(t,a,L[4][0]);look(cam,[lerp(-4.2,4,eio(g)),lerp(3.8,3.2,g),lerp(12.6,11.2,g)],[0,1.5,0],.06*(1-g));draw(s,cam,[.55,.5,.75],1.05)}});
// ---------- 5 four tanks: 7, 15, 25, 30 ----------
shot(L[4][0],()=>{const s=studio({world:'warm',floorY:0,keyP:[-3,9,6],keyI:1.5});const lev=[7,15,25,30],let_=['L','M','Q','H'],tm=[wt(4,6),wt(4,7),wt(4,8),wt(4,11)],tk=[],fl=[],lb=[],pc=[];
 const glass=mat('#bfe8ff',{transparent:true,opacity:.22,roughness:.05,metalness:0,depthWrite:false});
 for(let i=0;i<4;i++){const x=(i-1.5)*1.55,g=new T.Group();g.position.x=x;g.add(mesh(new T.CylinderGeometry(.62,.7,.14,28),mat('#2a2f38',{metalness:.6,roughness:.4}),[0,.07,0]));const gl=mesh(new T.CylinderGeometry(.55,.55,3.5,28,1,true),glass,[0,1.95,0],false);g.add(gl);
  const f=mesh(new T.CylinderGeometry(.5,.5,1,24),glow('#ffb81a',.9),[0,.2,0],false);g.add(f);const l=label(let_[i],.8,{k:1,color:'#fff',bg:'#1b2a6b',stroke:'#071030'});l.position.set(0,.55,.78);g.add(l);
  const p=label(lev[i]+'%',1.7,{k:.45,color:'#fff',stroke:'#7a3a00'});p.position.set(0,4.35,0);p.visible=false;g.add(p);s.add(g);tk.push(g);fl.push(f);lb.push(l);pc.push(p)}
 const a=L[4][0],d=points(120,[10,5,6],.06,'#fff0cc',.5);d.position.y=2.5;s.add(d);
 return t=>{tk.forEach((g,i)=>{const e=eo(pr(t,wt(4,2)+i*.08,wt(4,2)+.45+i*.08));g.position.y=-3.6*(1-e);g.scale.setScalar(Math.max(.01,.7+.3*e));const h=lev[i]/30*3.1*eo(pr(t,tm[i]-.1,tm[i]+.65));fl[i].scale.y=Math.max(.01,h);fl[i].position.y=.2+h/2;
   const u=eo(pr(t,tm[i],tm[i]+.35));pc[i].visible=t>=tm[i]-.02;pc[i].scale.setScalar(Math.max(.01,u*(1+.25*Math.sin(Math.PI*pr(t,tm[i],tm[i]+.3)))));pc[i].position.y=3.95+.6*u})
  const k=pr(t,a,L[5][0]);look(cam,[lerp(-2.6,2.4,eio(k)),lerp(2.4,3.2,k),lerp(15.8,14.6,k)],[0,1.9,0],.04*(1-k));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 6 nearly a third can be gone, and it still scans ----------
const quad=c=>c.r>=14+Math.round(nz(c.c*.35,1.3)*2.5)&&c.c>=14+Math.round(nz(c.r*.35,5.7)*2.5);
shot(L[5][0],()=>{const{s,q}=sceneQR('teal',{floorY:-1.6,keyP:[3,8,6]});dustFor(s,'#bffff0');const ph=phone();ph.scale.setScalar(.62);ph.position.set(-1.55,-.1,3.6);ph.rotation.set(-.12,.3,.08);s.add(ph);scanScreen(ph,0);const rg=rings(GREEN,3);rg.position.set(-1.55,-.1,3.7);s.add(rg);
 const third=wt(5,6),gone=wt(5,12),ok=gone+.9;let last=-1;
 return t=>{const warn=pr(t,third,third+.4),dt=Math.max(0,t-gone);q.userData.set(c=>{if(!quad(c))return null;if(dt<=0)return{wcol:C('#ff8a8a').lerp(C('#f6f7f9'),1-warn),col:C(RED,.7*warn+.1).lerp(C('#10131c'),1-warn)};
   const f=dt-c.rn*.25;if(f<=0)return{wcol:C('#ff8a8a'),col:C(RED,.8)};return{p:[(c.rn-.5)*3*f,-5*f*f-1*f,(c.rn2)*3*f],r:[f*(3+c.rn*4),f*(2-c.rn2*3),f*3],s:Math.max(.01,1-f*.6),wcol:C('#ff8a8a'),col:C(RED,.8)}});
  const st=t>=ok?1:0;if(st!=last){scanScreen(ph,st);last=st}rg.run(t,ok,1,1.6);ph.scale.setScalar(.62*(1+.08*bump(t,ok,8)));
  const k=pr(t,L[5][0],L[6][0]);look(cam,[lerp(2.6,-1.2,eio(k))+Math.sin(t*70)*.04*bump(t,gone,8),lerp(1.4,1.9,k),lerp(14.6,12.2,eio(k))],[0,.9,0],-.05*(1-k));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 7 lose more and it is dead ----------
shot(L[6][0],()=>{const s=studio({world:'violet',floorY:-1.6,keyP:[-3,8,6],keyI:1.5});const q=qrCode();q.scale.setScalar(.15);q.position.set(0,1.3,0);s.add(q);dustFor(s,'#d9c2ff');const ph=phone();ph.scale.setScalar(.62);ph.position.set(-1.55,-.1,3.6);ph.rotation.set(-.12,.3,.08);s.add(ph);scanScreen(ph,0);
 const X=label('X',3.2,{k:1,color:RED,stroke:'#ffffff',size:880});X.visible=false;s.add(X);const sh=sprite(RED,8,0);sh.position.set(0,1,2);s.add(sh);const a=L[6][0],more=wt(6,3),dead=wt(6,7);let last=-1;
 return t=>{const dt=Math.max(0,t-more);q.userData.set(c=>{if(quad(c))return{s:1e-4};const hit=(c.r<12&&c.c>=22)||(c.r>=22&&c.c<10)||(c.rn<.2&&c.r>8);if(!hit||dt<=0)return null;const f=dt-c.rn*.3-(c.r<12?.25:0);if(f<=0)return{col:C(RED,.8)};return{p:[(c.rn-.5)*4*f,-6*f*f-f,c.rn2*3*f],r:[f*(3+c.rn*4),f*(2-c.rn2*3),f*3],s:Math.max(.01,1-f*.5),col:C(RED,.8)}});
  const st=t>=dead?2:0;if(st!=last){scanScreen(ph,st);last=st}const e=pr(t,dead,dead+.25);X.visible=e>0;X.position.set(0,.9,2.4);X.scale.setScalar(Math.max(.01,eo(e)*(1+.3*Math.sin(Math.PI*e))*.85));sh.material.opacity=.7*bump(t,dead,5);
  const k=pr(t,a,L[7][0]);look(cam,[lerp(2.4,.6,eio(k))+Math.sin(t*80)*.07*bump(t,dead,7),lerp(1.4,1.3,k),lerp(14,12,eio(k))],[0,.9,0],.05*(1-k));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 8 Denso Wave, 1994: a beige CRT ----------
shot(L[7][0],()=>{const s=studio({world:'mint',floorY:-1.35,keyP:[3,8,6],keyI:1.5});const desk=mesh(new T.BoxGeometry(9,.3,4.6),mat('#b98652',{roughness:.6}),[0,-1.5,0]);s.add(desk);const m=crt();m.position.set(0,.2,0);s.add(m);
 m.userData.screen((c,W,H)=>{c.fillStyle='#0b2a14';c.fillRect(0,0,W,H);qrDraw(c,86,16,388,{fg:'#0b2a14',bg:'#cdf5d6'});c.fillStyle='rgba(0,0,0,.13)';for(let y=0;y<H;y+=6)c.fillRect(0,y,W,2)});
 const nm=label('DENSO WAVE',3.2,{k:.28,size:112,color:'#fff',bg:'#c41e3a',stroke:'#40000f'});s.add(nm);const yr=label('1994',2.4,{k:.4,color:'#ffd23f',bg:'#1b2a6b',stroke:'#071030'});s.add(yr);const gl=sprite('#9cffb5',6,.35);gl.position.set(0,.3,1.4);s.add(gl);const rg=rings(GREEN,3,.04);rg.position.set(0,.3,1.3);s.add(rg);
 const a=L[7][0],y94=wt(7,5),n0=wt(7,0);
 return t=>{const e=eo(pr(t,n0,n0+.4));nm.visible=t>=n0-.02;nm.position.set(-.2,lerp(1,3.1,e),1.3);nm.scale.setScalar(Math.max(.01,e*(1+.15*Math.sin(Math.PI*pr(t,n0,n0+.3)))));const f=eo(pr(t,y94,y94+.4));yr.visible=t>=y94-.02;yr.position.set(.4,lerp(1,2.15,f),1.5);yr.scale.setScalar(Math.max(.01,f*(1+.25*Math.sin(Math.PI*pr(t,y94,y94+.3)))));gl.material.opacity=.35+.1*Math.sin(t*20)+.4*bump(t,y94,5);rg.run(t,y94,1,2.6);
  const k=pr(t,a,L[8][0]);look(cam,[lerp(-4.5,1.2,eio(k)),lerp(2.2,1.7,k),lerp(12.5,10.5,k)],[0,1.1,0],.07*(1-k));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 9 2000: a ring of QR tiles, the ISO/IEC stamp ----------
shot(L[8][0],()=>{const s=studio({world:'dusk',floorY:0,keyP:[-4,9,6],keyI:1.5});const ring=new T.Group();s.add(ring);const N=11;const texts=['a','b','c','d','e','f','g','h','i','j','k'];
 for(let i=0;i<N;i++){const t=new T.Group();const tx=canvasTex(256,256,(c)=>qrDraw(c,0,0,256,{text:'bu '+texts[i]}));const p=new T.Mesh(new T.PlaneGeometry(1.9,1.9),new T.MeshBasicMaterial({map:tx,toneMapped:false}));const fr=mesh(new T.BoxGeometry(2.1,2.1,.1),mat('#f6f7f9'),[0,0,-.07]);t.add(fr,p);const an=i/N*6.2832;t.position.set(Math.cos(an)*6.5,1.8+Math.sin(i*1.7)*.6,Math.sin(an)*6.5);t.rotation.y=-an+Math.PI/2;t.userData.an=an;ring.add(t)}
 const st=label('ISO/IEC',4.4,{k:.3,color:'#fff',bg:'#0d6e3f',stroke:'#03230f'});s.add(st);const yr=label('2000',3.2,{k:.4,color:'#ffd23f',bg:'#1b2a6b',stroke:'#071030'});s.add(yr);const rg=rings(GOLD,3,.06);rg.rotation.x=-Math.PI/2;rg.position.set(0,.12,0);s.add(rg);const fl=sprite('#fff3cf',9,0);fl.position.set(0,2.2,.5);s.add(fl);
 const a=L[8][0],y0=wt(8,3),sd=wt(8,9);
 return t=>{ring.rotation.y=-(t-a)*.55;ring.children.forEach(c=>{c.rotation.z=.05*Math.sin(t*2+c.userData.an)});const e=eo(pr(t,y0,y0+.4));yr.visible=t>=y0-.02;yr.position.set(0,lerp(.5,4.4,e),5);yr.scale.setScalar(Math.max(.01,.65*e*(1+.2*Math.sin(Math.PI*pr(t,y0,y0+.3)))));
  const u=pr(t,sd-.3,sd);st.visible=t>=sd-.3;st.position.set(0,lerp(8,2.4,eo(u)),5.2);st.scale.setScalar(Math.max(.01,lerp(1.2,.55,eo(u))*(1+.12*bump(t,sd,10))));st.rotation.z=-.08*bump(t,sd,6)*Math.sin((t-sd)*30);fl.material.opacity=.9*bump(t,sd,6);rg.run(t,sd,1,5.5);
  const k=pr(t,a,L[9][0]);look(cam,[lerp(3.5,-1.5,eio(k)),lerp(2.6,4.2,k),lerp(16,14,k)],[0,1.8,0],.06*(1-k));draw(s,cam,[.5,.5,.75],1.05)}});
// ---------- 10 payoff: your link + a repair kit; the torn corner snaps back (loops to shot 1) ----------
shot(L[9][0],()=>{const{s,q}=sceneQR('mint');dustFor(s);const tb=toolbox();tb.scale.setScalar(.6);tb.position.set(1.9,-1.25,2.6);tb.rotation.y=-.5;s.add(tb);const pill=label('YOUR LINK',2.8,{k:.3,size:125,color:'#fff',bg:'#1b2a6b',stroke:'#071030'});s.add(pill);const rg=rings(GOLD,3,.05);rg.position.set(1.5,-.2,2.8);s.add(rg);const fl=sprite('#fff3cf',7,0);fl.position.set(1.0,-.6,3);s.add(fl);
 const a=L[9][0],lk=wt(9,7)-.1,it=wt(9,8),rp=wt(9,14),kit=wt(9,15);const base=tb.userData.tools.children.map(m=>m.position.clone());
 return t=>{const u=1-eo(pr(t,rp-.8,rp));q.userData.set(c=>chunk(c)?fling(c,u):null);
  const e=eo(pr(t,lk,lk+.5)),out=eo(pr(t,it-.1,it+.4));pill.visible=t>lk&&out<1;pill.position.set(lerp(-.2,-1.4,out),lerp(-.2,3.6,e)+out*1.6,2.2);pill.scale.setScalar(Math.max(.01,e*(1-out*.98)));
  const tin=eo(pr(t,it,it+.55));tb.position.x=lerp(7,1.9,tin);tb.userData.open(eo(pr(t,kit-.1,kit+.5)));tb.userData.tools.children.forEach((m,i)=>{const h=eo(pr(t,kit+.05+i*.1,kit+.5+i*.1));m.position.y=base[i].y-1.2+1.2*h});
  rg.run(t,rp,1,2.8);fl.material.opacity=.85*bump(t,rp,6)+.5*bump(t,kit,5);
  const k=pr(t,a,TOTAL);look(cam,[lerp(2.8,0,eio(k)),lerp(1.4,2.0,k),lerp(11.8,14,eio(k))],[0,1.0,0],.05*(1-k));draw(s,cam,[.5,.5,.75],1.05)}});

shots.sort((a,b)=>a.a-b.a);
window.SHOTS=shots.map(s=>s.a);
window.render3d=t=>{window.HUD=null;let i=shots.findIndex((s,k)=>t<(shots[k+1]?shots[k+1].a:1e9));const s=shots[Math.max(0,i)];s.r??=s.f();s.r(t);return i};
