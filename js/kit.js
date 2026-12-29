/* Shared parts for the opening story: one drawing style, people, buildings, and the scroll engine. */
import * as T from './three.module.min.js';
export {T};
export const INK=0x12152b,PAPER=0xfafaf7,GO=0xc4401d,TERR=[0xc8643c,0xd17a4e,0xb9552f,0xcb6f45],WALL=[0xf3ead9,0xefe2cb,0xf6f0e3,0xeadbc3];
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
export const back=x=>{x=clamp(x);return x===0?0:1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2)};
let seed=11;export const rnd=(a=0,b=1)=>{seed=(seed*16807)%2147483647;return a+(b-a)*(seed-1)/2147483646},pick=a=>a[Math.floor(rnd(0,a.length))];
export const mat=(c,o={})=>new T.MeshLambertMaterial({color:c,...o}),flatc=(c,o={})=>new T.MeshBasicMaterial({color:c,...o});
const edgeM=new T.LineBasicMaterial({color:INK,transparent:true,opacity:.36});
export const mesh=(g,m,x=0,y=0,z=0,to)=>{const k=new T.Mesh(g,typeof m==='number'?mat(m):m);k.position.set(x,y,z);k.castShadow=k.receiveShadow=true;to?.add(k);return k};
export const outlined=(g,m,a=28)=>{const o=new T.Group();mesh(g,m,0,0,0,o);o.add(new T.LineSegments(new T.EdgesGeometry(g,a),edgeM));return o};
export const ground=(w,d,x,y,z,c,to)=>{const m=mesh(new T.PlaneGeometry(w,d).rotateX(-Math.PI/2),c,x,y,z,to);m.castShadow=false;return m};
/* smooth path through [p, x,y,z,...] keys */
export const track=K=>p=>{let i=0;p=clamp(p,K[0][0],K[K.length-1][0]);while(i<K.length-2&&p>K[i+1][0])i++;const a=K[i],b=K[i+1],h=b[0]-a[0],t=(p-a[0])/h,z=K[i-1],y=K[i+2],t2=t*t,t3=t2*t,o=[];
 for(let k=1;k<a.length;k++){const s=(b[k]-a[k])/h,ma=z?(b[k]-z[k])/(b[0]-z[0]):s*.2,mb=y?(y[k]-a[k])/(y[0]-a[0]):s*.2;o.push((2*t3-3*t2+1)*a[k]+(t3-2*t2+t)*h*ma+(3*t2-2*t3)*b[k]+(t3-t2)*h*mb)}return o};
