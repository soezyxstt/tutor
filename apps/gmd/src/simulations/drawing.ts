import type { Scene } from './scenes';

export interface Colors { ink:string; muted:string; line:string; surface:string; accent:string; inertia:string }
export interface State { q:number; q2:number; v:number; a:number; t:number; input:number; base:number; mode:number; phase:number; amplitude:number; singular:boolean }

function painter(ctx:CanvasRenderingContext2D,x:number,y:number,width:number,height:number,colors:Colors){
  const sx=width/300,sy=height/190,X=(v:number)=>x+v*sx,Y=(v:number)=>y+v*sy;
  const line=(x1:number,y1:number,x2:number,y2:number,color=colors.ink,dash=false)=>{ctx.strokeStyle=color;ctx.lineWidth=1.6;ctx.setLineDash(dash?[5,4]:[]);ctx.beginPath();ctx.moveTo(X(x1),Y(y1));ctx.lineTo(X(x2),Y(y2));ctx.stroke();ctx.setLineDash([]);};
  const text=(label:string,a:number,b:number,color=colors.ink,align:CanvasTextAlign='center')=>{ctx.fillStyle=color;ctx.font='13px system-ui, sans-serif';ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(label,X(a),Y(b));};
  const circle=(a:number,b:number,r:number,fill=false,color=colors.ink)=>{ctx.strokeStyle=color;ctx.fillStyle=fill?colors.surface:color;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(X(a),Y(b),r*sx,r*sy,0,0,Math.PI*2);if(fill)ctx.fill();ctx.stroke();};
  const block=(a:number,b:number,w:number,h:number,label:string)=>{ctx.fillStyle=colors.surface;ctx.strokeStyle=colors.ink;ctx.lineWidth=1.6;ctx.fillRect(X(a),Y(b),w*sx,h*sy);ctx.strokeRect(X(a),Y(b),w*sx,h*sy);if(label)text(label,a+w/2,b+h/2);};
  const spring=(x1:number,y1:number,x2:number,y2:number,label='',damper=false)=>{const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy),nx=-dy/len,ny=dx/len;let px=x1,py=y1;for(let i=1;i<=12;i++){const t=i/12,amp=i<3||i>10?0:damper?(i%4<2?5:-5):(i%2?5:-5);const qx=x1+dx*t+nx*amp,qy=y1+dy*t+ny*amp;line(px,py,qx,qy,colors.muted);px=qx;py=qy;}if(label)text(label,(x1+x2)/2+nx*12,(y1+y2)/2+ny*12,colors.muted);};
  const arrow=(x1:number,y1:number,x2:number,y2:number,label:string,inertia=false)=>{const color=inertia?colors.inertia:colors.accent;line(x1,y1,x2,y2,color,inertia);const angle=Math.atan2((y2-y1)*sy,(x2-x1)*sx),ex=X(x2),ey=Y(y2);ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(ex,ey);ctx.lineTo(ex-6*Math.cos(angle-.5),ey-6*Math.sin(angle-.5));ctx.lineTo(ex-6*Math.cos(angle+.5),ey-6*Math.sin(angle+.5));ctx.closePath();ctx.fill();if(label)text(label,(x1+x2)/2,(y1+y2)/2-11,color);};
  const moment=(a:number,b:number,label:string,inertia=false,reverse=false)=>{const color=inertia?colors.inertia:colors.accent,backward=inertia?!reverse:reverse;ctx.strokeStyle=color;ctx.lineWidth=1.5;ctx.setLineDash(inertia?[4,3]:[]);ctx.beginPath();const start=backward?-.4:Math.PI+.4,end=backward?-Math.PI+.4:2*Math.PI-.4;ctx.ellipse(X(a),Y(b),22*sx,22*sy,0,start,end,backward);ctx.stroke();ctx.setLineDash([]);const ex=a+22*Math.cos(end),ey=b+22*Math.sin(end),sign=backward?-1:1;arrow(ex+sign*5*Math.sin(end),ey-sign*5*Math.cos(end),ex,ey,'',inertia);text(label,a,b+35,color);};
  const support=(a:number,b:number)=>{line(a-15,b,a+15,b,colors.muted);for(let z=-12;z<15;z+=6)line(a+z,b,a+z-4,b+6,colors.muted);};
  const pivot=(a:number,b:number,label='O')=>{circle(a,b,4,true);line(a-10,b+14,a,b+4,colors.muted);line(a,b+4,a+10,b+14,colors.muted);support(a,b+14);if(label)text(label,a-12,b-12);};
  return {line,text,circle,block,spring,arrow,moment,support,pivot};
}

