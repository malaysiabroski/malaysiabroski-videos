/* ---------- v4 extra props ---------- */
function floaties(b){const fs=[];[['armL',-1],['armR',1]].forEach(([p,s])=>{const f=mesh(new THREE.TorusGeometry(0.075,0.042,10,20),M(0xff8a1a,{roughness:0.35}),0.3*s,-0.02,0);f.rotation.y=Math.PI/2;b.userData.piv[p].add(f);fs.push(f);});return fs;}
function gear(b){[b.userData.piv.legL,b.userData.piv.legR].forEach(p=>p.add(RB(0.15,0.22,0.27,0.05,0xf2c230,0,-0.43,0.03)));
  const h=b.userData.piv.head;const mask=RB(0.36,0.09,0.06,0.03,M(0x2a6fb0,{transparent:true,opacity:0.75}),0,0.34,0.27);h.add(mask);
  const tube=CYL(0.016,0.016,0.36,0x2a6fb0,0.27,0.45,0.12,10);h.add(tube);h.add(SPH(0.03,0xff8a1a,0.27,0.64,0.12));
  const pd=new THREE.Group();pd.add(CYL(0.02,0.02,1.3,0x9a643a,0,0,0,8));pd.add(RB(0.16,0.32,0.03,0.02,0x9a643a,0,0.75,0));pd.position.set(0.54,0.1,0.06);b.userData.piv.armR.add(pd);b.userData.paddle=pd;return pd;}
function labcoat(b){b.add(RB(0.64,0.38,0.37,0.08,0xffffff,0,0.56,0));const h=b.userData.piv.head;[-1,1].forEach(s=>h.add(RB(0.085,0.065,0.015,0.01,0x222222,0.1*s,0.34,0.285)));h.add(RB(0.06,0.012,0.015,0.004,0x222222,0,0.35,0.285));
  const cb=RB(0.22,0.28,0.02,0.01,0x9a643a,0.5,-0.05,0.12);cb.add(RB(0.18,0.2,0.01,0.005,0xffffff,0,-0.02,0.012));b.userData.piv.armR.add(cb);return cb;}
function alien(){const g=new THREE.Group();const c=M(0x7cd36b);g.add(CAP(0.16,0.3,c,0,0.42,0));const hd=new THREE.Group();hd.position.y=0.86;g.add(hd);
  hd.add(SPH(0.27,c,0,0,0,[1,1.15,0.95]));const ink=M(0x111111,{roughness:0.15});[-1,1].forEach(s=>{const e=SPH(0.08,ink,0.1*s,0.02,0.22,[0.8,1.35,0.45]);e.rotation.z=0.5*s;hd.add(e);});
  hd.add(CYL(0.01,0.01,0.2,0x5aa84c,0,0.38,0,6));hd.add(SPH(0.035,0xffd23f,0,0.49,0));
  const arms=[];[-1,1].forEach(s=>{const p=new THREE.Group();p.position.set(0.17*s,0.62,0);const a=CAP(0.035,0.28,c,0,-0.17,0);p.add(a);p.rotation.z=0.3*s;g.add(p);arms.push(p);});
  [-1,1].forEach(s=>g.add(CAP(0.04,0.14,c,0.07*s,0.1,0)));
  const tears=[0,1,2,3].map(i=>{const t=SPH(0.025,M(0x7cc4ef,{roughness:0.2}),0.1*(i%2?1:-1),0,0.25,[0.8,1.3,0.8]);t.visible=false;hd.add(t);return t;});
  g.userData={hd,arms,tears};return g;}
function ufo(){const g=new THREE.Group();g.add(SPH(0.9,M(0xb8c0cc,{metalness:0.6,roughness:0.3}),0,0,0,[1,0.22,1]));g.add(SPH(0.4,M(0x9fe6ff,{transparent:true,opacity:0.6,roughness:0.05}),0,0.15,0,[1,0.8,1]));
  const lm=M(0xffd23f,{emissive:0xffc400,emissiveIntensity:1.5});for(let i=0;i<10;i++){const a=i/10*Math.PI*2;g.add(SPH(0.05,lm,Math.cos(a)*0.78,-0.02,Math.sin(a)*0.78));}
  const beam=mesh(new THREE.CylinderGeometry(0.3,1.0,3,24,1,true),M(0xfff3a0,{transparent:true,opacity:0.25,emissive:0xfff3a0,emissiveIntensity:0.6,side:THREE.DoubleSide}),0,-1.5,0);g.add(beam);g.userData.beam=beam;return g;}
