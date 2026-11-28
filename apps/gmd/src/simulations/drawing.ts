import type { DiagramMathLabel } from '@tutor/core';
import type { Scene } from './scenes';

export interface Colors { ink:string; muted:string; line:string; surface:string; accent:string; inertia:string }
export interface State { q:number; q2:number; v:number; a:number; t:number; input:number; base:number; mode:number; phase:number; amplitude:number; singular:boolean }

function painter(ctx:CanvasRenderingContext2D,x:number,y:number,width:number,height:number,colors:Colors,labels:DiagramMathLabel[]){
  const sx=Math.min(width/300,height/190),sy=sx,X=(v:number)=>x+(width-300*sx)/2+v*sx,Y=(v:number)=>y+(height-190*sy)/2+v*sy;
  const line=(x1:number,y1:number,x2:number,y2:number,color=colors.ink,dash=false)=>{ctx.strokeStyle=color;ctx.lineWidth=1.6;ctx.setLineDash(dash?[5,4]:[]);ctx.beginPath();ctx.moveTo(X(x1),Y(y1));ctx.lineTo(X(x2),Y(y2));ctx.stroke();ctx.setLineDash([]);};
  const text=(label:string,a:number,b:number,color=colors.ink,align:'left'|'center'|'right'='center')=>{if(label)labels.push({id:`gmd-${labels.length}`,tex:label,x:X(a),y:Y(b),color,align,fontSize:13,verticalAlign:'middle'});};
  const circle=(a:number,b:number,r:number,fill=false,color=colors.ink)=>{ctx.strokeStyle=color;ctx.fillStyle=fill?colors.surface:color;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(X(a),Y(b),r*sx,r*sy,0,0,Math.PI*2);if(fill)ctx.fill();ctx.stroke();};
  const block=(a:number,b:number,w:number,h:number,label:string)=>{ctx.fillStyle=colors.surface;ctx.strokeStyle=colors.ink;ctx.lineWidth=1.6;ctx.fillRect(X(a),Y(b),w*sx,h*sy);ctx.strokeRect(X(a),Y(b),w*sx,h*sy);if(label)text(label,a+w/2,b+h/2);};
  const polygon=(points:[number,number][])=>{ctx.fillStyle=colors.surface;ctx.strokeStyle=colors.ink;ctx.lineWidth=1.6;ctx.beginPath();points.forEach(([a,b],i)=>i?ctx.lineTo(X(a),Y(b)):ctx.moveTo(X(a),Y(b)));ctx.closePath();ctx.fill();ctx.stroke();};
  const spring=(x1:number,y1:number,x2:number,y2:number,label='',damper=false)=>{const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy),nx=-dy/len,ny=dx/len;let px=x1,py=y1;for(let i=1;i<=12;i++){const t=i/12,amp=i<3||i>10?0:damper?(i%4<2?5:-5):(i%2?5:-5);const qx=x1+dx*t+nx*amp,qy=y1+dy*t+ny*amp;line(px,py,qx,qy,colors.muted);px=qx;py=qy;}if(label)text(label,(x1+x2)/2+nx*12,(y1+y2)/2+ny*12,colors.muted);};
  const arrow=(x1:number,y1:number,x2:number,y2:number,label:string,inertia=false)=>{const color=inertia?colors.inertia:colors.accent;line(x1,y1,x2,y2,color,inertia);const angle=Math.atan2((y2-y1)*sy,(x2-x1)*sx),ex=X(x2),ey=Y(y2);ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(ex,ey);ctx.lineTo(ex-6*Math.cos(angle-.5),ey-6*Math.sin(angle-.5));ctx.lineTo(ex-6*Math.cos(angle+.5),ey-6*Math.sin(angle+.5));ctx.closePath();ctx.fill();if(label)text(label,(x1+x2)/2,(y1+y2)/2-11,color);};
  const moment=(a:number,b:number,label:string,inertia=false,reverse=false)=>{const color=inertia?colors.inertia:colors.accent,backward=inertia?!reverse:reverse;ctx.strokeStyle=color;ctx.lineWidth=1.5;ctx.setLineDash(inertia?[4,3]:[]);ctx.beginPath();const start=backward?-.4:Math.PI+.4,end=backward?-Math.PI+.4:2*Math.PI-.4;ctx.ellipse(X(a),Y(b),22*sx,22*sy,0,start,end,backward);ctx.stroke();ctx.setLineDash([]);const ex=a+22*Math.cos(end),ey=b+22*Math.sin(end),sign=backward?-1:1;arrow(ex+sign*5*Math.sin(end),ey-sign*5*Math.cos(end),ex,ey,'',inertia);text(label,a,b+35,color);};
  const support=(a:number,b:number)=>{line(a-15,b,a+15,b,colors.muted);for(let z=-12;z<15;z+=6)line(a+z,b,a+z-4,b+6,colors.muted);};
  const pivot=(a:number,b:number,label='O')=>{circle(a,b,4,true);line(a-10,b+14,a,b+4,colors.muted);line(a,b+4,a+10,b+14,colors.muted);support(a,b+14);if(label)text(label,a-12,b-12);};
  return {line,text,circle,block,polygon,spring,arrow,moment,support,pivot};
}