export function drawMechanism(ctx:CanvasRenderingContext2D,area:[number,number,number,number],s:Scene,u:State,c:Colors){
  const d=painter(ctx,...area,c),v=s.values;
  const normalized=u.q/Math.max(s.amplitude,1e-6),q=Math.max(-1.8,Math.min(1.8,normalized))*16;
  const angle=Math.max(-.32,Math.min(.32,s.angle?u.q:u.q2));
  const q2=Math.max(-1.8,Math.min(1.8,u.q2/Math.max(s.amplitude,1e-6)))*16;
  const disk=(x:number,y:number,r:number,rotation:number,label:string)=>{d.circle(x,y,r,true);d.line(x,y,x+r*Math.sin(rotation),y-r*Math.cos(rotation),c.accent);d.circle(x,y,2);d.text(label,x,y+r+14);};
  switch(s.geometry){
    case 'mass': {
      const cx=152+q;d.line(20,152,280,152,c.muted);d.line(24,42,24,152,c.muted);d.block(cx-26,80,52,45,'m');d.spring(24,90,cx-26,90,'k');if(s.model.damping||s.motion==='coulomb')d.spring(24,119,cx-26,119,s.motion==='coulomb'?'μ':'c',true);d.circle(cx-15,144,6);d.circle(cx+15,144,6);d.line(cx-15,125,cx-15,138);d.line(cx+15,125,cx+15,138);d.arrow(145,52,185,52,'x');if(s.motion==='forced')d.arrow(cx+26,104,cx+66,104,'F(t)');break;
    }
    case 'base':case 'rotors': {
      const dy=-q,by=s.geometry==='base'?-Math.max(-20,Math.min(20,u.base/.1*25)):0;
      d.block(90,45+dy,120,44,s.geometry==='rotors'?'M':'m');d.spring(115,89+dy,115,150+by,'k');d.spring(187,89+dy,187,150+by,'c',true);d.line(65,150+by,235,150+by,c.muted);d.arrow(255,70,255,35,'x');if(s.geometry==='base'){d.arrow(50,157,50,127,'y');d.circle(150,161+by,10);d.line(150,150+by,150,151+by);d.line(20,175,280,175,c.line);}else{const spin=s.model.omega?u.t*s.model.omega:0;disk(130,67+dy,14,spin,'');if(v.twoRotors)disk(174,67+dy,14,-spin,'');d.text(v.twoRotors?'mᵤ, e       mᵤ, e':'mᵤ, e',150,22);}break;
    }
    case 'beam': {
      const left=36,right=267,L=v.L||4,p=v.pivot??0,pivotX=left+(right-left)*p;
      const direction=v.rotor?-1:1,yAt=(x:number)=>100+direction*(x-pivotX)*Math.sin(angle);d.line(left,yAt(left),right,yAt(right));d.line(left,yAt(left)+6,right,yAt(right)+6);d.pivot(pivotX,103);d.text('m, L',145,79);const sign=p===1?-1:1,a=pivotX+sign*(v.a/L)*(right-left),b=pivotX+sign*(v.b/L)*(right-left);const anchor=v.above?30:164;
      d.spring(a,yAt(a),a,anchor,'c',true);d.support(a,anchor);d.spring(b,yAt(b),b,anchor,'k');d.support(b,anchor);d.moment(pivotX,102,'θ');
      if(v.rotor){d.block(right-28,yAt(right)-35,45,35,'M');disk(right-6,yAt(right)-17,9,u.t*(s.model.omega||1),'');}break;
    }
    case 'pendulum': {
      const ox=140,oy=24,L=125,bobX=ox+L*Math.sin(angle),bobY=oy+L*Math.cos(angle),a=(v.a/v.L)*L,b=(v.b/v.L)*L;
      d.pivot(ox,oy);d.line(ox,oy,bobX,bobY);d.circle(bobX,bobY,12,true);d.text('m',bobX+23,bobY);d.spring(30,oy+a,ox+a*Math.sin(angle),oy+a*Math.cos(angle),'k');d.line(30,oy+a-13,30,oy+a+13,c.muted);d.spring(ox+b*Math.sin(angle),oy+b*Math.cos(angle),255,oy+b,'c',true);d.line(255,oy+b-13,255,oy+b+13,c.muted);d.line(ox,oy,ox,oy+L,c.line,true);d.text('L',108,100);d.text('θ',ox+20,60);if(s.motion==='forced')d.arrow(70,oy+b-12,ox+b*Math.sin(angle)-4,oy+b-12,'F');break;
    }
    case 'disk': {
      disk(150,95,42,angle,'J');d.pivot(150,95,'');d.spring(25,53,150+42*Math.sin(angle),53,'k');d.spring(150-42*Math.sin(angle),137,275,137,'c',true);d.line(25,40,25,67,c.muted);d.line(275,123,275,151,c.muted);d.text('r',173,81);break;
    }
    case 'vertical-beam':{
      const ox=155,oy=132,L=140,topY=oy-.75*L,bottomY=oy+.25*L;const tx=ox+.75*L*Math.sin(angle),bx=ox-.25*L*Math.sin(angle);
      d.line(tx,topY,bx,bottomY);d.line(tx+5,topY,bx+5,bottomY);d.pivot(ox,oy);d.spring(30,topY,tx,topY,'c',true);d.spring(tx,topY,270,topY,'k');d.spring(bx,bottomY,270,bottomY,'2k');d.line(30,topY-10,30,topY+10,c.muted);d.line(270,15,270,180,c.muted);d.circle(ox+.25*L*Math.sin(angle),oy-.25*L,3);d.text('G',ox-15,oy-.25*L);d.text('θ',ox+24,oy-17);break;
    }
    case 'bellcrank':{
      const ox=208,oy=154,scale=102/v.l1,l1=102,l2=scale*v.l2,R=scale*v.r,phi=angle||u.q;const topX=ox-l1*Math.sin(phi),topY=oy-l1*Math.cos(phi),endX=ox+l2*Math.cos(phi),endY=oy-l2*Math.sin(phi);const xSphere=91-.5*l1*Math.sin(phi),ySphere=oy-l1+R;
      disk(xSphere,ySphere,R,(xSphere-91)/R,'m₁,J₁');d.line(30,ySphere+R,130,ySphere+R,c.muted);d.spring(18,ySphere,xSphere-R,ySphere,'k₁');d.line(18,ySphere-15,18,ySphere+15,c.muted);d.line(xSphere,ySphere-R,topX,topY);d.line(topX,topY,ox,oy);d.line(ox,oy,endX,endY);d.pivot(ox,oy);d.spring(endX,endY,endX,185,'k₂');d.support(endX,185);d.text('l₁',ox+17,102);d.text('l₂',235,136);d.text('J₀',185,164);break;
    }
    case 'rack':{
      const rx=105,scale=77.5/v.l,dx=scale*u.q,R=scale*v.r,ry=78-dx;d.block(rx-10,ry-25,20,66,'m₁');disk(rx-10-R,83,R,-u.q/v.r,'');disk(rx+10+R,83,R,u.q/v.r,'');d.spring(rx,16,rx,ry-25,'k');d.support(rx,16);const leftY=145-dx,rightY=145+dx;d.line(rx,ry+41,rx,leftY);d.line(rx,leftY,260,rightY);d.line(rx,leftY+5,260,rightY+5);d.pivot(182.5,147);d.spring(260,65,260,rightY,'k');d.support(260,65);d.text('m₂',220,135);d.text('Jᵣₒ',76,114);d.text('Jᵣₒ',134,114);d.text('l',141,172);d.text('l',224,172);d.arrow(44,52,44,24,'x');break;
    }
    case 'incline':{
      const R=23,scale=R/v.r,dx=scale*u.q,dy2=scale*u.q2,cx=122+dx*Math.cos(Math.PI/6),cy=112-dx*.5;d.line(45,183.02,208,88.91,c.muted);disk(cx,cy,R,u.q/v.r,'m₁');d.spring(24,168.58,cx-R*.866,cy+R*.5,'k₁');const tx=cx-R*.5,ty=cy-R*.866,wireX=tx+dx*.866,wireY=ty-dx*.5,endX=205+dy2*.866,endY=37.52-dy2*.5;d.line(tx,ty,wireX,wireY);d.spring(wireX,wireY,endX,endY,'k₂');d.line(endX,endY,235,20.2);d.circle(243,24,9);const massY=103+dy2;d.line(252,24,252,massY);d.block(236,massY,32,36,'m₂');d.arrow(95,65,130,45,'x₁');d.arrow(283,109,283,144,'x₂');d.text('30°',180,166);break;
    }
    case 'torsion':{
      const a=u.q,b=u.q2;d.line(63,90,236,90,c.muted);disk(65,90,40,a,'J₁');disk(235,90,40,b,'J₂');for(let i=0;i<16;i++){const z=i/15,x=65+170*z,theta=a+(b-a)*z;d.line(x,90,x,90-20*Math.sin(theta)*3,c.accent);}d.text('kₜ, L',150,51);if(u.mode===2){const n=65+170*2/3;d.circle(n,90,4);d.text('N',n,130);}break;
    }
    case 'pulley':{
      const cx=174,cy=65,r=35,scale=r/(2*(v.r||.1)),dx=scale*u.q;disk(cx,cy,r,u.q/(2*(v.r||.1)),'J₀');d.circle(cx,cy,r/2);d.pivot(cx,cy,'');d.spring(28,cy-r/2,cx+dx/2,cy-r/2,'k₂');d.line(cx+dx/2,cy-r/2,cx,cy-r/2);d.line(28,40,28,62,c.muted);const my=116+dx;d.line(cx+r,cy,cx+r,my);d.block(cx+r-20,my,40,26,'m');d.spring(cx+r-12,my+26,cx+r-12,182,'k₁');d.spring(cx+r+14,my+26,cx+r+14,182,'c',true);d.support(cx+r,182);d.arrow(cx+r+36,my-12,cx+r+36,my+15,'F');d.text('r',cx-12,cy+9);d.text('2r',cx+20,cy+15);break;
    }
    case 'rolling-pendulum':{
      const L=108,scale=L/v.L,cx=148+scale*u.q,cy=58,R=scale*v.R,theta=u.q2,endX=cx-L*theta,endY=cy+L;d.line(58,cy+R,245,cy+R,c.muted);disk(cx,cy,R,u.q/v.R,'');d.line(cx,cy,endX,endY);d.line(cx+4,cy,endX+4,endY);d.circle(cx,cy,3);d.text('m₁,R',cx-52,cy-18);d.text('m₂,L',cx+35,cy+78);d.arrow(125,16,175,16,'x');d.circle(148,cy+R,4);d.text('N꜀',127,cy+R+13);if(u.mode===2){const n=L*.125;d.circle(cx-n*theta,cy+n,4);d.text('Nᵦ',cx+20,cy+n);}break;
    }
    case 'rotor-slide':{
      const cx=69,cy=107,R=33,scale=R/v.R,theta=u.q2;disk(cx,cy,R,theta,'J');d.pivot(cx,cy,'');d.moment(cx,cy,'kₜ');const bx=190+scale*u.q;d.block(bx-22,65,44,40,'m');d.spring(cx+R*theta,cy-R,bx-22,75,'2k');d.spring(bx+22,75,280,75,'k');d.line(280,58,280,90,c.muted);d.line(155,120,235,120,c.muted);d.circle(bx-12,115,5);d.circle(bx+12,115,5);break;
    }
    case 'two-mass':{
      const x1=116+q,x2=228+q2;d.line(20,62,20,133,c.muted);d.block(x1-22,72,44,43,'m₁');d.block(x2-22,72,44,43,'m₂');d.spring(20,92,x1-22,92,'k₁');d.spring(x1+22,92,x2-22,92,'k₂');d.line(55,137,278,137,c.muted);d.arrow(98,50,135,50,'x₁');d.arrow(212,50,249,50,'x₂');break;
    }
    case 'free-beam':{
      const scale=230/(3*v.l),at=(x:number)=>106-scale*u.q-(x-35)*u.q2;
      d.line(35,at(35),265,at(265));d.spring(35,22,35,at(35),'k');d.spring(265,22,265,at(265),'k');d.support(35,22);d.support(265,22);d.circle(112,at(112),10,true);d.circle(188,at(188),15,true);d.text('m',112,at(112)+25);d.text('2m',188,at(188)+29);d.arrow(16,125,16,88,'y');d.text('l      l      l',150,166);break;
    }
    case 'absorber':{
      const yy=103-q,ya=36-q2;d.block(80,yy,140,34,'m');d.block(133,ya,34,24,'mₐ');d.spring(150,ya+24,150,yy,'kₐ');d.spring(104,yy+34,104,181,'k');d.support(104,181);d.arrow(242,yy+26,242,yy-15,'F');d.arrow(270,70,270,33,'x +');break;
    }
  }
}