function sit(b,y){b.userData.piv.legL.rotation.x=b.userData.piv.legR.rotation.x=-Math.PI/2;b.position.y=y;}
function liveTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return{t,g:c.getContext('2d'),draw:(x)=>{draw(c.getContext('2d'),x);t.needsUpdate=true;}};}
function water(g,y,c=0x4a8fc8){const w=mesh(new THREE.PlaneGeometry(40,40,1,1),M(c,{transparent:true,opacity:0.7,roughness:0.1}));w.rotation.x=-Math.PI/2;w.position.y=y;g.add(w);return w;}
const crashEl=document.getElementById('crash'),errEl=document.getElementById('err'),canvasEl=document.getElementById('c');
function resetFx(){crashEl.style.display='none';errEl.style.display='none';canvasEl.style.filter='none';canvasEl.style.transform='none';}

/* ---------- v4 scenes ---------- */
const S=[];
function addScene(d,bg,build,up,light=[1.6,2.2]){const g=new THREE.Group();g.visible=false;scene.add(g);const st=build(g)||{};shadowAll(g);S.push({d,bg,g,st,up,light});}
function buildAll(){const L=window.LT;
/* 0 storm -> dry */addScene(0,0x56657a,g=>{road(g);shophouses(g);const r=rain();g.add(r);
  for(let i=0;i<12;i++){const c=SPH(1.4+rnd(),0x6a788c,(rnd()-0.5)*16,6+rnd()*2,-4-rnd()*10,[1.6,0.55,1]);g.add(c);}
  const leaf=SPH(0.08,0x6b8f3a,0,0.04,0,[1.4,0.25,1]);g.add(leaf);return{r,leaf};},
 (t,s)=>{s.r.userData.up(t,0,-3);const cut=t>=L[0][1][0]-0.25;
   if(!cut){cam.position.set(0,1.2,7);cam.lookAt(0,3.6-t*0.3,-6);}else{cam.position.set(0.5,0.35,3.2);cam.lookAt(0,0.2,0);}
   s.leaf.position.set(-1.5+(t-L[0][1][0]+0.25)*0.9,0.05,0.6);s.leaf.rotation.y=t*3;s.leaf.visible=cut;
   const f=(t>0.7&&t<0.8)||(t>1.85&&t<1.93);renderer.setClearColor(f?0xffffff:0x56657a);hemi.intensity=f?3.5:1.1;},[1.1,0.9]);
/* 1 Bro in full gear */addScene(0,0x56657a,g=>{road(g);shophouses(g);const r=rain(380,[6,6,8]);g.add(r);const b=makeBro({tee:0xf2c230});g.add(b);gear(b);const fl=floaties(b);return{r,b};},
 (t,s)=>{s.r.userData.up(t+5,0,0);const b=s.b;arms(b,DOWN-0.35,DOWN-0.55);s.b.userData.paddle.rotation.z=DOWN-0.55;bob(b,t);setFace(b,'deadpan');
   const close=t>=L[1][1][0]-0.15;b.userData.piv.head.rotation.y=close?0:Math.sin(t*1.2)*0.15;
   if(!close){const k=ease(t/3.5);cam.position.set(1.2,1.35,4.8-k*0.5);cam.lookAt(0,0.95,0);}else{cam.position.set(-1.7,1.35,2.9);cam.lookAt(-0.25,1.0,0);}},[1.2,1.2]);
/* 2 breaststroke on road */addScene(0,0xbcd8ec,g=>{road(g);shophouses(g);const b=makeBro({tee:0xf2c230});g.add(b);gear(b);b.userData.paddle.visible=false;floaties(b);b.rotation.x=Math.PI/2;b.position.set(-0.5,0.2,-2);
  const c1=car(0xd8473a);c1.rotation.y=-Math.PI/2;g.add(c1);const c2=car(0xeeeeee);c2.rotation.y=-Math.PI/2;g.add(c2);return{b,c1,c2};},
 (t,s)=>{const b=s.b;const ph=t*2.4;const sw=Math.sin(ph);arms(b,0.6+sw*0.9,0.6+sw*0.9);b.userData.piv.legL.rotation.z=-Math.max(0,-sw)*0.6;b.userData.piv.legR.rotation.z=Math.max(0,-sw)*0.6;
   b.userData.piv.head.rotation.x=-0.7;setFace(b,'deadpan');b.position.z=-2+t*0.25+Math.max(0,sw)*0.05;
   const bz=b.position.z;const z1=9-(t-0.2)*4.5,z2=9-(t-2.0)*4.5;s.c1.position.set(-0.5+1.9*Math.exp(-(((z1-bz)/1.8)**2)),0.03,z1);s.c2.position.set(-0.5+1.9*Math.exp(-(((z2-bz)/1.8)**2)),0.03,z2);s.c1.rotation.y=-Math.PI/2+0.4*Math.sin(clamp01((9-z1-(9-bz)+3)/6)*Math.PI*2)*-1;s.c2.rotation.y=-Math.PI/2;
   cam.position.set(-3.4,2.8,1.2);cam.lookAt(-0.4,0.2,-1.3);},[1.6,2.2]);
/* 3 drains working, scientists */addScene(0,0xbfe0f4,g=>{g.add(ground(0xb9c7a6));g.add(RB(6,0.06,3,0.02,0x5d6168,0,0,-1.6));g.add(RB(6,0.22,0.3,0.05,0xd8d4c8,0,0.1,0));
  g.add(RB(6,0.03,0.25,0.01,0x8d8d86,0,0.02,-0.3));const grate=RB(0.6,0.04,0.3,0.02,0x2b2b2b,0,0.035,-0.3);g.add(grate);for(let i=0;i<5;i++)g.add(RB(0.03,0.045,0.28,0.01,0x111111,-0.2+i*0.1,0.04,-0.3));
  const stream=RB(2.4,0.02,0.1,0.005,M(0x6fb6e8,{roughness:0.1}),-1.5,0.045,-0.3);g.add(stream);
  const drops=[];for(let i=0;i<14;i++){const d=SPH(0.03,M(0x7cc4ef,{roughness:0.1}),0,0.06,-0.3);g.add(d);drops.push([d,rnd()]);}
  const sc=[-0.9,0,0.9].map((x,i)=>{const b=makeBro({tee:0xffffff,shorts:0x6b7280});labcoat(b);b.position.set(x,0.2,0.55);b.rotation.y=Math.PI+0.0;g.add(b);return b;});
  const r=rain(200,[6,5,4]);g.add(r);return{drops,sc,r};},
 (t,s)=>{s.r.userData.up(t,0,0);s.drops.forEach(([d,o])=>{const k=(t*0.6+o)%1;d.position.set(-2.4+k*2.4,0.06,-0.3);d.visible=k<0.97;});
   s.sc.forEach((b,i)=>{arms(b,DOWN,DOWN-0.6+Math.sin(t*30+i)*0.03);b.userData.piv.head.rotation.x=0.45;setFace(b,'shocked');b.rotation.x=0;b.position.y=0.2;});
   const f=s.sc[2];const k=ease(clamp01((t-(L[3][1][1]-0.6))/0.35));f.rotation.x=-k*Math.PI/2;f.position.z=0.55+k*0.0;f.position.y=0.2+k*0.1;
   cam.position.set(0.3,1.6,-4.6);cam.lookAt(0,0.95,0.4);},[1.7,2.1]);
/* 4 sampan index crash */addScene(0,0x1b2233,g=>{g.add(ground(0x2b3242));
  const lt=liveTex(1024,560,(c,x)=>{c.fillStyle='#0d1424';c.fillRect(0,0,1024,560);c.fillStyle='#ffd23f';c.font='800 54px MX';c.textAlign='left';c.fillText('SAMPAN INDEX',40,80);
    c.strokeStyle='#2a3550';c.lineWidth=2;for(let i=0;i<6;i++){c.beginPath();c.moveTo(40,140+i*70);c.lineTo(984,140+i*70);c.stroke();}
    c.strokeStyle='#ff4a4a';c.lineWidth=10;c.beginPath();const n=40;for(let i=0;i<=n*x;i++){const u=i/n;const y=170+u*u*300+Math.sin(i*1.7)*14;i?c.lineTo(40+u*944,y):c.moveTo(40,y);}c.stroke();
    c.fillStyle='#ff4a4a';c.font='800 96px MX';c.textAlign='right';c.fillText('-'+(x*99.9).toFixed(1)+'%',984,90);});
  const scr=mesh(new THREE.PlaneGeometry(3.6,1.97),new THREE.MeshBasicMaterial({map:lt.t}));scr.position.set(0,1.72,-1.5);g.add(scr);g.add(RB(3.8,2.15,0.1,0.04,0x111111,0,1.72,-1.58));
  const tr=[-0.9,0,0.9].map(x=>{const b=makeBro({tee:0x3a3f4a,shorts:0x3a3f4a});b.add(RB(0.06,0.3,0.02,0.01,0xd23b31,0,0.92,0.18));b.position.set(x,0,0.6);b.rotation.y=0;g.add(b);return b;});
  const pap=[];for(let i=0;i<12;i++){const p=RB(0.16,0.005,0.22,0.002,0xffffff,0,0,0);g.add(p);pap.push([p,rnd(),rnd()]);}
  return{lt,tr,pap};},
 (t,s)=>{s.lt.draw(ease(clamp01(t/2.4)));s.tr.forEach((b,i)=>{const ph=Math.sin(t*9+i*1.3);arms(b,DOWN-1.6-ph*0.4,DOWN-1.6+ph*0.4);setFace(b,'shocked');b.userData.piv.head.rotation.x=-0.2;b.position.y=Math.abs(ph)*0.05;});
   s.pap.forEach(([p,a,c],i)=>{const k=(t*0.5+a)%1;p.position.set((a-0.5)*3,0.3+k*2.5,0.6+(c-0.5));p.rotation.set(t*3+i,t*2,i);});
   cam.position.set(0.3,1.95,6.8);cam.lookAt(0,1.85,-0.5);},[1.2,1.2]);
/* 5 almari */addScene(0,0x35466e,g=>{g.add(ground(0x9a7a5a));g.add(RB(8,4,0.1,0.02,0xe9dcc4,0,2,-1.4));
  g.add(RB(1.3,2.1,0.7,0.04,0x8a5a34,-0.4,1.05,-0.95));g.add(RB(0.02,1.9,0.02,0.01,0x5a3a20,-0.4,1.05,-0.6));
  const dad=makeBro();dad.position.set(-0.55,0,-0.8);sit(dad,2.1-0.53);g.add(dad);const bi=new THREE.Group();[-1,1].forEach(s=>{const c=CYL(0.035,0.035,0.12,0x222222,0.05*s,0,0,12);c.rotation.x=Math.PI/2;bi.add(c);});bi.position.set(0,0.34,0.33);dad.userData.piv.head.add(bi);
  const kids=[0,1].map(i=>{const k=makeBro({tee:i?0xd8473a:0x2f74cc});k.scale.setScalar(0.55);k.rotation.z=Math.PI/2;k.rotation.y=0.2;k.position.set(0.1-0.0,2.1+0.08,-1.05+i*0.25);setFace(k,'sleep');g.add(k);return k;});
  [[0.9,0.12],[1.7,0.12],[0.9,0.6],[1.7,0.6]].forEach(([x,z])=>g.add(RB(0.22,0.18,0.12,0.02,0xb5523b,x,0.09,z-0.6)));
  g.add(RB(1.1,0.25,0.65,0.08,0x5f8f7a,1.3,0.3,-0.3));g.add(RB(1.1,0.4,0.15,0.06,0x5f8f7a,1.3,0.55,-0.6));
  [[2.3],[2.65]].forEach(([x])=>g.add(RB(0.18,0.15,0.12,0.02,0xb5523b,x,0.075,-0.9)));g.add(RB(0.7,0.45,0.08,0.03,0x111111,2.47,0.4,-0.9));
  return{dad,kids};},
 (t,s)=>{const d=s.dad;arms(d,DOWN-1.0,DOWN-1.0);setFace(d,'deadpan');const turn=t>=L[5][1][0]-0.1;d.userData.piv.head.rotation.y=turn?0.55:-0.4+Math.sin(t*0.8)*0.4;
   s.kids.forEach((k,i)=>{k.userData.piv.head.position.y=1.16+Math.sin(t*2+i)*0.01;});
   const k=ease(t/4);cam.position.set(1.8-k*1.0,1.1+k*1.3,5.0+k*0.4);cam.lookAt(0.6-k*1.0,0.7+k*1.25,-0.6);},[1.2,1.5]);
/* 6 Bomba K-pop stadium */addScene(0,0x1a1430,g=>{const tiles=[];for(let x=-3;x<=3;x++)for(let z=-2;z<=0;z++){const t=RB(0.94,0.08,0.94,0.03,M(0x3a3a3a,{unique:true}),x,0.6,z);g.add(t);tiles.push(t);}g.add(RB(7,0.55,3,0.04,0x22222a,0,0.28,-1));
  const bros=[-1.5,-0.5,0.5,1.5].map(x=>{const b=makeBro({tee:0xd23b31,shorts:0x1d2333});b.position.set(x,0.64,-0.8);
    const hel=mesh(new THREE.SphereGeometry(0.34,24,10,0,Math.PI*2,0,Math.PI/2),0xf2c230);hel.position.set(0,0.35,0);hel.scale.set(1,0.85,0.95);b.userData.piv.head.add(hel);b.userData.piv.head.add(CYL(0.39,0.39,0.03,0xe2ac1c,0,0.35,0.02,32));g.add(b);return b;});
  const ban=sign(['BOMBA BOYS','WORLD TOUR'],600,200,'#d23b31','#ffd23f',62,3.2,1.07);ban.position.set(0,2.95,-2.4);g.add(ban);
  const crowd=[];const cols=[0xff5d7a,0x5fd6ff,0xffd23f,0x8cff7a];for(let r=0;r<3;r++)for(let i=0;i<14;i++){const x=-3.4+i*0.52+(r%2)*0.26,z=1.2+r*0.6;g.add(SPH(0.16,0x1c1c24,x,0.45+r*0.15,z));const ls=CAP(0.03,0.22,M(cols[(i+r)%4],{emissive:cols[(i+r)%4],emissiveIntensity:1.4}),x+0.1,0.8+r*0.15,z-0.05);g.add(ls);crowd.push([ls,i+r*3,x,0.8+r*0.15]);}
  const so=sign(['SOLD OUT','IN 4 MINUTES'],520,220,'#ffd23f','#1d1f14',64,1.9,0.8);so.position.set(0,1.7,0.6);so.rotation.z=-0.12;g.add(so);return{tiles,bros,crowd,so};},
 (t,s)=>{const beat=Math.floor(t*4);const pal=[0xff5d7a,0x5fd6ff,0xffd23f,0x8cff7a,0xb87bff];s.tiles.forEach((m,i)=>m.material.color.setHex(((i+beat)%3===0)?pal[(i+beat)%5]:0x34343c));
   s.bros.forEach((b,i)=>{const ph=Math.sin(t*Math.PI*2+i*0.5);arms(b,DOWN-1.9*clamp01(ph),DOWN-1.9*clamp01(-ph));b.position.y=0.64+Math.abs(ph)*0.06;b.userData.piv.head.rotation.z=ph*0.15;setFace(b,'deadpan');});
   s.crowd.forEach(([ls,o,x,y])=>{const a=Math.sin(t*5+o*0.6)*0.5;ls.rotation.z=a;ls.position.x=x+0.1+Math.sin(a)*0.1;});
   const p=ease(clamp01((t-(L[6][1][0]+0.6))/0.25));s.so.visible=p>0;s.so.scale.setScalar(p*(1+Math.sin(t*10)*0.02));
   cam.position.set(Math.sin(t*0.4)*0.6,1.9,6.6);cam.lookAt(0,1.6,-0.8);},[1.1,1.2]);
/* 7 ikan keli strike */addScene(0,0xbfe0f4,g=>{g.add(ground(0xb9c7a6));g.add(RB(7,0.1,1.8,0.03,0x8d8d86,0,-0.03,0));g.add(RB(7,0.7,0.25,0.05,0xc4c3ba,0,0.3,-1.0));g.add(RB(7,0.14,0.25,0.05,0xc4c3ba,0,0.04,1.0));g.add(RB(7,0.04,1.6,0.02,0x5d6b55,0,0.03,0));
  const txt=[['NO BANJIR','NO PEACE'],['GIVE BACK','OUR AIRBNB'],['WE WANT','MUD']];
  const fish=txt.map((tx,i)=>{const gr=new THREE.Group();const f=catfish();f.scale.setScalar(0.75);f.rotation.y=-Math.PI/2+0.35;gr.add(f);
    const sg=sign(tx,340,170,'#ffffff','#1d1f14',46,0.75,0.37);sg.position.set(0,0.78,0.05);gr.add(sg);gr.add(CYL(0.015,0.015,0.55,0x9a643a,0,0.42,0,6));gr.position.set(-1.3+i*1.3,0.3,0);g.add(gr);return gr;});return{fish};},
 (t,s)=>{s.fish.forEach((f,i)=>{f.position.x=-1.3+i*1.3+Math.sin(t*1.2)*0.35;f.position.y=0.3+Math.abs(Math.sin(t*4+i))*0.06;f.rotation.z=Math.sin(t*4+i)*0.06;});
   cam.position.set(0,1.3,5.0);cam.lookAt(0,0.8,0);},[1.7,2.1]);
/* 8 desert: toll + dry bkt */addScene(0,0xf6c26a,g=>{g.add(ground(0xeccb85,80));for(let i=0;i<14;i++){const d=SPH(1.6+rnd()*1.4,0xe2bd72,(rnd()-0.5)*40,0,-6-rnd()*12,[1.4,0.3,1]);g.add(d);}
  const T=new THREE.Group();T.position.set(-20,0,0);g.add(T);T.add(RB(3,0.05,8,0.02,0x8a8070,0,0.02,0));T.add(RB(0.8,1.4,0.8,0.05,0xf1ece2,1.2,0.7,0));T.add(RB(1.6,0.12,1.4,0.04,0xd23b31,1.2,1.5,0));
  const bar=RB(1.4,0.06,0.06,0.02,0xf2c230,0.4,0.9,0.45);T.add(bar);const ts=sign(['TOL KLANG'],360,90,'#1f6b4a','#ffffff',52,1.6,0.4);ts.position.set(1.2,1.85,0.35);T.add(ts);
  const cms=[0,1,2].map(i=>{const c=camel();c.rotation.y=-Math.PI/2;c.position.set(-0.2,0,2.2+i*1.4);T.add(c);return c;});
  g.add(RB(3.2,2.6,0.4,0.06,0xb6ddd2,0,1.3,-2.2));const sg=sign(['KEDAI BAK KUT TEH'],600,90,'#d23b31','#ffffff',46,2.8,0.42);sg.position.set(0,2.25,-1.98);g.add(sg);
  g.add(RB(1.1,0.06,0.7,0.02,0x9a643a,0.6,0.7,0.3));[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,c])=>g.add(CYL(0.025,0.025,0.7,0x7d5030,0.6+a*0.48,0.35,0.3+c*0.28)));
  g.add(CYL(0.2,0.12,0.14,0x2b2b2b,0.6,0.8,0.35));const soup=CYL(0.18,0.18,0.03,0x7a4422,0.6,0.86,0.35);g.add(soup);
  const meat=[];for(let i=0;i<4;i++){const m=RB(0.07,0.05,0.07,0.02,0x4a2a14,0.6+(i%2-0.5)*0.12,0.84,0.35+(i>1?0.06:-0.06));m.visible=false;g.add(m);meat.push(m);}
  const steam=[0,1,2].map(i=>{const st=SPH(0.035,M(0xffffff,{transparent:true,opacity:0.7,unique:true}),0.55+i*0.05,0.9,0.35);g.add(st);return st;});
  const b=makeBro();b.position.set(-0.6,0,0.5);b.rotation.y=0.3;g.add(b);return{bar,cms,soup,meat,steam,b};},
 (t,s)=>{const cut=1.9;
   if(t<cut){s.cms.forEach((c,i)=>{const go=Math.max(0,Math.sin(t*2.2))*0.35;c.position.z=2.2+i*1.4-t*0.5;c.userData.legs.forEach((p,j)=>p.rotation.z=Math.sin(t*6+j*Math.PI)*0.3);});s.bar.rotation.z=t>1.0?Math.min(1.3,(t-1.0)*3):0;
     cam.position.set(-20+4.0,2.4,6.6);cam.lookAt(-20+0.6,1.0,1.0);}
   else{const u=t-cut;const k=ease(u/1.5);s.soup.scale.y=Math.max(0.01,1-k);s.soup.visible=k<1;s.meat.forEach(m=>m.visible=k>0.6);s.steam.forEach((st,i)=>{const y=((u*0.7+i*0.3)%1);st.position.y=0.9+y*0.5;st.material.opacity=0.7*(1-y);st.visible=k<1;});
     const b=s.b;const shrug=t>=L[8][1][0];arms(b,shrug?DOWN-0.7:DOWN+0.1,shrug?DOWN-0.7:DOWN+0.1);setFace(b,shrug?'deadpan':'sweat');b.userData.F.drops.forEach((d,i)=>{d.position.y=0.42+0.1*i-((u*0.8+i*0.37)%1)*0.25;});bob(b,t,0.01,2);
     if(t<L[8][1][0]-0.2){cam.position.set(1.1,1.25,1.7);cam.lookAt(0.6,0.85,0.35);}else{cam.position.set(0.4,1.6,5.4);cam.lookAt(0,1.3,0);}}},[1.8,2.4]);
