import assert from 'node:assert/strict';
import test from 'node:test';
import katex from 'katex';
import { PISTON_REFERENCE, polytropicPiston } from '../src/simulations/piston-model';
import { pistonLabSpec, withPistonLab, withPistonTranslations } from '../src/content/piston-lab';

function close(actual: number, expected: number, tolerance = 1e-9) {
  assert.ok(Math.abs(actual - expected) <= tolerance, actual + ' differs from ' + expected);
}

test('piston geometry and ideal-gas states preserve fixed mass and their pressure-volume relation', () => {
  const reference = PISTON_REFERENCE;
  for (const ratio of [0.5, 1, 1.5, 3]) {
    for (const exponent of [0, 0.5, 1, 1.4]) {
      const state = polytropicPiston(ratio, exponent);
      close(state.volume, Math.PI * reference.radius ** 2 * state.height);
      close(state.pressure * state.volume, state.mass * reference.gasConstant * state.temperature);
      close(state.pressure * state.volume ** exponent, reference.pressure * reference.volume ** exponent);
      close(state.mass, 0.003484320557491289, 1e-14);
      assert.ok(state.temperature >= 150 && state.temperature <= 900);
    }
  }
});

test('boundary work matches an independent numerical integral including the logarithmic limit', () => {
  for (const ratio of [0.5, 1.5, 3]) {
    for (const exponent of [0, 0.7, 1 - 1e-10, 1, 1 + 1e-10, 1.4]) {
      const reference = PISTON_REFERENCE;
      const width = reference.volume * (ratio - 1) / 2000;
      let integral = 0;
      for (let index = 0; index < 2000; index += 1) {
        const volume = reference.volume + (index + 0.5) * width;
        integral += reference.pressure * (reference.volume / volume) ** exponent * width;
      }
      const state = polytropicPiston(ratio, exponent);
      close(state.work, integral, 2e-8);
      assert.equal(Math.sign(state.work), Math.sign(ratio - 1));
    }
  }
});

test('isobaric, isothermal, and reversible adiabatic paths obey their independent energy limits', () => {
  for (const ratio of [0.5, 1, 2, 3]) {
    const isobaric = polytropicPiston(ratio, 0);
    close(isobaric.pressure, 100);
    close(isobaric.work, 100 * (isobaric.volume - 0.003));
    close(isobaric.heat, isobaric.mass * (0.7175 + 0.287) * (isobaric.temperature - 300));
    const isothermal = polytropicPiston(ratio, 1);
    close(isothermal.temperature, 300);
    close(isothermal.internalEnergy, 0);
    close(isothermal.work, 0.3 * Math.log(ratio));
    close(isothermal.heat, isothermal.work);
    const adiabatic = polytropicPiston(ratio, 1.4);
    close(adiabatic.heat, 0);
    close(adiabatic.internalEnergy, -adiabatic.work);
    close(adiabatic.heatCapacityRatio, 1.4);
  }
});

test('the material example labels synthetic values, renders thermal headings, and translates without changing physics', () => {
  const material = { id: 'termo-m02-material', kind: 'material' as const, slug: 'energy', title: 'Energy', body: 'Original lesson.' };
  const enhanced = withPistonLab([material])[0];
  for (const heading of ['KNOWN', 'FIND', 'SCHEMATIC', 'GIVEN DATA', 'ENGINEERING MODELS', 'ANALYSIS']) assert.ok(enhanced.body.includes('**' + heading + ':**'));
  const translated = withPistonTranslations({ [material.id]: { body: 'English lesson.' } })[material.id] as { body: string };
  for (const body of [enhanced.body, translated.body]) {
    for (const match of body.matchAll(/\$\$([\s\S]*?)\$\$|(?<!\\)\$([^$]+?)(?<!\\)\$/g)) {
      assert.doesNotThrow(() => katex.renderToString(match[1] ?? match[2], { throwOnError: true }));
    }
  }
  assert.equal(pistonLabSpec().playback, false);
  assert.equal(pistonLabSpec().data?.example, 1);
  assert.deepEqual(pistonLabSpec().data, pistonLabSpec(true).data);
  assert.deepEqual(pistonLabSpec().params.map(({ label, ...physics }) => physics), pistonLabSpec(true).params.map(({ label, ...physics }) => physics));
});