export function drawFbd(ctx:CanvasRenderingContext2D,area:[number,number,number,number],s:Scene,c:Colors){
  const d=painter(ctx,...area,c),v=s.values;
  const smallMass=(x:number,y:number,label:string)=>d.block(x-17,y-15,34,30,label);
  const inertial=(x:number,y:number,label='mẍ')=>d.arrow(x,y,x-47,y,label,true);
  if(['beam','vertical-beam','pendulum','disk'].includes(s.geometry)){
    if(s.geometry==='beam'){
      const p=v.pivot??0,left=40,right=264,px=left+(right-left)*p,y=88,L=v.L||4,sign=p===1?-1:1;
      d.line(left,y,right,y);d.circle(px,y,4);d.text('O',px,p===1?112:111);const ca=px+sign*v.a/L*(right-left),kb=px+sign*v.b/L*(right-left);
      const direction=v.rotor?-1:1;d.arrow(ca,y,ca,y-38*Math.sign(direction*(ca-px)),'F꜀');d.arrow(kb,y,kb,y-38*Math.sign(direction*(kb-px)),'Fₖ');d.moment(px,y+3,'Iₒθ̈',true,!!v.rotor);if(v.rotor)d.arrow(right,y,right,y-42,'Fᵤ');d.arrow(px,y,px+29,y,'Rₓ');d.arrow(px,y,px,y+32,'Rᵧ');
    }else if(s.geometry==='vertical-beam'){
      d.line(148,28,148,167);d.circle(148,130,4);d.text('O',128,132);d.arrow(148,28,97,28,'Fₖ + F꜀');d.arrow(148,167,198,167,'F₂ₖ');d.arrow(148,96,148,130,'mg');d.text('G',132,93);d.moment(192,110,'Iₒθ̈',true);d.arrow(148,130,176,130,'Rₓ');
    }else if(s.geometry==='pendulum'){
      d.line(153,25,174,155);d.circle(153,25,4);d.circle(174,155,10,true);d.arrow(166,101,112,101,'Fₖ');d.arrow(160,67,107,67,'F꜀');d.arrow(174,155,174,184,'mg');d.moment(215,80,'Iₒθ̈',true,true);if(s.motion==='forced')d.arrow(98,50,156,50,'F');d.arrow(153,25,182,25,'Rₓ');d.arrow(153,25,153,5,'Rᵧ');d.text('O',137,26);
    }else{
      d.circle(150,91,42,true);d.circle(150,91,3);d.arrow(150,49,92,49,'Fₖ');d.arrow(150,133,208,133,'F꜀');d.moment(150,91,'Jθ̈',true);d.arrow(150,91,180,91,'Rₓ');d.arrow(150,91,150,68,'Rᵧ');
    }return;
  }
  if(s.geometry==='torsion'){
    for(const [x,index] of [[78,1],[224,2]]){d.circle(x,81,30,true);d.text(`J${index}`,x,81);d.moment(x,81,'T',false,index===1);d.moment(x,136,`J${index}θ̈${index}`,true);}return;
  }
  if(s.geometry==='rack'){
    d.block(38,35,32,66,'m₁');d.arrow(54,35,54,59,'');d.text('Fₖ',54,22);d.arrow(38,60,38,91,'');d.text('T₁',21,78);d.arrow(70,60,70,91,'');d.text('T₂',89,78);d.arrow(54,101,54,145,'P');d.arrow(54,72,54,96,'',true);d.text('m₁ẍ',88,106,c.inertia);
    d.circle(158,52,18);d.text('J₁',158,52);d.arrow(176,52,176,18,'T₁');d.moment(158,52,'J₁θ̈₁',true,true);
    d.circle(254,52,18);d.text('J₂',254,52);d.arrow(236,52,236,18,'T₂');d.moment(254,52,'J₂θ̈₂',true);
    d.line(128,129,280,129);d.circle(204,129,3);d.arrow(128,129,128,98,'P');d.arrow(280,129,280,98,'Fₖ');d.moment(204,129,'Jₒβ̈',true);return;
  }
  if(s.geometry==='bellcrank'){
    d.circle(81,79,27,true);d.text('m₁,J₁',65,91);d.arrow(81,52,130,52,'T');d.arrow(109,79,149,79,'F₁');d.arrow(81,106,32,106,'f');d.arrow(81,79,106,79,'',true);d.text('m₁ü',117,104,c.inertia);d.moment(81,79,'J₁φ̈',true,true);
    d.line(217,39,217,126);d.line(217,126,273,126);d.circle(217,126,3);d.arrow(217,39,174,39,'T');d.arrow(273,126,273,168,'F₂');d.moment(224,83,'Jₒθ̈',true,true);d.text('O',201,130);return;
  }
  if(s.geometry==='pulley'){
    d.circle(80,79,32);d.circle(80,79,16);d.arrow(112,79,112,121,'T');d.arrow(80,63,30,63,'Fₖ₂');d.moment(80,79,'Jₒθ̈',true);
    smallMass(226,99,'m');d.arrow(226,84,226,28,'T');d.arrow(210,99,210,59,'');d.text('Fₖ₁',190,72);d.arrow(243,99,243,59,'');d.text('F꜀',262,72);d.arrow(226,99,226,77,'',true);d.text('mẍ',226,143,c.inertia);d.arrow(268,99,268,137,'F');d.arrow(287,144,287,174,'x +');return;
  }
  if(s.geometry==='incline'){
    d.circle(81,88,27);d.text('m₁',81,82);d.arrow(68,64,115,37,'T');d.arrow(57,102,20,124,'F₁');d.arrow(94,111,132,88,'f');d.moment(81,88,'Jɢφ̈',true);d.arrow(81,88,44,109,'',true);d.text('m₁ẍ₁',72,151,c.inertia);
    smallMass(230,89,'m₂');d.arrow(230,74,230,30,'T');d.arrow(230,89,230,62,'',true);d.text('m₂ẍ₂',230,145,c.inertia);return;
  }
  if(s.geometry==='rolling-pendulum'){
    d.circle(72,75,27);d.text('m₁',72,63);d.arrow(72,102,118,102,'f');d.arrow(45,75,10,75,'H');d.moment(72,75,'Jɢφ̈',true);d.arrow(72,75,46,75,'',true);d.text('m₁ẍ',72,146,c.inertia);
    d.line(227,27,227,151);d.circle(227,27,3);d.circle(227,89,3);d.text('G',242,89);d.arrow(227,27,274,27,'H');d.arrow(227,27,227,4,'V');d.arrow(227,89,227,126,'mg');inertial(227,89,'m₂ẍɢ');d.moment(256,135,'Iɢθ̈',true);return;
  }
  if(s.geometry==='rotor-slide'){
    d.circle(74,87,28);d.arrow(74,59,127,59,'F₂ₖ');d.moment(74,87,'kₜθ');d.moment(74,141,'Jɢθ̈',true);
    smallMass(226,87,'m');d.arrow(209,76,166,76,'F₂ₖ');d.arrow(209,96,166,96,'Fₖ');d.arrow(226,87,181,87,'',true);d.text('mẍ',226,145,c.inertia);return;
  }
  if(s.geometry==='free-beam'){
    d.line(25,89,276,89);d.circle(108,89,8,true);d.circle(192,89,13,true);d.arrow(25,89,25,137,'Fᴸ');d.arrow(276,89,276,137,'Fᴿ');d.arrow(108,89,108,142,'ma₁',true);d.arrow(192,89,192,142,'2ma₂',true);d.text('l          l          l',150,171);return;
  }
  if(s.geometry==='absorber'){
    smallMass(80,83,'m');smallMass(225,83,'mₐ');d.arrow(65,98,65,145,'F₁');d.arrow(95,98,95,145,'F₂');d.arrow(80,68,80,23,'F');d.arrow(80,83,80,119,'',true);d.text('mẍ',127,121,c.inertia);d.arrow(225,68,225,23,'F₂');d.arrow(225,83,225,125,'',true);d.text('mₐẍₐ',265,129,c.inertia);return;
  }
  if(s.geometry==='two-mass'){
    smallMass(80,83,'m₁');smallMass(225,83,'m₂');d.arrow(63,72,20,72,'F₁');d.arrow(63,94,20,94,'F₂');d.arrow(242,94,285,94,'F₂');d.arrow(80,83,33,83,'',true);d.arrow(225,83,178,83,'',true);d.text('m₁ẍ₁',80,143,c.inertia);d.text('m₂ẍ₂',225,143,c.inertia);return;
  }
  if(s.geometry==='base'||s.geometry==='rotors'){
    d.block(120,64,62,44,s.geometry==='rotors'?'M':'m');d.arrow(127,108,127,158,'Fₖ');if(s.model.damping)d.arrow(176,108,176,158,'F꜀');d.arrow(151,87,151,132,'',true);d.text(s.geometry==='rotors'?'Mẍ':'mẍ',199,124,c.inertia);if(s.geometry==='rotors')d.arrow(151,64,151,18,'Fᵤ');d.arrow(240,78,240,32,'x +');return;
  }
  smallMass(154,89,'m');d.arrow(137,78,77,78,'Fₖ');if(s.model.damping||s.motion==='coulomb')d.arrow(137,101,77,101,s.motion==='coulomb'?'Fμ':'F꜀');d.arrow(154,89,109,89,'',true);d.text('mẍ',154,144,c.inertia);if(s.motion==='forced')d.arrow(171,89,235,89,'F');d.text('x +',228,34);d.arrow(242,34,278,34,'');
}