/* 9 UFO at roundabout */addScene(0,0x9cc8ee,g=>{g.add(ground(0x9fc48a));const ring=mesh(new THREE.RingGeometry(2.2,3.6,48),0x5d6168);ring.rotation.x=-Math.PI/2;ring.position.y=0.01;ring.receiveShadow=true;g.add(ring);
  const isl=CYL(2.2,2.2,0.12,0x7fb36a,0,0.06,0,48);g.add(isl);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;g.add(SPH(0.25,0x4e8f43,Math.cos(a)*1.6,0.3,Math.sin(a)*1.6));}
  const u=ufo();g.add(u);const al=alien();al.position.set(-0.2,0.12,0.4);g.add(al);const hw=sign(['HOW?'],260,130,'#ffffff','#1d1f14',70,0.6,0.3);hw.position.set(0,0.95,0.22);al.add(hw);
  const b=makeBro();b.position.set(0.85,0.12,0.6);b.rotation.y=-0.6;g.add(b);
  const tool=new THREE.Group();tool.add(CYL(0.018,0.018,1.1,0x9a643a,0,0,0,8));tool.add(RB(0.26,0.16,0.03,0.01,0x8a8f96,0,-0.55,0.06));tool.position.set(0.54,0.05,0.06);b.userData.piv.armR.add(tool);
  return{u,al,hw,b,tool};},
 (t,s)=>{const land=ease(clamp01(t/1.6));s.u.position.set(-0.3,4.2-land*2.3,-1.2);s.u.rotation.y=t*1.5;s.u.userData.beam.visible=t>1.0&&t<2.6;
   const out=clamp01((t-1.7)/0.7);s.al.visible=t>1.7;s.al.scale.setScalar(ease(out));s.hw.visible=t>2.3&&t<L[9][1][0]+0.4;s.al.userData.arms[1].rotation.z=t>2.3?-2.2:-0.3;
   const b=s.b;const ex=t>=L[9][1][0];arms(b,DOWN,ex?-0.6:DOWN-0.2);s.tool.rotation.z=ex?0.6+Math.sin(t*6)*0.05:DOWN-0.2;setFace(b,ex?'deadpan':'confused');
   cam.position.set(0.6,1.6,4.4);cam.lookAt(0.1,0.9,0);},[1.6,2.0]);