/* many boxes, one draw call, drawn edges */
const E8=[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]],UB=new T.BoxGeometry(1,1,1),RG=new T.ConeGeometry(Math.SQRT1_2,1,4,1).rotateY(Math.PI/4);
export const batch=()=>{const B=[],R=[],L=[];const b={
 box(x,y,z,w,h,d,c=0xf1f0ea,edge=true,ry=0){B.push([x,y+h/2,z,w,h,d,c,ry]);if(edge){const v=[],C=Math.cos(ry),S=Math.sin(ry);for(let i=0;i<8;i++){const lx=(i&1?w:-w)/2,lz=(i&4?d:-d)/2;v.push([x+lx*C+lz*S,y+(i&2?h:0),z-lx*S+lz*C])}E8.forEach(([p,q])=>L.push(...v[p],...v[q]))}return b},
 win(x,y,z,w,h,d=.12,c=0x4a4e63){B.push([x,y,z,w,h,d,c,0]);return b},
 roof(x,y,z,w,d,h=2.6,c=pick(TERR)){R.push([x,y+h/2,z,w,h,d,c,0]);return b},
 /* Italian house; f = which side has windows */
 house(x,z,w,d,h,c=pick(WALL),f='z'){b.box(x,0,z,w,h,d,c).roof(x,h,z,w+1,d+1);for(let k=0;k<Math.floor(h/3);k++){if(f==='z')for(let i=0,n=Math.max(2,Math.floor(w/2.6));i<n;i++)b.win(x-w/2+(i+.5)*w/n,k*3+1.8,z+d/2+.02,.85,1.4,.1,0x5a6b62);else for(let i=0,n=Math.max(2,Math.floor(d/2.6));i<n;i++)b.win(x+(x<0?1:-1)*(w/2+.02),k*3+1.8,z-d/2+(i+.5)*d/n,.1,1.4,.85,0x5a6b62)}return b},
 /* Indian flat-roofed block */
 block(x,z,w,d,fl,f='z'){const h=fl*3.3,c=pick([0xf4f2ec,0xe9e6dd,0xf0dfcf,0xdfe6e4,0xf3e6c8]);b.box(x,0,z,w,h,d,c).box(x,h,z,w+.5,.35,d+.5,0xdcd9d0).box(x,h+.35,z-d/2+.2,w,.8,.3,c).box(x-w/2+.2,h+.35,z,.3,.8,d,c).box(x+w/2-.2,h+.35,z,.3,.8,d,c);
  for(let k=0;k<fl;k++){if(f==='z')for(let i=0,n=Math.max(2,Math.floor(w/3));i<n;i++)b.win(x-w/2+(i+.5)*w/n,k*3.3+1.9,z+d/2+.02,1.1,1.5);else for(let i=0,n=Math.max(2,Math.floor(d/3));i<n;i++)b.win(x+(x<0?1:-1)*(w/2+.02),k*3.3+1.9,z-d/2+(i+.5)*d/n,.12,1.5,1.1)}b.win(x+rnd(-w/4,w/4),h+1.3,z,1.8,1.8,1.8,0x2b2f45);return b},
 done(to){const g=new T.Group(),o=new T.Object3D(),c=new T.Color(),put=(A,geo,m)=>{if(!A.length)return;const k=new T.InstancedMesh(geo,m,A.length);A.forEach((a,i)=>{o.position.set(a[0],a[1],a[2]);o.scale.set(a[3],a[4],a[5]);o.rotation.set(0,a[7],0);o.updateMatrix();k.setMatrixAt(i,o.matrix);k.setColorAt(i,c.set(a[6]))});k.castShadow=k.receiveShadow=true;k.frustumCulled=false;g.add(k)};
  put(B,UB,mat(0xffffff));put(R,RG,mat(0xffffff,{flatShading:true}));if(L.length){const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(L,3));const l=new T.LineSegments(q,edgeM);l.frustumCulled=false;g.add(l)}to?.add(g);return g}};return b};
export const tree=(x,z,s=1,to,c=0x6f8f72)=>{const g=new T.Group();mesh(new T.CylinderGeometry(.22,.3,3.4,6),0x7a6a58,0,1.6,0,g);mesh(new T.IcosahedronGeometry(2,1),mat(c,{flatShading:true}),0,4.6,0,g);g.position.set(x,0,z);g.scale.setScalar(s);to?.add(g);return g};
export const cypress=(x,z,s=1,to)=>{const m=mesh(new T.ConeGeometry(1.25,10,8),mat(0x4d6b56,{flatShading:true}),x,5.2*s,z,to);m.scale.setScalar(s);return m};
/* text drawn once onto a plane */
export const text=(lines,w,h,{bg=null,fg='#12152b',size=.5,font='600 {}px "Bodoni Moda",Georgia,serif'}={})=>{const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w);const g=c.getContext('2d'),x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;x.anisotropy=16;
 const go=()=>{g.clearRect(0,0,c.width,c.height);if(bg){g.fillStyle=bg;g.fillRect(0,0,c.width,c.height)}g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';const A=[].concat(lines),s=c.height*size/A.length;A.forEach((t,i)=>{const z=i&&A.length>1?s*.72:s;g.font=font.replace('{}',z);const m=g.measureText(t).width,k=Math.min(1,c.width*.92/m);g.font=font.replace('{}',z*k);g.fillText(t,c.width/2,c.height*(i+.55)/A.length)});x.needsUpdate=true};
 go();fontsReady.then(go);const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:x,transparent:!bg}));m.renderOrder=2;m.userData.set=t=>{lines=t;go()};return m};
