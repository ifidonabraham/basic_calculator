import {T,nz,V,cl,lerp,pr,eo,eio,rnd,mat,glow,mesh,canvasTex,sprite,points,draw,look,lv,studio,cam3,label,phone,rrShape} from './kit3d.js';
const wt=(l,i)=>WORDS.filter(w=>w[3]==l)[i][1],L=LINES;
const shots=[];const shot=(a,f)=>shots.push({a,f});
let cam;cam=cam3(44);
const PAL=['#ff3d7f','#ff8a2a','#2ee6ff','#8dff3a','#a35bff','#ff3030','#ffd02a'];
const CY='#35e0ff',PK='#ff3d7f',GOLD='#d9a93a';
const bg=(o={})=>studio({bg:'#03040a',fog:.02,floorC:'#06080f',grid:'#2a1b4a',keyI:.5,hemi:.25,env:.18,...o});

// ---------- lava lamps (instanced) ----------
function lampField(C,R,k,sx,sy,seed=0,o={}){
 const g=new T.Group(),n=C*R,NB=4,pal=o.pal||PAL;
 const P=a=>a.map(([x,y])=>new T.Vector2(x,y));
 const baseG=new T.LatheGeometry(P([[0,0],[.55,0],[.52,.1],[.33,.5],[.3,.7],[0,.7]]),28);
 const liqG=new T.LatheGeometry(P([[0,.7],[.3,.7],[.34,1.05],[.31,1.5],[.23,2.1],[.18,2.6],[.16,2.9],[0,2.9]]),28);
 const capG=new T.LatheGeometry(P([[0,2.9],[.2,2.9],[.2,3.0],[.1,3.25],[.04,3.35],[0,3.35]]),20);
 const metal=mat('#2a2f3a',{metalness:.9,roughness:.3,side:2});
 const base=new T.InstancedMesh(baseG,metal,n),cap=new T.InstancedMesh(capG,metal,n);
 const liq=new T.InstancedMesh(liqG,new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:o.liq??.62,side:2,depthWrite:false}),n);
 const sph=new T.SphereGeometry(1,16,12);
 const blobs=new T.InstancedMesh(sph,new T.MeshBasicMaterial({color:'#fff'}),n*(NB+1));
 const d=new T.Object3D(),c=new T.Color(),info=[];
 for(let i=0;i<n;i++){const cx=i%C,cy=i/C|0,x=(cx-(C-1)/2)*sx,y=cy*sy,col=pal[(rnd(i*5+seed)*pal.length)|0];info.push({x,y,col});
  d.position.set(x,y,0);d.scale.setScalar(k);d.rotation.set(0,0,0);d.updateMatrix();base.setMatrixAt(i,d.matrix);cap.setMatrixAt(i,d.matrix);liq.setMatrixAt(i,d.matrix);
  liq.setColorAt(i,c.set(col).multiplyScalar(o.liqI??.55));for(let j=0;j<=NB;j++)blobs.setColorAt(i*(NB+1)+j,c.set(col).lerp(new T.Color('#fff'),.25).multiplyScalar(o.blobI??1.9))}
 g.add(base,cap,liq,blobs);
 g.userData.update=t=>{for(let i=0;i<n;i++){const{x,y}=info[i];
  for(let j=0;j<NB;j++){const ph=rnd(i*7+j+seed*13)*6.28,sp=.35+.55*rnd(i*3+j+5),u=.5+.5*Math.sin(t*sp+ph),w=.1+.07*rnd(i+j*9);
   d.position.set(x+k*.05*Math.sin(t*.9+ph),y+k*(.95+u*1.75),0);d.scale.set(k*(w+.025*Math.sin(t*1.7+ph)),k*(w*1.5+.05*Math.cos(t*1.3+ph)),k*w);d.rotation.set(0,0,0);d.updateMatrix();blobs.setMatrixAt(i*(NB+1)+j,d.matrix)}
  d.position.set(x,y+k*.86,0);d.scale.set(k*.27,k*.17,k*.27);d.updateMatrix();blobs.setMatrixAt(i*(NB+1)+NB,d.matrix)}
  blobs.instanceMatrix.needsUpdate=true};
 g.userData.update(0);g.userData.info=info;return g}
function wall(C=10,R=10,k=.3,sx=.5,sy=1.08,seed=0){const g=new T.Group();const f=lampField(C,R,k,sx,sy,seed);g.add(f);
 const W=C*sx+.5,H=R*sy+.3;const back=mesh(new T.PlaneGeometry(W,H),mat('#0a0b12',{roughness:.8,metalness:.2}),[0,H/2-.1,-.35],false);g.add(back);
 for(let r=0;r<=R;r++){const s=mesh(new T.BoxGeometry(W,.05,.7),mat('#161a24',{metalness:.8,roughness:.35}),[0,r*sy-.03,-.05],false);g.add(s)}
 g.userData={update:f.userData.update,W,H};return g}