/* 10 aliens cry, universe crashes */addScene(0,0x9cc8ee,g=>{g.add(ground(0x9fc48a));const isl=CYL(2.2,2.2,0.12,0x7fb36a,0,0.06,0,48);g.add(isl);
  const al=alien();al.position.set(-0.35,0.12,0.2);g.add(al);const al2=alien();al2.position.set(-1.05,0.12,-0.4);al2.scale.setScalar(0.85);g.add(al2);
  const b=makeBro();b.position.set(0.6,0.12,0.3);b.rotation.y=-0.5;g.add(b);return{al,al2,b};},
 (t,s)=>{[s.al,s.al2].forEach((a,j)=>{a.userData.tears.forEach((d,i)=>{d.visible=true;const k=((t*1.6+i*0.25+j*0.1)%1);d.position.y=-0.05-k*0.5;d.position.z=0.25+k*0.1;});a.userData.hd.rotation.x=0.2;a.position.y=0.12+Math.abs(Math.sin(t*9))*0.02;});
   setFace(s.b,'deadpan');arms(s.b,DOWN,DOWN);
   const crack=clamp01((t-1.1)/1.0);const sh=crack*0.02*Math.sin(t*70);cam.position.set(0.3+sh,1.4,3.6);cam.lookAt(-0.2,0.85+sh,0);
   crashEl.style.display=crack>0?'block':'none';crashEl.querySelectorAll('path').forEach((p,i)=>{const L0=+p.dataset.l;p.style.strokeDashoffset=L0*(1-clamp01(crack*1.4-i*0.12));});
   errEl.style.display=t>2.3?'block':'none';errEl.style.transform=`translate(-50%,-50%) scale(${0.8+0.2*ease(clamp01((t-2.3)/0.2))})`;
   const gl=t>3.3&&(Math.floor(t*12)%3===0);canvasEl.style.filter=gl?'hue-rotate(160deg) saturate(2.5) contrast(1.4)':'none';canvasEl.style.transform=gl?'translateX(8px)':'none';},[1.6,2.0]);