export const fontsReady=document.fonts?Promise.all(['600 90px "Bodoni Moda"','700 90px Figtree','700 90px Mukta'].map(f=>document.fonts.load(f,'Aआ'))).catch(()=>{}):Promise.resolve();
export const archGeo=(w,h,iw,ih,d)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h);s.lineTo(-w/2,h);s.closePath();const r=iw/2,p=new T.Path();p.moveTo(-r,.01);p.lineTo(-r,ih-r);p.absarc(0,ih-r,r,Math.PI,0,true);p.lineTo(r,.01);p.closePath();s.holes.push(p);return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:22})};
/* people */
export const person=o=>{const g=new T.Group(),add=(geo,c,x,y,z,rz=0,to=g)=>{const m=mesh(geo,c,x,y,z,to);m.rotation.z=rz;return m};
 if(o.skirt)add(new T.CylinderGeometry(.27,.42,1.02,14),o.skirt,0,.55,0);else{const leg=x=>{const a=new T.Group();a.position.set(x,.86,0);add(new T.CylinderGeometry(.13,.12,.85,8),o.legs,0,-.43,0,0,a);g.add(a);return a};g.userData.l=leg(-.15);g.userData.r=leg(.15)}
 if(o.kurta)add(new T.CylinderGeometry(.3,.37,.62,14),o.top,0,.82,0);add(new T.CapsuleGeometry(.3,.52,4,12),o.top,0,1.2,0);
 const arm=(x,rz)=>{const a=new T.Group();a.position.set(x,1.5,0);a.rotation.z=rz;add(new T.CapsuleGeometry(.085,.5,4,8),o.top,0,-.3,0,0,a);add(new T.SphereGeometry(.1,8,6),o.skin,0,-.66,0,0,a);g.add(a);return a};g.userData.L=arm(-.36,-.14);g.userData.R=arm(.36,.14);
 add(new T.SphereGeometry(.23,18,14),o.skin,0,1.94,0);add(new T.SphereGeometry(.255,18,14),o.hair,0,2,.05);if(o.long)add(new T.CapsuleGeometry(.12,.4,4,8),o.hair,0,1.66,.22);
 if(o.scarf)add(new T.BoxGeometry(.2,.95,.66),o.scarf,-.13,1.2,0,.5);if(o.bag)add(new T.BoxGeometry(.52,.68,.28),o.bag,0,1.28,.38);return g};
export const WHO={hero:{top:0xf3efe4,legs:0x2c3558,skin:0x9a6644,hair:0x1b1514,bag:GO},mum:{top:0x2f7d74,skirt:0xd9962e,scarf:0xd9962e,skin:0x9a6644,hair:0x1b1514,long:1},dad:{top:0xe9e4d6,kurta:1,legs:0xcfc8b6,skin:0x8b5a3b,hair:0x55524f},pal1:{top:0xe0a640,legs:0x39415f,skin:0xe0b08c,hair:0x6b4326,long:1,bag:0x3d5a80},pal2:{top:0x6d86a8,legs:0x2b2f45,skin:0x5f3d2a,hair:0x14100f,bag:0x4d6b56},khaki:{top:0xb79f6b,legs:0x8f7a4e,skin:0x7d5236,hair:0x1b1514}};
export const stand=(who,x,y,z,ry,s,to)=>{const g=person(WHO[who]);g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s);to?.add(g);return g};
/* landmarks */
export const duomo=()=>{const g=new T.Group(),st=mat(0xfaf6ec,{flatShading:true}),te=mat(TERR[0],{flatShading:true}),cyl=(r,h,y,m=st,x=0,z=0,r2=r)=>{const o=outlined(new T.CylinderGeometry(r2,r,h,8).rotateY(Math.PI/8),m);o.position.set(x,y+h/2,z);g.add(o)};
 cyl(15,20,0);cyl(13.6,9,20);const pr=[];for(let i=0;i<=12;i++){const a=i/12;pr.push(new T.Vector2(mix(13.4,2.2,1-Math.cos(a*Math.PI*.47)),29+17*Math.sin(a*Math.PI*.5)))}
 mesh(new T.LatheGeometry(pr,8,Math.PI/8),te,0,0,0,g);for(let k=0;k<8;k++){const a=k*Math.PI/4+Math.PI/8;mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pr.map(p=>new T.Vector3(Math.sin(a)*p.x*1.01,p.y,Math.cos(a)*p.x*1.01))),16,.38,5),st,0,0,0,g)}
 cyl(2.1,4.6,45.6);cyl(2.5,3.4,50.2,st,0,0,.1);mesh(new T.SphereGeometry(.7,12,10),0xe0a640,0,54,0,g);
 [[-14,6],[14,6],[0,15]].forEach(([x,z])=>{cyl(7.5,13,0,st,x,z);mesh(new T.SphereGeometry(7.2,8,5,Math.PI/8,Math.PI*2,0,Math.PI/2),te,x,13,z,g)});
 const b=batch();b.box(-26,0,-3,30,17,15,0xfaf6ec).roof(-26,17,-3,31,16,6,TERR[0]);b.box(-37,0,13,8.4,39,8.4,0xfaf6ec);[9,18,27].forEach(y=>b.box(-37,y,13,9,.5,9,0xd9b9a2));b.box(-37,39,13,10,1.6,10,0xe9dfcd);[12,21].forEach(y=>[-1.6,1.6].forEach(x=>b.win(-37+x,y+2,17.24,1.3,4)));b.win(-37,33,17.24,3.4,8);b.done(g);return g};