// ---------- props ----------
function padlock(){const g=new T.Group();const gold=mat(GOLD,{metalness:.95,roughness:.28}),steel=mat('#cfd6de',{metalness:.95,roughness:.22});
 const geo=new T.ExtrudeGeometry(rrShape(1.7,1.4,.3),{depth:.6,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:3,curveSegments:10});geo.translate(0,0,-.3);g.add(mesh(geo,gold));
 const sh=new T.Group();const pts=[[-.5,.6],[-.5,1.1],[-.35,1.45],[0,1.6],[.35,1.45],[.5,1.1],[.5,.6]].map(([x,y])=>V(x,y,0));sh.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),40,.11,12),steel));g.add(sh);
 const kh=new T.Group();kh.add(new T.Mesh(new T.CircleGeometry(.15,20),new T.MeshBasicMaterial({color:'#050505'})));const sl=new T.Mesh(new T.PlaneGeometry(.1,.4),new T.MeshBasicMaterial({color:'#050505'}));sl.position.y=-.25;kh.add(sl);kh.position.set(0,-.05,.37);g.add(kh);
 const hl=sprite('#ffd36a',2.4,0);hl.position.set(0,-.05,.45);g.add(hl);g.userData={sh,hl};g.userData.open=k=>{sh.position.y=.42*k;sh.rotation.y=-.9*k;sh.position.x=-.5*k*0+.0;};return g}
function keyObj(){const g=new T.Group();const gold=mat(GOLD,{metalness:.95,roughness:.25});const ring=mesh(new T.TorusGeometry(.45,.14,14,32),gold,[0,1.2,0]);const shaft=mesh(new T.BoxGeometry(.2,1.9,.2),gold,[0,0,0]);g.add(ring,shaft);
 for(const[y,w]of[[-.75,.5],[-.45,.38],[-.15,.28]])g.add(mesh(new T.BoxGeometry(w,.18,.2),gold,[w/2,y,0]));return g}
function camDevice(){const g=new T.Group();const dk=mat('#171a22',{metalness:.7,roughness:.35});g.add(mesh(new T.BoxGeometry(1.5,1,1.2),dk));
 const ln=mesh(new T.CylinderGeometry(.42,.5,.7,32),mat('#0d0f14',{metalness:.8,roughness:.25}),[0,0,.9]);ln.rotation.x=Math.PI/2;g.add(ln);
 const gl=mesh(new T.SphereGeometry(.34,24,16),new T.MeshStandardMaterial({color:'#0a1330',metalness:.9,roughness:.05,emissive:'#1a4bff',emissiveIntensity:.5}),[0,0,1.2]);gl.scale.z=.45;g.add(gl);
 const ring=mesh(new T.TorusGeometry(.45,.04,10,36),glow('#ff3d7f',1.5),[0,0,1.24],false);g.add(ring);
 const led=sprite('#ff2020',.5,1);led.position.set(.55,.38,.62);g.add(led);g.userData.led=led;
 const arm=mesh(new T.BoxGeometry(.2,1.4,.2),dk,[0,.95,-.3]);g.add(arm);g.add(mesh(new T.BoxGeometry(1,.1,.8),dk,[0,1.65,-.3]));return g}
function digitTex(ch){return canvasTex(64,64,(c,w,h)=>{c.font='900 54px "Courier New", monospace';c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(ch,w/2,h/2+3)})}
function liveTex(W,H,f){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;return{draw:()=>{f(x,W,H);tx.needsUpdate=true},tx}}
function person(){const g=new T.Group();const m=new T.MeshBasicMaterial({color:'#030308'});
 const body=new T.Mesh(new T.CapsuleGeometry(.3,.85,6,14),m);body.position.y=1.75;g.add(body);const head=new T.Mesh(new T.SphereGeometry(.25,18,14),m);head.position.y=2.65;g.add(head);
 const limb=(len,w,y,x)=>{const p=new T.Group();p.position.set(x,y,0);const l=new T.Mesh(new T.CapsuleGeometry(w,len,4,10),m);l.position.y=-len/2-w;p.add(l);g.add(p);return p};
 const ll=limb(.9,.15,1.3,-.14),rl=limb(.9,.15,1.3,.14),la=limb(.7,.1,2.3,-.38),ra=limb(.7,.1,2.3,.38);
 g.userData.walk=t=>{const s=Math.sin(t*5.2);ll.rotation.z=.55*s;rl.rotation.z=-.55*s;la.rotation.z=-.4*s;ra.rotation.z=.4*s;g.position.y=.04*Math.abs(Math.cos(t*5.2))};return g}
function photoCard(seed,w=1.6){const g=new T.Group();g.add(mesh(new T.BoxGeometry(w,w*1.2,.05),mat('#f2efe8',{roughness:.5})));
 const tx=canvasTex(256,256,(c,W,H)=>{c.fillStyle='#07070d';c.fillRect(0,0,W,H);for(let i=0;i<14;i++){const x=W*(.15+.7*((rnd(seed*9+i)*7)%1)),y=H*rnd(seed*5+i+3),r=14+rnd(seed*3+i)*22;c.fillStyle=PAL[(rnd(seed+i*2)*PAL.length)|0];c.globalAlpha=.9;c.beginPath();c.ellipse(x,y,r*.8,r*1.5,0,0,7);c.fill()}c.globalAlpha=1});
 const im=new T.Mesh(new T.PlaneGeometry(w*.86,w*.86),new T.MeshBasicMaterial({map:tx}));im.position.set(0,w*.1,.03);g.add(im);return g}
const dimL=l=>{l.material.color.setScalar(.62);return l};
const flash=(s)=>{const l=new T.PointLight('#ffffff',0,30);s.add(l);return l};