export function drawMechanism(ctx:CanvasRenderingContext2D,area:[number,number,number,number],s:Scene,u:State,c:Colors,labels:DiagramMathLabel[]){
  const d=painter(ctx,...area,c,labels),v=s.values;
  // u contains the same, fixed display gain on both coordinates and the base.
  const q=200*u.q,angle=s.angle?u.q:u.q2,q2=200*u.q2;
  const disk=(x:number,y:number,r:number,rotation:number,label:string)=>{d.circle(x,y,r,true);d.line(x,y,x+r*Math.sin(rotation),y-r*Math.cos(rotation),c.accent);d.circle(x,y,2);d.text(label,x,y+r+14);};
  switch(s.geometry){
    case 'vertical-mass': {
      const cy=105+q;d.support(150,20);d.spring(150,20,150,cy-19,'k');d.block(127,cy-19,46,38,'m');d.line(95,105,207,105,c.line,true);d.arrow(225,83,225,126,'x');d.text(String.raw`x=0`,76,105);break;
    }
    case 'mass': {
      const cx=152+q;d.line(20,152,280,152,c.muted);d.line(24,42,24,152,c.muted);d.block(cx-26,80,52,45,'m');d.spring(24,90,cx-26,90,'k');if(s.model.damping||s.motion==='coulomb')d.spring(24,119,cx-26,119,s.motion==='coulomb'?String.raw`\mu`:'c',true);d.circle(cx-15,144,6);d.circle(cx+15,144,6);d.line(cx-15,125,cx-15,138);d.line(cx+15,125,cx+15,138);d.arrow(145,52,185,52,'x');if(s.motion==='forced')d.arrow(cx+26,104,cx+66,104,'F(t)');break;
    }
    case 'base':case 'rotors': {
      const dy=-q,base=s.geometry==='base',by=base?-200*u.base:0,top=base?40:45,level=base?140:150;
      d.block(90,top+dy,120,44,s.geometry==='rotors'?'M':'m');d.spring(115,top+44+dy,115,level+by,'k');d.spring(187,top+44+dy,187,level+by,'c',true);d.line(65,level+by,235,level+by,c.muted);d.arrow(255,70,255,35,'x');if(base){d.arrow(50,147,50,117,'y');d.circle(150,151+by,10);d.line(150,140+by,150,141+by);d.line(20,161+by,280,161+by,c.line);}else{const spin=s.model.omega?u.t*s.model.omega:0;disk(130,67+dy,14,spin,'');if(v.twoRotors)disk(174,67+dy,14,-spin,'');d.text(v.twoRotors?String.raw`m_u,e\qquad m_u,e`:String.raw`m_u,e`,150,8);}break;
    }
    case 'beam': {
      const left=36,right=267,L=v.L||4,p=v.pivot??0,pivotX=left+(right-left)*p;
      const direction=v.rotor?-1:1,yAt=(x:number)=>100+direction*(x-pivotX)*angle;d.line(left,100,right,100,c.line,true);d.line(left,yAt(left),right,yAt(right));d.line(left,yAt(left)+6,right,yAt(right)+6);d.pivot(pivotX,103);d.text(v.rotor?String.raw`m_1,\ L`:'m, L',145,75);const sign=p===1?-1:1,a=pivotX+sign*(v.a/L)*(right-left),b=pivotX+sign*(v.b/L)*(right-left);const anchor=v.above?30:164;
      d.spring(a,yAt(a),a,anchor,'c',true);d.support(a,anchor);d.spring(b,yAt(b),b,anchor,'k');d.support(b,anchor);d.moment(pivotX,102,String.raw`\theta`);
      if(v.rotor){const point=(x:number,y:number):[number,number]=>[right+x-direction*y*angle,yAt(right)+direction*x*angle+y];d.polygon([point(-22.5,-35),point(22.5,-35),point(22.5,0),point(-22.5,0)]);const rotor=point(0,-17),label=point(-37,-24);disk(...rotor,9,u.t*(s.model.omega||1)+direction*angle,'');d.text('M',...label);}break;
    }
    case 'pendulum': {
      const ox=140,oy=24,L=125,bobX=ox+L*Math.sin(angle),bobY=oy+L*Math.cos(angle),a=(v.a/v.L)*L,b=(v.b/v.L)*L;
      d.pivot(ox,oy);d.line(ox,oy,bobX,bobY);d.circle(bobX,bobY,12,true);d.text('m',bobX+23,bobY);d.spring(30,oy+a,ox+a*Math.sin(angle),oy+a*Math.cos(angle),'k');d.line(30,oy+a-13,30,oy+a+13,c.muted);d.spring(ox+b*Math.sin(angle),oy+b*Math.cos(angle),255,oy+b,'c',true);d.line(255,oy+b-13,255,oy+b+13,c.muted);d.line(ox,oy,ox,oy+L,c.line,true);d.text('L',108,100);d.text(String.raw`\theta`,ox+20,60);if(s.motion==='forced')d.arrow(70,oy+b-12,ox+b*Math.sin(angle)-4,oy+b-12,'F');break;
    }
    case 'disk': {
      disk(150,95,42,angle,'J');d.pivot(150,95,'');d.spring(25,53,150+42*angle,53,'k');d.line(150+42*angle,53,150,53);d.spring(150-42*angle,137,275,137,'c',true);d.line(150,137,150-42*angle,137);d.line(25,40,25,67,c.muted);d.line(275,123,275,151,c.muted);d.text('r',173,81);break;
    }
    case 'vertical-beam':{
      const ox=155,oy=132,L=140,topY=oy-.75*L,bottomY=oy+.25*L;const tx=ox+.75*L*angle,bx=ox-.25*L*angle;
      d.line(tx,topY,bx,bottomY);d.line(tx+5,topY,bx+5,bottomY);d.pivot(ox,oy);d.spring(30,topY,tx,topY,'c',true);d.spring(tx,topY,270,topY,'k');d.spring(bx,bottomY,270,bottomY,'2k');d.line(30,topY-10,30,topY+10,c.muted);d.line(270,15,270,180,c.muted);d.circle(ox+.25*L*angle,oy-.25*L,3);d.text('G',ox-15,oy-.25*L);d.text(String.raw`\theta`,ox+24,oy-17);break;
    }
    case 'bellcrank':{
      const ox=208,oy=154,scale=102/v.l1,l1=102,l2=scale*v.l2,R=scale*v.r,phi=angle;const topX=ox-l1*phi,topY=oy-l1,endX=ox+l2,endY=oy-l2*phi;const xSphere=91-.5*l1*phi,ySphere=oy-l1+R;
      disk(xSphere,ySphere,R,(xSphere-91)/R,String.raw`m_1,J_1`);d.line(30,ySphere+R,130,ySphere+R,c.muted);d.spring(18,ySphere,xSphere-R,ySphere,String.raw`k_1`);d.line(18,ySphere-15,18,ySphere+15,c.muted);d.line(xSphere,ySphere-R,topX,topY);d.line(topX,topY,ox,oy);d.line(ox,oy,endX,endY);d.pivot(ox,oy);d.spring(endX,endY,endX,185,String.raw`k_2`);d.support(endX,185);d.text(String.raw`l_1`,ox+17,102);d.text(String.raw`l_2`,235,136);d.text(String.raw`J_O`,185,164);break;
    }
    case 'rack':{
      const rx=105,scale=77.5/v.l,dx=scale*u.q,R=scale*v.r,ry=78-dx;d.block(rx-10,ry-25,20,66,String.raw`m_1`);disk(rx-10-R,83,R,-u.q/v.r,'');disk(rx+10+R,83,R,u.q/v.r,'');d.spring(rx,16,rx,ry-25,'k');d.support(rx,16);const leftY=145-dx,rightY=145+dx;d.line(rx,ry+41,rx,leftY);d.line(rx,leftY,260,rightY);d.line(rx,leftY+5,260,rightY+5);d.pivot(182.5,147);d.spring(260,65,260,rightY,'k');d.support(260,65);d.text(String.raw`m_2`,220,135);d.text(String.raw`J_{ro}`,76,114);d.text(String.raw`J_{ro}`,134,114);d.text('l',141,172);d.text('l',224,172);d.arrow(44,52,44,24,'x');break;
    }
    case 'incline':{
      const R=23,scale=R/v.r,dx=scale*u.q,dy2=scale*u.q2,cx=122+dx*Math.cos(Math.PI/6),cy=112-dx*.5;d.line(45,183.02,208,88.91,c.muted);disk(cx,cy,R,u.q/v.r,String.raw`m_1`);d.spring(24,168.58,cx-R*.866,cy+R*.5,String.raw`k_1`);const tx=cx-R*.5,ty=cy-R*.866,wireX=tx+dx*.866,wireY=ty-dx*.5,endX=205+dy2*.866,endY=37.52-dy2*.5;d.line(tx,ty,wireX,wireY);d.spring(wireX,wireY,endX,endY,String.raw`k_2`);d.line(endX,endY,235,20.2);d.circle(243,24,9);const massY=103+dy2;d.line(252,24,252,massY);d.block(236,massY,32,36,String.raw`m_2`);d.arrow(95,65,130,45,String.raw`x_1`);d.arrow(283,109,283,144,String.raw`x_2`);d.text(String.raw`30^\circ`,180,166);break;
    }
    case 'torsion':{
      const a=u.q,b=u.q2;d.line(63,90,236,90,c.muted);disk(65,90,40,a,String.raw`J_1`);disk(235,90,40,b,String.raw`J_2`);for(let i=0;i<16;i++){const z=i/15,x=65+170*z,theta=a+(b-a)*z;d.line(x,90,x,90-20*Math.sin(theta),c.accent);}d.text(String.raw`k_T,L`,150,51);if(u.mode===2){const n=65+170*2/3;d.circle(n,90,4);d.text('N',n,130);}break;
    }
    case 'pulley':{
      const cx=174,cy=65,r=35,scale=r/(2*(v.r||.1)),dx=scale*u.q;disk(cx,cy,r,u.q/(2*(v.r||.1)),String.raw`J_O`);d.circle(cx,cy,r/2);d.pivot(cx,cy,'');d.spring(28,cy-r/2,cx+dx/2,cy-r/2,String.raw`k_2`);d.line(cx+dx/2,cy-r/2,cx,cy-r/2);d.line(28,40,28,62,c.muted);const my=116+dx;d.line(cx+r,cy,cx+r,my);d.block(cx+r-20,my,40,26,'m');d.spring(cx+r-12,my+26,cx+r-12,182,String.raw`k_1`);d.spring(cx+r+14,my+26,cx+r+14,182,'c',true);d.support(cx+r,182);d.arrow(cx+r+36,my-12,cx+r+36,my+15,'F');d.text('r',cx-12,cy+9);d.text('2r',cx+20,cy+15);break;
    }
    case 'rolling-pendulum':{
      const L=108,scale=L/v.L,cx=148+scale*u.q,cy=58,R=scale*v.R,theta=u.q2,endX=cx-L*theta,endY=cy+L;d.line(58,cy+R,245,cy+R,c.muted);disk(cx,cy,R,u.q/v.R,'');d.line(cx,cy,endX,endY);d.line(cx+4,cy,endX+4,endY);d.circle(cx,cy,3);d.text(String.raw`m_1,R`,cx-52,cy-18);d.text(String.raw`m_2,L`,cx+35,cy+78);d.arrow(125,16,175,16,'x');d.circle(148,cy+R,4);d.text(String.raw`N_c`,127,cy+R+13);if(u.mode===2){const n=L*.125;d.circle(cx-n*theta,cy+n,4);d.text(String.raw`N_b`,cx+20,cy+n);}break;
    }
    case 'rotor-slide':{
      const cx=69,cy=107,R=33,scale=R/v.R,theta=u.q2;disk(cx,cy,R,theta,'J');d.pivot(cx,cy,'');d.moment(cx,cy,String.raw`k_T`);const bx=190+scale*u.q;d.block(bx-22,65,44,40,'m');d.line(cx,cy-R,cx+R*theta,cy-R);d.spring(cx+R*theta,cy-R,bx-22,75,'2k');d.spring(bx+22,75,280,75,'k');d.line(280,58,280,90,c.muted);d.line(155,120,235,120,c.muted);d.circle(bx-12,115,5);d.circle(bx+12,115,5);break;
    }
    case 'two-mass':{
      const x1=116+q,x2=228+q2;d.line(20,62,20,133,c.muted);d.block(x1-22,72,44,43,String.raw`m_1`);d.block(x2-22,72,44,43,String.raw`m_2`);d.spring(20,92,x1-22,92,String.raw`k_1`);d.spring(x1+22,92,x2-22,92,String.raw`k_2`);d.line(55,137,278,137,c.muted);d.arrow(98,50,135,50,String.raw`x_1`);d.arrow(212,50,249,50,String.raw`x_2`);break;
    }
    case 'free-beam':{
      const scale=230/(3*v.l),at=(x:number)=>106-scale*u.q-(x-35)*u.q2;
      const x1=35+230/3,x2=35+460/3;d.line(35,at(35),265,at(265));d.spring(35,22,35,at(35),'k');d.spring(265,22,265,at(265),'k');d.support(35,22);d.support(265,22);d.circle(x1,at(x1),10,true);d.circle(x2,at(x2),15,true);d.text('m',x1,at(x1)+25);d.text('2m',x2,at(x2)+29);d.arrow(16,125,16,88,'y');d.text(String.raw`l\qquad l\qquad l`,150,166);break;
    }
    case 'absorber':{
      const yy=103-q,ya=36-q2;d.block(80,yy,140,34,'m');d.block(133,ya,34,24,String.raw`m_a`);d.spring(150,ya+24,150,yy,String.raw`k_a`);d.spring(104,yy+34,104,181,'k');d.support(104,181);d.arrow(242,yy+26,242,yy-15,'F');d.arrow(270,70,270,33,String.raw`+x`);break;
    }
  }
}

