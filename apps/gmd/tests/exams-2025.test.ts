import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import { uts1Problems2025 } from '../src/content/exams-2025-uts1';
import { uts2Problems2025 } from '../src/content/exams-2025-uts2';
import { uasProblems2025 } from '../src/content/exams-2025-uas';
import { getScene } from '../src/simulations/scenes';
import { freeResponse, forcedResponse, modalResponse, symmetricModes, type Pair, type Symmetric2 } from '../src/lib/models';

const near = (actual: number, expected: number, tolerance = 1e-7) => {
  assert.ok(Number.isFinite(actual), `Nonfinite result: ${actual}`);
  assert.ok(Math.abs(actual - expected) <= tolerance * Math.max(1, Math.abs(expected)), `${actual} != ${expected}`);
};
const quadratic = ([a, b, d]: Symmetric2, [x, y]: Pair) => a * x * x + 2 * b * x * y + d * y * y;
const all = [uts1Problems2025, uts2Problems2025, uasProblems2025].flatMap(group => Object.values(group).flat());

test('all ten 2025 source questions retain their exam sequence and source page spans', () => {
  assert.equal(all.length, 10);
  assert.equal(new Set(all.map(problem => problem.id)).size, 10);
  for (const [term, numbers] of [['UTS 1', [1, 2, 3]], ['UTS 2', [1, 2, 3, 4]], ['UAS', [1, 2, 3]]] as const) {
    assert.deepEqual(all.filter(problem => problem.exam?.term === term).map(problem => problem.exam!.number).sort(), numbers);
  }
  const spans: Record<string, number[]> = {
    '2025-uts1-q1': [1], '2025-uts1-q2': [1, 2], '2025-uts1-q3': [2],
    '2025-uts2-q1': [1], '2025-uts2-q2': [1, 2], '2025-uts2-q3': [2], '2025-uts2-q4': [2, 3],
    '2025-uas-q1': [1], '2025-uas-q2': [1, 2], '2025-uas-q3': [2],
  };
  for (const problem of all) {
    assert.equal(problem.exam?.year, 2025);
    assert.deepEqual(problem.sourceDetails?.pages, spans[problem.id]);
    assert.ok(problem.sourceDetails?.original && problem.sourceDetails.url.startsWith('https://drive.google.com/'));
    assert.ok(problem.given?.length && problem.asked && problem.assumptions?.length);
    assert.ok(problem.steps.length >= 4);
  }
});

test('all 2025 math fragments parse in the production KaTeX renderer', () => {
  const visit = (value: unknown) => {
    if (typeof value === 'string') {
      for (const match of value.matchAll(/\$\$([\s\S]*?)\$\$|(?<!\$)\$([^$\n]+)\$(?!\$)/g)) {
        assert.doesNotThrow(() => katex.renderToString(match[1] ?? match[2], { throwOnError: true, strict: 'ignore' }), match[0]);
      }
    } else if (Array.isArray(value)) value.forEach(visit);
    else if (value && typeof value === 'object') Object.values(value).forEach(visit);
  };
  all.forEach(visit);
});

test('UTS 1 rack energy includes both gears and the full 2l uniform bar', () => {
  // The source is symbolic. The scene values are examples; the two-gear count
  // and the geometric ratios are the source facts being checked here.
  const scene = getScene('2025-uts1-q1');
  const { m1, m2, J, r, l, k } = scene.values;
  const x = .013, velocity = .19, omegaGear = velocity / r, omegaBar = velocity / l;
  const inertiaBar = m2 * (2 * l) ** 2 / 12;
  const kinetic = .5 * m1 * velocity ** 2 + 2 * (.5 * J * omegaGear ** 2) + .5 * inertiaBar * omegaBar ** 2;
  const potential = .5 * k * x ** 2 + .5 * k * (-x) ** 2;
  near(.5 * scene.model.mass * velocity ** 2, kinetic);
  near(.5 * scene.model.stiffness * x ** 2, potential);
  assert.equal(scene.sample, true);
});

