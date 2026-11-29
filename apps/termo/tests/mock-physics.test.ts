import assert from 'node:assert/strict';
import test from 'node:test';
import d from '../src/content/mock-values.json';
const close = (actual: number, expected: number, tolerance = 1e-6) => assert.ok(Math.abs(actual - expected) < tolerance * Math.max(1, Math.abs(expected)), `${actual} differs from ${expected}`);
const h = (T: number) => .960 * T + .000075 * T * T;
const u = (T: number) => h(T) - .287 * T;
const ds = (T1: number, T2: number, pressureRatio: number) => .960 * Math.log(T2 / T1) + .00015 * (T2 - T1) - .287 * Math.log(pressureRatio);

test('supplied property states preserve throttle, cycle energy, and turbine feasibility', () => {
  const a = d.up1q1, c = d.up1q3, t = d.up2q1;
  close(a.f.H + a.quality * (a.g.H - a.f.H), a.exit.H);
  close(a.liquidMassRate, 2.4 * (1 - a.quality));
  close(c.q.reduce((a, b) => a + b, 0), c.netWork);
  assert.ok(c.netWork < 0, 'the water cycle consumes work');
  close(1 / c.states[0].D, 1 / c.states[1].D);
  close(1 / c.states[2].D, 1 / c.states[3].D);
  assert.ok(t.a.S < t.s1.S && t.etaA > 1, 'case A must be rejected before reporting turbine performance');
  assert.ok(t.b.S > t.s1.S && t.etaB > 0 && t.etaB < 1);
  close(t.wb, 565.0143835);
  close(t.etaB, .8159052346);
});

test('variable heat capacity integrates consistently through compressor and gas cycles', () => {
  const c = d.up2q2;
  close(c.w, h(540) - h(310) + (130 ** 2 - 40 ** 2) / 2000);
  close(c.ds, ds(310, 540, 6));
  close(c.ed, 300 * c.ds);
  assert.ok(c.ds > 0 && c.eta < 1);
  const q = d.up3q1, [T1, T2, T3, T4] = q.T;
  close(ds(T1, T2, q.p[1] / q.p[0]), 0);
  close(ds(T3, T4, q.p[3] / q.p[2]), 0);
  close(q.qin, h(T3) - h(T2));
  close(q.qout, u(T4) - u(T1));
  close(q.power, q.m * (q.qin - q.qout) * 2400 / 120);
  const b = d.up3q2;
  close(ds(b.T[0], b.T[1], 8), 0);
  close(ds(b.T[2], b.T4s, 1 / 8), 0);
  close((h(b.T[2]) - h(b.T[3])) / (h(b.T[2]) - h(b.T4s)), .88);
  close(b.w, b.wt - b.wc);
});

test('Rankine and refrigeration balances close with physically feasible efficiencies', () => {
  const r = d.up3q3, s = r.states;
  const qout = s[3].H - s[4].H;
  close(r.qin - qout, r.w);
  close(s[0].S, s[1].S, 2e-5);
  close(s[2].S, s[3].S, 2e-5);
  close(s[4].S, s[5].S, 2e-5);
  assert.ok(r.w > 0 && r.w < r.qin);
  const f = d.up3q4;
  close(f.q + f.w, .12 * (f.s2.H - f.s3.H));
  close(f.cop, f.q / f.w);
  assert.ok(f.eta > 0 && f.eta < 1);
  close(d.up2q3.copHP - d.up2q3.copR, 1);
  assert.ok(d.up2q3.copHP < d.up2q3.copHPmax);
});

test('psychrometric mixing conserves water and energy, including condensate enthalpy', () => {
  const m = d.up4q1;
  close(m.w3 * (m.m1 + m.m2), m.w1 * m.m1 + m.w2 * m.m2);
  close(m.h3 * (m.m1 + m.m2), m.h1 * m.m1 + m.h2 * m.m2);
  close(m.h3, 1.006 * m.T3 + m.w3 * (2501 + 1.86 * m.T3));
  assert.ok(m.T3 > 12 && m.T3 < 32 && m.rh3 > 0 && m.rh3 < 1);
  const c = d.up4q2;
  close(c.condensate, c.w1 - c.w2);
  close(c.qout, c.h1 - c.h2 - c.condensate * c.hf);
  assert.ok(c.qout > 0 && c.condensate > 0);
});

test('combustion uses formation energy, excess air, and absolute temperature', () => {
  const b = d.up4q3;
  // CH4 + 5 O2 + 18.8 N2 -> CO2 + 2 H2O + 3 O2 + 18.8 N2.
  close(5 * 2, 2 + 2 + 3 * 2);
  close(b.hp, b.hf.CO2 + b.dh850.CO2 + 2 * (b.hf.H2O + b.dh850.H2O) + 3 * b.dh850.O2 + 18.8 * b.dh850.N2);
  close(b.work + b.heatLoss, b.hf.CH4 - b.hp);
  close(b.heatLoss / b.work, .08);
  const f = d.up4q4;
  close(f.inletAirSensible, 3.5 * f.inletAirSpeciesSensible.O2 + 13.16 * f.inletAirSpeciesSensible.N2);
  close(f.target, -84680 - 2 * -393522.4 - 3 * -241826.4 + f.inletAirSensible);
  const total = (p: { CO2: number; H2O: number; N2: number }) => 2 * p.CO2 + 3 * p.H2O + 13.16 * p.N2;
  const lower = total(f.table['2400']), upper = total(f.table['2500']);
  const interpolated = 2400 + 100 * (f.target - lower) / (upper - lower);
  assert.ok(Math.abs(interpolated - f.T) < .05);
  close(f.TR, f.T * 1.8);
});
