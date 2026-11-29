import assert from 'node:assert/strict';
import test from 'node:test';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import katex from 'katex';
import { LanguageProvider, type SimulationSpec } from '@tutor/core';
import MockUp12Diagram, { UP12_DIAGRAM_KINDS, generatedWallMaximum, generatedWallShape, localCoefficientShape, lumpedDecay } from '../src/simulations/mock-up12-diagram';
import { up1ChoiceSeeds } from '../src/content/mock-up1-choice';
import { up2ChoiceSeeds } from '../src/content/mock-up2-choice';

type Data = NonNullable<SimulationSpec['data']>;
function render(data: Data) {
  return renderToStaticMarkup(React.createElement(LanguageProvider, null,
    React.createElement(MockUp12Diagram, {
      params: {}, playing: false, resetSignal: 0,
      spec: { id: 'up12-diagram', type: 'heat-transfer-up12-diagram', title: 'Model', params: [], playback: false, data },
    })));
}
const decode = (value: string) => value.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#x27;|&#39;/g,"'");
const labels = (markup: string) => [...markup.matchAll(/<annotation encoding="application\/x-tex">([\s\S]*?)<\/annotation>/g)].map(match => decode(match[1]));
const attribute = (markup: string, name: string) => Number(markup.match(new RegExp(`${name}="([^"]+)"`))?.[1]);
const lostCommand = /(?<![\\A-Za-z])(?:infty|mathrm|Delta|nabla|dfrac|theta|tau|mu|delta|xi|bar|partial|frac|dot|prime|pi|rm)(?![A-Za-z])/;

test('every actual UP1/UP2 source variant has a specific accessible diagram and valid mathematical labels', () => {
  const seeds = [...up1ChoiceSeeds, ...up2ChoiceSeeds].filter(seed => !seed.theoryOnly && !seed.diagramType);
  const variants: Data[] = [...seeds.map(seed => seed.diagram ?? {kind:'wall'}), {kind:'generating-sphere'}];
  assert.deepEqual(new Set(variants.map(data=>data.kind)), new Set(UP12_DIAGRAM_KINDS));
  for (const data of variants) {
    const markup = render(data);
    assert.match(markup, new RegExp(`data-up12-diagram="${data.kind}"`));
    assert.match(markup, /<svg[^>]*role="img"[^>]*aria-label="[^"]+"/);
    assert.doesNotMatch(markup, /data-math-error|katex-error/);
    const formulas = labels(markup);
    assert(formulas.length > 0, JSON.stringify(data));
    for (const formula of formulas) {
      assert.doesNotMatch(formula, /[\u0000-\u001f]/, `${JSON.stringify(data)}: escaped control character`);
      assert.doesNotMatch(formula, lostCommand, `${JSON.stringify(data)}: lost LaTeX escape`);
      assert.doesNotThrow(()=>katex.renderToString(formula,{throwOnError:true,strict:'error'}), `${JSON.stringify(data)}: ${formula}`);
    }
  }
  for (const corrupted of ['T_infty', 'q_{rm out}', 'theta/theta_i', 'delta_T']) assert.match(corrupted, lostCommand);
  assert.doesNotMatch(String.raw`T_\infty,\;q_{\rm out},\;\theta/\theta_i,\;\delta_T`, lostCommand);
  assert.doesNotMatch(render({kind:'unknown'}), /<svg/);
});

test('surface balances retain radiation only where the model includes it and preserve exact labels', () => {
  const withRadiation = render({kind:'surface-balance'});
  assert.match(withRadiation, /data-radiation-path/);
  assert(labels(withRadiation).includes(String.raw`q_{\mathrm{cond,in}}=q_{\mathrm{conv,out}}+q_{\mathrm{rad,out}}`));
  const convection = render({kind:'surface-balance',radiation:0});
  assert.doesNotMatch(convection, /data-radiation-path/);
  assert(labels(convection).includes(String.raw`h,\;T_\infty`));
  assert(labels(convection).includes(String.raw`q=hA(T_s-T_\infty)`));
  assert(!labels(convection).some(value=>value.includes('rad,out')));
});

test('generation profiles respect curvature, explicit symmetry and a hotter right face without assuming an interior maximum', () => {
  assert.equal(generatedWallMaximum(0),0.5);
  assert.equal(generatedWallMaximum(0.4),0.7);
  assert.equal(generatedWallMaximum(1.5),1);
  assert.equal(generatedWallMaximum(-1.5),0);
  const dx=0.01;
  for(const slope of [0,0.4,1.5]) {
    const second=(generatedWallShape(0.5+dx,slope)-2*generatedWallShape(0.5,slope)+generatedWallShape(0.5-dx,slope))/(dx*dx);
    assert(Math.abs(second+2)<1e-10);
  }
  assert.doesNotMatch(render({kind:'generation-wall'}),/data-generation-profile/,'Unspecified face conditions must not acquire a symmetric temperature profile.');
  const symmetric = render({kind:'generation-wall',symmetric:1});
  const centered = symmetric.match(/<line[^>]*data-maximum[^>]*>/)?.[0];
  assert(centered); assert.equal(attribute(centered,'x1'),300);
  for(const label of ['-L','0','L']) assert(labels(symmetric).includes(label));
  assert(labels(symmetric).includes(String.raw`T(-x)=T(x),\qquad \left.\frac{dT}{dx}\right|_{x=0}=0`));
  assert(!labels(symmetric).some(value=>value.includes(String.raw`\frac{d^2T}`)), 'Symmetry alone does not imply constant conductivity or uniform generation.');
  const asymmetric = render({kind:'generation-wall',asymmetric:1});
  const shifted = asymmetric.match(/<line[^>]*data-maximum[^>]*>/)?.[0];
  assert(shifted); assert(attribute(shifted,'x1')>300);
  assert.match(asymmetric,/maximum occurs at the right face/);
});

