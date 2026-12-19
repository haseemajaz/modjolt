import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const bin = fileURLToPath(new URL('../bin/modjolt.mjs', import.meta.url));

for (const key of ['install', 'build', 'test', 'run']) {
  test(`config ${key} reads without writing and clears only on explicit empty input`, (t) => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'modjolt-config-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    execFileSync('git', ['init', '-q', root]);
    const records = path.join(root, '.apex');
    fs.mkdirSync(records);
    const cfg = path.join(records, 'apex.json');
    const cache = path.join(records, 'cache.json');
    fs.writeFileSync(cfg, '{"commands":{}}');
    const run = (...args) => execFileSync(process.execPath, [bin, 'config', key, ...args], {
      cwd: root,
      encoding: 'utf8',
    });

    const command = `echo ${key}-fixture`;
    run(command);
    fs.writeFileSync(cache, '{}');
    const saved = fs.readFileSync(cfg, 'utf8');
    assert.ok(run().includes(`${key}: ${command}`));
    assert.equal(fs.readFileSync(cfg, 'utf8'), saved);
    assert.equal(fs.readFileSync(cache, 'utf8'), '{}');

    assert.ok(run('').includes(`${key}: (cleared)`));
    assert.equal(JSON.parse(fs.readFileSync(cfg, 'utf8')).commands[key], undefined);
    assert.equal(fs.existsSync(cache), key !== 'build');
    const cleared = fs.readFileSync(cfg, 'utf8');
    assert.ok(run().includes(`${key}: (none)`));
    assert.equal(fs.readFileSync(cfg, 'utf8'), cleared);
  });
}
