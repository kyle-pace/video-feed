// Runs the feed reader against a saved real feed and a broken one: `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseFeed } from '../src/lib/feed.ts';

const read = (name: string) => readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8');

test('reads a real channel feed, newest first, with entities decoded', () => {
  const videos = parseFeed(read('feed.xml'));
  assert.equal(videos.length, 2);
  assert.equal(videos[0].id, '_djp-N8j_7I');
  assert.equal(videos[1].title, 'Cozy Night Jazz Vinyl Set // Warm Hard Bop & Ballads');
});

test('skips bad entries and keeps the good one', () => {
  const videos = parseFeed(read('broken.xml'));
  assert.deepEqual(videos.map((v) => v.id), ['mfwUS7PglCE']);
  assert.equal(videos[0].title, 'Live in Tokyo — Vinyl');
});

test('an empty or non-feed response gives no videos instead of throwing', () => {
  assert.deepEqual(parseFeed(''), []);
  assert.deepEqual(parseFeed('<html>Error 500</html>'), []);
});

test('respects the limit', () => {
  assert.equal(parseFeed(read('feed.xml'), 1).length, 1);
});
