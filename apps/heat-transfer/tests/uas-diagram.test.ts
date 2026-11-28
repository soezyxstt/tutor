import assert from 'node:assert/strict';
import test from 'node:test';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import katex from 'katex';
import { LanguageProvider, type SimulationSpec } from '@tutor/core';
import UasDiagram, { normalizedPlanckCurves, planckSpectralShape } from '../src/simulations/uas-diagram';

type Data = NonNullable<SimulationSpec['data']>;
function render(data: Data) {
  return renderToStaticMarkup(React.createElement(LanguageProvider, null,
    React.createElement(UasDiagram, {
      params: {}, playing: false, resetSignal: 0,
      spec: { id: 'uas-diagram', type: 'heat-transfer-uas-diagram', title: 'Diagram', params: [], playback: false, data },
    })));
}
const unescape = (value: string) => value.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#x27;|&#39;/g,"'");
const formulas = (markup: string) => [...markup.matchAll(/<annotation encoding="application\/x-tex">([\s\S]*?)<\/annotation>/g)].map((match) => unescape(match[1]));
const arrows = (markup: string) => [...markup.matchAll(/<line\s[^>]*marker-end="[^"]+"[^>]*>/g)].map(([line]) =>
  Object.fromEntries(['x1','x2','y1','y2'].map((name) => [name, Number(line.match(new RegExp(`${name}="([^"]+)"`))?.[1])]))
);

test('every UAS diagram kind and source variant renders valid accessible math', () => {
  const variants: Data[] = [
    {kind:'surface'}, {kind:'surface',transmissive:1}, {kind:'surface',variant:'sensor'}, {kind:'surface',variant:'patch'},
    {kind:'spectrum'}, {kind:'spectrum',T1:800,T2:1200}, {kind:'spectrum',temperatureRatio:2}, {kind:'spectrum',curve:'selective'},
    {kind:'view-factor'}, {kind:'view-factor',geometry:'cylinders'}, {kind:'view-factor',geometry:'convex'}, {kind:'view-factor',geometry:'concave'},
    {kind:'view-factor',wallMode:'reradiating'}, {kind:'view-factor',variant:'participating-gas'},
    {kind:'plates'}, {kind:'shield'}, {kind:'diffusion',profile:'linear'}, {kind:'diffusion',profile:'none'},
    {kind:'diffusion',mode:'counterdiffusion'}, {kind:'diffusion',mode:'stagnant'}, {kind:'diffusion',basis:'mass'},
    {kind:'diffusion',variant:'flux-frame'}, {kind:'diffusion',variant:'interface',fluxLabel:String.raw`N_A^{\prime\prime}`},
    {kind:'diffusion',variant:'impermeable',fluxLabel:'J_A^*(L,t)=0'},
    {kind:'transient'}, {kind:'transient',quantity:'C'}, {kind:'transient',quantity:'C',trend:'release'}, {kind:'transient',quantity:'C',variant:'large-biot'},
    {kind:'reaction'}, {kind:'reaction',variant:'volume'}, {kind:'reaction',variant:'volume',rightBoundary:'impermeable'}, {kind:'mixture'},
  ];
  for (const data of variants) {
    const markup = render(data);
    assert.match(markup, /<svg[^>]*role="img"[^>]*aria-label="[^"]+"/);
    assert.doesNotMatch(markup, /data-math-error/);
    const labels = formulas(markup);
    assert.ok(labels.length > 0, JSON.stringify(data));
    for (const label of labels) {
      assert.doesNotMatch(label, /[\u0000-\u001f]/, `${JSON.stringify(data)}: control character in ${label}`);
      assert.doesNotThrow(() => katex.renderToString(label,{throwOnError:true,strict:'error'}), `${JSON.stringify(data)}: ${label}`);
    }
  }
});

