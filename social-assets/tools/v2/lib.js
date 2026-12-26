// Binary Understanding v2 toolkit. Canvas 1080x1920. Everything is a pure function of time t.
const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;document.body.style.margin=0;document.body.append(cv);
const c=cv.getContext('2d');
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), lerp=(a,b,k)=>a+(b-a)*k, pr=(t,a,b)=>cl((t-a)/(b-a));
const eo=k=>1-Math.pow(1-k,3), eio=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const back=k=>k<=0?0:k>=1?1:1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2);
const bounce=k=>{const n=7.5625,d=2.75;return k<1/d?n*k*k:k<2/d?n*(k-=1.5/d)*k+.75:k<2.5/d?n*(k-=2.25/d)*k+.9375:n*(k-=2.625/d)*k+.984375};
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const F=(s,w=900)=>`${w} ${s}px Montserrat, Poppins, sans-serif`;
function rr(x,y,w,h,r,f,s,lw){c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw||6;c.stroke()}}
function txt(s,x,y,size,fill,o={}){c.save();c.font=F(size,o.w||900);c.textAlign=o.align||'center';c.textBaseline='middle';c.translate(x,y);c.scale(o.sc||1,o.sc||1);c.rotate(o.rot||0);c.globalAlpha*=o.a??1;
 if(o.stroke){c.strokeStyle=o.stroke;c.lineWidth=o.lw||size*.2;c.lineJoin='round';c.strokeText(s,0,0)}c.fillStyle=fill;c.fillText(s,0,0);c.restore()}
function bg(t,a,b,dot='rgba(255,255,255,.07)'){const g=c.createLinearGradient(0,0,0,1920);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(-300,-300,1680,2520);
 c.fillStyle=dot;const o=(t*30)%120;for(let y=-1;y<18;y++)for(let x=-1;x<11;x++){c.beginPath();c.arc(x*120+(y%2?60:0),y*120+o,9,0,7);c.fill()}}
// eyes: look = [dx,dy] in -1..1, lid 0 open..1 shut
function eyes(x,y,r,gap,look,lid=0,ink='#1b1140'){for(const s of[-1,1]){c.save();c.translate(x+s*gap,y);c.beginPath();c.arc(0,0,r,0,7);c.fillStyle='#fff';c.fill();c.clip();c.beginPath();c.arc(look[0]*r*.42,look[1]*r*.42,r*.52,0,7);c.fillStyle=ink;c.fill();c.beginPath();c.arc(look[0]*r*.42-r*.18,look[1]*r*.42-r*.2,r*.15,0,7);c.fillStyle='#fff';c.fill();if(lid){c.fillStyle='#E8A900';c.fillRect(-r,-r,2*r,2*r*lid);c.fillStyle=ink;c.fillRect(-r,-r+2*r*lid-7,2*r,7)}c.restore()}}
// little round character. mood: 'happy' | 'meh' | 'wow'
function blob(x,y,r,col,mood,rot=0,sq=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(1/sq,sq);c.beginPath();c.arc(0,0,r,0,7);c.fillStyle=col;c.fill();c.lineWidth=r*.13;c.strokeStyle='rgba(27,17,64,.55)';c.stroke();
 c.fillStyle='#1b1140';for(const s of[-1,1]){c.beginPath();c.arc(s*r*.34,-r*.12,r*.13,0,7);c.fill()}
 c.strokeStyle='#1b1140';c.lineWidth=r*.12;c.lineCap='round';c.beginPath();if(mood=='happy')c.arc(0,r*.12,r*.3,.25,Math.PI-.25);else if(mood=='wow'){c.arc(0,r*.35,r*.15,0,7)}else{c.moveTo(-r*.22,r*.36);c.lineTo(r*.22,r*.36)}c.stroke();c.restore()}
function crown(x,y,s,rot=0,a=1){c.save();c.globalAlpha*=a;c.translate(x,y);c.rotate(rot);c.scale(s,s);c.beginPath();c.moveTo(-70,30);c.lineTo(-84,-40);c.lineTo(-38,-6);c.lineTo(0,-64);c.lineTo(38,-6);c.lineTo(84,-40);c.lineTo(70,30);c.closePath();c.fillStyle='#FFD23F';c.fill();c.lineWidth=9;c.lineJoin='round';c.strokeStyle='#1b1140';c.stroke();for(const p of[[-84,-44],[0,-68],[84,-44]]){c.beginPath();c.arc(p[0],p[1],11,0,7);c.fillStyle='#FF4D7E';c.fill();c.stroke()}c.restore()}
// captions: up to n words at a time, word being spoken pops in accent colour. "_" words are timing-only.
const CH=[];(()=>{let cur=null;for(const w of WORDS){if(w[0]=='_'){if(cur)cur.at(-1)[2]=w[2];continue}const len=cur?cur.reduce((a,x)=>a+x[0].length+1,0):0;
 if(!cur||cur[0][3]!=w[3]||len+w[0].length>(window.CAPLEN||24)||/[.,!?]$/.test(cur.at(-1)[0])&&len>10){cur=[];CH.push(cur)}cur.push([...w])}
 for(let i=CH.length-1;i>0;i--){const a=CH[i-1],b=CH[i];if(b.length==1&&a.length>2&&a[0][3]==b[0][3]&&b[0][0].length<9&&!/[.,!?]$/.test(a.at(-1)[0]))b.unshift(a.pop())}})();
function caption(t,y,o={}){let k=CH.findIndex((g,i)=>t<(CH[i+1]?CH[i+1][0][1]-.04:1e9));if(k<0)k=CH.length-1;const g=CH[k],S=o.size||92,maxW=o.maxW||940;
 c.font=F(S);const rows=[[]];let x=0;for(const w of g){const W=c.measureText(w[0].toUpperCase()).width;if(x+W>maxW&&x){rows.push([]);x=0}rows.at(-1).push([w,W]);x+=W+S*.38}
 const inn=back(pr(t,g[0][1]-.06,g[0][1]+.12)),sc0=k==0?1:lerp(.8,1,inn);c.save();c.translate(540,y);c.scale(sc0,sc0);
 rows.forEach((row,ri)=>{const tot=row.reduce((a,b)=>a+b[1],0)+S*.38*(row.length-1);let xx=-tot/2;const yy=(ri-(rows.length-1)/2)*S*1.12;for(const[w,W]of row){const on=t>=w[1]-.03&&t<w[2]+.03;const sc=on?1+.05*Math.sin(Math.PI*pr(t,w[1]-.03,w[1]+.2)):1;
  txt(w[0].toUpperCase(),xx+W/2,yy,S,on?(o.accent||'#FFD23F'):'#fff',{stroke:o.ink||'#1b1140',sc});xx+=W+S*.38}});c.restore()}
const wt=(line,i)=>WORDS.filter(w=>w[3]==line)[i][1]; // start time of word i of a line