export const colosseum=()=>{const g=new T.Group(),b=batch(),N=36,A=27,Bz=21,c=0xe6cfa6,c2=0xd9bd90;for(let i=0;i<N;i++){const a=i/N*Math.PI*2,full=Math.sin(a+.5)>-.25,n=full?4:2+(i%3?0:1)*.0,at=u=>[Math.cos(u)*A,Math.sin(u)*Bz],[x,z]=at(a),[x2,z2]=at(a+Math.PI*2/N),mx=(x+x2)/2,mz=(z+z2)/2,ry=-Math.atan2(z2-z,x2-x),len=Math.hypot(x2-x,z2-z);
  for(let k=0;k<n;k++){const y=k*5.6;b.box(x,y,z,1.5,5.6,2.6,c,false,ry);if(k<3){b.box(mx,y+4.1,mz,len+.2,1.5,2.4,c,true,ry);b.box(mx*.94,y,mz*.94,len,4.1,.5,0x6b5a45,false,ry)}else{b.box(mx,y,mz,len+.1,5.6,1.8,c,true,ry);b.win(mx*1.035,y+3,mz*1.035,.9,1,.9,0x6b5a45)}}
  for(let k=0;k<2;k++)b.box(mx*.72,0,mz*.72,len*.76,7-k*3,3+k*4,c2,false,ry)}b.done(g);return g};
export const milan=()=>{const g=new T.Group(),b=batch(),c=0xf6f1ea,W=[[0,30],[-8,24],[8,24],[-15,18],[15,18]];W.forEach(([x,h],i)=>{b.box(x,0,0,i?7.4:9,h,34,i%2?0xf1e9df:c);b.roof(x,h,0,i?7.8:9.4,34.4,i?5:7,0xe9ded1);b.win(x,3.2,17.05,i?2.6:3.8,6.4,.15,0x6b5648);b.win(x,h*.55,17.05,i?1.8:3,h*.28,.15,0x7f8ea3)});b.done(g);
 [-19,-11.6,-4.4,4.4,11.6,19].forEach((x,i)=>[17,6,-6,-17].forEach((z,j)=>{const h=[20,26,33,33,26,20][i]+(j===0?0:2);const o=outlined(new T.BoxGeometry(1.3,h,1.3),mat(c));o.position.set(x,h/2,z);g.add(o);mesh(new T.ConeGeometry(.85,6.5,6),0xf1e9df,x,h+3.2,z,g)}));mesh(new T.ConeGeometry(2.2,16,8),0xf6f1ea,0,43,-4,g);mesh(new T.SphereGeometry(.8,10,8),0xe0a640,0,51.4,-4,g);return g};
