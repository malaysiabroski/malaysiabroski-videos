/* ---------- ep4 scenes: the airport jam (parking gets 2x worse, runners double) ---------- */
const S=[];
function addScene(d,bg,build,up,light=[1.6,2.2]){const g=new THREE.Group();g.visible=false;scene.add(g);const st=build(g)||{};shadowAll(g);S.push({d,bg,g,st,up,light});}
const SKY=0x9ccbe8,SPACE=0x05070f,DL=[1.6,2.2];
function camAt(p,l,sh=[0,0],fov=46){if(cam.fov!==fov){cam.fov=fov;cam.updateProjectionMatrix();}cam.position.set(p[0]+sh[0],p[1]+sh[1],p[2]);cam.lookAt(l[0],l[1],l[2]);}
function face(b,k){setFace(b,k);}
function look(bg,li){renderer.setClearColor(bg);hemi.intensity=li[0];sun.intensity=li[1];}
const RC=[0xe8505b,0x2f9e8f,0xf2a541,0x6c5ce7,0x00a8e8,0xff7f50,0x8bc34a,0xf06292];
function runner(c){const b=makeBro({tee:c,shorts:0x222831});b.add(RB(0.2,0.15,0.01,0.01,0xffffff,0,0.98,0.18));b.add(RB(0.12,0.03,0.012,0.005,0x222222,0,1.0,0.186));return b;}
function runAnim(b,t,ph=0,sp=12){const s=Math.sin(t*sp+ph);const p=b.userData.piv;p.legL.rotation.x=s*0.8;p.legR.rotation.x=-s*0.8;arms(b,DOWN,DOWN);p.armL.rotation.x=-s*0.7;p.armR.rotation.x=s*0.7;}
function plane(){const P=new THREE.Group();const W=0xf4f6f8;
  const f=CYL(0.6,0.6,7,W,0,0,0,24);f.rotation.x=Math.PI/2;P.add(f);P.add(SPH(0.6,W,0,0,-3.5,[1,1,1.7]));const tc=CYL(0.6,0.15,1.6,W,0,0.15,4.3,20);tc.rotation.x=Math.PI/2;P.add(tc);
  P.add(RB(0.1,1.5,1.3,0.04,0x1f4fa8,0,1.0,4.3));P.add(RB(2.8,0.07,0.8,0.03,W,0,0.25,4.4));P.add(RB(7.4,0.1,1.5,0.04,0xdfe3e8,0,-0.25,0.4));
  [-1,1].forEach(s=>{const e=CYL(0.22,0.22,0.9,0x9aa3ad,1.7*s,-0.5,0.0,14);e.rotation.x=Math.PI/2;P.add(e);P.add(RB(0.02,0.16,5.4,0.01,0x263a5a,0.6*s,0.18,0.2));P.add(RB(0.02,0.12,7.2,0.01,0x1f4fa8,0.6*s,-0.12,0.2));});
  const door=new THREE.Group();door.add(RB(0.03,0.85,0.45,0.02,0xc9ced6,0,0,0));door.position.set(-0.61,0.05,-2.5);P.add(door);P.userData.door=door;
  [[0,-2.9],[-1,0.6],[1,0.6]].forEach(([x,z])=>{P.add(CYL(0.03,0.03,0.6,0x777777,x,-0.75,z,6));const w=CYL(0.16,0.16,0.14,0x1a1a1a,x,-1.0,z,12);w.rotation.z=Math.PI/2;P.add(w);});
  P.position.y=1.15;return P;}