// ================= 1 HOOK: wall of lava lamps, padlock =================
let WS;const wallScene=()=>WS??=(()=>{const s=bg({floorY:0,keyP:[3,6,8],keyI:.25});const w=wall();s.add(w);
 const lp=padlock();lp.position.set(0,4.3,1.6);s.add(lp);
 for(const[c,p]of[['#ff3d7f',[-3,3,3]],['#2ee6ff',[3,6,3]],['#ffb13a',[0,9,3]]]){const l=new T.PointLight(c,9,16);l.position.set(...p);s.add(l)}
 const sf=label('SAN FRANCISCO',5.2,{k:.2,color:'#fff',bg:'rgba(20,30,60,.88)',size:96});dimL(sf);sf.position.set(0,w.userData.H+.7,.4);sf.visible=false;s.add(sf);
 const cnt=liveTex(512,256,(x,W,H)=>{});const cm=new T.Mesh(new T.PlaneGeometry(1.7,.85),new T.MeshBasicMaterial({map:cnt.tx,color:'#9a9a9a',transparent:true,depthWrite:false}));cm.position.set(0,5.2,1.8);cm.visible=false;s.add(cm);
 const desk=mesh(new T.BoxGeometry(4,1.1,1.2),mat('#1b1710',{roughness:.5,metalness:.2}),[7,.55,5]);s.add(desk);const dg=mesh(new T.BoxGeometry(4,.05,.05),glow('#ffd8a0',1.3),[7,1.12,5.62],false);s.add(dg);
 const pil=mesh(new T.BoxGeometry(.5,12,.5),mat('#0b0d14',{metalness:.6,roughness:.4}),[-5.5,6,2]);s.add(pil);
 const pe=person();pe.visible=false;s.add(pe);
 return{s,w,lp,sf,cnt,cm,pe,desk}})();
const wallUpd=t=>{const o=wallScene();o.w.userData.update(t);return o};
shot(0,()=>t=>{const o=wallUpd(t),k=pr(t,0,2.2),pop=t>1.05?1+.2*Math.exp(-(t-1.05)*7):1;o.lp.scale.setScalar(lerp(.3,.62,eo(pr(t,.8,1.2)))*pop);o.lp.rotation.y=.5*Math.sin(t*1.4);o.lp.userData.hl.material.opacity=.2*pr(t,1,1.3);o.lp.userData.open(t<1.05?1-pr(t,.8,1.05):0);
 o.sf.visible=false;o.cm.visible=false;o.pe.visible=false;
 look(cam,[lerp(-2.6,1,eio(k)),lerp(2.2,4.3,k),lerp(7.6,6.2,k)],[0,lerp(3.4,4.8,k),0],.05*(1-k));draw(o.s,cam,[.55,.5,.7,.9],1.05)});
// ================= 2 MACRO LAMP =================
shot(wt(0,9)-.4,()=>{const s=bg({floor:false,bg:'#05030a'});const f=lampField(3,1,1.25,2.6,0,4,{pal:['#ff3d7f','#2ee6ff','#ff8a2a']});s.add(f);const st=points(160,[14,10,6],.06,'#ffd9f0',.6);st.position.set(0,2,-2);s.add(st);
 const l1=new T.PointLight('#ff3d7f',30,14);l1.position.set(-2,2,3);s.add(l1);
 return t=>{f.userData.update(t+3);const k=pr(t,wt(0,9)-.4,L[1][0]);look(cam,[lerp(-1.5,1.3,eio(k)),lerp(1.4,3.3,k),lerp(4.4,3.1,k)],[0,lerp(1.7,2.6,k),0],.06*(1-k));draw(s,cam,[.6,.55,.7,.9],1.05)}});
