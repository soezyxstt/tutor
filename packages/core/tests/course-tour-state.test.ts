import assert from 'node:assert/strict';
import test from 'node:test';
import { courseTourCookieDomain, didSeeCourseTour, markCourseTourSeen, tourSpotlight, tourSeenKey } from '../src/layout/course-tour-state';

test('only real Tutor domains share the anonymous completion flag', () => {
  assert.equal(courseTourCookieDomain('kindin.tutor.adihnursyam.com'), 'tutor.adihnursyam.com');
  assert.equal(courseTourCookieDomain('evil-tutor.adihnursyam.com'), undefined);
  assert.equal(courseTourCookieDomain('pr-7.tutor.example.workers.dev'), undefined);
  const data = new Map<string, string>();
  const view = { location: { hostname: 'test.example', protocol: 'https:' }, localStorage: { getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) }, document: { cookie: '' } } as Window;
  assert.equal(didSeeCourseTour(view), false);
  markCourseTourSeen(view);
  assert.equal(didSeeCourseTour(view), true);
  assert.equal(data.get(tourSeenKey), '1');
  assert.equal(view.document.cookie, '');
});

test('spotlight clamps targets to the viewport and hides ones that are offscreen', () => {
  assert.deepEqual(tourSpotlight({ left: 0, top: 0, right: 60, bottom: 36 }, 320, 600), { x: 6, y: 6, width: 60, height: 36 });
  assert.equal(tourSpotlight({ left: 0, top: 800, right: 30, bottom: 850 }, 320, 600), null);
  assert.equal(tourSpotlight({ left: 10, top: 10, right: 60, bottom: 400 }, 320, 600)?.height, 160);
});
