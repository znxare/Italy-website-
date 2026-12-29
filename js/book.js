/* The opening story: a pop-up book the visitor writes their own name in. */
import {T,play,batch,tree,cypress,stand,duomo,milan,colosseum,towers,outlined,archGeo,text,mesh,mat,flatc,ground,sm,mix,back,clamp,pick,rnd,INK,GO} from './kit.js?v=20261229';
/* when each page stands up (A) and folds away (E). Keep in step with data-a / data-b in index.html */
const A=[.095,.208,.321,.434,.547,.66,.773,.886],E=[.176,.289,.402,.515,.628,.741,.854,9];
play((S,root)=>{
 const CF='700 {}px Figtree,Mukta,sans-serif',PW=27,PD=36,Y=1.6;ground(900,700,0,0,0,0xe9dcc6,S);
 const desk=batch();desk.box(PW/2+.2,0,0,PW+1.2,.35,PD+1.6,0x9c3216).box(PW/2,.35,0,PW,Y-.45,PD,0xfffdf7);desk.done(S);
 const left=batch();left.box(-PW/2,.35,0,PW,Y-.45,PD,0xfffdf7);const leftG=left.done(S);
 const pen=mesh(new T.CylinderGeometry(.55,.55,24,6),0xe0a640,41,.6,10,S);pen.rotation.set(Math.PI/2,0,.5);mesh(new T.ConeGeometry(.55,2,6),0xd9b98f,0,13,0,pen);
 [[-42,-6,.3],[-45,3,-.2],[43,-12,.2]].forEach(([x,z,r],i)=>{const m=mesh(new T.BoxGeometry(12,.12,16),0xffffff,x,.1+i*.05,z,S);m.rotation.y=r;const t=text(['University','of your choice'],9,3,{size:.62,font:CF});t.rotation.x=-Math.PI/2;t.position.set(0,.1,-4);m.add(t)});
 const tint=[0xf6ead6,0xdcebf0,0xf7e3d3,0xe8ece2,0xf6e6c8,0xefe0cc,0xe6eee6,0xfffdf7],segs=16;
 const leaf=(front,backc)=>{const g=new T.PlaneGeometry(1,1,segs,1),mk=(c,side)=>{const m=new T.Mesh(g,mat(c,{side}));m.castShadow=m.receiveShadow=true;m.frustumCulled=false;S.add(m)};mk(front,T.FrontSide);mk(backc,T.BackSide);
  return(t,y0,y1)=>{const P=g.attributes.position,bend=Math.sin(Math.PI*t)*.75;let x=0,y=0;const xs=[0],ys=[0];for(let i=1;i<=segs;i++){const a=Math.PI*t+bend*(i/segs)*(t<.5?1:-1)*(1-i/segs*.4);x+=Math.cos(a)*PW/segs;y+=Math.sin(a)*PW/segs;xs.push(x);ys.push(Math.max(0,y))}
   for(let j=0;j<2;j++)for(let i=0;i<=segs;i++)P.setXYZ(j*(segs+1)+i,xs[i],ys[i]+mix(y0,y1,t),j?PD/2:-PD/2);P.needsUpdate=true;g.computeVertexNormals()}};
 const leaves=tint.slice(1).map((_,i)=>leaf(tint[i],tint[i+1]));
 const first=ground(PW,PD,-PW/2,Y-.08,0,tint[0],S);ground(PW,PD,PW/2,Y-.1,0,tint[7],S);
 const cover=new T.Group();S.add(cover);mesh(new T.BoxGeometry(PW+.8,.5,PD+1.6),GO,(PW+.8)/2,0,0,cover);
 const flat=(t,w,h,x,y,z,o,to)=>{const m=text(t,w,h,o);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);to.add(m);return m};
 const title=flat('Your name here',23,7,PW/2,.28,-9,{fg:'#fffdf7',size:.66,font:CF},cover),sub=flat('From India to Italy',19,3.4,PW/2,.28,-3.4,{fg:'#fffdf7',size:.7,font:CF},cover),mark=flat('Andiamo.',8,2.4,PW/2,.28,16.2,{fg:'#fffdf7',size:.8,font:CF},cover);
 const at=outlined(archGeo(9,11,6,9,.3),mat(0xfffdf7));at.rotation.x=-Math.PI/2;at.position.set(PW/2,.26,12.6);cover.add(at);
 const face=[title,sub,mark,at];
 const sets=[],set=()=>{const a=[];sets.push(a);return(g,s=1,x=0,z=0,d=0)=>{const w=new T.Group();w.add(g);w.position.set(x,Y+.12,z);S.add(w);a.push({w,s,d});return w}};
 const grp=f=>{const g=new T.Group();f(g);return g},bt=f=>{const b=batch();f(b);return b.done()};
 const ppl=(add,who,x,z,ry,s=1.8,d=.5)=>{const g=stand(who,0,0,0,ry,1);add(g,s,x,z,d);return g};
 const lawn=(w,d,c)=>ground(w,d,0,0,0,c);
 const bunting=(n,w,sag,cs)=>bt(b=>{for(let i=0;i<n;i++){const u=i/(n-1);b.box((u-.5)*w,-Math.sin(u*Math.PI)*sag,0,w/n*.62,w/n*.7,.05,cs[i%cs.length],false)}});
 const FEST=[GO,0xe0a640,0x2f7d74,0xfffdf7];
 /* 1. home */
 let fam,kite,cow;{const add=set();add(bt(h=>{h.box(0,0,0,13,6.4,8,0xfbfaf6).box(0,6.4,0,14,.4,9,0xdcd9d0).box(0,6.8,-3.8,13,1,.3,0xfbfaf6).box(-3.6,6.8,-1,4,2.6,3.6,0xf1efe8).box(0,3.2,4.7,13,.25,1.6,0xe5e2d9);for(let i=0;i<9;i++)h.box(-6+i*1.5,3.4,5.4,.1,.9,.1,INK,false);h.box(0,4.3,5.4,12.6,.1,.14,INK,false);[-4,0,4].forEach(x=>{h.win(x,4.8,4.05,1.6,1.9,.12,x>0?0xf2a24a:0x4a4e63);h.win(x,1.5,4.05,1.7,x?1.6:2.9,.12,x?0x4a4e63:0x7b4a35)});
   h.box(3.6,6.8,1.8,.12,2.4,.12,INK,false).box(6.2,6.8,1.8,.12,2.4,.12,INK,false).box(4.9,9.1,1.8,2.7,.06,.06,INK,false);[GO,0x3d5a80,0xe0a640].forEach((c,i)=>h.box(4.1+i*.8,8.1,1.8,.6,1,.05,c,false))}),1.35,0,-3,.1);
  add(bt(n=>{n.block(-17,-10,9,8,3).block(17,-10,9,8,2).block(-5,-13,8,6,3).block(6,-13,9,6,4)}));[-21,-14.5,15,22].forEach((x,i)=>add(tree(0,0,1),1,x,3+i%2*3,.2+i*.05));
  /* light poles, the neighbour's auto, the lane, a cow with nowhere to be */
  add(bt(b=>{b.box(0,0,14.2,51,.04,4,0xcfc9bb,false);for(let i=0;i<11;i++)b.box(-23+i*4.6,.04,14.2,2,.03,.2,0xffffff,false)}),1,0,0,.05);
  add(bt(b=>{[-23,23].forEach(x=>b.box(x,0,9.5,.3,9,.3,0x8d6644).box(x,7.6,9.5,2.4,.2,.2,0x8d6644,false));}),1,0,0,.3);const fl=add(bunting(21,45,2.4,FEST),1,0,9.5,.35);fl.position.y+=7;
  add(bt(b=>{b.box(0,.5,0,4,1.5,2,0x2e7d4f).box(-.2,2,0,3,1.2,1.8,0xf2b92c).box(-.2,3.2,0,3.6,.25,2.2,0xf2b92c).box(-1.3,0,0,.8,.9,2.1,INK).box(1.4,0,0,.8,.9,.5,INK).win(.2,2.6,.95,1.6,.8,.1,0x33405c)}),1.15,-15,14,.4);
  cow=add(bt(b=>{b.box(0,1,0,3,1.5,1.3,0xfdfaf2).box(1.9,1.9,0,1,1,.9,0xfdfaf2).box(2.45,1.95,0,.35,.6,.7,0xe8b9a5,false).box(1.8,2.9,-.35,.12,.5,.12,INK,false).box(1.8,2.9,.35,.12,.5,.12,INK,false).box(-.4,1.5,.67,1,.7,.03,0x9a6644,false);[-1.1,1.1].forEach(x=>[-.4,.4].forEach(z=>b.box(x,0,z,.35,1,.35,0xe9e2d2,false)))}),1.1,14,14.4,.45);
  kite=add(grp(g=>{const s=new T.Shape();s.moveTo(0,1.6);s.lineTo(1.4,0);s.lineTo(0,-1.8);s.lineTo(-1.4,0);s.closePath();g.add(outlined(new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:false}),mat(GO)));mesh(new T.BoxGeometry(.05,9,.05),INK,-1.8,-5.6,0,g).rotation.z=-.4}),1.2,11,-1,.6);
  fam=['dad','mum','hero'].map((w,i)=>ppl(add,w,-3.4+i*3.2,10,Math.PI+.2-i*.2,2,.35+i*.05))}
 /* 2. three gates */
 let boat;{const add=set();add(lawn(PW*2-3,PD-3,0xc9dde6));[['Admission',-16,1],['Scholarship',0,-5],['Visa',16,1]].forEach(([t,x,z],i)=>{const g=outlined(archGeo(13,16,9,12.6,2.4),mat(i%2?0xc4401d:0xe2623e)),l=text(t,11.8,2.8,{fg:'#fff',size:.72,font:CF});l.position.set(0,14.3,2.46);g.add(l);add(g,1,x,z,.1+i*.12)});for(let i=0;i<18;i++)add(ground(rnd(2,5),.18,0,0,0,0xffffff),1,rnd(-22,20),rnd(5,16),.05);
  /* clouds on sticks, like a real pop-up book */
  [[-9,-11,17,1],[9,-12,20,1.3],[-22,-12,14,.9],[23,-10,16,1]].forEach(([x,z,h,s],i)=>add(grp(g=>{[[0,0,1.9],[1.9,-.3,1.4],[-1.9,-.4,1.3]].forEach(([a,b,r])=>mesh(new T.CylinderGeometry(r,r,.25,22).rotateX(Math.PI/2),0xffffff,a,h/s+b,0,g));mesh(new T.CylinderGeometry(.07,.07,h/s,5),0xb9b4a6,0,h/s/2,-.1,g)}),s,x,z,.3+i*.06));
  boat=add(grp(g=>{const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute([-3.4,2,0,0,0,1.1,0,0,-1.1,-3.4,2,0,-1.6,0,0,0,1.7,1.2, 3.4,2,0,0,0,-1.1,0,0,1.1,-3.4,2,0,0,0,1.1,3.4,2,0,-3.4,2,0,3.4,2,0,0,0,-1.1,-1.6,1.4,0,1.6,1.4,0,0,4.6,0],3));q.computeVertexNormals();mesh(q,mat(0xffffff,{side:T.DoubleSide,emissive:0x333331}),0,.1,0,g);g.add(new T.LineSegments(new T.EdgesGeometry(q,1),new T.LineBasicMaterial({color:INK,transparent:true,opacity:.5})))}),1.25,-14,11,.4);
  add(bt(b=>b.box(0,0,0,3.6,2.8,1.4,0x3d5a80).box(0,2.8,0,1.2,.5,.3,INK,false).box(-1.1,0,.72,.25,2.8,.05,0xe0a640,false).box(1.1,0,.72,.25,2.8,.05,0xe0a640,false)),1.1,21,12.5,.55)}
 /* 3. Florence */
 {const add=set();add(duomo(),.42,3,-5,.15);const a=batch(),b=batch();for(let i=0;i<8;i++){a.house(-22+i*6.3,-13.5,5.6,5,rnd(4,7));if(Math.abs(i*6.3-22-2)>9)b.house(-22+i*6.3,1.4,5.4,4.6,rnd(3.4,5.4))}add(a.done());add(b.done(),1,0,0,.2);
  add(lawn(PW*2-1,5.4,0xa9cbd0),1,0,8.6,.1);for(let i=0;i<9;i++)add(ground(rnd(2,4),.14,0,.04,0,0xffffff),1,rnd(-23,23),rnd(6.8,10.4),.15);
  /* the old bridge with its little shops */
  add(bt(b=>{for(let i=0;i<4;i++)b.box(0,0,-3+i*2,4.4,1.5,.8,0xe0d1b4);b.box(0,1.5,0,4.6,.7,7.6,0xe9dcc2);for(let i=0;i<4;i++)[-1.5,1.5].forEach(x=>{const h=rnd(1.6,2.4);b.box(x,2.2,-2.8+i*1.85,1.6,h,1.7,pick([0xf0c48f,0xe9a06c,0xf4dcb4,0xe8c86f])).roof(x,2.2+h,-2.8+i*1.85,1.9,2,.7);b.win(x+(x<0?-.82:.82),3.1,-2.8+i*1.85,.06,.8,.7,0x5a6b62)})}),1.25,13,8.6,.35);
  /* gelato cart */
  add(grp(g=>{g.add(bt(b=>{b.box(0,.7,0,3.6,1.7,1.8,0xf7b9b0).box(0,2.4,0,3.9,.2,2.1,0xfffdf7);[-1.2,-.4,.4,1.2].forEach((x,i)=>b.box(x,2.6,0,.6,.35,.8,[0xf4e3b2,0x8a5a3c,0xe98fa0,0xb7d3a1][i],false));[-1.8,1.8].forEach(x=>b.box(x,2.4,-.8,.1,2.6,.1,INK,false));for(let i=0;i<6;i++)b.box(-1.9+i*.76,5,0,.76,.2,2.4,i%2?0xfffdf7:GO,false)}));[-1,1].forEach(x=>mesh(new T.CylinderGeometry(.7,.7,.2,16).rotateX(Math.PI/2),INK,x,.7,1,g));const t=text('Gelato',3.3,1.1,{size:.86,font:CF,fg:'#a33213'});t.position.set(0,1.55,.93);g.add(t)}),1.15,-15,14.6,.5);
  ppl(add,'pal1',-10.5,14.6,-1.2,1.9);ppl(add,'hero',-8.4,15,.5,1.9,.55);[-24,-20.5,22,25].forEach((x,i)=>add(cypress(0,0,.62),1,x,14.8-i%2*1.4,.4+i*.04));add(tree(0,0,.8,null,0x86a06c),1,4,14.6,.5);add(tree(0,0,.7),1,18,14.8,.55)}
 /* 4. Milan */
 let tram,doves=[];{const add=set();add(milan(),.42,-3,-5,.12);const a=batch();[-22,-16,16,22].forEach(x=>a.house(x,-9,5.6,8,rnd(8,12),pick([0xf0d9b0,0xe8c79a,0xf2e2c4])));add(a.done());
  const t=batch();t.box(0,.5,0,11,3.6,3,0xe39a2d).box(0,4.1,0,10.4,.4,2.6,0xf6f0e3);for(let i=0;i<6;i++)t.win(-4.4+i*1.76,2.7,1.52,1.3,1.5,.1,0x33405c);t.box(-3,0,0,1.6,.6,2.4,INK).box(3,0,0,1.6,.6,2.4,INK);tram=add(t.done(),1,0,10,.35);[9.2,10.9].forEach(z=>add(ground(PW*2-3,.16,0,0,0,0x77798a),1,0,z,.1));
  add(bt(b=>{b.box(0,0,0,.3,5,.3,INK,false).box(0,4.4,0,2.4,2.4,.5,GO)}),1,-21,4.6,.45);const m=text('M',2.2,2.2,{fg:'#fff',size:.8});add(grp(g=>{m.position.set(0,5.6,.3);g.add(m)}),1,-21,4.6,.45);
  [[14,3.4],[18.6,4.6]].forEach(([x,z],i)=>add(grp(g=>{mesh(new T.ConeGeometry(2.3,1.1,8),mat(i?0x2f7d74:GO,{flatShading:true}),0,4.4,0,g);mesh(new T.CylinderGeometry(.08,.08,4.4,6),0x8d6644,0,2.2,0,g);mesh(new T.CylinderGeometry(1,1,.15,16),0xffffff,0,1.4,0,g);[-1.5,1.5].forEach(q=>mesh(new T.BoxGeometry(.8,.9,.8),0x8d6644,q,.45,0,g))}),1,x,z,.4+i*.06));
  for(let i=0;i<9;i++)doves.push(add(grp(g=>{mesh(new T.SphereGeometry(.4,8,6),0x9aa3b0,0,.4,0,g).scale.set(1.3,.9,.8);mesh(new T.SphereGeometry(.2,8,6),0x6c7686,.5,.85,0,g)}),1,rnd(-13,9),rnd(3.6,7),.5));
  ['pal1','pal2'].forEach((w,i)=>ppl(add,w,8+i*2.2,5.6,Math.PI+.3,1.9));ppl(add,'hero',-14.5,5.6,-.3,1.9);[-24,-18,20,25].forEach((x,i)=>add(tree(0,0,.75,null,0x86a06c),1,x,14.6,.5))}
 /* 5. Bologna and Rome */
 let spray=[];{const add=set();add(towers(),.4,-15,-4,.1);add(colosseum(),.42,13.5,-3,.2);[1.6,25].forEach((x,i)=>add(cypress(0,0,.7),1,x,8-i*2,.4));const lab=(t,x)=>{const m=text(t,11,2.6,{size:.86,font:CF});m.rotation.x=-Math.PI/2;m.position.y=.06;add(m,1,x,15.8,.3)};lab('Bologna',-13.5);lab('Rome',13.5);
  add(grp(g=>{mesh(new T.CylinderGeometry(3,3.2,.9,20),0xf4efe4,0,.45,0,g);mesh(new T.CylinderGeometry(2.6,2.6,.1,20),0x9cc8d3,0,.92,0,g);mesh(new T.CylinderGeometry(.35,.5,2.4,10),0xf4efe4,0,1.6,0,g);mesh(new T.CylinderGeometry(1.3,.5,.5,16),0xf4efe4,0,2.9,0,g);for(let i=0;i<8;i++)spray.push(mesh(new T.SphereGeometry(.14,6,5),0xd8eef3,0,3,0,g))}),1,9,10.6,.45);
  add(grp(g=>{mesh(new T.CapsuleGeometry(.5,1.2,6,12).rotateZ(Math.PI/2),GO,-.6,1.1,0,g);mesh(new T.BoxGeometry(.16,1.8,1.1),GO,1.1,1.3,0,g).rotation.z=.2;mesh(new T.BoxGeometry(1.8,.16,.8),GO,.2,.5,0,g);mesh(new T.BoxGeometry(1.4,.2,.6),0x5b3a2a,-.5,1.7,0,g);[-1.2,1.3].forEach(x=>mesh(new T.CylinderGeometry(.5,.5,.26,16).rotateX(Math.PI/2),INK,x,.5,0,g))}),1.25,18.6,11,.5);
  /* Bologna's covered walkway */
  add(grp(g=>{for(let i=0;i<4;i++){const q=outlined(archGeo(3.4,4.6,2.4,3.7,1.6),mat(0xe0aa78));q.position.x=i*3.4;g.add(q)}g.add(bt(b=>b.box(5.1,4.6,.4,13.8,2.6,2.6,0xcf8a5c).roof(5.1,7.2,.4,14.4,3.4,1.3)))}),1,-24,5.6,.35);
  ppl(add,'pal2',-8,10.6,.4,1.9);ppl(add,'hero',14,11,-.4,1.9);ppl(add,'pal1',4.6,11.6,-.8,1.9)}
 /* 6. a room of your own */
 let bulbs,me;{const add=set();add(lawn(40,20,0xd9b27f),1,0,0,.05);
  add(grp(g=>{g.add(bt(b=>{b.box(0,0,0,40,17,.6,0xf7efe0).box(-20,0,10,.6,17,20,0xefe2cb);
    /* bed, desk, shelf */
    b.box(12.5,.4,5.4,13,1.6,7.4,0xb98a5e).box(12.5,2,5.4,12.6,1,7,0xfffdf7).box(9.6,3,5.4,6.8,.35,7.2,0x2f7d74).box(17.6,3,5.4,2,.9,5,0xffffff).box(19.2,0,5.4,.6,5.4,7.6,0xb98a5e);
    b.box(-9,3.6,3.4,13,.4,4.6,0xb98a5e);[-15,-3].forEach(x=>[1.6,5.2].forEach(z=>b.box(x,0,z,.4,3.6,.4,0x8d6644,false)));
    b.box(12.5,10.4,1.2,10,.35,1.8,0xb98a5e);for(let i=0;i<13;i++)b.box(8.3+i*.68,10.75,1.1,.5,rnd(1.3,2.2),1.2,pick([GO,0x3d5a80,0xe0a640,0x2f7d74,0xf0b7a0]),false);
    b.box(-14,4,4.2,1.8,.35,1.3,0x3d5a80,false).box(-14,4.35,4.2,1.6,.3,1.2,0xe0a640,false).box(-4.4,4,3.6,.8,1.1,.8,0x9aa0a8,false).box(-4.4,5.1,3.6,.9,.6,.9,INK,false);
    /* the window */
    b.box(-3.6,7,.35,10,8.4,.3,0xffffff)}));mesh(new T.PlaneGeometry(9,7.4),flatc(0xcfe6ee),-3.6,11.2,.56,g);const d=duomo();d.scale.set(.1,.1,.012);d.position.set(-2.4,7.6,.8);g.add(d);g.add(bt(b=>b.box(-3.6,7.5,1.1,.2,7.4,.12,0xffffff,false).box(-3.6,11.1,1.1,9,.2,.12,0xffffff,false)));
    /* laptop: home on the screen */
    const c=document.createElement('canvas');c.width=512;c.height=320;const x=c.getContext('2d');x.fillStyle='#f3d9b0';x.fillRect(0,0,512,320);[[170,'#e9e4d6','#55524f','#8b5a3b'],[335,'#2f7d74','#1b1514','#9a6644']].forEach(([X,t,h,s])=>{const o=(a,b,r,f)=>{x.fillStyle=f;x.beginPath();x.arc(a,b,r,0,7);x.fill()};x.fillStyle=t;x.beginPath();x.roundRect(X-78,212,156,140,60);x.fill();o(X,138,66,h);o(X,152,56,s);x.fillStyle='#12152b';[-20,20].forEach(q=>{x.beginPath();x.arc(X+q,148,5,0,7);x.fill()});x.strokeStyle='#12152b';x.lineWidth=5;x.beginPath();x.arc(X,162,20,.3,2.84);x.stroke()});x.fillStyle='#c4401d';x.beginPath();x.arc(256,290,17,0,7);x.fill();
    const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const sc=mesh(new T.BoxGeometry(5.4,3.6,.16),INK,-9.4,5.9,2.4,g);sc.rotation.x=-.12;const pl=new T.Mesh(new T.PlaneGeometry(5,3.2),new T.MeshBasicMaterial({map:tx}));pl.position.z=.1;sc.add(pl);mesh(new T.BoxGeometry(5.4,.16,2.4),0xb8bcc4,-9.4,4.1,3.8,g);
    const po=text(['Ciao!'],4.6,3,{bg:'#c4401d',fg:'#fffdf7',size:.62});po.position.set(-14.8,11.6,.4);g.add(po);mesh(new T.CylinderGeometry(4.4,4.4,.1,32),0xc4401d,1.4,.1,11,g).scale.z=.7;mesh(new T.CylinderGeometry(3.5,3.5,.12,32),0xf6e6c8,1.4,.11,11,g).scale.z=.7;
    bulbs=[];for(let i=0;i<15;i++){const u=i/14;bulbs.push(mesh(new T.SphereGeometry(.26,8,6),flatc(0xf2b92c),mix(-19,19,u),16-Math.sin(u*Math.PI*3)**2*1.3,.7,g))}
    mesh(new T.CylinderGeometry(.8,.6,1.2,10),0xc8643c,18,.6,12,g);[0,1,2,3,4].forEach(i=>{const l=mesh(new T.ConeGeometry(.4,2.6,5),0x5f8468,18+Math.cos(i*1.26)*.5,2.4,12+Math.sin(i*1.26)*.5,g);l.rotation.set(Math.sin(i*1.26)*.4,0,-Math.cos(i*1.26)*.4)})}),1,0,-10,.1);
  me=ppl(add,'hero',-8.4,1.6,.12,2.7,.5);add(bt(b=>b.box(0,0,0,3.4,2.6,1.4,0x3d5a80).box(0,2.6,0,1.2,.5,.3,INK,false).box(-1,0,.72,.25,2.6,.05,0xe0a640,false).box(1,0,.72,.25,2.6,.05,0xe0a640,false)),1.1,3.5,-3,.6);
}
 /* 7. graduation */
 let conf,cd=[],grad,proud;{const add=set();add(lawn(PW*2-3,PD-3,0xcfdcc4));
  add(bt(b=>{b.box(0,0,0,38,1,10,0xeee5d2).box(0,1,-.6,36,1,8,0xeee5d2).box(0,2,-3,34,11,4,0xf6ecd8);for(let i=0;i<7;i++)b.box(-14+i*4.67,2,.9,1.3,9,1.3,0xfffaf0);b.box(0,11,-.6,36,2,6,0xfffaf0).roof(0,13,-1,37,7,4.4);for(let i=0;i<6;i++)b.win(-11.7+i*4.67,i===2||i===3?5.6:6.6,-.94,2,i===2||i===3?7:4.6,.1,0x6b4a3a)}),1,0,-10,.1);
  const u=text('Università',18,2,{size:.92,font:CF});add(grp(g=>{u.position.set(0,12,2.46);g.add(u)}),1,0,-10,.15);
  const bn=add(bunting(23,46,3,[GO,0xfffdf7,0x2f7d74,0xe0a640]),1,0,-3,.3);bn.position.y+=12.4;
  add(ground(6,22,0,.03,0,0xc4401d),1,0,6,.15);
  grad=ppl(add,'hero',0,3.4,Math.PI,3.1,.35);const lau=mesh(new T.TorusGeometry(.27,.075,6,14),0x4d7a4f,0,2.08,.02,grad);lau.rotation.x=Math.PI/2-.2;mesh(new T.BoxGeometry(.09,.9,.05),GO,.22,1.5,.3,grad);const sc=mesh(new T.CylinderGeometry(.07,.07,.6,10),0xfffdf7,0,-.72,0,grad.userData.R);sc.rotation.z=1.2;
  proud=[ppl(add,'mum',-6.4,8,2.3,2.7,.45),ppl(add,'dad',6.4,8,-2.3,2.8,.5)];ppl(add,'pal1',-11.4,3.6,2.2,2.5,.55);ppl(add,'pal2',11.4,3.6,-2.2,2.6,.6);[-23,23].forEach((x,i)=>{add(cypress(0,0,.8),1,x,-2,.2);add(tree(0,0,.8),1,x-(i?1:-1)*1,9,.4)});
  conf=new T.InstancedMesh(new T.PlaneGeometry(.55,.36),new T.MeshBasicMaterial({side:T.DoubleSide}),90);conf.frustumCulled=false;const c=new T.Color();for(let i=0;i<90;i++){cd.push([rnd(-22,22),rnd(0,1),rnd(-6,14),rnd(.05,.12),rnd(0,6)]);conf.setColorAt(i,c.set(pick([GO,0xe0a640,0x2f7d74,0x3d5a80,0xf0b7a0])))}S.add(conf)}
 /* 8. the visitor's own page */
 let sign,stamp,pals;{const add=set();pals=['pal1','hero','pal2'].map((w,i)=>ppl(add,w,-4.5+i*4.5,0,Math.PI+(1-i)*.25,3.2,.1+i*.12));
  sign=text('Your name here',30,6.4,{size:.72,fg:'#c4401d',font:CF});sign.rotation.x=-Math.PI/2;sign.position.y=.08;add(sign,1,0,8.6,.3);add(ground(32,.14,0,.05,0,INK),1,0,11.8,.3);
  const s2=text('From India to Italy, 2027',22,2.6,{size:.66,font:CF});s2.rotation.x=-Math.PI/2;s2.position.y=.08;add(s2,1,0,14,.35);
  stamp=grp(g=>{mesh(new T.RingGeometry(3.6,4,40).rotateX(-Math.PI/2),flatc(0x2f7d74),0,.14,0,g).castShadow=false;const t=text('Andiamo!',6.6,2.2,{size:.72,fg:'#2f7d74',font:CF});t.rotation.x=-Math.PI/2;t.position.y=.16;g.add(t);g.rotation.y=.3});stamp.position.set(17,Y+.1,2);stamp.visible=false;S.add(stamp)}
 /* the visitor's name, straight from the form */
 let sentAt=0;const name=n=>{n=(n||'').trim();title.userData.set(n||'Your name here');sign.userData.set(n||'Your name here')};
 document.addEventListener('book:name',e=>name(e.detail));document.addEventListener('book:sent',()=>{sentAt=performance.now()/1000});name(document.getElementById('hname')?.value);
 const pg=new T.BufferGeometry(),v=[[0,0,-2.2],[-1.7,.18,1.5],[-.16,.12,1.5],[0,-.62,1.4],[.16,.12,1.5],[1.7,.18,1.5]];pg.setAttribute('position',new T.Float32BufferAttribute([[0,1,2],[0,2,3],[0,3,4],[0,4,5]].flat().flatMap(i=>v[i]),3));pg.computeVertexNormals();const plane=mesh(pg,mat(0xffffff,{side:T.DoubleSide,emissive:0x55534e}),0,0,0,S);plane.add(new T.LineSegments(new T.EdgesGeometry(pg,1),new T.LineBasicMaterial({color:INK})));const nx=new T.Vector3(),fly=(u,o)=>o.set(Math.cos(u)*22,17+Math.sin(u*2)*2,Math.sin(u)*10+4),dm=new T.Object3D();
 const frame=(p,t,tall,asp)=>{const wide=tall?clamp((asp-.5)/.15):0,op=sm(.035,.088,p);cover.rotation.z=op*Math.PI;cover.position.y=mix(Y+.3,.2,sm(.6,1,op));face.forEach(m=>m.visible=op<.6);leftG.visible=first.visible=op>.93;
  leaves.forEach((f,i)=>f(sm(E[i],E[i]+.03,p),Y+.06-i*.011,Y-.06+i*.011));
  sets.forEach((a,i)=>a.forEach(o=>{const s=A[i]+o.d*.03,k=back((p-s)/.028)*(1-sm(E[i]-.018,E[i],p));o.w.visible=k>.004;o.w.scale.set(o.s*clamp(k*3),Math.max(.001,k)*o.s,o.s*clamp(k*3))}));
  const on=i=>p>A[i]-.01&&p<E[i]+.01,wv=Math.sin(t*5)*.25;
  if(on(0)){fam[2].userData.R.rotation.z=2.5+wv;fam[1].userData.L.rotation.z=-2.4-wv;kite.position.y=Y+18+Math.sin(t*1.3)*.6;kite.rotation.z=Math.sin(t*1.7)*.15;cow.position.x=14+Math.sin(t*.4)*.8}
  if(on(1)){boat.position.x=mix(-17,11,.5-.5*Math.cos(t*.3));boat.rotation.z=Math.sin(t*1.8)*.07}
  if(on(3)){tram.position.x=mix(-15,14,.5-.5*Math.cos(t*.3));doves.forEach((d,i)=>{d.position.y=Y+.12+Math.max(0,Math.sin(t*3+i*1.7))*.25})}
  if(on(4))spray.forEach((m,i)=>{const u=(t*.7+i/8)%1,a=i*2.4;m.position.set(Math.cos(a)*u*2.1,3.1+u*2.2-u*u*4.2,Math.sin(a)*u*2.1)});
  if(on(5)){bulbs.forEach((b,i)=>b.scale.setScalar(.85+Math.sin(t*2.6+i*1.3)*.25));me.userData.R.rotation.z=2.5+wv}
  const g=clamp((p-A[6]-.012)/.03)*(1-sm(E[6]-.02,E[6],p));conf.visible=g>.01;if(conf.visible){cd.forEach((c,i)=>{const u=(c[1]+t*c[3])%1;dm.position.set(c[0]+Math.sin(t+c[4])*1.2,mix(22,2,u),c[2]);dm.rotation.set(t*2+c[4],t*1.4,c[4]);dm.scale.setScalar(g);dm.updateMatrix();conf.setMatrixAt(i,dm.matrix)});conf.instanceMatrix.needsUpdate=true;grad.userData.R.rotation.z=2.7+wv*.6;proud[0].userData.L.rotation.z=-2.3-wv;proud[1].userData.R.rotation.z=2.3+wv}
  if(on(7))pals.forEach((q,i)=>q.userData.R.rotation.z=i===1||sentAt?2.5+Math.sin(t*5+i)*.25:.14);
  if(sentAt&&p>A[7]){const k=back((t-sentAt-.2)/.4);stamp.visible=k>.01;stamp.scale.setScalar(Math.max(.01,mix(2.2,1,clamp(k))))}else stamp.visible=false;
  const u=t*.45+p*9,sh=sm(.21,.23,p)*(1-sm(.285,.3,p));fly(u,plane.position);fly(u+.05,nx);plane.lookAt(nx);plane.rotateY(Math.PI);plane.scale.setScalar(Math.max(.001,sh*1.1));plane.visible=sh>.01;
  /* the camera sways a little, then makes room for the form on the last page */
  const o=sm(.025,.095,p),e=sm(E[6]+.01,A[7]+.03,p),r=tall?0:e*12,sw=Math.sin(p*17)*4*o*(1-e),k=tall?mix(1.5,1.95,o):1;
  return{pos:[mix(PW/2+4,sw,o)+r,mix(40,31,o)*(tall?1.35:1)+e*(tall?6:7),mix(50,55,o)*k],look:[mix(PW/2,0,o)+r,mix(tall?mix(20+wide*12,16,o):mix(17,14.2,o),tall?-4-wide*8:9,e),-2],near:140,far:tall?520:330,fov:tall?50:42,shadow:60}};
 /* scroll position to story position: a page waits while you read, then turns fully once you pass the halfway point */
 const Z=[[.032,A[0]+.047],...A.slice(1).map((a,i)=>[E[i]-.02,a+.047])];
 frame.turn=p=>{for(const[s,e]of Z)if(p>s&&p<e){const x=(p-s)/(e-s);return s+(e-s)*(x<.5?x*.08:1-(1-x)*.08)}return p};
 return frame});
