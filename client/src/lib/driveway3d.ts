// @ts-nocheck
// 3D driveway model for the homepage. Loaded on demand (it pulls in three.js)
// only when a visitor scrolls near that section.
import * as T from "three";
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=x=>{x=cl(x);return x*x*(3-2*x)};
const rnd=s=>{const t=Math.sin(s*127.1+11.7)*43758.5453;return t-Math.floor(t)};
const mix=(a,b,t)=>`rgb(${a.map((v,i)=>v+(b[i]-v)*t|0)})`;
export function createDriveway(cv){
const R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(26,1,1,200);sc.add(new T.HemisphereLight(0xffffff,0x9a8f86,.72));
 const sun=new T.DirectionalLight(0xfff1dc,.85);sun.position.set(11,16,10);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13,far:50});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sc.add(sun);
 const tex=(f,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=c.height=256;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t};
 const speck=(bg,cs,n,a,b)=>g=>{g.fillStyle=bg;g.fillRect(0,0,256,256);for(let i=0;i<n;i++){g.fillStyle=cs[i%cs.length];const z=a+rnd(i+.5)*(b-a);g.beginPath();g.ellipse(rnd(i+.1)*256,rnd(i+.2)*256,z,z*.75,rnd(i)*3,0,7);g.fill()}};
 const bk=g=>{g.fillStyle='#c9c0b4';g.fillRect(0,0,256,256);for(let r=0;r<16;r++)for(let k=-1;k<5;k++){g.fillStyle=mix([132,34,34],[176,62,52],rnd(r*7+k));g.fillRect(k*64+(r%2?32:0)+2,r*16+2,60,12)}};
 const M=(o)=>new T.MeshStandardMaterial({roughness:.92,...o}),grass=M({map:tex(speck('#6f8f45',['#5f8039','#7f9f50','#88a65a'],1500,1,3),4,4)}),soil=M({map:tex(speck('#6d4f3a',['#59402e','#7f5f47','#9a8069'],500,1,5),3,1)}),dirt=M({map:tex(speck('#80604a',['#6a4d39','#94735a','#5c4231'],700,1,5),2,4)}),
 grav=()=>M({map:tex(speck('#8e8c88',['#b5b3ae','#75736f','#a09d97','#cfccc6'],1500,3,7),2,3)}),white=M({color:0xf6f5f2}),glass=M({color:0x27344f,roughness:.25,metalness:.3}),roofM=M({color:0x343a46}),wood=M({color:0xd9a866}),steel=M({color:0x4a4f58,metalness:.4,roughness:.6}),red=M({color:0x9c1621}),dark=M({color:0x11151d});
 const bm=(x,y)=>M({map:tex(bk,x,y)});
 const box=(a,b,c,m,x,y,z,p=sc)=>{const o=new T.Mesh(new T.BoxGeometry(a,b,c),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 const lawn=[soil,soil,grass,soil,soil,soil],Z0=-2.5,Z1=6,L=Z1-Z0;
 box(15,.7,14,soil,0,-1.25,-1);box(5.5,.9,14,lawn,-4.75,-.45,-1);box(5.5,.9,14,lawn,4.75,-.45,-1);box(4,.9,5.5,soil,0,-.45,-5.25);
 const bed=box(4,.02,L,dirt,0,-.89,(Z0+Z1)/2);
 /* layers grow from garage to street */
 const layer=(hh,y,top,side)=>{const g=new T.BoxGeometry(3.98,hh,L);g.translate(0,0,L/2);const o=new T.Mesh(g,[side,side,top,side,side,side]);o.position.set(0,y,Z0);o.castShadow=o.receiveShadow=true;sc.add(o);return o};
 const gt=grav(),gs=grav();gs.map.repeat.set(2.5,.3);const gravel=layer(.45,-.665,gt,gs);
 const ct=M({map:tex(g=>{g.fillStyle='#fff';g.fillRect(0,0,256,256);for(let i=0;i<256;i+=2){g.fillStyle=`rgba(90,90,90,${rnd(i)*.22})`;g.fillRect(0,i,256,1.2)}},1,4)}),cs=M({color:0xbdbbb6}),slab=layer(.42,-.21,ct,cs);
 const mesh=new T.Group();for(let i=0;i<=8;i++)box(.045,.045,L,steel,-1.85+i*.4625,-.34,(Z0+Z1)/2,mesh);for(let i=0;i<=18;i++)box(3.8,.045,.045,steel,0,-.3,Z0+.1+i*(L-.2)/18,mesh);sc.add(mesh);
 const forms=new T.Group();box(.12,.62,L,wood,-1.96,-.16,(Z0+Z1)/2,forms);box(.12,.62,L,wood,1.96,-.16,(Z0+Z1)/2,forms);box(4.04,.5,.1,wood,0,-.22,Z1+.05,forms);for(let i=0;i<5;i++)for(const s of[-1,1])box(.1,.7,.1,wood,s*2.1,.05,Z0+.8+i*1.75,forms);sc.add(forms);
 const jm=M({color:0x77756f}),joints=[];for(let i=1;i<4;i++)joints.push(box(3.98,.012,.06,jm,0,.004,Z0+i*L/4));joints.push(box(.06,.012,L,jm,0,.004,(Z0+Z1)/2));
 /* house */
 const g1=bm(.35,1),g2=bm(2.4,.4),g3=bm(2.5,1.4);
 box(.75,3,.25,g1,-2.22,1.5,-2.6);box(.75,3,.25,g1,2.22,1.5,-2.6);box(3.7,.7,.25,g2,0,2.65,-2.6);box(.2,3,5,g3,2.5,1.5,-5.1);box(.2,3,5,g3,-2.5,1.5,-5.1);box(5,.1,5,dark,0,.05,-5.1).castShadow=false;box(5,3,.2,dark,0,1.5,-7.6);box(3.9,.16,.3,M({color:0xd5d4d1}),0,2.36,-2.58);
 box(4.2,4.6,4.6,bm(2,2.1),-4.75,2.3,-5.3);
 const roof=(w,d,hh,x,y,z)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,hh);const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),o=new T.Mesh(g,[white,roofM]);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;sc.add(o)};
 roof(5.7,5.5,1.5,0,3,-7.8);roof(4.9,5.2,1.8,-4.75,4.6,-7.9);
 box(.8,3.2,.8,bm(.5,1.5),-6.1,6,-5.6);box(1,.16,1,M({color:0xd5d4d1}),-6.1,7.65,-5.6);box(.34,.3,.34,red,-6.1,7.85,-5.6);
 const win=(x,y,w,hh)=>{box(w+.22,hh+.22,.1,white,x,y,-2.97);box(w,hh,.12,glass,x,y,-2.95);box(.06,hh,.14,white,x,y,-2.94);box(w+.35,.12,.25,M({color:0xd5d4d1}),x,y-hh/2-.14,-2.92)};
 win(-5.7,3.4,1,1.2);win(-3.8,3.4,1,1.2);win(-5.7,1.45,1.1,1.4);box(1.05,2.1,.1,white,-3.8,1.1,-2.97);box(.85,2,.12,red,-3.8,1.05,-2.95);box(1.5,.25,1,M({color:0xc9c7c2}),-3.8,.1,-2.5);
 const tree=(x,z,s)=>{box(.2*s,1.2*s,.2*s,soil,x,.6*s,z);[[0,1.7,0,.95],[.45,1.45,.2,.65],[-.4,1.5,-.1,.7]].forEach(([a,b,c,r])=>{const o=new T.Mesh(new T.IcosahedronGeometry(r*s,2),M({color:0x53763a,flatShading:true}));o.position.set(x+a*s,b*s,z+c*s);o.castShadow=true;sc.add(o)})};tree(5.4,-3.4,1.5);tree(-6,3.6,1);
 for(let i=0;i<4;i++){const o=new T.Mesh(new T.IcosahedronGeometry(.36,1),M({color:0x5e8040,flatShading:true}));o.position.set(-6.5+i*.62,.22,-2.4);o.castShadow=true;sc.add(o)}
 const door=new T.Group();for(let i=0;i<4;i++)box(3.65,.55,.08,white,0,.31+i*.575,-2.62,door);sc.add(door);
 /* pickup */
 const tk=new T.Group();box(1.7,.55,4,white,0,.72,0,tk);box(1.56,.6,1.5,glass,0,1.25,.1,tk);box(1.6,.08,1.4,white,0,1.57,.1,tk);box(1.5,.06,1.35,dark,0,1.01,-1.2,tk);box(1.4,.2,.06,dark,0,.8,2,tk);for(const s of[-1,1]){box(.3,.16,.06,M({color:0xffedc0}),s*.64,.82,2.01,tk);box(.02,.14,2.6,red,s*.86,.74,-.1,tk);for(const z of[-1.25,1.25]){const o=new T.Mesh(new T.CylinderGeometry(.38,.38,.26,24),dark);o.rotation.z=Math.PI/2;o.position.set(s*.76,.38,z);o.castShadow=true;tk.add(o)}}sc.add(tk);
 const size3=()=>{const w=cv.clientWidth,H=cv.clientHeight;R.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<=800?1.75:2));R.setSize(w,H,false);cam.aspect=w/H;cam.updateProjectionMatrix();cam.userData.d=innerWidth<=800?33*Math.max(1,.95/cam.aspect):38*Math.max(1,1.12/cam.aspect)};
 const grow=(o,k)=>{o.visible=k>.002;o.scale.z=Math.max(k,.002)};
 const draw3=p=>{const s=p*5,k=i=>ss((s-i)/.8);grow(gravel,k(1));gt.map.repeat.set(2,3*Math.max(k(1),.01));
  const f=k(2),o=k(3),e=cl((s-4)/.3);forms.visible=f>.01&&e<1;forms.position.y=(1-f)*.9+e*e*1.5;mesh.visible=f>.01;mesh.position.y=(1-f)*1.6;
  grow(slab,o);ct.map.repeat.set(1,4*Math.max(o,.01));const cu=ss((s-4)/.45);ct.color.setRGB(.36+.4*cu,.36+.39*cu,.35+.38*cu);
  joints.forEach((j,i)=>{const q=ss((s-4.05-i*.05)/.2);j.visible=q>.01;i<3?j.scale.x=Math.max(q,.01):j.scale.z=Math.max(q,.01)});
  const dr=ss((s-4.35)/.25);door.position.y=dr*2.2;door.visible=dr<.98;tk.position.set(0,0,-5.2+ss((s-4.5)/.45)*7);
  const a=.72-p*.5,d=cam.userData.d,el=.5-p*.1;cam.position.set(Math.sin(a)*Math.cos(el)*d,Math.sin(el)*d+.6,Math.cos(a)*Math.cos(el)*d);cam.lookAt(-.5,1.5,-.6);R.render(sc,cam)};
  size3();
 return{draw:draw3,resize:size3,destroy:()=>R.dispose()}
}
