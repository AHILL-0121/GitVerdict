export type Target = { kind: 'repo' | 'user'; name: string };

const OWNER = /^[a-z\d](?:[a-z\d-]{0,38})$/i;
const REPO = /^[\w.-]{1,100}$/;
const PREFIX = /^(git@github\.com:|(ssh:\/\/git@|https?:\/\/)?(www\.)?github\.com\/)/i;

/**
 * Accepts owner/repo, GitHub URLs (including /tree/... paths), git@ remotes,
 * a .git suffix, and @username for a rap sheet.
 */
export function parseTarget(raw: string): Target | null {
  const input = raw.trim();
  if (input.startsWith('@')) {
    const user = input.slice(1);
    return OWNER.test(user) ? { kind: 'user', name: user } : null;
  }

  const isRemote = PREFIX.test(input);
  const parts = input.replace(PREFIX, '').replace(/[?#].*$/, '').replace(/\/+$/, '').split('/');

  if (isRemote && parts.length === 1 && OWNER.test(parts[0])) return { kind: 'user', name: parts[0] };
  if (parts.length < 2 || (!isRemote && parts.length > 2)) return null;

  const owner = parts[0];
  const repo = parts[1].replace(/\.git$/i, '');
  if (!OWNER.test(owner) || !REPO.test(repo) || repo === '.' || repo === '..') return null;
  return { kind: 'repo', name: `${owner}/${repo}` };
}
