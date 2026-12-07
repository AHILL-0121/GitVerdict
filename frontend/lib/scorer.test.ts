import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { scoreCommit } from './scorer';

const guilty = ['fix', 'wip', '.', 'asdf', 'fixed bug', 'Fix: stuff', 'final FINAL v2', 'Bump version', 'fix(api): x', 'update', 'changes!!!'];
const webDefaults = ['Add files via upload', 'Update README.md', 'Create index.js'];
const clean = [
  'feat: add login',
  'feat(auth): add refresh token rotation',
  'fix: handle null user in session refresh',
  'update whyrusleeping dependency',
  'add why-page to docs',
  'Add dynamic prefetching support',
  'Bump version to 2.3.1',
  'test the checkout flow end to end properly',
];

describe('scoreCommit', () => {
  for (const message of guilty) {
    it(`charges ${message}`, () => assert.ok(scoreCommit(message) >= 7, `got ${scoreCommit(message)}`));
  }
  for (const message of clean) {
    it(`clears ${message}`, () => assert.ok(scoreCommit(message) < 4, `got ${scoreCommit(message)}`));
  }
  for (const message of webDefaults) {
    it(`charges the web default ${message}`, () => assert.ok(scoreCommit(message) >= 4));
  }
  it('stays within 1 to 10', () => {
    for (const message of ['', 'ugh why!!! shit...', 'a'.repeat(300)]) {
      const score = scoreCommit(message);
      assert.ok(score >= 1 && score <= 10);
    }
  });
});