// ================= 3 COUNT TO 100 =================
shot(L[1][0],()=>t=>{const o=wallUpd(t);o.lp.visible=false;o.pe.visible=false;const a=L[1][0],u=pr(t,a,wt(1,6)-.12);o.sf.visible=false;o.cm.visible=true;
 const n=Math.round(100*eo(pr(t,wt(1,2)-.45,wt(1,2)+.35)));o.cnt.draw=o.cnt.draw;const fn=(x,W,H)=>{x.clearRect(0,0,W,H);x.font='900 190px Montserrat, sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=26;x.strokeStyle='#1b1140';x.strokeText(n,W/2,H/2);x.fillStyle='#fff';x.fillText(n,W/2,H/2)};fn(o.cnt.tx.image.getContext('2d'),512,256);o.cnt.tx.needsUpdate=true;
 o.cm.position.y=lerp(3,6.8,eio(u));o.cm.scale.setScalar(1+.12*Math.exp(-Math.max(0,t-(wt(1,2)+.35))*8)*(t>wt(1,2)+.35?1:0));
 look(cam,[lerp(1.6,-1.2,u),lerp(1.4,7.6,eio(u)),lerp(5.2,5.8,u)],[0,lerp(3,6.2,eio(u)),0],-.05*(1-u));draw(o.s,cam,[.55,.5,.7,.9],1.05)});
// ================= 4 LOBBY, SAN FRANCISCO =================
shot(wt(1,6)-.12,()=>t=>{const o=wallUpd(t);o.lp.visible=false;o.pe.visible=false;o.cm.visible=false;o.sf.visible=true;const a=wt(1,6)-.12,u=pr(t,a,L[2][0]);
 o.sf.scale.setScalar(1+.1*Math.exp(-(t-wt(1,6))*8)*(t>wt(1,6)?1:0));
 look(cam,[lerp(-9,-6,eio(u)),lerp(2,2.8,u),lerp(15,13,u)],[lerp(0,.8,u),lerp(6.4,6.8,u),0],.03);draw(o.s,cam,[.5,.5,.7,.9],1.05)});
// ================= 5 CAMERA =================
shot(L[2][0],()=>{const s=bg({floorY:-1.6,keyP:[3,5,7],keyI:1.4});const cd=camDevice();s.add(cd);const w=lampField(6,6,.34,.62,1.2,9);w.position.set(0,-1.5,-9);w.scale.setScalar(1.6);s.add(w);const fl=flash(s);fl.position.set(0,0,3);
 const fs=sprite('#ffffff',4,0);fs.position.set(0,0,1.8);s.add(fs);const ft=wt(2,2)+.1;
 return t=>{w.userData.update(t+2);const u=pr(t,L[2][0],wt(2,4)-.15),d=t-ft;const f=d>0?Math.exp(-d*9):0;fl.intensity=f*120;fs.material.opacity=f*.5;cd.userData.led.visible=Math.sin(t*14)>-.3;cd.rotation.y=lerp(-.6,.35,eio(u));
  look(cam,[lerp(-2.6,.8,eio(u)),lerp(1.2,.35,u),lerp(6,4.1,eio(u))],[0,0,.9],.06*(1-u));draw(s,cam,[.55,.5,.7,.9],1.05)}});
// ================= 6 AGAIN AND AGAIN: photo cards fly =================
shot(wt(2,4)-.15,()=>{const s=bg({floor:false,bg:'#04030a'});const w=lampField(7,5,.34,.62,1.2,3);w.position.set(0,-3.4,-8);w.scale.setScalar(1.5);s.add(w);const N=9,cards=[...Array(N)].map((_,i)=>{const c=photoCard(i+2,1.3);s.add(c);return c});const fl=flash(s);fl.position.set(0,1,4);
 return t=>{w.userData.update(t+5);const a=wt(2,4)-.15,u=pr(t,a,L[3][0]);let fi=0;cards.forEach((c,i)=>{const p=((t-a)*1.7-i*.24);const k=((p%1)+1)%1,on=p>-.01;c.visible=on;const z=lerp(-4,4.6,k*k),ang=i*2.1;c.position.set(Math.cos(ang)*1.9*(1-k*.4),Math.sin(ang)*1.6*(1-k*.4)+.3,z);c.rotation.set(.2*Math.sin(i),.3*Math.cos(i)+k*.8,k*(i%2?.5:-.5));if(on&&k<.12)fi=Math.max(fi,1-k/.12)});
  fl.intensity=fi*30;look(cam,[Math.sin(t*1.4)*.6,.3,7.4],[0,.4,0],.05*Math.sin(t));draw(s,cam,[.55,.5,.7,.9],1.05)}});
// ================= 7 COMPUTER: always the same =================
shot(L[3][0],()=>{const s=bg({keyP:[-3,5,6],keyI:.9,floorY:-1.5});const g=new T.Group();s.add(g);const dk=mat('#c9ccd2',{roughness:.5,metalness:.2});g.add(mesh(new T.BoxGeometry(3.6,3,2.4),dk,[0,0,-.9]));g.add(mesh(new T.BoxGeometry(1.2,.9,1.2),dk,[0,-1.9,-.9]));g.add(mesh(new T.BoxGeometry(2.6,.18,1.8),dk,[0,-2.4,-.9]));
 const sc=liveTex(512,400,()=>{});const sm=new T.Mesh(new T.PlaneGeometry(2.9,2.26),new T.MeshBasicMaterial({map:sc.tx,toneMapped:false}));sm.position.set(0,.05,.31);g.add(sm);const gl=new T.PointLight('#5dff9d',14,9);gl.position.set(0,0,2.6);s.add(gl);
 const a=L[3][0],seq=[7,2,9,4];
 return t=>{const x=sc.tx.image.getContext('2d');x.fillStyle='#04140a';x.fillRect(0,0,512,400);x.font='700 56px "Courier New", monospace';x.textAlign='center';const off=(t*3)%1;for(let r=0;r<7;r++){let line='';for(let c=0;c<8;c++)line+=seq[(c+r)%4]+' ';x.fillStyle=`rgba(93,255,157,${r==0?.4:.95})`;x.fillText(line,256,50+(r-off)*54)}
  x.fillStyle='rgba(0,0,0,.25)';for(let y=0;y<400;y+=4)x.fillRect(0,y,512,2);sc.tx.needsUpdate=true;const u=pr(t,a,wt(3,3)-.1);g.rotation.y=lerp(-.55,.35,eio(u));
  look(cam,[lerp(-3.2,2.6,eio(u)),lerp(.8,1.4,u),lerp(7.4,6.2,u)],[0,0,0],.05*(1-u));draw(s,cam,[.5,.5,.7,.9],1.05)}});
// ================= 8 DICE: same number =================
shot(wt(3,3)-.1,()=>{const s=bg({floorY:-1,keyP:[2,8,5],keyI:2,hemi:.4});const pipTex=n=>canvasTex(128,128,(c,w,h)=>{c.fillStyle='#f4efe6';c.fillRect(0,0,w,h);c.fillStyle='#14141c';const P={1:[[.5,.5]],2:[[.25,.25],[.75,.75]],3:[[.25,.25],[.5,.5],[.75,.75]],4:[[.25,.25],[.75,.25],[.25,.75],[.75,.75]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]],6:[[.25,.25],[.75,.25],[.25,.5],[.75,.5],[.25,.75],[.75,.75]]}[n];if(n==4){c.fillStyle='#d01c3c'}for(const[x,y]of P){c.beginPath();c.arc(x*w,y*h,12,0,7);c.fill()}});
 const mats=[3,5,4,3,2,1].map(n=>new T.MeshStandardMaterial({map:pipTex(n),roughness:.35}));const dice=[0,1,2].map(i=>{const d=mesh(new T.BoxGeometry(1.5,1.5,1.5),mats);d.position.set((i-1)*2.1,.75,0);s.add(d);return d});
 const a=wt(3,3)-.1;
 return t=>{const u=pr(t,a,L[4][0]);dice.forEach((d,i)=>{const k=pr(t,a+i*.1,a+.75+i*.1),e=1-eo(k),y=.75+Math.abs(Math.sin(k*9))*(1-k)*2.6*(t>a?1:1);d.position.y=y;d.position.z=lerp(-4,0,eo(k));d.rotation.set(e*9+.0,e*3.5*(i%2?1:-1),e*6);d.rotation.y+=0});
  look(cam,[lerp(-3.6,3,eio(u)),lerp(7,6.2,u),lerp(11,10,u)],[0,.4,0],.04*(1-u));draw(s,cam,[.5,.5,.7,.9],1.05)}});
