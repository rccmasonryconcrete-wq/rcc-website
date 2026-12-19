// @ts-nocheck
// Canvas drawings for the homepage: the RCC letters laid in brick once on
// load, and the illustrated before/after tuckpointing wall.
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=x=>{x=cl(x);return x*x*(3-2*x)};
const rnd=s=>{const t=Math.sin(s*127.1+11.7)*43758.5453;return t-Math.floor(t)};
const mix=(a,b,t)=>`rgb(${a.map((v,i)=>v+(b[i]-v)*t|0)})`;

export function createWall(wc,still){
const Rr=['111111.','1111111','11...11','11...11','11...11','11...11','1111111','111111.','11.11..','11.11..','11..11.','11..11.','11...11'],C=['.11111.','1111111','11...11','11...11','11.....','11.....','11.....','11.....','11.....','11...11','11...11','1111111','.11111.'];
const G=Rr.map((r,i)=>r+'..'+C[i]+'..'+C[i]),w2=wc.getContext('2d');
let W,H,u,h,ox,oy,B=[],born=performance.now();
function layWall(){const d=Math.min(devicePixelRatio||1,2);W=wc.clientWidth;H=wc.clientHeight;wc.width=W*d;wc.height=H*d;w2.setTransform(d,0,0,d,0,0);
 u=W<700?W*.9/25:Math.min(W*.9/25,H*.37/13/.667);h=u*.667;ox=(W-25*u)/2;oy=W<700?28:Math.max(24,H*.43-13*h);
 B=[];
 for(let r=0;r<13;r++){let c=0;while(c<25){if(G[r][c]!=='1'){c++;continue}const n=(c+r)%2===0&&G[r][c+1]==='1'?2:1;B.push({r,c,n,s:rnd(r*31+c)});c+=n}}}
function drawWall(){const t=still?9:(performance.now()-born)/1000,base=oy+13*h,m=Math.max(1,u*.07);
 w2.fillStyle='#fff';w2.fillRect(0,0,W,base);w2.fillStyle='#d5d4d1';w2.fillRect(0,base,W,H-base);w2.fillStyle='#b4b2ad';w2.fillRect(0,base,W,h*.5);
 for(const b of B){const z=cl((t-.1-(12-b.r)*.09-b.s*.12)/.35);if(!z)continue;const x=ox+b.c*u,w=b.n*u,y=oy+b.r*h-(1-ss(z))*h*5;
  w2.fillStyle='#c4c0ba';w2.fillRect(x,y,w+.5,h+.5);w2.fillStyle=mix([140,30,30],[170,52,46],b.s);w2.fillRect(x+m/2,y+m/2,w-m,h-m);
  w2.fillStyle='rgba(255,255,255,.16)';w2.fillRect(x+m/2,y+m/2,w-m,Math.max(1,h*.1));w2.fillStyle='rgba(0,0,0,.2)';w2.fillRect(x+m/2,y+h-m/2-h*.14,w-m,h*.14)}}
layWall();
 let stop=false;(function go(){if(stop)return;drawWall();if(performance.now()-born<2300&&!still)requestAnimationFrame(go)})();
 const timer=setTimeout(drawWall,2500);
 return{resize:()=>{layWall();drawWall()},destroy:()=>{stop=true;clearTimeout(timer)}}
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
