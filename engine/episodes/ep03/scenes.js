/* ---------- ep3 scenes: the guardhouse gate (guard gets blasted further each shout) ---------- */
const S=[];
function addScene(d,bg,build,up,light=[1.6,2.2]){const g=new THREE.Group();g.visible=false;scene.add(g);const st=build(g)||{};shadowAll(g);S.push({d,bg,g,st,up,light});}
const NIGHT=0x2b3866,NL=[1.35,1.5],SPACE=0x05070f,X=80;
/* --- helpers --- */
function shoutFace(b){const hd=b.userData.piv.head;const ink=M(0x231c17);const g=new THREE.Group();g.visible=false;hd.add(g);const EY=0.34,EZ=0.262;
  [-1,1].forEach(s=>{g.add(SPH(0.026,ink,0.1*s,EY,EZ,[1.2,0.8,0.5]));const br=CAP(0.012,0.075,ink,0.1*s,EY+0.07,EZ+0.005);br.rotation.z=Math.PI/2-0.5*s;g.add(br);});
  g.add(SPH(0.075,M(0x5a1a1a),0,0.2,0.25,[1,1.15,0.35]));g.add(SPH(0.04,M(0xd9534f),0,0.17,0.262,[1,0.5,0.3]));b.userData.F.shout=g;return b;}
function face(b,k){setFace(b,k);if(b.userData.F.shout)b.userData.F.shout.visible=(k==='shout');}
function shoutPose(b,t,t0,base='deadpan',dur=1.05){const on=t>=t0&&t<t0+dur;if(on){face(b,'shout');const w=Math.sin(t*30)*0.25;arms(b,0.55+w,0.55-w);b.userData.piv.head.rotation.x=-0.18;}
  else{face(b,base);arms(b,DOWN,DOWN);b.userData.piv.head.rotation.x=0;}return on;}
function rings(g,n=4){const R=[];for(let i=0;i<n;i++){const r=mesh(new THREE.TorusGeometry(0.22,0.022,8,40),M(0xffffff,{transparent:true,opacity:0.85,emissive:0xffffff,emissiveIntensity:0.7,unique:true}));r.visible=false;g.add(r);R.push(r);}return R;}
function upRings(R,t,t0,p,d,pow=1){R.forEach((r,i)=>{const k=(t-t0-i*0.13)/0.9;if(k<0||k>1){r.visible=false;return;}r.visible=true;
  r.position.set(p[0]+d[0]*k*2.2*pow,p[1]+d[1]*k*2.2*pow,p[2]+d[2]*k*2.2*pow);r.scale.setScalar(1+k*5*pow);r.material.opacity=0.85*(1-k);r.lookAt(r.position.x+d[0],r.position.y+d[1],r.position.z+d[2]);});}
function shake(t,t0,a){const k=t-t0;if(k<0||k>0.9)return [0,0];const f=a*(1-k/0.9);return [Math.sin(k*73)*f,Math.cos(k*61)*f];}
function camAt(p,l,sh=[0,0],fov=46){if(cam.fov!==fov){cam.fov=fov;cam.updateProjectionMatrix();}cam.position.set(p[0]+sh[0],p[1]+sh[1],p[2]);cam.lookAt(l[0],l[1],l[2]);}
function look(bg,li){renderer.setClearColor(bg);hemi.intensity=li[0];sun.intensity=li[1];}
function guardBro(){const b=makeBro({tee:0x1f3f8a,shorts:0x1f3f8a,skin:0xc89a72});cap(b,0x1f3f8a);b.add(RB(0.1,0.07,0.02,0.01,0xe8c547,-0.12,0.98,0.175));
  const wk=new THREE.Group();wk.add(RB(0.07,0.15,0.045,0.015,0x1a1a1a,0,0,0));wk.add(CYL(0.006,0.006,0.1,0x1a1a1a,0.02,0.12,0,6));wk.position.set(-0.55,0.02,0.05);b.userData.piv.armL.add(wk);return b;}