// ================= 9 WAX NEVER REPEATS =================
shot(L[4][0],()=>{const s=bg({floor:false,bg:'#07030a'});const f=lampField(1,1,1.55,0,0,11,{pal:['#2ee6ff'],liq:.5,liqI:.6,blobI:2.1});f.position.y=-2.5;s.add(f);const l=new T.PointLight('#2ee6ff',40,14);l.position.set(2,2,3);s.add(l);const st=points(120,[10,10,5],.05,'#ffcf8a',.6);st.position.set(0,0,-1);s.add(st);
 const a=L[4][0];return t=>{f.userData.update(t*1.25);const u=pr(t,a,wt(4,5)-.1);look(cam,[lerp(1.8,-1.2,eio(u)),lerp(-1.2,1.6,u),lerp(3.5,3.9,u)],[0,lerp(-.3,.8,u),0],-.06*(1-u));draw(s,cam,[.65,.6,.7,.9],1.05)}});
// ================= 10 NEXT PICTURE = ? =================
shot(wt(4,5)-.1,()=>{const s=bg({floorY:-1.6,keyP:[0,6,7],keyI:1.4});const cs=[0,1,2,3].map(i=>{const c=photoCard(i*3+20,2.2);c.position.set(-4.6+i*2.7,.2,0);c.rotation.y=.25;s.add(c);return c});
 const q=label('?',3,{k:1,color:'#fff',stroke:'#ff2d7a',size:900});q.position.set(6.4,.5,.3);q.scale.setScalar(.01);s.add(q);const ql=new T.PointLight('#ff2d7a',0,12);ql.position.set(6.4,.6,2);s.add(ql);
 const a=wt(4,5)-.1;return t=>{const u=pr(t,a,L[5][0]),k=pr(t,wt(4,9)-.1,wt(4,9)+.3);q.scale.setScalar(.01+eo(k)*1.1*(1+.04*Math.sin(t*9)));ql.intensity=k*90;cs.forEach((c,i)=>{c.position.y=.2+.1*Math.sin(t*2+i);c.rotation.y=.25*Math.cos(t*1.3+i)});
  look(cam,[lerp(-5.5,5.8,eio(u)),lerp(.8,1,u),lerp(6.4,6.9,u)],[lerp(-3,6.2,eio(u)),.3,0],.04*(1-u));draw(s,cam,[.5,.5,.7,.9],1.05)}});