test('UTS 1 two measured peaks recover physical c and k and the next release peak', () => {
  // UTS 1, pp. 1–2: 0.20 deg and 0.11 deg separated by 0.46 s;
  // m = 1 kg, L = 4 m, spring arm a = 1 m, damper arm L.
  const first = .20, next = .11, period = .46, m = 1, L = 4, springArm = 1;
  const alpha = Math.log(first / next) / period, wd = 2 * Math.PI / period;
  const wn = Math.hypot(alpha, wd), zeta = alpha / wn, inertia = m * L ** 2 / 3;
  const c = 2 * inertia * alpha / L ** 2, k = inertia * wn ** 2 / springArm ** 2;
  near(zeta, .0947208972); near(wd, 13.6590984939); near(wn, 13.7207889446);
  near(c, .8664304359); near(k, 1004.0536026);
  const scene = getScene('2025-uts1-q2');
  near(scene.values.c, c); near(scene.values.k, k);
  near(scene.model.mass, inertia); near(scene.model.damping, c * L ** 2); near(scene.model.stiffness, k * springArm ** 2);
  near(scene.amplitude, first * Math.PI / 180);
  const released = freeResponse(scene.model, 0, scene.amplitude);
  const secondPeak = freeResponse(scene.model, period, scene.amplitude);
  near(released.v, 0); near(secondPeak.v, 0);
  near(secondPeak.q * 180 / Math.PI, next);
  assert.ok(secondPeak.a < 0);
});

test('UTS 2 machine uses total M=500 kg, squared torque arms, and the force path requested', () => {
  // Only M=500 is numeric in the source. Other scene parameters are explicitly
  // examples, tested against the source geometry L/2 and L/4.
  const scene = getScene('2025-uts2-q1');
  const { M, m, L, k, c } = scene.values;
  assert.equal(M, 500); assert.equal(scene.sample, true);
  const inertia = M * L ** 2 + m * L ** 2 / 12 + m * (L / 2) ** 2;
  near(scene.model.mass, inertia);
  near(scene.model.stiffness, k * (L / 2) ** 2);
  near(scene.model.damping, c * (L / 4) ** 2);
  const w = scene.model.omega!;
  const response = forcedResponse(scene.model, .13);
  near(inertia * response.a + c * (L / 4) ** 2 * response.v + k * (L / 2) ** 2 * response.q, response.input);
  const springForceAmplitude = k * L / 2 * response.amplitude;
  const damperForceAmplitude = c * L / 4 * w * response.amplitude;
  const forceAmplitude = Math.hypot(springForceAmplitude, damperForceAmplitude);
  const phaseOffset = Math.atan2(damperForceAmplitude, springForceAmplitude);
  const timeAtForceMaximum = (Math.PI / 2 + response.phase - phaseOffset) / w;
  const peak = forcedResponse(scene.model, timeAtForceMaximum);
  near(k * L / 2 * peak.q + c * L / 4 * peak.v, forceAmplitude);
  assert.ok(forceAmplitude < springForceAmplitude + damperForceAmplitude);
});

test('UTS 2 rolling cylinder uses the top-tangent displacement and symmetric spring coupling', () => {
  const scene = getScene('2025-uts2-q2');
  const { m1, m2, r, k1, k2 } = scene.values;
  assert.ok(scene.mass2 && scene.stiffness2);
  const velocity: Pair = [.13, -.07], displacement: Pair = [.012, -.018];
  const inertia = .5 * m1 * r ** 2;
  const kinetic = .5 * m1 * velocity[0] ** 2 + .5 * inertia * (velocity[0] / r) ** 2 + .5 * m2 * velocity[1] ** 2;
  const top = displacement[0] + r * (displacement[0] / r);
  const stretch2 = displacement[1] - top;
  const potential = .5 * k1 * displacement[0] ** 2 + .5 * k2 * stretch2 ** 2;
  near(.5 * quadratic(scene.mass2, velocity), kinetic);
  near(.5 * quadratic(scene.stiffness2, displacement), potential);
  near(scene.stiffness2[0] * scene.stiffness2[2] - scene.stiffness2[1] ** 2, k1 * k2);
  for (const mode of symmetricModes(scene.mass2, scene.stiffness2)) assert.ok(mode.lambda > 0);
});