function flyPose(b,t,k='deadpan'){arms(b,0.3+Math.sin(t*9)*0.2,0.3-Math.sin(t*9)*0.2);b.userData.piv.legL.rotation.x=Math.sin(t*7)*0.5;b.userData.piv.legR.rotation.x=-Math.sin(t*7)*0.5;face(b,k);}
function booth(g,x=0,z=0){const bo=new THREE.Group();bo.add(RB(1.1,1.75,1.1,0.06,0xf1ece2,0,1.07,0));bo.add(RB(1.5,0.14,1.5,0.04,0x8a3b2a,0,2.0,0));
  bo.add(RB(0.9,0.55,0.02,0.02,0x2c3e55,0,1.35,-0.56));bo.add(RB(0.02,0.55,0.8,0.02,0x2c3e55,0.56,1.35,0));
  const ps=sign(['PONDOK PENGAWAL'],420,80,'#1d1f14','#ffd23f',38,1.25,0.24);ps.position.set(0,1.82,-0.761);ps.rotation.y=Math.PI;bo.add(ps);
  const ps2=sign(['PONDOK PENGAWAL'],420,80,'#1d1f14','#ffd23f',38,1.25,0.24);ps2.position.set(0,1.82,0.761);bo.add(ps2);bo.position.set(x,0,z);g.add(bo);return bo;}
function barrier(g,x,y,z){const bar=new THREE.Group();bar.position.set(x,y,z);for(let i=0;i<6;i++)bar.add(RB(0.5,0.09,0.09,0.03,i%2?0xffffff:0xd23b31,0.27+i*0.5,0,0));g.add(bar);g.add(RB(0.22,0.95,0.22,0.04,0x9a9a9a,x,y-0.47,z));return bar;}
function redCar(){const c=car(0xd8473a);c.userData.hz.forEach(h=>h.visible=false);[-0.2,0.2].forEach(w=>c.add(SPH(0.05,M(0xfff6d0,{emissive:0xfff2b0,emissiveIntensity:1.4}),0.57,0.36,w)));return c;}
function gateSet(g){g.add(ground(0x5f7a52,70));g.add(RB(7.4,0.06,40,0.02,0x4f535a,0,0,0));
  for(let z=-18;z<18;z+=2.4)g.add(RB(0.12,0.065,1.1,0.03,0xf2f2f2,-1.9,0.005,z));
  g.add(RB(1.1,0.2,3.2,0.05,0xd8d4c8,0,0.1,0));booth(g,0,0.35);const bar=barrier(g,0.58,0.95,1.0);
  const rd=new THREE.Group();rd.add(CYL(0.05,0.05,0.95,0x777777,0,0.48,0,10));rd.add(RB(0.2,0.26,0.14,0.03,0x222222,0,1.0,0));
  const lamp=SPH(0.03,M(0xff3030,{emissive:0xff2020,emissiveIntensity:1.5,unique:true}),0,1.08,-0.075);rd.add(lamp);rd.position.set(1.42,0,1.5);g.add(rd);
  const car_=redCar();car_.rotation.y=Math.PI/2;car_.position.set(1.95,0.03,2.6);g.add(car_);
  const bro=shoutFace(makeBro());bro.position.set(1.0,0.03,2.35);bro.rotation.y=Math.PI;g.add(bro);
  const gd=guardBro();gd.position.set(-0.3,0.2,-0.55);gd.rotation.y=Math.PI;g.add(gd);
  const card=RB(0.14,0.09,0.01,0.01,0x2f74cc,0.55,0.02,0.07);bro.userData.piv.armR.add(card);
  for(let i=0;i<7;i++){const h=1.9+(i%3)*0.2;g.add(RB(2.2,h,1.8,0.06,[0xf3c1ae,0xb6ddd2,0xf6dd9a,0xd4c3e6,0xf1ece0][i%5],-6+i*2.3,h/2,9.5));
    g.add(RB(0.7,0.5,0.03,0.02,0xffe6a0,-6+i*2.3-0.4,1.2,8.59));g.add(RB(2.4,0.18,2.0,0.04,0x8a3b2a,-6+i*2.3,h+0.09,9.5));}
  return{bar,rd,lamp,car:car_,bro,gd,card,R:rings(g,5)};}