// ================= 11 EVERY PIXEL BECOMES A NUMBER =================
shot(L[5][0],()=>{const s=bg({floor:false,bg:'#03040b'});const C=22,Rr=32,sz=.3;const im=new T.InstancedMesh(new T.BoxGeometry(sz*.9,sz*.9,sz*.9),mat('#fff',{roughness:.5,metalness:.1}),C*Rr);const col=new T.Color(),d=new T.Object3D();
 const blobColor=(x,y)=>{const v=nz(x*.18,y*.14,2)+.6*nz(x*.4,y*.3,5);return v>.18?(v>.5?'#ffd02a':'#ff3d7f'):v>-.15?'#b13dff':'#2e2fd0'};
 for(let i=0;i<C*Rr;i++){const x=i%C,y=i/C|0;im.setColorAt(i,col.set(blobColor(x,y)).multiplyScalar(1.1))}s.add(im);
 const dtx=canvasTex(C*44,Rr*44,(c,W,H)=>{c.font='800 24px "Courier New", monospace';c.textAlign='center';c.textBaseline='middle';for(let i=0;i<C*Rr;i++){const x=i%C,y=i/C|0;c.fillStyle='#fff';c.fillText(String(Math.floor(rnd(i+1)*256)),x*44+22,y*44+22)}});
 const dm=new T.Mesh(new T.PlaneGeometry(C*sz,Rr*sz),new T.MeshBasicMaterial({map:dtx,transparent:true,opacity:0,toneMapped:false,depthWrite:false}));dm.position.z=.4;s.add(dm);const l=new T.PointLight('#ffffff',40,16);l.position.set(2,3,5);s.add(l);
 const a=L[5][0],tn=wt(5,2);
 return t=>{const u=pr(t,a,L[6][0]);for(let i=0;i<C*Rr;i++){const x=i%C,y=i/C|0;const w=pr(t,tn-.1-.6+ (x+y)*.012-.4,tn+.5+(x+y)*.012);d.position.set((x-(C-1)/2)*sz,((Rr-1)/2-y)*sz,.35*Math.sin(Math.PI*pr(w,0,1))+.5*w*w*.0);d.scale.setScalar(1);d.rotation.set(0,0,0);d.updateMatrix();im.setMatrixAt(i,d.matrix)}im.instanceMatrix.needsUpdate=true;
  dm.material.opacity=pr(t,tn+.1,tn+.55);im.rotation.y=dm.rotation.y=lerp(.5,-.25,eio(u));
  look(cam,[lerp(2.8,-.4,eio(u)),lerp(1,.6,u),lerp(11,8.6,eio(u))],[0,0,0],.04*(1-u));draw(s,cam,[.45,.5,.7,.9],1.05)}});
// ================= 12 NUMBERS -> SEED -> KEY =================
shot(L[6][0],()=>{const s=bg({floor:false,bg:'#03030a'});const clouds=['0','1','2','3','4','5','6','7','8','9'].map(ch=>points(26,[1,1,1],.7,'#6fe9ff',.9));clouds.forEach((p,j)=>{p.material.map=digitTex(String(j));p.material.needsUpdate=true;s.add(p)});
 const orb=mesh(new T.SphereGeometry(.6,28,20),glow('#ffe08a',2),null,false);s.add(orb);const halo=sprite('#ffd36a',5,.35);s.add(halo);const key=keyObj();key.scale.setScalar(.001);s.add(key);const kl=new T.PointLight('#ffd36a',30,12);kl.position.set(0,0,3);s.add(kl);
 const a=L[6][0],ts=wt(6,3),tk=wt(6,5);
 return t=>{const u=pr(t,a,wt(6,7)-.2),mk=pr(t,tk-.05,tk+.3);clouds.forEach((p,j)=>{const pa=p.geometry.attributes.position;for(let i=0;i<pa.count;i++){const id=j*26+i,uu=(((t-a)*.38+rnd(id)*1)%1),ang=id*2.4+uu*4,r=5.5*Math.pow(1-uu,1.4)+.6;pa.setXYZ(i,Math.cos(ang)*r,(rnd(id+7)-.5)*6*(1-uu)*(1-uu)+Math.sin(ang*.5)*.4,Math.sin(ang)*r*.8)}pa.needsUpdate=true});
  const sd=pr(t,ts-.05,ts+.35);orb.visible=mk<1;orb.scale.setScalar((.25+.6*eo(sd))*(1-mk)*(1+.08*Math.sin(t*12)));halo.scale.setScalar((2+3*eo(sd))*(1-.6*mk));halo.material.opacity=.35*(1-mk*.7);key.scale.setScalar(Math.max(.001,eo(mk)*1.6));key.rotation.set(0,t*1.6,.35);kl.intensity=10+30*Math.exp(-Math.max(0,t-tk)*4);
  look(cam,[lerp(-3.5,2.4,eio(u)),lerp(2.8,.6,u),lerp(10.5,8.4,eio(u))],[0,.1,0],.05*(1-u));draw(s,cam,[.6,.55,.7,.9],1.05)}});
// ================= 13 SCRAMBLE YOUR CONNECTION =================
shot(wt(6,7)-.2,()=>{const s=bg({floorY:-2.2,keyP:[-3,6,6],keyI:1.4});const ph=phone();ph.position.set(0,0,0);s.add(ph);const lk=padlock();lk.scale.setScalar(.55);lk.position.set(1.7,-.8,.7);s.add(lk);
 const cubes=[...Array(14)].map((_,i)=>{const m=mesh(new T.BoxGeometry(.28,.28,.28),glow(PAL[i%PAL.length],1.4),null,false);s.add(m);return m});const ts=wt(6,7),tc=wt(6,9);
 const a=wt(6,7)-.2;return t=>{const sc=t>ts;ph.userData.screen((c,W,H)=>{c.fillStyle='#0d0f14';c.fillRect(0,0,W,H);c.fillStyle='#fff';c.font='800 44px Montserrat, sans-serif';c.textAlign='center';c.fillText('Messages',W/2,120);c.fillStyle='#22c55e';c.beginPath();c.roundRect(60,260,390,150,50);c.fill();c.fillStyle='#fff';c.font='800 58px Montserrat, sans-serif';
   const txt='Hello mum';const sh=sc?txt.split('').map((ch,i)=>ch==' '?' ':'#@$%&?x7!'[Math.floor(rnd(Math.floor(t*14)+i*3)*9)]).join(''):txt;c.fillText(sh,255,355)});
  const u=pr(t,a,L[7][0]);cubes.forEach((m,i)=>{const an=t*2+i*.45,r=sc?2.1+.4*Math.sin(t*3+i):9;m.position.set(Math.cos(an)*r*.8,Math.sin(an*1.3)*r*.8,Math.sin(an)*r*.5+.6);m.rotation.set(t*3+i,t*2,0);m.visible=sc&&t>ts+.05*i*.0});
  lk.userData.open(1-pr(t,tc,tc+.25));ph.rotation.set(.1,lerp(-.6,.4,eio(u)),.05);look(cam,[lerp(-3,2.4,eio(u)),lerp(1.2,.5,u),lerp(6,5.4,u)],[.2,0,0],.05*(1-u));draw(s,cam,[.5,.5,.7,.9],1.05)}});