test('Planck plots preserve Wien peak displacement and a common emission scale', () => {
  const peak1000 = 2.897771955e-6;
  const peak = planckSpectralShape(peak1000,1000);
  assert.ok(peak > planckSpectralShape(peak1000*0.8,1000));
  assert.ok(peak > planckSpectralShape(peak1000*1.2,1000));
  assert.ok(Math.abs(planckSpectralShape(peak1000/2,2000)/peak-32) < 1e-9);
  const plots = normalizedPlanckCurves([1000,2000]);
  assert.equal(plots[0].peakFraction/plots[1].peakFraction,2);
  assert.ok(Math.max(...plots[0].points.map(point=>point.emission)) < 0.032);
  assert.ok(Math.max(...plots[1].points.map(point=>point.emission)) > 0.99);
  assert.ok(plots.every(plot=>plot.points.every(point=>Number.isFinite(point.emission) && point.emission >= 0)));
  assert.deepEqual(normalizedPlanckCurves([]).map(plot=>plot.temperature),[1]);
  const symbolic = formulas(render({kind:'spectrum',temperatureRatio:2}));
  assert.ok(symbolic.includes('T_2=2T_1') && symbolic.includes(String.raw`\lambda/\lambda_{max,1}`));
});

test('opaque surfaces and shields never depict radiation transmitted through the material', () => {
  assert.ok(!formulas(render({kind:'surface'})).includes(String.raw`\tau G`));
  assert.ok(formulas(render({kind:'surface',transmissive:1})).includes(String.raw`\tau G`));
  const flux = arrows(render({kind:'shield'}));
  assert.equal(flux.length,2);
  assert.ok(flux[0].x2 < 294 && flux[1].x1 > 306, 'Each radiation arrow must remain inside its own gap.');
});

test('diffusion diagrams retain the flux basis and do not insert a linear profile or surface reaction', () => {
  const counter = formulas(render({kind:'diffusion',mode:'counterdiffusion'}));
  assert.ok(counter.includes(String.raw`N_A^{\prime\prime}`));
  assert.ok(counter.includes(String.raw`N_B^{\prime\prime}`));
  assert.ok(counter.includes('x_{A,1}') && counter.includes('x_{A,2}'));
  const noProfile = render({kind:'diffusion',profile:'none'});
  assert.doesNotMatch(noProfile, /<path[^>]*stroke="var\(--primary\)"[^>]*stroke-width="3"/);
  assert.ok(!formulas(noProfile).includes('k_s'));
  const impermeable = render({kind:'diffusion',variant:'impermeable',fluxLabel:'J_A^*(L,t)=0'});
  assert.ok(formulas(impermeable).includes('J_A^*(L,t)=0'));
  assert.ok(arrows(impermeable).every(arrow=>arrow.y1 > 260), 'The axis may have an arrow, but no species flux may cross the impermeable wall.');
});

test('volume consumption uses an interior control volume and keeps the specified right face impermeable', () => {
  const markup = render({kind:'reaction',variant:'volume',rightBoundary:'impermeable'});
  const labels = formulas(markup);
  assert.ok(labels.includes('k_1 C_A') && labels.includes('dx'));
  assert.ok(labels.includes('J_A^*(x)') && labels.includes('J_A^*(x+dx)'));
  assert.ok(labels.includes('J_A^*(L)=0'));
  assert.ok(!labels.includes('k_s'));
  assert.ok(arrows(markup).every(arrow=>arrow.x1 < 550 && arrow.x2 < 550));
});

test('transient profiles approach the initial state from either surface condition', () => {
  for (const trend of ['uptake','release']) {
    const markup = render({kind:'transient',quantity:'C',trend,surfaceLabel:'C_s',initialLabel:'C_i'});
    const path = markup.match(/<path d="([^"]+)"[^>]*data-transient-profile="true"/);
    assert.ok(path);
    const points = [...path[1].matchAll(/[ML]([\d.]+) ([\d.]+)/g)].map(match=>({x:Number(match[1]),y:Number(match[2])}));
    assert.ok(points.slice(1).every((point,i)=>point.x > points[i].x));
    assert.ok(points.slice(1).every((point,i)=>trend === 'uptake' ? point.y > points[i].y : point.y < points[i].y));
    assert.ok(formulas(markup).includes('C_s') && formulas(markup).includes('C_i'));
  }
  assert.doesNotMatch(render({kind:'mixture'}),/<circle/,'A homogeneous mixture schematic must not invent molecule counts.');
});