/* 11 wake up, floaties on */addScene(0,0x1f2e4d,g=>{g.add(ground(0x5a4636));g.add(RB(6,3,0.1,0.02,0x34497a,0,1.5,-1.8));g.add(RB(0.1,3,6,0.02,0x2e416d,-2.2,1.5,0));
  g.add(RB(1.25,0.35,2.25,0.06,0x9a643a,0,0.18,-0.4));g.add(RB(1.15,0.13,2.12,0.06,0xf1ece2,0,0.41,-0.4));g.add(RB(0.7,0.12,0.4,0.06,0xffffff,0,0.53,-1.25));g.add(RB(1.17,0.08,1.2,0.04,0x6f86c2,0,0.49,0.05));
  const clock=new THREE.Group();clock.add(RB(0.42,0.27,0.2,0.06,0x2a2a2a));const cs=sign(['7:00'],160,80,'#111111','#ff4a4a',52,0.34,0.17);cs.position.z=0.105;clock.add(cs);clock.position.set(1.05,0.53,-1.0);g.add(clock);g.add(RB(0.5,0.38,0.5,0.04,0x7d5030,1.05,0.19,-1.0));
  const w=water(g,0.1);const b=makeBro();g.add(b);const fl=floaties(b);const sl=RB(0.14,0.035,0.28,0.015,0x2f74cc);g.add(sl);const f=catfish();f.scale.setScalar(0.7);g.add(f);
  const lamp=new THREE.PointLight(0xffd9a0,6,5);lamp.position.set(1.05,1.2,-0.9);g.add(lamp);return{clock,w,b,fl,sl,f};},
 (t,s)=>{const b=s.b;const up=ease(clamp01((t-1.0)/0.5));b.rotation.x=-Math.PI/2*(1-up);b.userData.piv.legL.rotation.x=b.userData.piv.legR.rotation.x=-Math.PI/2*up;b.position.set(0,0.62-0.6*up,0.22-1.12*up);
   const ln=L[11][0][0];setFace(b,t<1.0?'sleep':t<ln-0.3?'shocked':'sigh');b.userData.piv.head.rotation.x=up*0.12;
   const fp=ease(clamp01((t-(ln+1.3))/0.4));s.fl.forEach(f=>{f.visible=fp>0;f.scale.setScalar(Math.max(0.01,fp));});arms(b,DOWN-0.35*fp,DOWN-0.35*fp);
   s.clock.position.x=1.05+(t<1.2?Math.sin(t*60)*0.025:0);s.clock.rotation.z=t<1.2?Math.sin(t*50)*0.07:0;
   const lv=0.12+Math.min(0.3,Math.max(0,(t-0.2)*0.15));s.w.position.y=lv;s.sl.position.set(1.8-t*0.35,lv+0.02,0.7);s.sl.rotation.y=t*0.6;
   const fx=-2.4+Math.max(0,t-1.6)*1.3;s.f.position.set(fx,lv+0.05,0.55);s.f.visible=t>1.6&&t<4.6;const wink=t>2.6&&t<3.1;s.f.userData.eyes[1].scale.y=wink?0.12:1;s.f.rotation.y=fx>-0.3&&fx<0.4?-0.9:0;
   cam.position.set(1.8,1.75,4.4);cam.lookAt(0,1.0,-0.5);},[0.9,1.1]);
