/* ---------- ep2 scenes ---------- */
const S=[];
function addScene(d,bg,build,up,light=[1.6,2.2]){const g=new THREE.Group();g.visible=false;scene.add(g);const st=build(g)||{};shadowAll(g);S.push({d,bg,g,st,up,light});}
function buildAll(){const L=window.LT;const XS=[-4.1,-1.4,1.4,4.1];
/* 0 flood at toll, jam */addScene(0,0x56657a,g=>{highway(g);for(const x of XS){g.add(RB(0.9,1.5,1.0,0.05,0xf1ece2,x,0.75,-7));}g.add(RB(11.6,0.35,2.2,0.05,0xf2c230,0,3.0,-7));
  const ts=sign(['TOL BUKIT RAJA'],600,90,'#1f6b4a','#ffffff',52,3.4,0.5);ts.position.set(0,3.0,-5.88);g.add(ts);
  const w=mesh(new THREE.PlaneGeometry(12,7),M(0x6b5a3a,{transparent:true,opacity:0.85,roughness:0.15}));w.rotation.x=-Math.PI/2;w.position.set(0,0.14,-6.5);g.add(w);
  jam(g,XS,[-3,-0.6,1.8,4.2,6.6,9]);const r=rain(500,[12,7,16]);g.add(r);return{r};},
 (t,s)=>{s.r.userData.up(t,0,0);const k=ease(t/5);cam.position.set(2.8,4.8-k*0.8,13-k*2.5);cam.lookAt(0,0.6,-3.5);},[1.2,1.0]);
/* 1 out of the car, rackets */addScene(0,0xbcd8ec,g=>{highway(g);jam(g,XS,[-4,-1.6,3.4,5.8,8.2],(x,z)=>false);jam(g,[-4.1,4.1],[0.9]);
  const bc=car(0xd8473a);bc.rotation.y=Math.PI/2;bc.position.set(-1.4,0.03,-0.9);bc.userData.hz.forEach(h=>h.visible=false);g.add(bc);
  const b=makeBro();b.position.set(-0.25,0,2.3);b.rotation.y=Math.PI;g.add(b);const f=makeBro({tee:0x2f74cc,shorts:0xb9a27a});f.position.set(0.35,0,-0.4);f.rotation.y=0;g.add(f);
  const r1=racket(b),r2=racket(f);const sh=shuttle();g.add(sh);return{b,f,r1,r2,sh};},
 (t,s)=>{const play=t>=L[1][1][0]+0.6;[s.r1,s.r2,s.sh].forEach(o=>o.visible=play);
   if(!play){[s.b,s.f].forEach(x=>{arms(x,DOWN,DOWN);setFace(x,'deadpan');bob(x,t);});s.b.rotation.y=Math.PI+Math.sin(t)*0.3;}
   else{s.b.rotation.y=Math.PI;const tt=t-(L[1][1][0]+0.6);const {n,u}=rally(tt,s.sh,{x:-0.05,y:1.15,z:1.9},{x:0.2,y:1.15,z:0.0});swing(s.b,n%2?u*1.25:9);swing(s.f,n%2?9:u*1.25);
     [s.b,s.f].forEach(x=>setFace(x,'deadpan'));}
   cam.position.set(1.5,1.6,5.6);cam.lookAt(0.05,0.95,0.9);},[1.6,2.2]);
/* 2 doubles + commentator */addScene(0,0xbcd8ec,g=>{highway(g);jam(g,XS,[-4.4,-2.2]);jam(g,[-4.1,4.1],[4,6.4]);const cc=jam(g,[-1.7],[1.0],()=>false,false)[0];
  const P=[[-0.45,2.6],[0.4,2.2],[-0.4,-0.4],[0.45,-0.8]].map(([x,z],i)=>{const b=makeBro({tee:[0x7a8752,0xf2c230,0x2f74cc,0xffffff][i],shorts:[0x34416a,0x34416a,0xb9a27a,0x222222][i]});b.position.set(x,0,z);b.rotation.y=z>1?Math.PI:0;racket(b);g.add(b);return b;});
  const un=makeBro({tee:0xf1f1f1,hair:0x9a9a9a});un.position.set(-1.7,0.62,1.0);un.rotation.y=0.9;const mic=CYL(0.02,0.02,0.12,0x222222,0.55,0.02,0.1,8);un.userData.piv.armR.add(mic);g.add(un);
  const sh=shuttle();g.add(sh);return{P,un,sh};},
 (t,s)=>{const {n,u}=rally(t,s.sh,{x:0.4,y:1.15,z:1.8},{x:-0.4,y:1.15,z:0.0},1.1,1.3);const a=n%2;s.P.forEach((b,i)=>{const mine=(i===1&&!a)||(i===2&&a);swing(b,mine?u*1.1:9);setFace(b,'deadpan');});
   const un=s.un;arms(un,DOWN-1.2-Math.sin(t*7)*0.4,DOWN-1.2);un.userData.piv.head.rotation.z=Math.sin(t*5)*0.1;setFace(un,'shocked');
   cam.position.set(1.7,2.0,7.0);cam.lookAt(-0.3,0.9,0.9);},[1.6,2.2]);
/* 3 stadium */addScene(0,0xbcd8ec,g=>{highway(g);const cars=jam(g,XS,[-3.5,-1.2,3.6,6],()=>false);
  const fans=[];cars.forEach((c,i)=>{if(Math.abs(c.position.x)<2&&c.position.z>-2&&c.position.z<5)return;const b=makeBro({tee:CARC[i%CARC.length]});b.scale.setScalar(0.72);b.position.set(c.position.x,0,c.position.z);sit(b,0.75-0.4);b.rotation.y=c.position.z<0?0:Math.PI;g.add(b);fans.push(b);});
  const lor=new THREE.Group();lor.add(RB(3.2,1.8,1.4,0.06,0xe8e8e8,0,1.4,0));lor.add(RB(1.2,1.2,1.4,0.08,0x1f6b4a,-2.2,1.0,0));[-2.2,-0.8,0.8].forEach(x=>[-0.7,0.7].forEach(zz=>{const w=CYL(0.3,0.3,0.2,0x1a1a1a,x,0.3,zz);w.rotation.x=Math.PI/2;lor.add(w);}));
  const sb=liveTex(640,300,(c,x)=>{c.fillStyle='#111';c.fillRect(0,0,640,300);c.fillStyle='#ffd23f';c.font='800 44px MX';c.textAlign='center';c.fillText('BRO   vs   KAWAN',320,80);c.font='800 130px MX';c.fillStyle='#ff4a4a';c.fillText(Math.min(21,18+Math.floor(x*4))+' : 19',320,230);});
  const scr=mesh(new THREE.PlaneGeometry(2.9,1.36),new THREE.MeshBasicMaterial({map:sb.t}));scr.position.set(0,1.45,0.71);lor.add(scr);lor.position.set(0.4,0,-5.6);lor.rotation.y=0;g.add(lor);
  const b=makeBro();b.position.set(-0.8,0,1.4);b.rotation.y=Math.PI/2;racket(b);g.add(b);const f=makeBro({tee:0x2f74cc,shorts:0xb9a27a});f.position.set(1.4,0,1.4);f.rotation.y=-Math.PI/2;racket(f);g.add(f);const sh=shuttle();g.add(sh);
  return{fans,sb,b,f,sh};},
 (t,s)=>{s.sb.draw(clamp01(t/4));const {n,u}=rally(t,s.sh,{x:-0.3,y:1.15,z:1.4},{x:0.9,y:1.15,z:1.4},1.0,1.5);swing(s.b,n%2?u:9);swing(s.f,n%2?9:u);
   s.fans.forEach((b,i)=>{const w=Math.sin(t*4-b.position.x*0.9-b.position.z*0.2);const up=w>0.4;arms(b,up?-0.4:DOWN-0.6,up?-0.4:DOWN-0.6);b.position.y=0.35+(up?0.06:0);setFace(b,up?'shocked':'deadpan');});
   cam.position.set(0.5,4.4,10.5);cam.lookAt(0.2,0.8,-0.8);},[1.6,2.2]);
/* 4 pasar malam */addScene(0,0xf2a86b,g=>{highway(g);jam(g,[-4.1,-1.4],[-8,-5.6,-3.2,-0.8,1.6,4,6.4]);
  [['SATAY',0xd23b31],['APAM BALIK',0xf2c230],['AIS KACANG',0x2f74cc],['AIR TEBU',0x5f8f7a]].forEach(([l,c],i)=>stall(g,3.4,1.5-i*2.6,c,l));
  const grill=RB(1.0,0.12,0.4,0.03,M(0x2b2b2b),3.4,0.9,1.4);g.add(grill);g.add(RB(0.9,0.03,0.3,0.01,M(0xff7a1a,{emissive:0xff5a00,emissiveIntensity:1.2}),3.4,0.97,1.4));
  const smoke=[];for(let i=0;i<10;i++){const sm=SPH(0.12,M(0xdddddd,{transparent:true,opacity:0.5,unique:true}),3.4,1.0,1.4);g.add(sm);smoke.push([sm,rnd()]);}
  const walk=[0,1,2,3,4].map(i=>{const b=makeBro({tee:CARC[(i+3)%CARC.length]});b.position.set(1.6+(i%2)*0.6,0,2-i*1.8);b.rotation.y=i%2?0:Math.PI;g.add(b);return b;});
  const sb=makeBro({tee:0xffffff});sb.position.set(3.4,0,0.75);sb.rotation.y=0;g.add(sb);return{smoke,walk,sb};},
 (t,s)=>{s.smoke.forEach(([m,o],i)=>{const k=(t*0.5+o)%1;m.position.set(3.4+Math.sin(k*5+o*9)*0.2,1.0+k*1.6,1.4);m.scale.setScalar(0.6+k*1.6);m.material.opacity=0.55*(1-k);});
   s.walk.forEach((b,i)=>{b.position.z+=0;const d=i%2?1:-1;b.position.z=(2-i*1.8)+d*t*0.35;b.position.y=Math.abs(Math.sin(t*6+i))*0.03;arms(b,DOWN,DOWN);b.userData.piv.legL.rotation.x=Math.sin(t*6+i)*0.3;b.userData.piv.legR.rotation.x=-Math.sin(t*6+i)*0.3;setFace(b,'deadpan');});
   arms(s.sb,DOWN-0.3,DOWN-0.9+Math.sin(t*8)*0.3);setFace(s.sb,'deadpan');
   const k=ease(t/7);cam.position.set(0.2,2.1,9.0-k*1.0);cam.lookAt(2.7,1.2,-1.2);},[1.4,1.6]);
/* 5 national coach */addScene(0,0xbcd8ec,g=>{highway(g);jam(g,XS,[-4.6,-2.2,4.2,6.6]);const b=makeBro();b.position.set(-0.4,0,1.0);b.rotation.y=0.6;racket(b);g.add(b);
  const m=moto();g.add(m);const co=makeBro({tee:0x1f3f8a,shorts:0x1f3f8a});cap(co,0x1f3f8a);m.add(co);co.rotation.y=Math.PI/2;co.position.set(-0.1,0,0);sit(co,0.62-0.55);co.userData.piv.legL.rotation.x=co.userData.piv.legR.rotation.x=-1.2;
  const jer=RB(0.34,0.36,0.04,0.03,0xf2c230,0.62,-0.02,0.05);jer.add(sign(['BRO'],140,60,'#f2c230','#1d1f14',40,0.26,0.11).translateZ(0.03));co.userData.piv.armL.add(jer);
  const cb=RB(0.2,0.26,0.02,0.01,0x9a643a,0.55,-0.02,0.1);co.userData.piv.armR.add(cb);return{b,m,co,jer};},
 (t,s)=>{const arr=ease(clamp01(t/1.6));s.m.position.set(4.5-arr*3.85,0.03,1.0);s.m.rotation.y=Math.PI;s.m.position.y=0.03+Math.sin(t*20)*0.005*(1-arr);
   const give=t>=L[5][0][0]+1.2;arms(s.co,give?0.1:DOWN-0.9,DOWN-0.5);s.co.userData.piv.head.rotation.y=-0.4;setFace(s.co,'deadpan');s.jer.visible=t>0.9;
   const bl=t>=L[5][1][0]-0.2;arms(s.b,DOWN,DOWN-0.3);setFace(s.b,bl?'sigh':'confused');bob(s.b,t);
   cam.position.set(0.3,1.5,6.4);cam.lookAt(0.15,0.95,0.8);},[1.6,2.2]);
/* 6 kampung on highway */addScene(0,0xbfe0f4,g=>{highway(g);jam(g,[4.1],[-6,-3.6,3.6]);kHouse(g,-4.1,-4.2,0xc79a6a);kHouse(g,1.4,-6.5,0xd9b48a);kHouse(g,4.2,-0.5,0xb88a5a);
  g.add(RB(2.6,1.4,1.2,0.05,0xf1ece2,4.0,0.7,-9.5));const sk=sign(['SK LEBUHRAYA'],400,90,'#1f6b4a','#ffffff',46,2.2,0.5);sk.position.set(4.0,1.7,-8.88);g.add(sk);
  g.add(RB(3.0,0.1,2.4,0.04,0xffffff,-1.4,2.2,1.4));[[-1.4,-1.1],[1.4,-1.1],[-1.4,1.1],[1.4,1.1]].forEach(([a,c])=>g.add(CYL(0.035,0.035,2.2,0xd9c08a,-1.4+a,1.1,1.4+c,6)));
  g.add(RB(1.6,0.6,0.5,0.06,0xe8b84a,-1.4,0.3,0.6));const cp=[[-1.75,0xf6c1d6],[-1.05,0x7a8752]].map(([x,c])=>{const b=makeBro({tee:c});b.position.set(x,0,0.7);sit(b,0.62-0.55);g.add(b);return b;});
  const flags=[];const fc=[0xd23b31,0xf2c230,0x2f74cc,0x5f8f7a];for(let i=0;i<10;i++){const f=mesh(new THREE.ConeGeometry(0.07,0.16,3),fc[i%4],-2.8+i*0.31,2.05,2.5);f.rotation.x=Math.PI;g.add(f);flags.push(f);}
  const guests=[0,1,2].map(i=>{const b=makeBro({tee:CARC[i+1]});b.position.set([-3.4,-3.0,0.5][i],0,[1.0,2.0,1.6][i]);b.rotation.y=[1.2,1.6,-1.3][i];g.add(b);return b;});return{cp,flags,guests};},
 (t,s)=>{s.cp.forEach((b,i)=>{arms(b,DOWN-0.2,DOWN-0.2);setFace(b,'deadpan');bob(b,t+i);});s.guests.forEach((b,i)=>{arms(b,DOWN-0.5-Math.max(0,Math.sin(t*6+i))*0.6,DOWN-0.5);setFace(b,'deadpan');});
   s.flags.forEach((f,i)=>f.rotation.z=Math.sin(t*3+i)*0.15);const k=ease(t/6);cam.position.set(0.9-k*0.5,2.0,8.4-k*0.8);cam.lookAt(-1.3,1.1,1.0);},[1.6,2.2]);
/* 7 Thailand border */addScene(0,0xbfe0f4,g=>{highway(g,90);const cars=jam(g,XS,[-6,-3.6,-1.2,1.2,3.6,6,8.4,10.8]);
  [-5.4,5.4].forEach(x=>g.add(RB(0.6,4,0.6,0.06,0xf1ece2,x,2,-9)));g.add(RB(11.4,1.0,0.5,0.06,0x1f3f8a,0,4.2,-9));const ws=sign(['WELCOME TO THAILAND'],700,100,'#1f3f8a','#ffffff',54,10,1.4);ws.position.set(0,4.2,-8.74);g.add(ws);
  const sl=[makeBro(),makeBro({tee:0x2f74cc,shorts:0xb9a27a})];sl.forEach((b,i)=>{b.rotation.z=Math.PI/2;b.rotation.y=0.2;b.position.set(-1.4+i*0.3,0.86,1.2+i*0.0);setFace(b,'sleep');g.add(b);});sl[1].position.set(1.4,0.86,1.2);
  return{sl};},
 (t,s)=>{s.sl.forEach((b,i)=>{b.userData.piv.head.position.y=1.16+Math.sin(t*1.5+i)*0.01;arms(b,DOWN,DOWN);});const k=ease(t/5.4);cam.position.set(0.6,4.4,14.5-k*1.5);cam.lookAt(0,2.2,-4);},[1.6,2.2]);
/* 8 Olympic gold on car roofs */addScene(0,0x9cc8ee,g=>{highway(g);const pc=[];[[-1.6,0x2f74cc],[0,0xd8473a],[1.6,0xeeeeee]].forEach(([x,c])=>{const k=car(c);k.rotation.y=0;k.position.set(x,0.03,0);k.userData.hz.forEach(h=>h.visible=false);g.add(k);pc.push(k);});
  const H=[0.3,0.5,0.2];const lab=['2','1','3'];[-1.6,0,1.6].forEach((x,i)=>{g.add(RB(0.6,H[i],0.5,0.04,[0xc9c9c9,0xe8c547,0xc98a45][i],x,0.73+H[i]/2,0));const sg=sign([lab[i]],80,80,'#00000000','#1d1f14',60,0.3,0.3);sg.position.set(x,0.73+H[i]/2,0.26);g.add(sg);});
  const W=[makeBro({tee:0x2f74cc,shorts:0xb9a27a}),makeBro(),makeBro({tee:0xffffff,shorts:0x222222})];W.forEach((b,i)=>{b.position.set([-1.6,0,1.6][i],0.73+H[i],0);g.add(b);});
  const med=CYL(0.07,0.07,0.015,M(0xffd23f,{metalness:0.7,roughness:0.3}),0,0.75,0.2,20);med.rotation.x=Math.PI/2;W[1].add(med);W[1].add(RB(0.03,0.25,0.01,0.005,0xd23b31,-0.06,0.9,0.18).rotateZ(0.3));W[1].add(RB(0.03,0.25,0.01,0.005,0xd23b31,0.06,0.9,0.18).rotateZ(-0.3));
  const gb=sign(['GOLD'],400,160,'#e8c547','#1d1f14',110,2.4,0.95);gb.position.set(0,2.45,-2.5);g.add(gb);
  const my=car(0x2f74cc);my.rotation.y=Math.PI/2;my.position.set(-4.1,0.03,-3);g.add(my);const lor=new THREE.Group();lor.add(RB(3.0,1.6,1.3,0.06,0xe8e8e8,0,1.3,0));lor.add(RB(1.1,1.1,1.3,0.08,0x1f6b4a,-2.0,0.9,0));lor.position.set(3.8,0,-3.6);lor.rotation.y=Math.PI/2;g.add(lor);
  const conf=[];const cc=[0xd23b31,0xf2c230,0x2f74cc,0x5f8f7a,0xffffff];for(let i=0;i<40;i++){const c=mesh(new THREE.PlaneGeometry(0.06,0.1),M(cc[i%5],{side:THREE.DoubleSide}));g.add(c);conf.push([c,rnd(),rnd(),rnd()]);}return{W,conf};},
 (t,s)=>{s.W.forEach((b,i)=>{arms(b,i===1?-0.5+Math.sin(t*6)*0.1:DOWN-0.4,i===1?-0.5-Math.sin(t*6)*0.1:DOWN-0.4);setFace(b,i===1?'deadpan':'sigh');bob(b,t+i);});
   s.conf.forEach(([c,a,b,o],i)=>{const k=(t*0.35+o)%1;c.position.set((a-0.5)*5,3.6-k*3.6,(b-0.5)*2.5);c.rotation.set(t*4+i,t*3,i);});
   const k=ease(t/6);cam.position.set(0.3,1.9,5.6-k*0.6);cam.lookAt(0,1.45,0);},[1.6,2.2]);
/* 9 jam around the Earth / behind himself */addScene(0,0x05070f,g=>{stars(g);const E=new THREE.Group();g.add(E);E.add(SPH(2.2,M(0x2f6fb8,{roughness:0.6}),0,0,0));
  for(let i=0;i<10;i++){const u=rnd()*2-1,a=rnd()*Math.PI*2,s=Math.sqrt(1-u*u);const l=SPH(0.7+rnd()*0.4,0x5f9f4a,Math.cos(a)*s*1.75,u*1.75,Math.sin(a)*s*1.75,[1,0.35,1]);l.lookAt(0,0,0);l.rotateX(Math.PI/2);E.add(l);}
  const ring=new THREE.InstancedMesh(new THREE.BoxGeometry(0.08,0.05,0.04),M(0xffffff),220);const m4=new THREE.Matrix4();const col=new THREE.Color();
  for(let i=0;i<220;i++){const a=i/220*Math.PI*2;m4.makeRotationY(-a);m4.setPosition(Math.cos(a)*2.24,0,Math.sin(a)*2.24);ring.setMatrixAt(i,m4);ring.setColorAt(i,col.setHex(CARC[i%CARC.length]));}E.add(ring);
  const C=new THREE.Group();C.position.set(40,0,0);g.add(C);C.add(RB(3,0.05,8,0.02,0x5d6168,0,0,0));const cs=[0,1].map(i=>{const k=car(0xd8473a);k.rotation.y=Math.PI/2;k.position.set(0,0.03,-0.75+i*1.5);k.userData.hz.forEach(h=>h.visible=false);C.add(k);
    const b=makeBro();b.position.set(0,0.12,-0.75+i*1.5);b.scale.setScalar(0.9);b.rotation.y=i?Math.PI:0;k.parent.add(b);return b;});
  return{E,C,cs};},
 (t,s)=>{const cut=t>=L[9][1][0]-0.2;if(!cut){s.E.rotation.y=t*0.25;s.E.rotation.x=0.35;cam.position.set(0,1.6,14.5);cam.lookAt(0,0,0);}
   else{s.cs.forEach((b,i)=>{setFace(b,i?'deadpan':'confused');arms(b,DOWN,DOWN);b.userData.piv.head.rotation.y=Math.sin(t*1.5+i)*0.15;});cam.position.set(40+5.0,2.5,0.3);cam.lookAt(40,0.85,0);}},[1.2,1.6]);
/* 10 moon badminton */addScene(0,0x05070f,g=>{stars(g);g.add(ground(0x9a9a9a,60));for(let i=0;i<14;i++){const c=mesh(new THREE.TorusGeometry(0.4+rnd()*0.6,0.08,6,18),0x7f7f7f,(rnd()-0.5)*16,0.02,-2-rnd()*10);c.rotation.x=Math.PI/2;c.scale.z=0.4;g.add(c);}
  g.add(SPH(1.4,M(0x2f6fb8),-4,7,-16));g.add(SPH(0.6,0x5f9f4a,-4.3,7.4,-14.9,[1,0.4,0.6]));
  for(let i=0;i<8;i++){const k=car(CARC[i%CARC.length]);k.rotation.y=Math.PI/2+0.3;k.position.set(3.5+i*0.4,0.03,-1-i*1.6);k.userData.hz.forEach(h=>h.visible=false);g.add(k);}
  const b=makeBro();b.position.set(-0.2,0,2.2);b.rotation.y=Math.PI;racket(b);g.add(b);const f=makeBro({tee:0x2f74cc,shorts:0xb9a27a});f.position.set(0.35,0,-0.5);f.rotation.y=0;racket(f);g.add(f);
  const sh=shuttle();g.add(sh);return{b,f,sh};},
 (t,s)=>{const hit=0.9;const j=Math.max(0,Math.sin(clamp01(t/2.6)*Math.PI))*0.6;s.b.position.y=j;swing(s.b,t>hit?(t-hit)*0.6:9);
   const up=Math.max(0,t-hit);s.sh.position.set(-0.1+up*0.05,1.2+j+up*0.55,1.8-up*0.1);s.sh.rotation.z=up*0.6;s.f.userData.piv.head.rotation.x=-Math.min(0.7,up*0.3);arms(s.f,DOWN,DOWN-0.3);setFace(s.f,'confused');setFace(s.b,'deadpan');
   cam.position.set(1.6,1.5+Math.min(1.0,up*0.2),6.0);cam.lookAt(0.05,1.0+Math.min(1.8,up*0.4),0.8);},[1.0,2.4]);
/* 11 road reopens, rain again */addScene(0,0xbcd8ec,g=>{highway(g);for(const x of XS)g.add(RB(0.9,1.5,1.0,0.05,0xf1ece2,x,0.75,-4));g.add(RB(11.6,0.35,2.2,0.05,0xf2c230,0,3.0,-4));
  const ts=sign(['TOL BUKIT RAJA'],600,90,'#1f6b4a','#ffffff',52,3.4,0.5);ts.position.set(0,3.0,-2.88);g.add(ts);
  const of=makeBro({tee:0x1f3f8a,shorts:0x1f3f8a});cap(of);of.position.set(-0.4,0,-2.6);of.rotation.y=0.5;g.add(of);
  const bc=car(0xd8473a);bc.rotation.y=Math.PI/2;bc.userData.hz.forEach(h=>h.visible=false);g.add(bc);jam(g,XS,[3,5.4,7.8],()=>false);
  const b=makeBro();b.position.set(0.8,0,0.5);b.rotation.y=0.3;const rk=racket(b);g.add(b);
  const r=rain(500,[12,7,14]);g.add(r);const w=water(g,0.0,0x6b5a3a);return{of,bc,b,rk,r,w};},
 (t,s)=>{const l0=L[11][0][0],l1=L[11][1][0],l2=L[11][2][0];const go=ease(clamp01((t-l0-0.6)/1.5));s.bc.position.set(-1.4,0.03,1.0-go*3.0);
   arms(s.of,DOWN,t<l1?DOWN-1.5-Math.sin(t*6)*0.4:DOWN);setFace(s.of,'deadpan');
   const wet=t>=l1;s.r.visible=wet;if(wet)s.r.userData.up(t,0,0);renderer.setClearColor(wet?0x56657a:0xbcd8ec);hemi.intensity=wet?1.0:1.6;sun.intensity=wet?0.8:2.2;
   s.w.position.y=wet?Math.min(0.16,(t-l1)*0.08):-1;
   const out=t>=l2-0.3;s.b.visible=out;s.b.position.set(-0.6,0,-1.6+0.9);arms(s.b,DOWN,-0.4);setFace(s.b,'sigh');
   cam.position.set(2.0,1.8,4.6);cam.lookAt(-0.6,0.9,-1.6);document.getElementById('end').style.display=t>=window.ENDT?'flex':'none';},[1.6,2.2]);
}
