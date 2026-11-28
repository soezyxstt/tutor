import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { FormulaReferences } from '../src/content/formula-references';
import { LanguageProvider } from '../src/i18n/language-provider';

test('formula references are collapsed by default and have a labeled button', () => {
  assert.equal(renderToStaticMarkup(<LanguageProvider><FormulaReferences /></LanguageProvider>), '');
  const markup = renderToStaticMarkup(<LanguageProvider><FormulaReferences sources={[
    { label: 'A source page', url: 'https://example.com/source', pages: [12] },
  ]} /></LanguageProvider>);
  assert.match(markup, /<button[^>]+type="button"[^>]*[^>]*aria-expanded="false"/);
  assert.match(markup, /\(1\)/);
  assert.doesNotMatch(markup, /A source page/);
});