test('UTS 2 source torsion matrices give a zero mode, a sqrt(6) mode, and the correct node', () => {
  const scene = getScene('2025-uts2-q3');
  assert.deepEqual(scene.mass2, [1, 0, 2]); assert.deepEqual(scene.stiffness2, [4, -4, 4]);
  const modes = symmetricModes(scene.mass2!, scene.stiffness2!);
  near(modes[0].omega, 0); near(modes[0].vector[0] / modes[0].vector[1], 1);
  near(modes[1].omega, Math.sqrt(6)); near(modes[1].omega / (2 * Math.PI), .3898484006);
  near(modes[1].vector[0] / modes[1].vector[1], -2);
  const [left, right] = modes[1].vector, length = .8;
  const node = -length * left / (right - left);
  near(node, .533333333333); near(left + (right - left) * node / length, 0);
  near(1 * left + 2 * right, 0);
  for (const mode of modes) {
    const [a, b] = mode.vector;
    near(4 * (a - b) - mode.lambda * a, 0);
    near(4 * (b - a) - mode.lambda * 2 * b, 0);
  }
});

test('UTS 2 graph spans two cycles in 67 ms and high-frequency phase keeps quadrant II', () => {
  const span = .067, intervals = 2, fd = intervals / span;
  near(fd, 29.8507462687); near(60 * fd, 1791.04477612);
  const trace = getScene('2025-uts2-q4-trace');
  const alpha = trace.model.damping / (2 * trace.model.mass);
  const wd = Math.sqrt(trace.model.stiffness / trace.model.mass - alpha ** 2);
  near(wd / (2 * Math.PI), fd);
  near(trace.values.tracePeriod * intervals, span);
  const wn = 2 * Math.PI * fd, zeta = .03;
  for (const ratio of [1.0001, 1.2, 3, 100]) {
    const motion = forcedResponse({ mass: 1, damping: 2 * zeta * wn, stiffness: wn ** 2, force: 1, omega: ratio * wn }, 0);
    assert.ok(motion.phase > Math.PI / 2 && motion.phase < Math.PI);
    near(motion.phase, Math.atan2(2 * zeta * ratio, 1 - ratio ** 2));
  }
  const almostResonant = Math.atan2(2 * zeta * 1.0001, 1 - 1.0001 ** 2);
  assert.ok(almostResonant < 91 * Math.PI / 180, 'Small positive damping does not make the phase 180 degrees immediately above resonance.');
});

test('UAS offset bar satisfies source initial data and independent closed-form derivatives', () => {
  // UAS p.1: m=3, L=4, c=6, k=1, pivot L/4, theta0=.1, v0=0.
  const scene = getScene('2025-uas-q1');
  const m = 3, L = 4, c = 6, k = 1;
  const inertia = m * L ** 2 / 12 + m * (L / 4) ** 2;
  const damping = c * (L / 4) ** 2, stiffness = k * (3 * L / 4) ** 2;
  near(inertia, 7); near(damping, 6); near(stiffness, 9);
  near(scene.model.mass, inertia); near(scene.model.damping, damping); near(scene.model.stiffness, stiffness);
  const alpha = 3 / 7, wd = 3 * Math.sqrt(6) / 7, A = .1, B = .1 / Math.sqrt(6);
  for (const time of [0, .17, 1, 3, 7]) {
    const co = Math.cos(wd * time), si = Math.sin(wd * time), decay = Math.exp(-alpha * time);
    const q = decay * (A * co + B * si);
    const v = decay * ((-alpha * A + wd * B) * co + (-alpha * B - wd * A) * si);
    const a = decay * (((alpha ** 2 - wd ** 2) * A - 2 * alpha * wd * B) * co + ((alpha ** 2 - wd ** 2) * B + 2 * alpha * wd * A) * si);
    const actual = freeResponse(scene.model, time, .1, 0);
    near(actual.q, q); near(actual.v, v); near(actual.a, a);
    near(inertia * a + damping * v + stiffness * q, 0);
    near(inertia * v * a + stiffness * q * v, -damping * v ** 2);
  }
  near(freeResponse(scene.model, 0, .1, 0).a, -.9 / 7);
});