export function drawFbd(ctx:CanvasRenderingContext2D,area:[number,number,number,number],s:Scene,c:Colors,labels:DiagramMathLabel[]){
  const d=painter(ctx,...area,c,labels),v=s.values;
  const smallMass=(x:number,y:number,label:string)=>d.block(x-17,y-15,34,30,label);
  const inertial=(x:number,y:number,label=String.raw`m\ddot{x}`)=>d.arrow(x,y,x-47,y,label,true);
  if(s.geometry==='vertical-mass'){
    d.block(125,72,50,42,'m');d.arrow(150,72,150,21,'');d.text(String.raw`k(\delta_s+x)`,205,39);d.arrow(150,114,150,166,'mg');d.arrow(150,93,150,56,'',true);d.text(String.raw`m\ddot{x}`,86,61,c.inertia);d.arrow(246,121,246,162,String.raw`+x`);return;
  }
  if(['beam','vertical-beam','pendulum','disk'].includes(s.geometry)){
    if(s.geometry==='beam'){
      const p=v.pivot??0,left=40,right=264,px=left+(right-left)*p,y=88,L=v.L||4,sign=p===1?-1:1;
      d.line(left,y,right,y);d.circle(px,y,4);d.text('O',px-16,y-18);
      const ca=px+sign*v.a/L*(right-left),kb=px+sign*v.b/L*(right-left),direction=v.rotor?-1:1;
      for(const [point,label] of [[ca,String.raw`F_c`],[kb,String.raw`F_k`]] as const){
        const end=y-38*Math.sign(direction*(point-px));
        d.arrow(point,y,point,end,'');d.text(label,point+18,(y+end)/2,c.accent);
      }
      if(v.rotor){d.arrow(right,y,right,y-42,'');d.text(String.raw`F_u`,right+18,y-21,c.accent);}
      // Give each pin label its own space. Reactions still act at O with the
      // same positive directions; their drawn lengths carry no force scale.
      d.arrow(px,y,px+29,y,'');d.text(String.raw`R_x`,px+14.5,y-22,c.accent);
      d.arrow(px,y,px,y+60,'');d.text(String.raw`R_y`,px-22,y+44,c.accent);
      // A couple is a free vector. Move this equivalent inertia couple clear
      // of the pin, preserving its sense and its moment about O.
      d.moment(150,160,'',true,!!v.rotor);d.text(String.raw`I_O\ddot{\theta}`,230,166,c.inertia);
    }else if(s.geometry==='vertical-beam'){
      const ox=148,oy=130,dx=24,gx=ox+dx/3,gy=95;
      d.line(ox+dx,25,ox-dx/3,165);d.line(ox,24,ox,181,c.line,true);d.circle(ox,oy,4);d.text('O',128,132);
      d.arrow(ox+dx,25,ox+dx-51,25,String.raw`F_k+F_c`);d.arrow(ox-dx/3,165,ox-dx/3+50,165,String.raw`F_{2k}`);
      d.arrow(gx,gy,gx,gy+35,'mg');d.circle(gx,gy,2);d.text('G',gx+17,gy-5);
      d.moment(218,93,'',true);d.text(String.raw`I_O\ddot{\theta}`,239,134,c.inertia);
      d.arrow(ox,oy,ox+29,oy,String.raw`R_x`);d.arrow(ox,oy,ox,176,'');d.text(String.raw`R_y`,126,154);
      d.line(gx,gy+36,gx,180,c.line,true);d.line(ox,179,gx,179,c.muted);d.text(String.raw`(L/4)\theta`,111,181);
    }else if(s.geometry==='pendulum'){
      const ox=153,oy=25,px=174,py=155,at=(arm:number)=>[ox+(px-ox)*arm/v.L,oy+(py-oy)*arm/v.L] as const;
      const [ax,ay]=at(v.a),[bx,by]=at(v.b);
      d.line(ox,oy,px,py);d.circle(ox,oy,4);d.circle(px,py,10,true);
      if(Math.abs(v.a-v.b)<1e-10)d.arrow(ax,ay,ax-63,ay,String.raw`F_k+F_c`);
      else{d.arrow(ax,ay,ax-54,ay,String.raw`F_k`);d.arrow(bx,by,bx-54,by,String.raw`F_c`);}
      if(s.motion==='forced')d.arrow(bx,by,bx+52,by,'F');
      d.arrow(px,py,px,184,'mg');d.moment(226,102,String.raw`I_O\ddot{\theta}`,true,true);
      d.arrow(ox,oy,ox+29,oy,String.raw`R_x`);d.arrow(ox,oy,ox,5,'');d.text(String.raw`R_y`,133,10);d.text('O',137,31);
    }else{
      d.circle(150,91,42,true);d.circle(150,91,3);d.arrow(150,49,92,49,String.raw`F_k`);d.arrow(150,133,208,133,String.raw`F_c`);d.moment(150,91,String.raw`J\ddot{\theta}`,true);d.arrow(150,91,180,91,String.raw`R_x`);d.arrow(150,91,150,68,String.raw`R_y`);
    }return;
  }
  if(s.geometry==='torsion'){
    for(const [x,index] of [[78,1],[224,2]]){d.circle(x,81,30,true);d.text(`J_{${index}}`,x,81);d.moment(x,81,'T',false,index===1);d.moment(x,136,String.raw`J_{${index}}\ddot{\theta}_{${index}}`,true);}return;
  }
  if(s.geometry==='rack'){
    d.block(38,35,32,66,String.raw`m_1`);d.arrow(54,35,54,59,'');d.text(String.raw`F_k`,54,22);d.arrow(38,60,38,91,'');d.text(String.raw`T_1`,21,78);d.arrow(70,60,70,91,'');d.text(String.raw`T_2`,89,78);d.arrow(54,101,54,145,'P');d.arrow(54,72,54,96,'',true);d.text(String.raw`m_1\ddot{x}`,88,106,c.inertia);
    d.circle(158,52,18);d.text(String.raw`J_{ro}`,158,52);d.arrow(176,52,176,18,String.raw`T_1`);d.arrow(158,52,158,79,'');d.text(String.raw`R_1`,135,68);d.moment(158,52,String.raw`J_{ro}\ddot{\theta}_1`,true,true);
    d.circle(254,52,18);d.text(String.raw`J_{ro}`,254,52);d.arrow(236,52,236,18,String.raw`T_2`);d.arrow(254,52,254,79,'');d.text(String.raw`R_2`,278,68);d.moment(254,52,String.raw`J_{ro}\ddot{\theta}_2`,true);
    d.line(128,129,280,129);d.circle(204,129,3);d.arrow(128,129,128,98,'P');d.arrow(280,129,280,98,String.raw`F_k`);d.moment(204,129,'',true);d.text(String.raw`J_O\ddot{\phi}`,160,164,c.inertia);d.arrow(204,129,204,177,'');d.text(String.raw`R_O`,226,171);return;
  }
  if(s.geometry==='bellcrank'){
    d.circle(81,79,27,true);d.text(String.raw`m_1,J_1`,69,24);d.arrow(81,52,130,52,'T');d.arrow(109,79,149,79,String.raw`F_1`);d.arrow(81,106,32,106,'');d.text('f',44,122);d.arrow(81,79,106,79,'',true);d.text(String.raw`m_1\ddot{u}`,128,104,c.inertia);d.moment(81,79,String.raw`J_1\ddot{\varphi}`,true,true);
    d.line(217,39,217,126);d.line(217,126,273,126);d.circle(217,126,3);d.arrow(217,39,174,39,'T');d.arrow(273,126,273,168,String.raw`F_2`);d.moment(224,83,String.raw`J_O\ddot{\theta}`,true,true);d.text('O',201,130);d.arrow(217,126,259,126,'');d.text(String.raw`R_x`,252,143);d.arrow(217,126,217,172,'');d.text(String.raw`R_y`,194,161);return;
  }
  if(s.geometry==='pulley'){
    d.circle(80,79,32);d.circle(80,79,16);d.arrow(112,79,112,121,'');d.text('T',132,107);d.arrow(80,63,30,63,String.raw`F_{k2}`);d.arrow(80,79,112,79,'');d.text(String.raw`R_x`,100,93);d.arrow(80,79,80,38,'');d.text(String.raw`R_y`,99,28);d.moment(80,79,String.raw`J_O\ddot{\theta}`,true);
    smallMass(226,99,'m');d.arrow(226,84,226,28,'T');d.arrow(210,99,210,59,'');d.text(String.raw`F_{k1}`,190,72);d.arrow(243,99,243,59,'');d.text(String.raw`F_c`,262,72);d.arrow(226,99,226,77,'',true);d.text(String.raw`m\ddot{x}`,226,143,c.inertia);d.arrow(268,99,268,137,'F');d.arrow(287,144,287,174,String.raw`+x`);return;
  }
  if(s.geometry==='incline'){
    d.circle(81,88,27);d.text(String.raw`m_1`,81,82);d.arrow(68,64,115,37,'T');d.arrow(57,102,20,124,String.raw`F_1`);d.arrow(94,111,132,88,'f');d.moment(81,88,String.raw`J_G\ddot{\varphi}`,true);d.arrow(81,88,44,109,'',true);d.text(String.raw`m_1\ddot{x}_1`,72,151,c.inertia);
    smallMass(230,89,String.raw`m_2`);d.arrow(230,74,230,30,'T');d.arrow(230,89,230,62,'',true);d.text(String.raw`m_2\ddot{x}_2`,230,145,c.inertia);return;
  }
  if(s.geometry==='rolling-pendulum'){
    d.circle(72,75,27);d.text(String.raw`m_1`,104,37);d.arrow(72,102,118,102,'f');d.arrow(45,75,10,75,'H');d.moment(72,75,'',true);d.text(String.raw`J_G\ddot{\varphi}`,136,56,c.inertia);d.arrow(72,102,72,23,'');d.text('N',53,27);d.arrow(72,75,72,134,'');d.text(String.raw`m_1g+V`,119,128);d.arrow(72,75,46,75,'',true);d.text(String.raw`m_1\ddot{x}`,72,146,c.inertia);
    const pinX=236,gx=224,gy=89;
    d.line(pinX,27,212,151);d.line(pinX,28,pinX,162,c.line,true);d.circle(pinX,27,3);d.circle(gx,gy,3);d.text('G',242,89);
    d.arrow(pinX,27,283,27,'H');d.arrow(pinX,27,pinX,4,'');d.text('V',256,10);
    d.arrow(gx,gy,gx,126,String.raw`m_2g`);inertial(gx,gy,String.raw`m_2\ddot{x}_G`);d.moment(262,135,String.raw`I_G\ddot{\theta}`,true);
    d.line(gx,gy+38,gx,164,c.line,true);d.line(gx,162,pinX,162,c.muted);d.text(String.raw`(L/2)\theta`,199,178);return;
  }
  if(s.geometry==='rotor-slide'){
    d.circle(74,87,28);d.arrow(74,59,127,59,String.raw`F_{2k}`);d.arrow(74,87,110,87,'');d.text(String.raw`R_x`,111,104);d.arrow(74,87,74,40,'');d.text(String.raw`R_y`,51,31);d.moment(74,87,String.raw`k_T\theta`);d.moment(74,141,String.raw`J_G\ddot{\theta}`,true);
    smallMass(226,87,'m');d.arrow(209,76,166,76,String.raw`F_{2k}`);d.arrow(209,96,166,96,String.raw`F_k`);d.arrow(226,87,181,87,'',true);d.text(String.raw`m\ddot{x}`,226,145,c.inertia);return;
  }
  if(s.geometry==='free-beam'){
    d.line(25,89,276,89);d.circle(108,89,8,true);d.circle(192,89,13,true);d.arrow(25,89,25,137,String.raw`F_L`);d.arrow(276,89,276,137,String.raw`F_R`);d.arrow(108,89,108,142,String.raw`ma_1`,true);d.arrow(192,89,192,142,String.raw`2ma_2`,true);d.text(String.raw`l\qquad l\qquad l`,150,171);return;
  }
  if(s.geometry==='absorber'){
    smallMass(80,83,'m');smallMass(225,83,String.raw`m_a`);d.arrow(65,98,65,145,String.raw`F_1`);d.arrow(95,98,95,145,String.raw`F_2`);d.arrow(80,68,80,23,'F');d.arrow(80,83,80,119,'',true);d.text(String.raw`m\ddot{x}`,127,121,c.inertia);d.arrow(225,68,225,23,String.raw`F_2`);d.arrow(225,83,225,125,'',true);d.text(String.raw`m_a\ddot{x}_a`,265,129,c.inertia);return;
  }
  if(s.geometry==='two-mass'){
    smallMass(80,83,String.raw`m_1`);smallMass(225,83,String.raw`m_2`);d.arrow(63,72,20,72,String.raw`F_1`);d.arrow(63,94,20,94,String.raw`F_2`);d.arrow(242,94,285,94,String.raw`F_2`);d.arrow(80,83,33,83,'',true);d.arrow(225,83,178,83,'',true);d.text(String.raw`m_1\ddot{x}_1`,80,143,c.inertia);d.text(String.raw`m_2\ddot{x}_2`,225,143,c.inertia);return;
  }
  if(s.geometry==='base'||s.geometry==='rotors'){
    d.block(120,64,62,44,s.geometry==='rotors'?'M':'m');d.arrow(127,108,127,158,String.raw`F_k`);if(s.model.damping)d.arrow(176,108,176,158,String.raw`F_c`);d.arrow(151,87,151,132,'',true);d.text(s.geometry==='rotors'?String.raw`M\ddot{x}`:String.raw`m\ddot{x}`,199,124,c.inertia);if(s.geometry==='rotors')d.arrow(151,64,151,18,String.raw`F_u`);d.arrow(240,78,240,32,String.raw`+x`);return;
  }
  smallMass(154,89,'m');d.arrow(137,78,77,78,String.raw`F_k`);if(s.model.damping||s.motion==='coulomb')d.arrow(137,101,77,101,s.motion==='coulomb'?String.raw`F_\mu`:String.raw`F_c`);d.arrow(154,89,109,89,'',true);d.text(String.raw`m\ddot{x}`,154,144,c.inertia);if(s.motion==='forced')d.arrow(171,89,235,89,'F');d.text(String.raw`+x`,228,34);d.arrow(242,34,278,34,'');
}
