const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const { execFileSync } = require('node:child_process');

test('package manifest exposes a test script', () => {
    const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    assert.equal(pkg.scripts.test, 'node --test');
});

test('application entry point has valid JavaScript syntax', () => {
    assert.doesNotThrow(() => execFileSync(process.execPath, ['--check', 'main.js']));
});

test('configuration entry point has valid JavaScript syntax', () => {
    assert.doesNotThrow(() => execFileSync(process.execPath, ['--check', 'config.js']));
});