test('UAS pulley reflects the 2r:r radius ratio into energy and transmits only via k1 and c', () => {
  const scene = getScene('2025-uas-q2');
  const { m, J, r, k1, k2, c } = scene.values;
  const x = .02, velocity = .17, psi = x / (2 * r), psiDot = velocity / (2 * r);
  near(.5 * scene.model.mass * velocity ** 2, .5 * m * velocity ** 2 + .5 * J * psiDot ** 2);
  near(.5 * scene.model.stiffness * x ** 2, .5 * k1 * x ** 2 + .5 * k2 * (r * psi) ** 2);
  const w = scene.model.omega!, motion = forcedResponse(scene.model, .21);
  const tension = J * motion.a / (4 * r ** 2) + k2 * motion.q / 4;
  near(m * motion.a + c * motion.v + k1 * motion.q + tension, motion.input);
  near(2 * r * tension - k2 * (motion.q / 2) * r - J * motion.a / (2 * r), 0);
  const wantedForce = motion.amplitude * Math.hypot(k1, c * w);
  const forceUsingAllStiffness = motion.amplitude * Math.hypot(scene.model.stiffness, c * w);
  assert.ok(wantedForce < forceUsingAllStiffness);
});

test('UAS rolling pendulum source masses give negative inertial coupling and the correct modes', () => {
  const m1 = 10, R = .1, m2 = 5, L = .5, g = 9.81;
  const inertiaCylinder = .5 * m1 * R ** 2, inertiaRod = m2 * L ** 2 / 12, arm = L / 2;
  const A = m1 + inertiaCylinder / R ** 2 + m2;
  const B = m2 * arm, C = inertiaRod + m2 * arm ** 2, D = m2 * g * arm;
  const scene = getScene('2025-uas-q3');
  assert.ok(scene.mass2 && scene.stiffness2);
  [A, -B, C].forEach((expected, i) => near(scene.mass2![i], expected));
  [0, 0, D].forEach((expected, i) => near(scene.stiffness2![i], expected));
  const speed: Pair = [.12, -.07];
  const directKinetic = .5 * m1 * speed[0] ** 2 + .5 * inertiaCylinder * (speed[0] / R) ** 2
    + .5 * m2 * (speed[0] - arm * speed[1]) ** 2 + .5 * inertiaRod * speed[1] ** 2;
  near(.5 * quadratic(scene.mass2, speed), directKinetic);
  const modes = symmetricModes(scene.mass2, scene.stiffness2);
  near(modes[0].lambda, 0); near(modes[0].vector[1], 0);
  const reducedInertia = C - B ** 2 / A;
  near(modes[1].lambda, D / reducedInertia);
  near(modes[1].omega / (2 * Math.PI), .9578633108);
  const ratio = modes[1].vector[0] / modes[1].vector[1];
  near(ratio, .0625);
  near(A * ratio - B, 0); near(D - modes[1].lambda * (C - B * ratio), 0);
  for (const time of [0, .08, .31, .77]) {
    const motion = modalResponse(scene.mass2, scene.stiffness2, 2, time, .05);
    near(A * motion.a[0] - B * motion.a[1], 0);
    near(-B * motion.a[0] + C * motion.a[1] + D * motion.q[1], 0);
    near(motion.q[0] - .0625 * motion.q[1], 0);
  }
});

test('rolling-body nodes distinguish linear displacement from a changing instantaneous contact', () => {
  // UAS Q3 uses small-angle modal kinematics. The material point at the bottom
  // in the reference position has zero first-order motion for either mode.
  // Its finite rolling path is not stationary, so it must not be confused with
  // the changing point of contact or described as exactly fixed at finite motion.
  const R = .1, x = .003, psi = x / R;
  near(x - R * psi, 0);
  const exactHorizontal = x - R * Math.sin(psi), exactVertical = R * (1 - Math.cos(psi));
  assert.ok(exactHorizontal > 0 && exactVertical > 0);
  near(exactHorizontal / (x ** 3 / (6 * R ** 2)), 1, 5e-5);
  near(exactVertical / (x ** 2 / (2 * R)), 1, 8e-5);
  const rodNode = .0625, theta = .04, centerDisplacement = rodNode * theta;
  near(centerDisplacement - rodNode * theta, 0);
  assert.ok(centerDisplacement - rodNode * Math.sin(theta) > 0);
  assert.ok(rodNode * (1 - Math.cos(theta)) > 0);
});
