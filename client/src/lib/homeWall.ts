// @ts-nocheck
// Canvas drawings for the homepage: the RCC brick wall that fills in as you
// scroll, and the illustrated before/after tuckpointing wall.
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=x=>{x=cl(x);return x*x*(3-2*x)};
const rnd=s=>{const t=Math.sin(s*127.1+11.7)*43758.5453;return t-Math.floor(t)};
const mix=(a,b,t)=>`rgb(${a.map((v,i)=>v+(b[i]-v)*t|0)})`;

export function createWall(wc,a,b,still){
const Rr=['111111.','1111111','11...11','11...11','11...11','11...11','1111111','111111.','11.11..','11.11..','11..11.','11..11.','11...11'],C=['.11111.','1111111','11...11','11...11','11.....','11.....','11.....','11.....','11.....','11...11','11...11','1111111','.11111.'];
const G=Rr.map((r,i)=>r+'..'+C[i]+'..'+C[i]),w2=wc.getContext('2d');
let last=0,W,H,u,h,ox,oy,B=[],born=performance.now();
function layWall(){const d=Math.min(devicePixelRatio||1,2);W=wc.clientWidth;H=wc.clientHeight;wc.width=W*d;wc.height=H*d;w2.setTransform(d,0,0,d,0,0);
 u=Math.min(W*.9/25,H*.37/13/.667);h=u*.667;ox=(W-25*u)/2;oy=Math.max(24,H*(W<700?.37:.43)-13*h);
 B=[];
 const r0=-Math.ceil(oy/h),r1=Math.ceil((H-oy)/h),c0=-Math.ceil(ox/u)-1,c1=25+Math.ceil(ox/u)+1;
 for(let r=r0;r<r1;r++){let c=c0;while(c<c1){const L=G[r]?.[c]==='1';let n=1;if(((c+r)%2+2)%2===0&&c+1<c1&&(G[r]?.[c+1]==='1')===L)n=2;B.push({r,c,n,L,s:rnd(r*31+c),o:(r1-1-r)/(r1-r0)});c+=n}}}
function drawWall(p){const t=still?9:(performance.now()-born)/1000,base=oy+13*h,m=Math.max(1,u*.07);
 w2.fillStyle='#fff';w2.fillRect(0,0,W,base);w2.fillStyle='#d5d4d1';w2.fillRect(0,base,W,H-base);w2.fillStyle='#b4b2ad';w2.fillRect(0,base,W,h*.5);
 const f=p*1.75,line=k=>cl((f-k*1.15)/.1);
 /* mortar behind the rising wall */
 for(const b of B){const x=ox+b.c*u,y=oy+b.r*h,w=b.n*u;let a,dy,col;
  if(b.L){const z=cl((t-.1-(12-b.r)*.09-b.s*.12)/.35);if(!z)continue;dy=-(1-ss(z))*h*5;const k=line(b.o);
   w2.fillStyle=mix([196,192,186],[150,140,132],k);w2.fillRect(x,y+dy,w+.5,h+.5);col=mix([140+b.s*30,30+b.s*22,30+b.s*16],[244+b.s*11,242+b.s*11,238+b.s*12],k)}
  else{a=line(b.o+b.s*.02);if(!a)continue;dy=-(1-ss(a))*h*4;w2.globalAlpha=a;w2.fillStyle='#8d7f78';w2.fillRect(x,y+dy,w+.5,h+.5);col=mix([112,24,26],[150,46,40],b.s)}
  w2.fillStyle=col;w2.fillRect(x+m/2,y+m/2+dy,w-m,h-m);
  w2.fillStyle='rgba(255,255,255,.16)';w2.fillRect(x+m/2,y+m/2+dy,w-m,Math.max(1,h*.1));w2.fillStyle='rgba(0,0,0,.2)';w2.fillRect(x+m/2,y+h-m/2-h*.14+dy,w-m,h*.14);w2.globalAlpha=1}
 a.style.opacity=1-cl(p/.1);a.style.visibility=p>.1?'hidden':'visible';b.style.opacity=cl((p-.62)/.1);b.style.visibility=p>.62?'visible':'hidden'}
layWall();
 let stop=false;(function go(){if(stop)return;drawWall(last);if(performance.now()-born<2300&&!still)requestAnimationFrame(go)})();
 const timer=setTimeout(()=>drawWall(last),2500);
 return{draw:p=>{last=p;drawWall(p)},resize:()=>{layWall();drawWall(last)},destroy:()=>{stop=true;clearTimeout(timer)}}
}
export function brick(c,bad){const d=Math.min(devicePixelRatio||1,2),w=c.clientWidth,H=c.clientHeight,g=c.getContext('2d');c.width=w*d;c.height=H*d;g.scale(d,d);
 const bw=w/5.5,bh=bw*.36,m=bh*.17;g.fillStyle=bad?'#5d5550':'#d9d4ca';g.fillRect(0,0,w,H);
 if(bad)for(let i=0;i<2600;i++){g.fillStyle=`rgba(${rnd(i)>.55?'190,182,170':'30,24,22'},${.25+rnd(i+.3)*.5})`;const z=rnd(i+.7)*m*.6+.5;g.fillRect(rnd(i+.1)*w,rnd(i+.2)*H,z*1.6,z)}
 for(let r=0;r*bh<H;r++)for(let k=-1;k<7;k++){const s=rnd(r*17+k*3+5),x=k*bw+(r%2?bw/2:0)+m/2,y=r*bh+m/2,X=bw-m,Y=bh-m,j=q=>bad?(rnd(r*9+k*5+q)-.5)*m*.9:0;
  g.fillStyle=mix([138,36,36],[182,66,54],s);g.beginPath();g.moveTo(x+j(1),y+j(2));g.lineTo(x+X*.5,y+j(3));g.lineTo(x+X+j(4),y+j(5));g.lineTo(x+X+j(6),y+Y+j(7));g.lineTo(x+X*.4,y+Y+j(8));g.lineTo(x+j(9),y+Y+j(10));g.closePath();g.fill();
  g.save();g.clip();for(let i=0;i<46;i++){const q=r*91+k*13+i;g.fillStyle=`rgba(${rnd(q)>.5?'255,200,180':'40,0,0'},.13)`;g.fillRect(x+rnd(q+.2)*X,y+rnd(q+.4)*Y,1+rnd(q+.5)*4,1+rnd(q+.6)*2)}
  g.fillStyle='rgba(255,255,255,.1)';g.fillRect(x,y,X,Y*.08);g.fillStyle='rgba(0,0,0,.22)';g.fillRect(x,y+Y*.9,X,Y*.1);
  if(bad&&s>.8){g.fillStyle='#c98a72';g.beginPath();g.ellipse(x+X*.6,y+Y*.5,X*.3,Y*.4,.2,0,7);g.fill()}
  if(bad&&s<.25){g.fillStyle='rgba(240,236,228,.38)';g.fillRect(x,y+Y*.3,X,Y)}g.restore()}
 if(bad){g.strokeStyle='#1d1513';g.lineWidth=m*.55;g.lineJoin='round';g.beginPath();let x=w*.08,y=bh*2;g.moveTo(x,y);for(let i=0;i<7;i++){x+=bw*.5;g.lineTo(x,y+(rnd(i)-.5)*3);y+=bh;g.lineTo(x+(rnd(i+4)-.5)*4,y)}g.stroke()}}
