import type { MockExam } from '../types/course';
import { mockStorageKey, parseMockAttempt, type MockAttempt } from './mock-attempt';

// Keep failed writes across route/mode changes until this page closes. Never put
// these student answers in navigation state or a URL.
const unsavedAttempts = new Map<string, MockAttempt>();

export function newerMockAttempt(first: MockAttempt | null, second: MockAttempt | null): MockAttempt | null {
  if (!first) return second;
  if (!second) return first;
  return second.startedAt > first.startedAt || (second.startedAt === first.startedAt && second.updatedAt >= first.updatedAt) ? second : first;
}

export function unsavedMockAttempt(key: string, exam: MockExam, now = Date.now()) {
  const attempt = unsavedAttempts.get(key);
  return attempt ? parseMockAttempt(JSON.stringify(attempt), exam, now) : null;
}

export function discardUnsavedMockAttempt(key: string) {
  unsavedAttempts.delete(key);
}

export function readMockSession(courseSlug: string, exam: MockExam, read = (key: string) => window.localStorage.getItem(key), now = Date.now()) {
  const key = mockStorageKey(courseSlug, exam.id);
  let saved: MockAttempt | null = null;
  let storageError = false;
  try { saved = parseMockAttempt(read(key), exam, now); }
  catch { storageError = true; }
  const pending = unsavedMockAttempt(key, exam, now);
  const attempt = newerMockAttempt(saved, pending);
  return { attempt, storageError: storageError || !!pending && attempt === pending };
}

export function saveMockSession(key: string, attempt: MockAttempt, write = (key: string, value: string) => window.localStorage.setItem(key, value)) {
  try {
    write(key, JSON.stringify(attempt));
    unsavedAttempts.delete(key);
    return true;
  } catch {
    unsavedAttempts.set(key, attempt);
    return false;
  }
}
