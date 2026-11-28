// Illustrative, dimensionless, planar revolute/prismatic hinge geometry. The
// exam gives no lengths: this is one realization of the pictured topology,
// NOT a measurement of the fitting. +x right, +y up, rail at x=0.
export function windowPose(rawAngle) {
  const angle=Math.max(45,Math.min(78,Number.isFinite(rawAngle)?rawAngle:55));
  const theta=angle*Math.PI/180, B=[-Math.sin(theta),Math.cos(theta)];
  const C=[.7*B[0],.7*B[1]];
  const S=[0,C[1]+Math.sqrt(1.4**2-C[0]**2)]; // brace circle intersects guide
  const dx=-B[0],dy=S[1]-B[1],d=Math.hypot(dx,dy);
  const a=(1.65**2-.42**2+d*d)/(2*d);
  const h=Math.sqrt(1.65**2-a*a); // circle-circle intersection, same branch throughout
  const U=[B[0]+(a*dx-h*dy)/d,B[1]+(a*dy+h*dx)/d];
  return {angle,P1:U,P2:B,P3:C,P4:S,P5:[0,0]};
}