export const towers=()=>{const g=new T.Group(),b=batch(),c=0xb9764f;b.box(0,0,0,6,46,6,c).box(0,46,0,6.8,1.4,6.8,0xa96845).box(0,47.4,0,3.6,4.5,3.6,c);for(let y=8;y<44;y+=9)b.win(0,y,3.05,.8,1.8);b.done(g);const s=batch();s.box(0,0,0,7,24,7,0xa96845).win(0,10,3.55,.9,2).win(0,18,3.55,.9,2);const t=s.done(g);t.position.set(12,0,3);t.rotation.z=.07;const h=batch();[[-14,4,12,10,11],[24,2,12,10,13],[-24,-8,11,10,14],[8,-14,14,10,12],[34,-6,12,10,10]].forEach(a=>h.house(...a,pick([0xd99a68,0xe0aa78,0xcf8a5c])));h.done(g);return g};
/* sheets of paper birds */
export const birds=(n,cx,y0,cz,r0,r1,s,to)=>{const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute([0,0,-.35,0,0,.35,1.5,0,.1],3));const m=flatc(INK,{side:T.DoubleSide}),A=[];for(let i=0;i<n;i++){const g=new T.Group(),a=new T.Mesh(q,m),b=new T.Mesh(q,m);b.scale.x=-1;g.add(a,b);g.scale.setScalar(s);to.add(g);A.push({g,a,b,y:y0+rnd(0,8),r:rnd(r0,r1),v:rnd(.12,.24)*(i%2?1:-1),o:rnd(0,6.3)})}
 return t=>A.forEach(b=>{const u=t*b.v+b.o;b.g.position.set(cx+Math.cos(u)*b.r,b.y+Math.sin(u*2.3),cz+Math.sin(u)*b.r*.6);b.g.rotation.y=-u+(b.v>0?Math.PI:0);const f=Math.sin(t*7+b.o*5)*.5;b.a.rotation.z=f;b.b.rotation.z=-f})};