// ================= 14 WALK PAST =================
shot(L[7][0],()=>t=>{const o=wallUpd(t);o.lp.visible=false;o.cm.visible=false;o.sf.visible=false;o.pe.visible=true;const a=L[7][0],u=pr(t,a,wt(7,3)-.1);o.pe.scale.setScalar(1);o.pe.position.set(lerp(-5,5,u*0+pr(t,a,a+3.2)),0,2.4);o.pe.rotation.y=0;o.pe.userData.walk(t);
 look(cam,[lerp(-2.4,2.4,eio(pr(t,a,a+3.2))),1.2,lerp(8.6,7.4,u)],[o.pe.position.x*.45,3.4,0],.03);draw(o.s,cam,[.55,.5,.7,.9],1.05)});
// ================= 15 YOU BECOME PART OF IT =================
shot(wt(7,3)-.1,()=>{const o=wallScene();const sp=[...Array(36)].map((_,i)=>{const q=sprite(PAL[i%PAL.length],.55,0);o.s.add(q);return q});
 return t=>{o.w.userData.update(t);o.lp.visible=false;o.cm.visible=false;o.sf.visible=false;o.pe.visible=true;const a=wt(7,3)-.1,u=pr(t,a,L[8][0]),tb=wt(7,4);o.pe.position.set(lerp(-1.6,1.4,u),0,2.2);o.pe.userData.walk(t);
  sp.forEach((q,i)=>{const d=t-tb-i*.02,r=rnd(i+4),an=r*6.28;q.material.opacity=d>0?Math.max(0,1-d/1.4)*.95:0;const px=o.pe.position.x;q.position.set(px+Math.cos(an)*(.5+d*2.2),1.8+Math.sin(an)*(.8+d*1.8),2.3+Math.sin(an*2)*.4)});
  look(cam,[lerp(-.6,.8,u),lerp(1.4,2.6,u),lerp(6.2,5.4,u)],[o.pe.position.x*.6,2.2,0],-.04*(1-u)+.03);draw(o.s,cam,[.6,.55,.7,.9],1.05);sp.forEach(q=>o.s.remove(q));sp.forEach(q=>o.s.add(q))}});
// ================= 16 LONDON: double pendulum =================
shot(L[8][0],()=>{const s=bg({floor:false,bg:'#03050c'});const l1=1.5,l2=1.5,g=9.81;let th1=2.3,th2=2.7,w1=0,w2=0;const dt=1/240,N=240*6,tr=[];
 const acc=()=>{const d=th1-th2,den=2-Math.cos(2*d);const a1=(-g*3*Math.sin(th1)-g*Math.sin(th1-2*th2)-2*Math.sin(d)*(w2*w2*l2+w1*w1*l1*Math.cos(d)))/(l1*den);const a2=(2*Math.sin(d)*(w1*w1*l1*2+g*2*Math.cos(th1)+w2*w2*l2*Math.cos(d)))/(l2*den);return[a1,a2]};
 for(let i=0;i<N;i++){tr.push([th1,th2]);const[a1,a2]=acc();w1+=a1*dt;w2+=a2*dt;th1+=w1*dt;th2+=w2*dt}
 const pos=t=>{const k=Math.min(N-2,Math.max(0,t*240)),i=Math.floor(k),f=k-i,a=tr[i],b=tr[i+1],t1=lerp(a[0],b[0],f),t2=lerp(a[1],b[1],f),x1=l1*Math.sin(t1),y1=-l1*Math.cos(t1);return[x1,y1,x1+l2*Math.sin(t2),y1-l2*Math.cos(t2)]};
 const piv=mesh(new T.SphereGeometry(.14,16,12),mat('#cfd6de',{metalness:.9,roughness:.2}));piv.position.y=1.6;s.add(piv);const rod=()=>mesh(new T.CylinderGeometry(.05,.05,1,10),mat('#cfd6de',{metalness:.9,roughness:.25}),null,false);const r1=rod(),r2=rod();s.add(r1,r2);
 const b1=mesh(new T.SphereGeometry(.28,24,16),glow('#2ee6ff',1.6),null,false),b2=mesh(new T.SphereGeometry(.28,24,16),glow('#ff3d7f',1.6),null,false);s.add(b1,b2);const trail=[...Array(46)].map((_,i)=>{const q=sprite('#ff7fb0',.55-.01*i,.7*(1-i/46));s.add(q);return q});
 const lab=label('LONDON',3.6,{k:.26,color:'#fff',bg:'rgba(20,30,60,.9)',size:120});dimL(lab);lab.position.set(0,3.9,.5);s.add(lab);const bk=mesh(new T.PlaneGeometry(30,30),mat('#050813',{roughness:.9}),[0,0,-3],false);s.add(bk);const a=L[8][0];
 const seg=(r,x0,y0,x1,y1)=>{r.position.set((x0+x1)/2,(y0+y1)/2,0);r.scale.set(1,Math.hypot(x1-x0,y1-y0),1);r.rotation.z=Math.atan2(y1-y0,x1-x0)-Math.PI/2};
 return t=>{const tt=t-a+.4,[x1,y1,x2,y2]=pos(tt);seg(r1,0,1.6,x1,y1+1.6);seg(r2,x1,y1+1.6,x2,y2+1.6);b1.position.set(x1,y1+1.6,0);b2.position.set(x2,y2+1.6,0);
  trail.forEach((q,i)=>{const p=pos(Math.max(0,tt-i*.035));q.position.set(p[2],p[3]+1.6,0)});const u=pr(t,a,wt(8,3)-.1);look(cam,[lerp(-1.6,1.4,eio(u)),lerp(.6,1.2,u),lerp(11.5,10.5,u)],[0,.9,0],.04*(1-u));draw(s,cam,[.6,.55,.7,.9],1.05)}});