/* shout insert at the gate: true while it plays */
function insert(t,t0,o,pow){const on=t<t0+1.0;if(on){look(NIGHT,NL);o.gd.visible=false;o.card.visible=false;shoutPose(o.bro,t,t0,'deadpan');upRings(o.R,t,t0,[1.0,1.55,2.1],[0,0,-1],pow);
  camAt([0.75,1.6,-0.9],[1.0,1.3,2.35],shake(t,t0,0.008*pow));}return on;}
function stars2(g){stars(g);const s2=new THREE.Group();stars(s2);s2.rotation.x=Math.PI;g.add(s2);}
function earth(g,r=2.2){const E=new THREE.Group();E.add(SPH(r,M(0x2f6fb8,{roughness:0.6}),0,0,0));
  for(let i=0;i<10;i++){const u=rnd()*2-1,a=rnd()*Math.PI*2,s=Math.sqrt(1-u*u);const l=SPH(r*(0.32+rnd()*0.18),0x5f9f4a,Math.cos(a)*s*r*0.8,u*r*0.8,Math.sin(a)*s*r*0.8,[1,0.35,1]);l.lookAt(0,0,0);l.rotateX(Math.PI/2);E.add(l);}g.add(E);return E;}
function sat(){const s=new THREE.Group();s.add(RB(0.22,0.22,0.3,0.03,0xd9d9d9,0,0,0));[-1,1].forEach(k=>s.add(RB(0.5,0.02,0.22,0.01,0x2f5fb8,0.38*k,0,0)));s.add(CYL(0.0,0.08,0.06,0xeeeeee,0,0.14,0,12));return s;}
function craters(g,col,n=14,spread=16){for(let i=0;i<n;i++){const c=mesh(new THREE.TorusGeometry(0.4+rnd()*0.6,0.08,6,18),col,(rnd()-0.5)*spread,0.02,-1-rnd()*10);c.rotation.x=Math.PI/2;c.scale.z=0.4;g.add(c);}}
function dust(g,n=10){const D=[];for(let i=0;i<n;i++){const d=SPH(0.12,M(0xcfcfcf,{transparent:true,opacity:0.7,unique:true}),0,0,0);d.visible=false;g.add(d);D.push([d,i/n*Math.PI*2]);}return D;}
function upDust(D,t,t0,c){D.forEach(([d,a])=>{const k=(t-t0)/1.2;if(k<0||k>1){d.visible=false;return;}d.visible=true;d.position.set(c[0]+Math.cos(a)*k*1.2,c[1]+0.1+k*0.25,c[2]+Math.sin(a)*k*1.2);d.scale.setScalar(1+k*2);d.material.opacity=0.7*(1-k);});}
function buildAll(){const L=window.LT;
/* 0 tap card, gate shut */addScene(0,NIGHT,g=>gateSet(g),
 (t,s)=>{const tap=L[0][0][0]+2.0;const reach=t>tap&&t<tap+1.6;arms(s.bro,DOWN,reach?0.25:DOWN);s.bro.userData.piv.armR.rotation.y=reach?0.9:0;s.card.visible=t>tap-0.6;
   s.lamp.material.emissive.setHex(reach&&Math.floor(t*6)%2?0xff0000:0x550000);face(s.bro,t>L[0][1][0]?'confused':'deadpan');bob(s.bro,t);
   s.bar.rotation.z=t>tap+0.3&&t<tap+0.9?Math.sin((t-tap)*40)*0.03:0;face(s.gd,'deadpan');bob(s.gd,t+1);
   const k=ease(t/5.9);camAt([0.4,3.6-k*0.4,-7.0+k*1.6],[0.8,1.0,2.0]);},NL);
/* 1 guard walks over, first shout, slides 2 m */addScene(0,NIGHT,g=>gateSet(g),
 (t,s)=>{const t0=L[1][1][0];const gd=s.gd,b=s.bro;s.card.visible=false;b.rotation.y=-Math.PI/2;
   const w=clamp01(t/2.4);const p=w<0.5?[-0.3+w*2*0.6,0.2,-0.55+w*2*1.5]:[0.3,0.2-(w-0.5)*2*0.17,0.95+(w-0.5)*2*1.35];
   if(t<t0+0.15){gd.position.set(p[0],p[1],p[2]);gd.rotation.y=w<0.99?0.1:Math.PI/2;const st=w<0.99;gd.userData.piv.legL.rotation.x=st?Math.sin(t*7)*0.35:0;gd.userData.piv.legR.rotation.x=st?-Math.sin(t*7)*0.35:0;arms(gd,DOWN,DOWN);face(gd,'deadpan');}
   else{const u=ease(clamp01((t-t0-0.15)/0.7));gd.position.set(0.3-u*1.6,0.03,2.3);gd.rotation.y=Math.PI/2;gd.rotation.z=-u*0.25*(1-clamp01((t-t0-1)/0.5));arms(gd,0.4,0.4);face(gd,'shocked');gd.userData.piv.legL.rotation.x=gd.userData.piv.legR.rotation.x=0;}
   shoutPose(b,t,t0,t>t0?'sigh':'confused');upRings(s.R,t,t0,[0.85,1.55,2.35],[-1,0,0],0.7);
   camAt([-0.3,2.0,9.0],[-0.3,1.1,2.3],shake(t,t0,0.01),52);},NL);
/* 2 clears the taman */addScene(0,NIGHT,g=>{const o=gateSet(g);for(let i=0;i<6;i++){const h=1.9+(i%3)*0.25;g.add(RB(1.8,h,2.2,0.06,[0xf3c1ae,0xb6ddd2,0xf6dd9a][i%3],-5-i*2.0,h/2,1.5));g.add(RB(2.0,0.18,2.4,0.04,0x8a3b2a,-5-i*2.0,h+0.09,1.5));}
  o.g2=guardBro();g.add(o.g2);return o;},
 (t,s)=>{const t0=L[2][0][0];if(insert(t,t0,s,0.8)){s.g2.visible=false;return;}look(NIGHT,NL);s.g2.visible=true;face(s.bro,'deadpan');arms(s.bro,DOWN,DOWN);
   const u=clamp01((t-t0-1.0)/3.2);s.g2.position.set(-1.7-u*16,0.03+Math.sin(u*Math.PI)*5,2.3-u*3);s.g2.rotation.set(0,Math.PI/2,u*12);flyPose(s.g2,t,'shocked');
   const gp=s.g2.position;camAt([1.5,2.4,9.5],[gp.x*0.8,gp.y*0.7+0.8,gp.z],[0,0],50);},NL);
/* 3 KL skyline */addScene(0,NIGHT,g=>{const o=gateSet(g);const LG=new THREE.Group();LG.position.x=X;g.add(LG);LG.add(ground(0x3a4a3a,90));
  for(let i=0;i<18;i++){const h=2+rnd()*4;const b=RB(1.2,h,1.2,0.05,[0x8a96b0,0x6f7c99,0x9aa6be][i%3],-10+i*1.2,h/2,-14-rnd()*3);LG.add(b);for(let w=0;w<3;w++)LG.add(RB(0.6,0.12,0.01,0.01,0xffe6a0,b.position.x,0.8+w*1.1,b.position.z+0.61));}
  [-0.7,0.7].forEach(x=>{const tw=new THREE.Group();for(let k=0;k<6;k++)tw.add(CYL(0.55-k*0.06,0.6-k*0.06,1.6,0xc9d1dc,0,0.8+k*1.6,0,16));tw.add(CYL(0.02,0.08,1.6,0xc9d1dc,0,10.4,0,8));tw.position.set(x,0,-11);LG.add(tw);});
  LG.add(RB(1.4,0.25,0.3,0.03,0xc9d1dc,0,5.2,-11));o.g2=guardBro();o.g2.scale.setScalar(1.6);LG.add(o.g2);return o;},
 (t,s)=>{const t0=L[3][0][0];if(insert(t,t0,s,1.0))return;look(0x1f2a52,[1.2,1.3]);const u=clamp01((t-t0-1.0)/5.2);
   s.g2.position.set(5-u*10,4.5+Math.sin(u*Math.PI)*2.5,-7);s.g2.rotation.set(0,-Math.PI/2+0.4,u*6);flyPose(s.g2,t);
   if(t>L[3][2][0])s.g2.userData.piv.armL.rotation.z=-0.3;
   camAt([X+0.4,1.8,7.5],[X,5.0,-6],[0,0],50);},[1.2,1.3]);
/* 4 skips across the sea */addScene(0,NIGHT,g=>{const o=gateSet(g);const LG=new THREE.Group();LG.position.x=X;g.add(LG);water(LG,0,0x2f74a8);
  const sp=sampan();sp.position.set(0,0.05,0);sp.rotation.y=0.3;LG.add(sp);const fm=makeBro({tee:0xe07a3a,shorts:0x5f5a4a,skin:0xb8865e});cap(fm,0xd8c9a8);fm.position.set(-0.15,0,0);sit(fm,0.23-0.56+0.1);fm.rotation.y=0.3;LG.add(fm);
  o.g2=guardBro();LG.add(o.g2);const SP=[];for(let i=0;i<4;i++){const d=[];for(let k=0;k<6;k++){const m=SPH(0.08,M(0xffffff,{transparent:true,opacity:0.8,unique:true}),0,0,0);m.visible=false;LG.add(m);d.push([m,k/6*Math.PI*2]);}SP.push(d);}
  LG.add(SPH(1.2,M(0xffd27a,{emissive:0xffb040,emissiveIntensity:0.6}),-6,3,-20));Object.assign(o,{fm,SP});return o;},
 (t,s)=>{const t0=L[4][0][0];if(insert(t,t0,s,1.1))return;look(0x3a4a7a,[1.4,1.6]);const u=clamp01((t-t0-1.0)/4.5);const B=4;const ph=u*B;const bi=Math.floor(ph),bu=ph-bi;
   const x=6-u*13;s.g2.position.set(x,0.15+Math.sin(bu*Math.PI)*1.3*(1-bi*0.15),-1.2);s.g2.rotation.set(0,-Math.PI/2,u*10);flyPose(s.g2,t);
   s.SP.forEach((d,i)=>{const tc=t0+1.0+(i+1)/B*4.5;const k=(t-tc)/0.6;const sx=6-(i+1)/B*13;d.forEach(([m,a])=>{if(k<0||k>1){m.visible=false;return;}m.visible=true;m.position.set(sx+Math.cos(a)*0.3*k,Math.sin(k*Math.PI)*0.6,-1.2+Math.sin(a)*0.3*k);m.material.opacity=0.8*(1-k);});});
   const fm=s.fm;fm.userData.piv.head.rotation.y=Math.atan2(x,1.5)*0.6;face(fm,t>L[4][2][0]?'confused':'deadpan');arms(fm,DOWN,t>L[4][2][0]?-0.2:DOWN);
   camAt([X+0.6,2.2,8.2],[X,0.6,-1.2],[0,0],50);},[1.4,1.6]);
/* 5 orbit */addScene(0,NIGHT,g=>{const o=gateSet(g);const LG=new THREE.Group();LG.position.x=X;g.add(LG);stars2(LG);o.E=earth(LG);
  o.SS=[];for(let i=0;i<6;i++){const st=sat();st.scale.setScalar(0.8);LG.add(st);o.SS.push([st,i/6*Math.PI*2]);}o.g2=guardBro();o.g2.scale.setScalar(0.5);LG.add(o.g2);return o;},
 (t,s)=>{const t0=L[5][0][0];if(insert(t,t0,s,1.2))return;look(SPACE,[1.2,1.6]);s.E.rotation.y=t*0.15;s.E.rotation.x=0.3;const u=clamp01((t-t0-1.0)/4.6);
   s.g2.position.set(0.4+u*2.6,1.6+u*3.4,1.5+u*2);s.g2.rotation.set(u*4,0,u*8);flyPose(s.g2,t);
   const dodge=clamp01((t-L[5][2][0])/1.0);s.SS.forEach(([st,a],i)=>{const r=3.3+dodge*(i%2?1.2:-0.4);st.position.set(Math.cos(a+t*0.3)*r,Math.sin(a*2)*0.6+dodge*(i%2?1:-1),Math.sin(a+t*0.3)*r);st.rotation.set(t,t*0.6,0);});
   camAt([X+0.5,1.6,14],[X+0.6,1.2,0]);},[1.2,1.6]);
/* 6 lands on the moon, thumbs up */addScene(0,NIGHT,g=>{const o=gateSet(g);const LG=new THREE.Group();LG.position.x=X;g.add(LG);stars2(LG);LG.add(ground(0x9a9a9a,60));craters(LG,0x7f7f7f);
  const E=earth(LG,1.2);E.position.set(-2.6,4.6,-12);o.g2=guardBro();LG.add(o.g2);o.D=dust(LG);return o;},
 (t,s)=>{const t0=L[6][0][0];if(insert(t,t0,s,1.3))return;look(SPACE,[1.0,2.4]);const land=t0+2.2;const u=clamp01((t-t0-1.0)/1.2);const g2=s.g2;
   if(t<land){g2.position.set(2.5-u*2.5,6*(1-u),-3*(1-u));g2.rotation.set(0,0,(1-u)*6);flyPose(g2,t);}
   else{g2.position.set(0,0,0);g2.rotation.set(0,0.3,0);g2.userData.piv.legL.rotation.x=g2.userData.piv.legR.rotation.x=0;face(g2,'deadpan');
     const up=t>L[6][2][0];arms(g2,DOWN,up?-0.9:DOWN);bob(g2,t);}
   upDust(s.D,t,land,[0,0,0]);camAt([X+0.6,1.3,4.2],[X,0.95,0]);},[1.0,2.4]);
/* 7 Mars security */addScene(0,NIGHT,g=>{const o=gateSet(g);const LG=new THREE.Group();LG.position.x=X;g.add(LG);stars2(LG);LG.add(ground(0xb5532f,60));craters(LG,0x8f3f22,10);
  const bo=booth(LG,-0.9,-0.6);bo.rotation.y=0.35;bo.scale.setScalar(0.8);LG.add(SPH(0.4,0xc9a07a,3,4.5,-12));LG.add(SPH(0.25,0xa98a6a,-3.5,5.2,-14));o.g2=guardBro();LG.add(o.g2);o.D=dust(LG);
  const fl=new THREE.Group();fl.add(CYL(0.015,0.015,1.2,0x9a9a9a,0,0.6,0,6));fl.add(RB(0.5,0.3,0.01,0.01,0xf2c230,0.26,1.05,0));fl.position.set(1.1,0,-0.4);LG.add(fl);o.fl=fl;return o;},
 (t,s)=>{const t0=L[7][0][0];if(insert(t,t0,s,1.4))return;look(0x2a0f0a,[1.2,2.0]);const land=t0+2.0;const u=clamp01((t-t0-1.0)/1.0);const g2=s.g2;
   if(t<land){g2.position.set(0.4-2.5*(1-u),5*(1-u),0.3);g2.rotation.set(0,0,(1-u)*5);flyPose(g2,t);}
   else{g2.position.set(0.4,0,0.3);g2.rotation.set(0,-0.2,0);g2.userData.piv.legL.rotation.x=g2.userData.piv.legR.rotation.x=0;face(g2,'deadpan');arms(g2,DOWN,DOWN);bob(g2,t);}
   s.fl.scale.y=clamp01((t-land-0.6)/0.4)+0.001;upDust(s.D,t,land,[0.4,0,0.3]);camAt([X+0.5,1.3,4.6],[X,1.0,-0.2]);},[1.2,2.0]);
/* 8 leaves the galaxy */addScene(0,NIGHT,g=>{const o=gateSet(g);const LG=new THREE.Group();LG.position.x=X;g.add(LG);
  const n=2600,geo=new THREE.BufferGeometry(),p=new Float32Array(n*3),c=new Float32Array(n*3);const ca=new THREE.Color(0xfff2c8),cb=new THREE.Color(0x8fb4ff);
  for(let i=0;i<n;i++){const arm=i%3,r=Math.pow(rnd(),0.7)*7,a=arm*2.09+r*0.9+(rnd()-0.5)*0.5;p.set([Math.cos(a)*r,(rnd()-0.5)*0.3,Math.sin(a)*r],i*3);const cc=ca.clone().lerp(cb,r/7);c.set([cc.r,cc.g,cc.b],i*3);}
  geo.setAttribute('position',new THREE.BufferAttribute(p,3));geo.setAttribute('color',new THREE.BufferAttribute(c,3));const gx=new THREE.Points(geo,new THREE.PointsMaterial({size:0.07,vertexColors:true}));LG.add(gx);LG.add(SPH(0.5,M(0xfff2c8,{emissive:0xffe8a0,emissiveIntensity:1.5}),0,0,0,[1,0.3,1]));
  stars2(LG);o.gx=gx;o.g2=guardBro();o.g2.scale.setScalar(0.35);LG.add(o.g2);
  const tr=mesh(new THREE.CylinderGeometry(0.02,0.06,1,8),M(0xffffff,{transparent:true,opacity:0.6,emissive:0xffffff,emissiveIntensity:1}));LG.add(tr);o.tr=tr;return o;},
 (t,s)=>{const t0=L[8][0][0];if(insert(t,t0,s,1.5))return;look(SPACE,[1.2,1.6]);s.gx.rotation.y=t*0.1;const u=clamp01((t-t0-1.0)/3.2);
   const pos=[1.2+u*9,1.2+u*3,2.0-u*12];s.g2.position.set(...pos);s.g2.rotation.set(t*3,0,t*4);flyPose(s.g2,t);s.tr.position.set(pos[0]-0.5,pos[1]-0.2,pos[2]+0.9);s.tr.lookAt(X+pos[0],pos[1],pos[2]);s.tr.rotateX(Math.PI/2);s.tr.visible=u<0.95;
   camAt([X+0.5,5.0,12],[X+0.5,0,0]);},[1.2,1.6]);
/* 9 Earth breaks */addScene(0,SPACE,g=>{stars2(g);const E=earth(g);const C=[];for(let i=0;i<10;i++){const p=new THREE.Group();p.add(RB(0.06,1,0.04,0.01,0x111111,0,0.5,0));p.position.set(0.1,0.2,2.21);p.rotation.z=i/10*Math.PI*2;p.scale.set(1,0.001,1);E.add(p);C.push(p);}
  const P=[];for(let i=0;i<16;i++){const u=rnd()*2-1,a=rnd()*Math.PI*2,s=Math.sqrt(1-u*u);const d=new THREE.Vector3(Math.cos(a)*s,u,Math.sin(a)*s);
    const ch=mesh(new THREE.DodecahedronGeometry(0.75+rnd()*0.35,0),i%3?0x2f6fb8:0x5f9f4a);ch.visible=false;g.add(ch);P.push([ch,d,rnd()]);}
  const core=SPH(1.2,M(0xff7a1a,{emissive:0xff5a00,emissiveIntensity:1.4}),0,0,0);core.visible=false;g.add(core);
  const car_=redCar();car_.scale.setScalar(0.35);g.add(car_);return{E,C,P,core,car:car_};},
 (t,s)=>{const br=1.7;s.E.rotation.y=0.4+t*0.05;s.C.forEach((p,i)=>p.scale.set(1,Math.max(0.001,clamp01((t-0.5-i*0.05)/0.9)*1.4),1));
   const u=Math.max(0,t-br);s.E.visible=u<=0;s.core.visible=u>0&&u<0.9;s.core.scale.setScalar(1+u*0.5);
   s.P.forEach(([ch,d,o])=>{ch.visible=u>0;const r=1.6+u*(1.4+o*1.4);ch.position.set(d.x*r,d.y*r,d.z*r);ch.rotation.set(u*o*3,u*(1-o)*3,0);});
   s.car.visible=u>0.3;s.car.position.set(0.5+u*1.4,0.8+u*0.9,3+u*1.2);s.car.rotation.set(u*1.5,u,u*0.7);
   renderer.setClearColor(u>0&&u<0.15?0xffffff:SPACE);camAt([0,0.8,13],[0,0,0],shake(t,br,0.25));},[1.2,1.6]);
/* 10 drifting in space, gate still closed */addScene(0,SPACE,g=>{stars2(g);const D=new THREE.Group();g.add(D);const c=redCar();c.rotation.y=-0.5;D.add(c);
  const bro=shoutFace(makeBro());bro.position.set(-0.05,0,0);sit(bro,0.74-0.56);bro.rotation.y=-0.5+0.35;D.add(bro);
  const GC=new THREE.Group();GC.add(RB(2.4,0.3,1.6,0.06,0x4f535a,0,-0.15,0));GC.add(RB(0.9,0.2,1.4,0.04,0xd8d4c8,-0.6,0.1,0));const bo=booth(GC,-0.6,0);bo.scale.setScalar(0.6);bo.position.y=0.2;
  const bar=barrier(GC,-0.25,0.75,0.4);bar.scale.setScalar(0.6);GC.position.set(-2.2,1.3,-3.2);GC.rotation.set(0.2,0.6,0.1);g.add(GC);
  const P=[];for(let i=0;i<9;i++){const ch=mesh(new THREE.DodecahedronGeometry(0.4+rnd()*0.5,0),i%3?0x2f6fb8:0x5f9f4a,(rnd()-0.5)*16,(rnd()-0.5)*8,-8-rnd()*10);g.add(ch);P.push(ch);}
  return{D,c,bro,GC,P};},
 (t,s)=>{s.D.position.set(0,Math.sin(t*0.8)*0.08,0);s.D.rotation.set(Math.sin(t*0.4)*0.08,t*0.06,Math.sin(t*0.5)*0.06);s.GC.rotation.y=0.6+t*0.05;s.GC.position.y=1.3+Math.sin(t*0.7)*0.1;
   s.P.forEach((p,i)=>{p.rotation.set(t*0.2+i,t*0.15,0);});const l2=L[10][2][0];face(s.bro,t>l2-0.1&&t<l2+1.0?'shout':'sigh');arms(s.bro,DOWN-0.2,DOWN-0.2);bob(s.bro,t);
   const k=ease(t/7);camAt([1.6-k*0.4,1.5,4.6+k*0.8],[-0.4,0.9,-0.6]);document.getElementById('end').style.display=t>=window.ENDT?'flex':'none';},[1.2,1.8]);
}