export const waves=(n,x0,x1,z0,z1,y,to)=>{const m=new T.InstancedMesh(new T.PlaneGeometry(1,1),flatc(0xffffff),n),W=[],o=new T.Object3D();for(let i=0;i<n;i++)W.push([rnd(x0,x1),rnd(z0,z1),rnd(3,11),rnd(0,6)]);m.frustumCulled=false;to.add(m);return t=>{W.forEach((w,i)=>{o.position.set(w[0]+Math.sin(t*.4+w[3])*2.4,y,w[1]);o.rotation.set(-Math.PI/2,0,0);o.scale.set(w[2],.16,1);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.instanceMatrix.needsUpdate=true}};
/* the scroll engine: turns the opening section into the story. Without 3D, or with reduced motion, the plain page stays. */
export function play(build){
 const root=document.getElementById('home'),canvas=document.getElementById('world'),sheet=location.hash==='#sheet';let R;
 if(!sheet&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 try{R=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:sheet})}catch(_){return}
 root.classList.add('story');
 const small=innerWidth<700;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 const S=new T.Scene();S.background=new T.Color(PAPER);S.fog=new T.Fog(PAPER,70,260);const cam=new T.PerspectiveCamera(37,1,5,1200);S.add(new T.HemisphereLight(0xffffff,0xd9d6cc,2.3));
 const sun=new T.DirectionalLight(0xfff3e2,2.1);sun.castShadow=true;sun.shadow.mapSize.setScalar(2048);sun.shadow.bias=-.0008;sun.shadow.normalBias=.12;S.add(sun,sun.target);
 const caps=[...root.querySelectorAll('[data-a]')].map(e=>({e,a:+e.dataset.a,b:+e.dataset.b})),hint=root.querySelector('.hint'),fn=build(S,root);let W=0;
 const draw=(p,t)=>{const tall=cam.aspect<1,f=fn(p,t,tall,cam.aspect);cam.position.set(...f.pos);cam.fov=f.fov;cam.updateProjectionMatrix();cam.lookAt(...f.look);S.fog.near=f.near;S.fog.far=f.far;
  const k=f.shadow;if(k!==W){W=k;Object.assign(sun.shadow.camera,{left:-k,right:k,top:k,bottom:-k,near:1,far:k*4});sun.shadow.camera.updateProjectionMatrix()}sun.position.set(-k*.75,k*1.3,k*.85);
  /* words fade by time, not by scroll, so they are never left half visible */
  caps.forEach(c=>c.e.classList.toggle('on',p>=c.a&&(p<c.b||c.b>=1)));hint.classList.toggle('gone',p>.034);R.render(S,cam)};
 if(sheet){window.sheet=async(w,h,cols,ps,cw)=>{await fontsReady;await new Promise(r=>setTimeout(r,200));R.setPixelRatio(1);R.setSize(w,h,false);cam.aspect=w/h;const c=document.createElement('canvas'),ch=Math.round(cw*h/w);c.width=cols*cw;c.height=Math.ceil(ps.length/cols)*ch;const g=c.getContext('2d');ps.forEach((p,i)=>{draw(p,1.3);g.drawImage(canvas,i%cols*cw,Math.floor(i/cols)*ch,cw-4,ch-4)});document.body.replaceChildren(c);return R.info.render.calls+' calls '+R.info.render.triangles};return}
 /* frame the scene for the part of the screen that is always visible; phones get extra picture below, for when the address bar hides */
 /* sharpness: draw at the screen's own resolution. If a phone can't keep up while scrolling, draw a little smaller during the
    movement only, and go back to full sharpness as soon as it rests. */
 const full=Math.min(devicePixelRatio||1,small?3:2),steps=[1,.75,.56];let lvl=0,rest=false,ratio=full,ft=[],was=0,settled=false;
 const setRatio=()=>{const r=rest?full:Math.max(Math.min(full,1.25),full*steps[lvl]);if(r!==ratio){ratio=r;R.setPixelRatio(r)}};
 const pace=ms=>{if(settled||rest){ft=[];return}if(ms>0&&ms<200)ft.push(ms);if(ft.length<28)return;const m=ft.sort((a,b)=>a-b)[14];ft=[];if(was&&m>was*.88){lvl--;settled=true;was=0}else if(m>25&&lvl<2){was=m;lvl++}else was=0;setRatio()};
 R.setPixelRatio(ratio);let vw=0,vh=0,sv=0;const safe=root.querySelector('.safe'),size=()=>{const q=canvas.getBoundingClientRect(),w=q.width,h=q.height,s=safe.getBoundingClientRect().height||h;if(!w||w===vw&&h===vh&&s===sv)return;vw=w;vh=h;sv=s;R.setSize(w,h,false);cam.aspect=w/s;cam.setViewOffset(w,s,0,0,w,h)};
 /* a phone on its side is too short for the book: show the plain page until it is turned back */
 const typing=()=>/INPUT|SELECT/.test(document.activeElement?.tagName),fit=()=>{if(dead||typing())return;const on=innerHeight>=440||innerHeight>innerWidth;if(on===root.classList.contains('story'))return;root.classList.toggle('story',on);read();ask()};
 let cur=-1,last=0,live=true,queued=false,dead=false;
 /* while someone types, the book holds still, even if a phone keyboard moves the page */
 const raw=()=>{const f=document.activeElement;if(f&&f.id==='nphone'||f&&f.id==='nname')return 1;const b=root.getBoundingClientRect();return clamp(-b.top/(b.height-(vh||innerHeight)))};
 const goal=()=>fn.turn(raw());
 const read=()=>document.body.classList.toggle('instory',root.classList.contains('story')&&root.getBoundingClientRect().bottom>innerHeight*.98);
 const ask=()=>{if(!queued&&live&&root.classList.contains('story')&&!dead&&!document.hidden){queued=true;requestAnimationFrame(tick)}};
 let still=0,odd=false;
 const tick=ms=>{queued=false;if(!live||dead||!root.classList.contains('story'))return;const gap=ms-last,dt=clamp(gap/1000||.016,.001,.3),g=goal(),d=cur<0?0:g-cur;
  still=Math.abs(d)<.0006?still+gap:0;const r=still>160,was=ratio;if(r!==rest){rest=r;setRatio()}
  /* at rest only small things move, so half the frames are enough and the phone stays cool */
  odd=!odd;if(rest&&odd&&small&&gap<24&&was===ratio){ask();return}
  pace(gap);last=ms;size();const max=(.13+Math.max(0,Math.abs(d)-.12)*3)*dt;cur=cur<0?g:cur+clamp(d*(1-Math.exp(-dt*9)),-max,max);draw(cur,ms/1000);ask()};
 addEventListener('scroll',read,{passive:true});addEventListener('resize',()=>{fit();read()});document.addEventListener('visibilitychange',ask);
 /* phones may drop the picture while the browser is in the background: wait for it, and only then fall back to the plain page */
 let gone=0;canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();dead=true;const wait=()=>{if(!dead)return;if(document.hidden){gone=setTimeout(wait,3000);return}root.classList.remove('story');read()};gone=setTimeout(wait,3000)});
 canvas.addEventListener('webglcontextrestored',()=>{clearTimeout(gone);dead=false;vw=0;fit();read();ask()});
 new IntersectionObserver(e=>{live=e[0].isIntersecting;ask()}).observe(root);fit();read();ask();
 if(location.hash.length>1&&location.hash!=='#home')document.getElementById(location.hash.slice(1))?.scrollIntoView()}
