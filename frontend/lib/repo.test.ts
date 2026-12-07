import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { parseTarget } from './repo';

const repoForms = [
  'vercel/next.js',
  'https://github.com/vercel/next.js',
  'https://github.com/vercel/next.js/tree/canary/packages',
  'git@github.com:vercel/next.js.git',
  'github.com/vercel/next.js.git',
  'https://github.com/vercel/next.js?tab=readme',
];
const rejected = ['', 'bad', 'a/b/c', '../users', 'octocat/..', 'octocat/.', '@a b', '@x+repo:y', 'https://evil.com/a/b'];

describe('parseTarget', () => {
  for (const input of repoForms) {
    it(`reads ${input}`, () => assert.deepEqual(parseTarget(input), { kind: 'repo', name: 'vercel/next.js' }));
  }
  it('reads usernames', () => {
    assert.deepEqual(parseTarget('@octocat'), { kind: 'user', name: 'octocat' });
    assert.deepEqual(parseTarget('https://github.com/octocat'), { kind: 'user', name: 'octocat' });
  });
  for (const input of rejected) {
    it(`rejects "${input}"`, () => assert.equal(parseTarget(input), null));
  }
});