// ================= 17 LISBON: 50 wave machines =================
shot(wt(8,3)-.1,()=>{const s=bg({floor:false,bg:'#03060d'});const C=10,Rr=5;const g=new T.Group();s.add(g);const slabs=[];
 for(let r=0;r<Rr;r++)for(let c=0;c<C;c++){const p=new T.Group();p.position.set((c-(C-1)/2)*1.08,(r-(Rr-1)/2)*.68,0);p.add(mesh(new T.BoxGeometry(1,.58,.2),mat('#34405a',{metalness:.6,roughness:.35})));const sl=new T.Mesh(new T.BoxGeometry(.8,.2,.12),new T.MeshBasicMaterial({color:new T.Color(r%2?'#2ee6ff':'#38a0ff').multiplyScalar(1.5)}));sl.position.set(0,-.1,.12);p.add(sl);g.add(p);slabs.push({sl,c,r})}
 const lab=label('50 WAVE MACHINES',3.5,{k:.2,color:'#fff',bg:'rgba(20,30,60,.9)',size:66});dimL(lab);lab.position.set(0,2.5,.4);s.add(lab);const l=new T.PointLight('#2ee6ff',24,14);l.position.set(0,0,4);s.add(l);const a=wt(8,3)-.1;
 return t=>{slabs.forEach(({sl,c,r})=>{sl.rotation.z=.32*Math.sin(t*2.2+c*.55+r*.8);sl.position.y=-.1+.04*Math.sin(t*3+c)});const u=pr(t,a,L[9][0]);g.rotation.y=lerp(.5,-.3,eio(u));look(cam,[lerp(-2.6,2.4,eio(u)),lerp(1.2,.6,u),lerp(12.5,11.5,u)],[0,0,0],.03);draw(s,cam,[.5,.5,.7,.9],1.05)}});
// ================= 18 SAFEST SECRET: padlock =================
shot(L[9][0],()=>{const s=bg({floor:false,bg:'#030309'});const lk=padlock();lk.scale.setScalar(1);lk.position.y=-.4;s.add(lk);const st=points(180,[12,10,8],.06,'#ffe3a0',.7);s.add(st);const l=new T.PointLight('#ffd36a',14,14);l.position.set(-2,2,4);s.add(l);const l2=new T.PointLight('#ff3d7f',8,14);l2.position.set(3,-1,3);s.add(l2);const ts=wt(9,1);
 return t=>{const a=L[9][0],u=pr(t,a,wt(9,6)-.1),c=pr(t,ts-.3,ts+.05);lk.userData.open(1-eo(c));lk.userData.hl.material.opacity=.9*pr(t,ts,ts+.3);lk.scale.setScalar(1*(1+.07*Math.exp(-Math.max(0,t-ts-.05)*9)*(t>ts?1:0)));lk.rotation.y=lerp(-.7,.5,eio(u));
  look(cam,[lerp(-1.6,1.6,eio(u)),lerp(.6,1.3,u),lerp(8.4,7,eio(u))],[0,.2,0],.04*(1-u));draw(s,cam,[.55,.5,.7,.9],1.05)}});
// ================= 19 LOOP: back to the wall =================
shot(wt(9,6)-.1,()=>t=>{const o=wallUpd(t);o.lp.visible=true;o.cm.visible=false;o.sf.visible=false;o.pe.visible=false;const a=wt(9,6)-.1,u=pr(t,a,TOTAL);o.lp.scale.setScalar(lerp(.62,.4,eo(pr(t,a,a+.8))));o.lp.userData.open(0);o.lp.userData.hl.material.opacity=.15;o.lp.rotation.y=.3*Math.sin(t*1.4);
 look(cam,[lerp(-1.2,-2.6,u),lerp(4.3,2.2,u),lerp(6.2,7.6,eio(u))],[0,lerp(4.8,3.4,u),0],.05*u);draw(o.s,cam,[.55,.5,.7,.9],1.05)});
shots.sort((a,b)=>a.a-b.a);
window.SHOTS=shots.map(s=>s.a);
window.render3d=t=>{window.HUD=null;let i=shots.findIndex((s,k)=>t<(shots[k+1]?shots[k+1].a:1e9));const s=shots[Math.max(0,i)];s.r??=s.f();s.r(t);return i};