function hangBro(){const b=makeBro();const bib=new THREE.Group();bib.add(RB(0.2,0.15,0.01,0.01,0xffffff,0,0.98,0.18));bib.add(RB(0.12,0.03,0.012,0.005,0x222222,0,1.0,0.186));b.add(bib);b.userData.bib=bib;return b;}
function hangPose(b,t,wind=1){arms(b,-1.2,-1.2);const p=b.userData.piv;p.legL.rotation.x=Math.sin(t*14)*0.5*wind+0.3*wind;p.legR.rotation.x=Math.sin(t*14+1.5)*0.5*wind+0.3*wind;}
function gantry(g,z,carOn){const G=new THREE.Group();[-6.2,6.2].forEach(x=>G.add(CYL(0.12,0.12,4.6,0x8a8f96,x,2.3,0,10)));G.add(RB(12.6,0.3,0.3,0.04,0x8a8f96,0,4.5,0));
  const sg=sign(['KLIA  8 KM','←  AIRPORT'],560,220,'#0f6b3a','#ffffff',58,4.2,1.65);sg.position.set(2.2,3.55,-0.17);sg.rotation.y=Math.PI;G.add(sg);
  const sg2=sign(['KLIA  8 KM','←  AIRPORT'],560,220,'#0f6b3a','#ffffff',58,4.2,1.65);sg2.position.set(2.2,3.55,0.17);G.add(sg2);
  let c=null;if(carOn){c=car(0x2f74cc);c.rotation.y=Math.PI*0.5+0.25;c.position.set(-1.5,4.66,0);c.userData.hz.forEach(h=>h.visible=false);G.add(c);}G.position.z=z;g.add(G);return G;}
/* the jammed airport road; lvl adds more absurd parking */
function hwSet(g,lvl){highway(g,90);const traffic=jam(g,[-4.1,-1.4,1.4],[-40,-34,-28,-22,-16,-10,-5,5,10,16,22,28],(x,z)=>false);
  const my=car(0xd8473a);my.rotation.y=Math.PI/2;my.position.set(1.4,0.03,0);my.userData.hz.forEach(h=>h.visible=false);g.add(my);
  const bro=makeBro();bro.position.set(2.35,0.03,0.2);bro.rotation.y=Math.PI*0.75;g.add(bro);
  const extra=[];const pc=(x,y,z,ry,rz,col)=>{const c=car(col);c.rotation.set(0,ry,rz);c.position.set(x,y,z);c.userData.hz.forEach(h=>h.visible=false);g.add(c);extra.push(c);return c;};
  for(let z=-40;z<40;z+=1.35)pc(4.45,0.03,z,Math.PI/2+(rnd()-0.5)*0.15,0,CARC[Math.floor(rnd()*CARC.length)]);
  if(lvl>=2)for(let z=-30;z<30;z+=3.1){pc(5.95,0.42,z,Math.PI/2,0.35,CARC[Math.floor(rnd()*CARC.length)]);pc(-5.95,0.42,z+1.2,Math.PI/2,-0.35,CARC[Math.floor(rnd()*CARC.length)]);}
  if(lvl>=3)for(let z=-30;z<30;z+=2.7){const h=1+Math.floor(rnd()*3);for(let k=1;k<=h;k++)pc(4.45,0.03+k*0.62,z+(rnd()-0.5)*0.2,Math.PI/2+(rnd()-0.5)*0.4,0,CARC[Math.floor(rnd()*CARC.length)]);}
  const gn=gantry(g,-9,lvl>=4);
  if(lvl>=5){[-3.5,-18].forEach(z=>{g.add(CYL(0.08,0.1,4.6,0x8a8f96,6.4,2.3,z,8));g.add(RB(0.9,0.12,0.25,0.03,0x8a8f96,6.0,4.6,z));pc(6.4,4.72,z,Math.PI/2+0.4,0.15,0x8bc34a);});}
  const R=[];for(let i=0;i<40;i++){const r=runner(RC[i%RC.length]);r.rotation.y=Math.PI;r.visible=false;g.add(r);R.push(r);}
  return{bro,my,R,traffic,extra,gn};}
/* n runners stream past toward the airport (-z); hurdle: some jump over the Myvi */
function upRunners(R,n,t,t0,hurdle=false){R.forEach((r,i)=>{if(i>=n){r.visible=false;return;}r.visible=true;const span=26,gap=span/Math.max(1,n);
  const z=((10-(t-t0)*2.8-i*gap)%span+span)%span-16+0.0;const lane=hurdle&&i%2===0?1.4:[3.15,2.85,3.45][i%3];r.position.set(lane+(i%5)*0.04,0.03,z);
  if(hurdle&&i%2===0){const k=Math.abs(z)/1.1;r.position.y=k<1?0.95*(1-k*k)+0.03:0.03;}runAnim(r,t,i*1.3);bob(r,t+i);});}
