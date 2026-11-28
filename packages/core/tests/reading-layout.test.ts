import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { JSDOM } from 'jsdom';
import { MathMarkdown } from '../src/content/math-markdown';
import { MaterialView } from '../src/content/material-view';
import { LanguageProvider } from '../src/i18n/language-provider';
import type { MaterialItem } from '../src/types/course';

test('Markdown tables keep one shared column layout inside a local scroll container', () => {
  const content = String.raw`Before the table.

| Method | Condition | Result |
| :--- | :---: | ---: |
| A long method name | $\det(A)\ne0$ | $\mathbf{x}=A^{-1}\mathbf{b}$ |
| Elimination | Any rectangular matrix | Pivot columns |

After the table.`;
  const dom = new JSDOM(renderToStaticMarkup(createElement(MathMarkdown, { content })));
  try {
    const doc = dom.window.document;
    const wrapper = doc.querySelector('.tutor-table-scroll');
    assert.ok(wrapper, 'Wide equations need scrolling on the wrapper, not separate header/body tables.');
    assert.equal(doc.querySelectorAll('table').length, 1);
    const table = wrapper.querySelector('table')!;
    assert.equal(table.parentElement, wrapper);
    assert.deepEqual([...table.children].map(element => element.tagName), ['THEAD', 'TBODY']);
    assert.deepEqual([...table.querySelectorAll('thead th')].map(cell => cell.textContent), ['Method', 'Condition', 'Result']);
    assert.equal(table.querySelectorAll('tbody tr').length, 2);
    for (const row of table.querySelectorAll('tr')) assert.equal(row.children.length, 3);
    assert.deepEqual([...table.querySelectorAll('annotation[encoding="application/x-tex"]')].map(node => node.textContent), [
      String.raw`\det(A)\ne0`, String.raw`\mathbf{x}=A^{-1}\mathbf{b}`,
    ]);
    assert.equal(table.querySelector('.katex-error, [data-math-error]'), null);
    assert.equal(table.querySelector('th:nth-child(2)')?.getAttribute('style'), 'text-align:center');
    assert.equal(table.querySelector('tbody td:nth-child(3)')?.getAttribute('style'), 'text-align:right');
    assert.match(doc.body.textContent ?? '', /Before the table\.[\s\S]*After the table\./);
  } finally { dom.window.close(); }
});

test('shared reading CSS does not split table headers from the body sizing algorithm', () => {
  const css = readFileSync(resolve('packages/ui/src/styles/tokens.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const wrapper = css.match(/\.tutor-prose\s+\.tutor-table-scroll\s*\{([^}]+)\}/)?.[1];
  assert.ok(wrapper);
  assert.match(wrapper, /overflow-x\s*:\s*auto/);
  assert.match(wrapper, /max-width\s*:\s*100%/);
  for (const [, selectors, declarations] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (/\.tutor-prose\s+(?:thead|tbody)(?:\s|,|$)/.test(selectors)) {
      assert.doesNotMatch(declarations, /display\s*:\s*(?:block|inline-block|flex|grid|table)\s*;/,
        `${selectors.trim()} must retain native table and row-group layout.`);
    }
    if (/\.tutor-prose\s+table(?:\s|,|$)/.test(selectors)) {
      assert.doesNotMatch(declarations, /display\s*:\s*(?:block|inline-block|flex|grid)\s*;/,
        'The table must retain one column layout for its header and body.');
    }
  }
});

test('material formula notes render their prose and equations through MathMarkdown in both languages', () => {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  try {
    for (const locale of ['id', 'en'] as const) {
      Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { language: locale, languages: [locale] } });
      const material: MaterialItem = {
        id: 'matrix-note', slug: 'matrix-note', kind: 'material', title: 'Matrix inverse', body: 'A matrix lesson.',
        keyFormula: { label: 'Inverse', latex: String.raw`A^{-1}A=I`,
          note: locale === 'id' ? String.raw`Periksa **syarat** $\det(A)\ne0$.` : String.raw`Check the **condition** $\det(A)\ne0$.` },
      };
      const dom = new JSDOM(renderToStaticMarkup(createElement(LanguageProvider, null,
        createElement(MaterialView, { courseSlug: 'test', material, courseAnalysisFormat: 'mathematics' }))));
      try {
        const doc = dom.window.document;
        const note = [...doc.querySelectorAll('[data-slot="callout"] .tutor-prose')].find(node => node.querySelector('strong'));
        assert.ok(note, `${locale}: the explanatory note must render Markdown emphasis.`);
        assert.equal(note.querySelector('strong')?.textContent, locale === 'id' ? 'syarat' : 'condition');
        assert.equal(note.querySelector('annotation[encoding="application/x-tex"]')?.textContent, String.raw`\det(A)\ne0`);
        assert.equal(note.querySelector('.katex-error, [data-math-error]'), null);
        assert.doesNotMatch(note.textContent ?? '', /\$|\*\*/);
      } finally { dom.window.close(); }
    }
  } finally {
    if (descriptor) Object.defineProperty(globalThis, 'navigator', descriptor);
    else Reflect.deleteProperty(globalThis, 'navigator');
  }
});