/* 12 mamak by sampan */addScene(0,0x9cc8ee,g=>{g.add(ground(0x6b6b60));const w=water(g,0.45,0x5b8fb5);
  g.add(RB(6,3.2,0.4,0.05,0xf3e3b5,0,1.6,-2.4));const ms=sign(['RESTORAN MAMAK 24 JAM'],700,100,'#1f6b4a','#ffd23f',52,3.6,0.5);ms.position.set(0,2.75,-2.18);g.add(ms);
  for(let i=0;i<3;i++){g.add(CYL(0.4,0.4,0.04,0xf1ece2,-1.6+i*1.5,0.62,-1.4,20));g.add(CYL(0.05,0.05,0.6,0xcccccc,-1.6+i*1.5,0.3,-1.4,8));}
  const stools=[];for(let i=0;i<5;i++){const st=RB(0.26,0.06,0.26,0.03,0xd23b31,(rnd()-0.5)*4,0.47,-0.6+(rnd()-0.5));g.add(st);stools.push([st,rnd()*6]);}
  const sp1=sampan();sp1.scale.setScalar(0.8);g.add(sp1);const bro=makeBro();sit(bro,-0.18);bro.position.x=0;sp1.add(bro);bro.position.set(0,0.0,0);bro.rotation.y=Math.PI/2;
  const pad=new THREE.Group();pad.add(CYL(0.02,0.02,1.3,0x9a643a,0,0,0,8));pad.add(RB(0.16,0.32,0.03,0.02,0x9a643a,0,-0.7,0));pad.position.set(0.54,0,0.1);bro.userData.piv.armR.add(pad);
  const sp2=sampan();sp2.scale.setScalar(0.8);sp2.position.set(0.9,0.42,-1.0);sp2.rotation.y=Math.PI/2+0.2;g.add(sp2);const wt=makeBro({tee:0xffffff,shorts:0x222222});sit(wt,-0.18);sp2.add(wt);wt.rotation.y=-Math.PI/2+0.3;
  const pad2=RB(0.14,0.18,0.02,0.01,0xffffff,0.52,0.05,0.12);wt.userData.piv.armR.add(pad2);
  return{w,sp1,bro,pad,sp2,wt,stools};},
 (t,s)=>{s.w.position.y=0.45+Math.sin(t*1.5)*0.01;const arrive=ease(clamp01(t/2.0));s.sp1.position.set(-3.2+arrive*2.4,0.42+Math.sin(t*2)*0.02,0.3);s.sp1.rotation.y=Math.sin(t*1.3)*0.04;
   const b=s.bro;const row=t<2.0;arms(b,DOWN-0.6,row?DOWN-0.9+Math.sin(t*5)*0.5:DOWN-0.4);s.pad.rotation.x=row?Math.sin(t*5)*0.4:0;setFace(b,'deadpan');
   const ln=L[12][0][0];b.userData.piv.head.rotation.y=t>ln-0.3?-0.5:0;
   arms(s.wt,DOWN,t>ln+0.6?DOWN-0.9+Math.sin(t*14)*0.08:DOWN-0.6);setFace(s.wt,'deadpan');s.sp2.position.y=0.42+Math.sin(t*2+1)*0.02;
   s.stools.forEach(([st,o])=>{st.position.y=0.47+Math.sin(t*1.5+o)*0.015;st.rotation.y=t*0.1+o;});
   cam.position.set(0.9,1.45,3.6);cam.lookAt(-0.4,0.85,-0.4);document.getElementById('end').style.display=t>=window.ENDT?'flex':'none';},[1.6,2.0]);
}
