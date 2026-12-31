import test from 'node:test';
import assert from 'node:assert/strict';
import { archive } from '../data.js';
import { entriesByMonth, filterEntries, formatDate, sortEntries, validateArchive } from '../lib.js';

test('archive has seventeen unique, fully sourced moments', () => {
  assert.equal(archive.entries.length, 17);
  assert.equal(new Set(archive.entries.map((entry) => entry.id)).size, 17);
  assert.deepEqual(validateArchive(archive), []);
  assert.ok(archive.entries.every((entry) => entry.url.startsWith('https://')));
});

test('entries sort chronologically without mutating the archive', () => {
  const originalFirst = archive.entries[0].id;
  const sorted = sortEntries([...archive.entries].reverse());
  assert.equal(sorted[0].id, 'vramarket');
  assert.equal(sorted.at(-1).id, 'developer-portal');
  assert.equal(archive.entries[0].id, originalFirst);
});

test('category filters return only matching entries', () => {
  const personal = filterEntries(archive.entries, 'personal');
  assert.equal(personal.length, 4);
  assert.ok(personal.every((entry) => entry.category === 'personal'));
});

test('search covers descriptions, lessons and tags case-insensitively', () => {
  assert.ok(filterEntries(archive.entries, 'all', 'CONSENT').some((entry) => entry.id === 'aura-garden'));
  assert.ok(filterEntries(archive.entries, 'all', 'voice memos').some((entry) => entry.id === 'family-voices'));
  assert.equal(filterEntries(archive.entries, 'all', 'not-a-real-project').length, 0);
});

test('search and category compose', () => {
  const results = filterEntries(archive.entries, 'challenge', 'breathing');
  assert.deepEqual(results.map((entry) => entry.id), ['paceframe']);
  assert.equal(filterEntries(archive.entries, 'personal', 'breathing').length, 0);
});

test('monthly chart counts reconcile with source entries', () => {
  const months = entriesByMonth(archive.entries);
  assert.deepEqual(months.map((month) => month.month), ['July', 'September', 'October', 'November', 'December']);
  assert.equal(months.reduce((sum, month) => sum + month.count, 0), archive.entries.length);
});

test('dates format in UTC and remain readable', () => {
  assert.equal(formatDate('2026-10-04'), '04 Oct');
});

test('validator rejects a non-HTTPS source and duplicate ids', () => {
  const broken = structuredClone(archive);
  broken.entries[1].id = broken.entries[0].id;
  broken.entries[0].url = 'http://example.com';
  const errors = validateArchive(broken);
  assert.ok(errors.some((error) => error.includes('Duplicate or missing id')));
  assert.ok(errors.some((error) => error.includes('source must use HTTPS')));
});