test('finite-volume nodes preserve unequal spacings and an outer corner occupies only a quarter cell', () => {
  const rectangular = render({kind:'node',rectangular:1});
  const cell = rectangular.match(/<rect[^>]*data-control-volume[^>]*>/)?.[0];
  assert(cell); assert.notEqual(attribute(cell,'width'),attribute(cell,'height'));
  assert(labels(rectangular).includes(String.raw`\Delta x`));
  assert(labels(rectangular).includes(String.raw`\Delta y`));
  assert(labels(rectangular).includes(String.raw`G'_{E,W}=k\frac{\Delta y}{\Delta x},\qquad G'_{N,S}=k\frac{\Delta x}{\Delta y}`));
  const corner = render({kind:'corner'});
  const quarter = corner.match(/<rect[^>]*data-quarter-cell[^>]*>/)?.[0];
  assert(quarter); assert.equal(attribute(quarter,'width'),80); assert.equal(attribute(quarter,'height'),80);
  assert(labels(corner).includes(String.raw`V_P=\frac{b\Delta^2}{4},\qquad A_{\rm conv,each}=\frac{b\Delta}{2}`));
  assert.equal([...corner.matchAll(/data-flow="convection"/g)].length,2);
});

test('thermal and velocity layers start at their stated boundaries and gradient-only questions add no thickness ordering', () => {
  const delayed = render({kind:'boundary-layers',unheated:1});
  const velocity = delayed.match(/<path[^>]*data-velocity-layer[^>]*d="([^"]+)"/)?.[1];
  const thermal = delayed.match(/<path[^>]*data-thermal-layer[^>]*d="([^"]+)"/)?.[1];
  assert(velocity?.startsWith('M115 300'));
  assert(thermal?.startsWith('M270 300'));
  assert(labels(delayed).includes(String.raw`\xi`));
  const gradient = render({kind:'boundary-layers',gradientOnly:1});
  assert.match(gradient,/data-wall-temperature-profile/);
  assert.doesNotMatch(gradient,/data-velocity-layer|data-thermal-layer/);
  assert(!labels(gradient).some(value=>value.includes('delta')));
});

test('lumped and local-coefficient curves use their exact dimensionless laws and downstream averaging excludes the leading segment', () => {
  assert.equal(lumpedDecay(0),1);
  assert.equal(lumpedDecay(1),1/Math.E);
  assert(lumpedDecay(4)>0 && lumpedDecay(4)<lumpedDecay(1));
  assert.equal(localCoefficientShape(1),1);
  assert.equal(localCoefficientShape(4),0.5);
  assert.equal(localCoefficientShape(0),Number.POSITIVE_INFINITY);
  const segment = render({kind:'local-average',segment:1});
  const shaded = segment.match(/<path[^>]*data-segment-integral[^>]*d="([^"]+)"/)?.[1];
  assert(shaded?.startsWith('M217.5 240'));
  assert(shaded?.endsWith('L510 300 L217.5 300Z'));
  assert(labels(segment).includes(String.raw`\bar h_{L,4L}=\frac{1}{3L}\int_L^{4L}Cx^{-1/2}\,dx`));
});

test('generating sphere includes volumetric source, radial radius and the convection boundary', () => {
  const markup = render({kind:'generating-sphere'});
  const formulas = labels(markup);
  for(const expected of [String.raw`\dot q_v,\;k`,String.raw`h,\;T_\infty`,'T_s','r','R']) assert(formulas.includes(expected),expected);
  assert(formulas.includes(String.raw`q(R)=\dot q_v\frac{4\pi R^3}{3}=h(4\pi R^2)(T_s-T_\infty)`));
  assert.equal([...markup.matchAll(/data-heat-source/g)].length,4);
  const heatArrows=[...markup.matchAll(/<line[^>]*data-flow="heat"[^>]*>/g)].map(match=>match[0]);
  assert.equal(heatArrows.length,3);
  for(const arrow of heatArrows) {
    const from=Math.hypot(attribute(arrow,'x1')-285,attribute(arrow,'y1')-205);
    const to=Math.hypot(attribute(arrow,'x2')-285,attribute(arrow,'y2')-205);
    assert(to>from && from>=115);
  }
});
