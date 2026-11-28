import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MathMarkdown } from '../../../packages/core/src/content/math-markdown';
import { mockSeeds } from '../src/content/mock-exams';
import { mockQuestion } from '../src/content/mock-common';

const normalize = (text: string) => text.trim().replace(/\s+/g, ' ');
const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;',
})[character]!);
const decodeHtml = (text: string) => text.replace(/&(?:amp|lt|gt|quot|#x27|#39);/g, (entity) => ({
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#x27;': "'", '&#39;': "'",
})[entity]!);

test('every mock prompt renders all equations and retains every subpart in both languages', () => {
  for (const seed of mockSeeds) {
    for (const en of [false, true]) {
      const question = mockQuestion(seed, en);
      const context = `${question.id} (${en ? 'en' : 'id'})`;
      const html = renderToStaticMarkup(createElement(MathMarkdown, { content: question.prompt }));
      const expected = [...question.prompt.matchAll(/\$\$([\s\S]*?)\$\$|\$([^$\n]*?)\$/g)]
        .map((match) => normalize(match[1] ?? match[2]));
      const rendered = [...html.matchAll(/<annotation encoding="application\/x-tex">([\s\S]*?)<\/annotation>/g)]
        .map((match) => normalize(decodeHtml(match[1])));

      assert.doesNotMatch(html, /class="katex-error"/, `${context}: Markdown must not swallow prose into a math block`);
      assert.deepEqual(rendered, expected, `${context}: the actual renderer must preserve every equation`);

      const visibleText = html.replace(/<annotation\b[^>]*>[\s\S]*?<\/annotation>/g, '').replace(/<[^>]*>/g, '');
      assert.doesNotMatch(visibleText, /\$\$|\\(?:frac|omega|mathrm|Delta|bar|dot)\b/, `${context}: raw math must not remain outside KaTeX`);
      for (const [index, task] of seed.tasks.entries()) {
        const subpart = `(${String.fromCharCode(97 + index)}) ${task[en ? 1 : 0]}`;
        assert.ok(html.includes(escapeHtml(subpart)), `${context}: subpart ${index + 1} must remain readable prose`);
      }
    }
  }
});
