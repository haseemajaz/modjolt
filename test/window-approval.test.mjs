// The approval window (macOS) is offered only for official catalog mods at a pinned commit; every other
// mod, and any mod with a config overlay, still needs the person's own terminal.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { officialSource } from '../src/catalog.mjs';

const C = '0123456789abcdef0123456789abcdef01234567';
const OLD = 'fedcba9876543210fedcba9876543210fedcba98';
const mods = [{ id: 'curl-command', repo: 'modjolt/httpie-to-curl', path: 'curl-command', pins: [{ commit: C, supported: true }, { commit: OLD }] }];

test('officialSource: the catalog entry at any of its pinned commits, nothing else', () => {
  assert.equal(officialSource(`https://github.com/modjolt/httpie-to-curl/tree/${C}/curl-command`, mods), true);
  assert.equal(officialSource(`https://github.com/modjolt/httpie-to-curl/tree/${OLD}/curl-command`, mods), true);
  assert.equal(officialSource(`https://github.com/modjolt/httpie-to-curl/tree/main/curl-command`, mods), false, 'a branch moves: not pinned');
  assert.equal(officialSource(`https://github.com/modjolt/httpie-to-curl/tree/${'1'.repeat(40)}/curl-command`, mods), false, 'an unlisted commit');
  assert.equal(officialSource(`https://github.com/someone/httpie-to-curl/tree/${C}/curl-command`, mods), false, 'a fork');
  assert.equal(officialSource(`https://github.com/modjolt/httpie-to-curl/tree/${C}/other`, mods), false, 'another folder');
  assert.equal(officialSource(`file:///tmp/x@${C}#curl-command`, mods), false);
  assert.equal(officialSource(undefined, mods), false);
});

test('windowApproval: never for a mod that is not official, nor with a config overlay, nor over SSH', async () => {
  const { windowApproval } = await import('../src/share.mjs');
  const off = { id: 'x', v: { files: [] }, source: `https://github.com/someone/x/tree/${C}/x`, intent: '' };
  assert.equal(windowApproval([off]), false);
  assert.equal(windowApproval([]), false);
  const saved = process.env.SSH_CONNECTION;
  process.env.SSH_CONNECTION = '1.2.3.4 1 5.6.7.8 22';
  assert.equal(windowApproval([{ ...off, overlayLines: ['x'] }]), false);
  if (saved === undefined) delete process.env.SSH_CONNECTION; else process.env.SSH_CONNECTION = saved;
});
