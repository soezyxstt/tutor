import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { JSDOM } from 'jsdom';
import { createDiagramMathLayer, SvgMathLabel } from '../src/simulation/diagram-math-layer';

test('moving diagram labels keep real derivatives, fractions and subscripts without rerendering math', () => {
  const dom = new JSDOM('<div id="labels"></div>');
  try {
    const root = dom.window.document.getElementById('labels')!;
    const layer = createDiagramMathLayer(root);
    const tex = String.raw`-J_O\ddot\theta,\quad F_k=k\frac{L}{2}\theta`;
    layer.setLabels([{ id: 'inertia', tex, x: 10, y: 20, align: 'center' }]);
    const label = root.firstElementChild!;
    const math = label.querySelector('.katex')!;
    assert.ok(math.querySelector('mover'), 'The acceleration must be a mathematical overdot.');
    assert.ok(math.querySelector('msub'), 'The inertia index must be a real subscript.');
    assert.ok(math.querySelector('mfrac'), 'The lever arm must use a mathematical fraction.');
    assert.equal(label.querySelector('annotation')!.textContent, tex);
    layer.setLabels([{ id: 'inertia', tex, x: 40, y: 50, color: '#123456', align: 'right' }]);
    assert.equal(root.firstElementChild, label);
    assert.equal(label.querySelector('.katex'), math, 'Changing coordinates must reuse the existing typeset equation.');
    assert.equal((label as HTMLElement).style.left, '40px');
    assert.equal((label as HTMLElement).style.transform, 'translate(-100%, 0)');
    layer.setLabels([{ id: 'spring', tex: 'k_1', x: 0, y: 0 }]);
    assert.equal(root.children.length, 1);
    assert.equal(root.firstElementChild!.getAttribute('data-diagram-math'), 'spring');
    layer.clear();
    assert.equal(root.children.length, 0);
  } finally { dom.window.close(); }
});

test('SVG diagram labels typeset the same math with bounded foreignObject dimensions', () => {
  const markup = renderToStaticMarkup(createElement('svg', {}, createElement(SvgMathLabel, {
    latex: String.raw`\vec F_k\;[\mathrm N]`, x: 280, y: 30, width: 110, height: 36, anchor: 'end',
  })));
  const dom = new JSDOM(markup);
  try {
    const label = dom.window.document.querySelector('foreignObject')!;
    assert.equal(label.getAttribute('x'), '170');
    assert.equal(label.getAttribute('y'), '12');
    assert.ok(label.querySelector('.katex'));
    assert.ok(label.querySelector('mover'));
    assert.equal(label.querySelector('[data-math-error]'), null);
  } finally { dom.window.close(); }
});
