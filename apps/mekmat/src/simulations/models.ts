export function beam(P:number,a:number,x:number){
 const L=4,b=L-a,A=P*b/L,B=P*a/L,y=(z:number)=>z<=a?P*b*z*(L*L-b*b-z*z)/(6*L*1600):P*a*(L-z)*(L*L-a*a-(L-z)**2)/(6*L*1600);
 return {A,B,V:x<a?A:-B,M:A*x-P*Math.max(0,x-a),mm:1000*y(x)};
}
export function mohr(sx:number,sy:number,t:number,theta:number){
 const C=(sx+sy)/2,D=(sx-sy)/2,R=Math.hypot(D,t),q=theta*Math.PI/90;
 return {C,R,sn:C+D*Math.cos(q)+t*Math.sin(q),tn:-D*Math.sin(q)+t*Math.cos(q),p1:C+R,p2:C-R};
}
export function shaft(P:number,T:number,d:number,rho:number){
 const A=Math.PI*d*d/4,J=Math.PI*d**4/32,sigma=P*1000/A,tau=T*1000*(d/2)*rho/J;
 return {sigma,tau,eq:Math.hypot(sigma,Math.sqrt(3)*tau),microstrain:sigma/200000*1e6};
}
