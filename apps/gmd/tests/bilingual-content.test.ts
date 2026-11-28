import test from 'node:test';
import assert from 'node:assert/strict';
import { course } from '../src/content/course';
import { resolveCourseLocale } from '../../../packages/core/src/i18n/course-localization';

const invariant = new Set([
  'id', 'key', 'slug', 'kind', 'type', 'mode', 'code', 'domain', 'difficulty',
  'correctOptionId', 'misconceptionTag', 'latex', 'unit', 'data', 'sourceDetails',
  'relatedProblemId', 'analysisFormat', 'theoryOnly', 'url', 'playback', 'defaultPlaying',
]);

function verify(source: unknown, localized: unknown, path: string, key = '') {
  if (invariant.has(key) || typeof source === 'number' || typeof source === 'boolean') {
    assert.deepEqual(localized, source, path);
    return;
  }
  if (typeof source === 'string') {
    if (source.trim()) assert.ok(typeof localized === 'string' && localized.trim(), path);
    // Only the natural-language labels inside mathematical text commands may vary.
    const math = (value: string) => Array.from(value.matchAll(/\$\$[\s\S]*?\$\$|\$(?:\\.|[^$\n])+\$/g), m =>
      m[0].replace(/\\(?:text|mathrm)\{[^{}]*\}/g, '\\text{label}'));
    if (typeof localized === 'string') {
      assert.deepEqual(math(localized), math(source), `${path}: mathematical notation changed`);
      const links = (value: string) => Array.from(value.matchAll(/https?:\/\/[^\s)\]]+/g), m => m[0]);
      assert.deepEqual(links(localized), links(source), `${path}: source link changed`);
    }
    return;
  }
  if (Array.isArray(source)) {
    assert.ok(Array.isArray(localized), path);
    assert.equal(localized.length, source.length, path);
    source.forEach((value, index) => verify(value, localized[index], `${path}[${index}]`));
    return;
  }
  if (source && typeof source === 'object') {
    assert.ok(localized && typeof localized === 'object', path);
    for (const [name, value] of Object.entries(source)) {
      verify(value, (localized as Record<string, unknown>)[name], `${path}.${name}`, name);
    }
  }
}

test('GMD supports all 46 lessons in Indonesian and English with unchanged physics and answer keys', () => {
  const id = resolveCourseLocale(course, 'id');
  const en = resolveCourseLocale(course, 'en');
  assert.equal(id.translatedItemIds.length, 46);
  assert.deepEqual(en.missingItemIds, []);
  assert.deepEqual(en.partiallyTranslatedItemIds, []);
  assert.equal(en.translatedItemIds.length, 46);
  assert.equal(en.course.modules.length, 10);
  for (const [index, module] of course.modules.entries()) {
    const translated = en.course.modules[index];
    assert.equal(translated.id, module.id);
    assert.notEqual(translated.title, module.title, module.id);
    assert.equal(translated.items.length, module.items.length);
    for (const [itemIndex, item] of module.items.entries()) {
      const other = translated.items[itemIndex];
      assert.notEqual(other.title, item.title, item.id);
      verify(item, other, item.id);
    }
  }
});