function earth(g,r=2.2){const E=new THREE.Group();E.add(SPH(r,M(0x2f6fb8,{roughness:0.6}),0,0,0));
  for(let i=0;i<10;i++){const u=rnd()*2-1,a=rnd()*Math.PI*2,s=Math.sqrt(1-u*u);const l=SPH(r*(0.32+rnd()*0.18),0x5f9f4a,Math.cos(a)*s*r*0.8,u*r*0.8,Math.sin(a)*s*r*0.8,[1,0.35,1]);l.lookAt(0,0,0);l.rotateX(Math.PI/2);E.add(l);}g.add(E);return E;}
function stars2(g){stars(g);const s2=new THREE.Group();stars(s2);s2.rotation.x=Math.PI;g.add(s2);}
function clouds(g,n=14){const C=[];for(let i=0;i<n;i++){const c=new THREE.Group();for(let k=0;k<3;k++)c.add(SPH(0.6+rnd()*0.4,0xffffff,k*0.7-0.7,rnd()*0.2,rnd()*0.3,[1.3,0.8,1]));c.position.set(rnd()<0.5?2+rnd()*7:-8-rnd()*5,(rnd()-0.5)*6,-rnd()*14);g.add(c);C.push(c);}return C;}
function buildAll(){const L=window.LT;
/* 0 late for the flight, jam */addScene(0,SKY,g=>hwSet(g,1),
 (t,s)=>{look(SKY,DL);const b=s.bro;const al=t>L[0][2][0]-0.2;face(b,al?'shocked':(t>L[0][1][0]?'sweat':'deadpan'));
   if(t<L[0][1][0]){arms(b,DOWN,0.5);b.userData.piv.armR.rotation.y=-1.2;b.userData.piv.head.rotation.x=0.3;}else{arms(b,al?DOWN-0.9:DOWN,al?DOWN-0.9:DOWN);b.userData.piv.armR.rotation.y=0;b.userData.piv.head.rotation.x=0;}bob(b,t);
   upRunners(s.R,0,t,0);const k=ease(t/8.4);camAt([3.0+2*(1-k),2.0+4*(1-k),-5.5-3*(1-k)],[1.8,1.0,1.0]);},DL);
/* 1 one runner */addScene(0,SKY,g=>hwSet(g,1),
 (t,s)=>{look(SKY,DL);face(s.bro,'deadpan');bob(s.bro,t);upRunners(s.R,1,t,L[1][2][0]-2.0);const r=s.R[0];s.bro.rotation.y=Math.PI*0.75+clamp01((2-Math.abs(r.position.z))/2)*0.6;
   camAt(t<L[1][1][0]?[6.5,2.4,-7]:[3.6,1.7,-4.8],t<L[1][1][0]?[4.2,0.8,2]:[2.2,1.0,1.2]);},DL);
/* 2 divider + two runners */addScene(0,SKY,g=>hwSet(g,2),
 (t,s)=>{look(SKY,DL);face(s.bro,'confused');bob(s.bro,t);upRunners(s.R,2,t,0.5);const k=ease(t/6.3);camAt([3.6+k*1.2,2.4+k*0.8,-6.5],[3.8,0.8,2.5]);},DL);
/* 3 stacked + four */addScene(0,SKY,g=>hwSet(g,3),
 (t,s)=>{look(SKY,DL);face(s.bro,'sweat');bob(s.bro,t);upRunners(s.R,4,t,0);const k=ease(t/4.25);camAt([2.6,2.2+k*0.6,-5.8],[3.4,1.4+k*0.4,2.0]);},DL);
/* 4 car on the overhead sign + eight */addScene(0,SKY,g=>hwSet(g,4),
 (t,s)=>{look(SKY,DL);face(s.bro,'confused');bob(s.bro,t);upRunners(s.R,8,t,0);const k=ease(t/4.6);camAt([1.6,1.8+k*0.6,3.2],[-0.6,2.4+k*1.6,-9]);s.bro.rotation.y=Math.PI;},DL);
/* 5 lamp post + sixteen, hurdling */addScene(0,SKY,g=>hwSet(g,5),
 (t,s)=>{look(SKY,DL);face(s.bro,t>L[5][1][0]?'shocked':'deadpan');bob(s.bro,t);upRunners(s.R,16,t,0,t>L[5][1][0]-0.3);const k=ease(t/6);
   camAt(t<L[5][1][0]-0.2?[3.0,2.4,1.5]:[3.6,1.9,-4.2],t<L[5][1][0]-0.2?[6.2,3.8,-3.5]:[1.6,0.9,0.6]);},DL);
/* 6 planes taxi on the highway + 32 */addScene(0,SKY,g=>{const o=hwSet(g,5);const P=plane();P.scale.setScalar(1.15);P.position.set(-2.75,1.3,8);g.add(P);o.P=P;
  o.traffic.forEach(c=>{if(c.position.x<0&&c.position.z>-12&&c.position.z<16)c.visible=false;});return o;},
 (t,s)=>{look(SKY,DL);face(s.bro,t>L[6][1][0]?'shocked':'sweat');bob(s.bro,t);upRunners(s.R,32,t,0);s.bro.rotation.y=Math.PI*0.75+(t>L[6][1][0]?-1.2:0);
   s.P.position.z=8-Math.min(t,6)*0.9;const k=ease(t/7);camAt([4.2,2.6+k*0.8,-7.5],[-0.6,1.6,2.0],[0,0],50);},DL);
/* 7 one million runners, parked on the moon */addScene(0,SPACE,g=>{stars2(g);const E=earth(g);
  const n=900,geo=new THREE.BufferGeometry(),p=new Float32Array(n*3);for(let i=0;i<n;i++){const a=i/n*Math.PI*2,w=(rnd()-0.5)*0.25;p.set([Math.cos(a)*2.24,Math.sin(a)*0.35+w,Math.sin(a)*2.24],i*3);}geo.setAttribute('position',new THREE.BufferAttribute(p,3));
  const ring=new THREE.Points(geo,new THREE.PointsMaterial({size:0.05,color:0xffe14d}));const RG=new THREE.Group();RG.add(ring);RG.rotation.z=0.25;g.add(RG);
  const MG=new THREE.Group();MG.position.set(60,0,0);g.add(MG);MG.add(ground(0x9a9a9a,40));for(let i=0;i<10;i++){const c=mesh(new THREE.TorusGeometry(0.4+rnd()*0.5,0.08,6,18),0x7f7f7f,(rnd()-0.5)*12,0.02,-1-rnd()*8);c.rotation.x=Math.PI/2;c.scale.z=0.4;MG.add(c);}
  const mc=car(0xf2a541);mc.rotation.y=0.6;mc.position.set(0,0.03,0);mc.userData.hz.forEach(h=>h.visible=false);MG.add(mc);const E2=earth(MG,0.9);E2.position.set(-2,3.6,-10);
  const tk=RB(0.2,0.14,0.01,0.01,0xffffff,0.25,0.62,-0.05);tk.rotation.x=-0.5;mc.add(tk);return{E,RG};},
 (t,s)=>{const l2=L[7][1][0]-0.2;if(t<l2){look(SPACE,[1.2,1.6]);s.E.rotation.y=t*0.15;s.RG.rotation.y=-t*0.4;camAt([0,1.2,9],[0,0,0]);}
   else{look(SPACE,[1.0,2.4]);const k=ease((t-l2)/3);camAt([60+2.6-k*0.6,1.4,3.2-k*0.4],[60,0.4,0]);}},[1.2,1.6]);
/* 8 abandons the Myvi, gets a bib */addScene(0,SKY,g=>{const o=hwSet(g,3);o.bro.visible=false;o.gn.visible=false;const hb=hangBro();g.add(hb);hb.userData.bib.visible=false;
  const ms=makeBro({tee:0xff7a1a,shorts:0x34416a});ms.add(RB(0.42,0.3,0.36,0.04,0xffc400,0,0.98,0));ms.position.set(4.0,0.03,-6);ms.rotation.y=-Math.PI/2;g.add(ms);Object.assign(o,{hb,ms});return o;},
 (t,s)=>{look(SKY,DL);const b=s.hb;const z=-t*2.8+1.0;b.position.set(3.0,0.03,z);b.rotation.y=Math.PI;runAnim(b,t,0,13);bob(b,t);face(b,'sweat');
   const bib=t>L[8][1][0]+0.8;b.userData.bib.visible=bib;
   arms(s.ms,DOWN,t>L[8][1][0]&&t<L[8][1][0]+1.2?0.2:DOWN);face(s.ms,'deadpan');
   s.R.forEach((r,i)=>{r.visible=true;const zz=z+0.9+((i*1.37)%9)+Math.sin(i)*0.3;r.position.set(2.3+(i%5)*0.38,0.03,zz);runAnim(r,t,i*1.3,13);});
   camAt([2.4,2.5,z-5.2],[3.0,1.0,z+0.6]);},DL);
/* 9 runway sprint */addScene(0,SKY,g=>{g.add(ground(0x8faa72,120));g.add(RB(9,0.05,120,0.02,0x55595f,0,0,-30));for(let z=-80;z<30;z+=4)g.add(RB(0.25,0.055,2,0.02,0xffffff,0,0.003,z));
  const tm=new THREE.Group();tm.add(RB(14,3,4,0.1,0xdde3ea,0,1.5,0));tm.add(RB(14,0.4,4.4,0.1,0x9aa6b3,0,3.2,0));tm.add(RB(13.6,1.3,0.05,0.02,0x5b8fb9,0,1.8,-2.03));tm.position.set(-14,0,4);g.add(tm);
  const P=plane();g.add(P);const b=hangBro();g.add(b);return{P,b};},
 (t,s)=>{look(SKY,DL);const P=s.P,b=s.b;const pz=-Math.max(0,t-0.3)*1.6-Math.max(0,t-4)*Math.max(0,t-4)*0.8;P.position.set(0,1.15,pz);
   const dz=pz-2.5;const run=t<5.6;if(run){const u=ease(clamp01(t/5.4));b.position.set(-6.5+5.5*u,0.03,dz+0.5+(1-u)*1.5);b.rotation.y=Math.PI;runAnim(b,t,0,14);face(b,t>L[9][1][0]-0.1&&t<L[9][1][0]+0.8?'shocked':'sweat');}
   else{b.position.set(-0.75,0.65,dz);b.rotation.y=-Math.PI/2;hangPose(b,t,1);face(b,'shocked');}
   const bp=b.position;camAt([bp.x-3.6,1.7,bp.z+3.4],[bp.x+0.6,1.1,bp.z-1.4],[0,0],50);},DL);
/* 10 hanging outside the door */addScene(0,0x8fc1e6,g=>{const P=plane();P.position.set(0,0,0);P.rotation.x=-0.08;g.add(P);const b=hangBro();P.add(b);b.position.set(-0.78,-0.55,-2.5);b.rotation.y=-Math.PI/2;
  const C=clouds(g,18);return{P,b,C};},
 (t,s)=>{look(0x8fc1e6,[1.6,2.0]);hangPose(s.b,t,1.4);face(s.b,t>L[10][1][0]?'deadpan':'sweat');s.P.position.y=Math.sin(t*1.2)*0.06;
   s.C.forEach((c,i)=>{c.position.z+=0.35;if(c.position.z>8)c.position.z-=22;});camAt([-3.6,0.4,-1.2],[-0.6,0.1,-2.6]);},[1.6,2.0]);
/* 11 parks on the road shoulder */addScene(0,SKY,g=>{const o=hwSet(g,1);o.bro.visible=false;o.extra.forEach(c=>{if(c.position.z>-8&&c.position.z<8)c.visible=false;});
  const P=plane();P.scale.setScalar(0.9);P.position.set(5.6,1.05,0);P.rotation.y=0.08;g.add(P);const b=hangBro();P.add(b);b.position.set(-0.78,-0.55,-2.5);b.rotation.y=-Math.PI/2;
  const tk=RB(0.3,0.2,0.01,0.01,0xffffff,0.25,0.25,-3.9);tk.rotation.y=-0.5;P.add(tk);return Object.assign(o,{P,b});},
 (t,s)=>{look(SKY,DL);hangPose(s.b,t,0.15);face(s.b,t>L[11][2][0]-0.2?'sigh':'deadpan');const k=ease(t/7);camAt([1.6-k*0.5,1.8,-7.5+k*1.5],[4.2,1.0,-1.6]);
   document.getElementById('end').style.display=t>=window.ENDT?'flex':'none';},DL);
}
