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

const sub = (u, v) => [u[0] - v[0], u[1] - v[1]];
const dot = (u, v) => u[0] * v[0] + u[1] * v[1];
const mul = (u, k) => [u[0] * k, u[1] * k];
const solve2 = (u, v, r, s) => {
  const d = u[0] * v[1] - v[0] * u[1]; // nonzero on the allowed branch
  return [(r * v[1] - s * u[1]) / d, (s * u[0] - r * v[0]) / d];
};
export const illustrativeRate = Math.PI / 8;

// Differentiate the rigid-length constraints, not the pixel positions. The
// constant input rate is a teaching assumption; geometry is dimensionless.
export function windowMotion(rawAngle, rate = illustrativeRate) {
  const p = windowPose(rawAngle);
  const b = p.P2, c = p.P3, s = p.P4, u = p.P1;
  const vb = mul([-b[1], b[0]], rate);
  const ab = mul(b, -(rate ** 2));
  const vc = mul(vb, .7), ac = mul(ab, .7);
  const brace = sub(s, c);
  const vs = [0, dot(brace, vc) / brace[1]];
  const vr = sub(vs, vc);
  const as = [0, (dot(brace, ac) - dot(vr, vr)) / brace[1]];
  const sash = sub(u, b), coupling = sub(u, s);
  const vu = solve2(sash, coupling, dot(sash, vb), dot(coupling, vs));
  const vub = sub(vu, vb), vus = sub(vu, vs);
  const au = solve2(sash, coupling, dot(sash, ab) - dot(vub, vub), dot(coupling, as) - dot(vus, vus));
  return {
    angle: p.angle, rate,
    velocity: {P1:vu, P2:vb, P3:vc, P4:vs, P5:[0,0]},
    acceleration: {P1:au, P2:ab, P3:ac, P4:as, P5:[0,0]},
  };
}
