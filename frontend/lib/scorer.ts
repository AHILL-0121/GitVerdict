// Words that say nothing on their own.
const FILLER = new Set(
  ('fix fixed fixes fixing wip update updated updates change changed changes stuff things test tests testing temp tmp ' +
    'asdf qwerty lol oops whoops idk misc edit edited edits final again more minor small some it this the bug bugs ' +
    'code file files commit version bump done new yes please finally argh why ugh').split(' ')
);

const CONVENTIONAL = /^(feat|fix|docs|chore|refactor|test|style|perf|ci|build|revert)(\([^)]*\))?!?:\s*/;

/**
 * Shame score from 1 (clean) to 10. Looks only at the message: commit times from
 * GitHub are UTC, so they say nothing about the author's night.
 */
export function scoreCommit(message: string): number {
  const line = message.trim().toLowerCase().split('\n')[0];
  const conventional = CONVENTIONAL.test(line);
  const body = line.replace(CONVENTIONAL, '');
  const words = body.split(/[^a-z0-9.'-]+/).filter(Boolean);
  const meaningful = words.filter(
    (w) => /^v?\d+\.\d+/.test(w) || (w.length > 2 && !FILLER.has(w) && !/^v?\d+$/.test(w))
  );

  let score = 1;
  if (meaningful.length === 0) score += 6;
  else if (meaningful.length === 1 && words.length <= 2) score += 2;

  if (body.length <= 3) score += 3;
  else if (body.length <= 10) score += 1;

  if (/asdf|qwerty|hjkl/.test(body) || !/[a-z0-9]/.test(body)) score += 2;
  if (/!{3,}|\.{3,}|\?{3,}/.test(line)) score += 1;
  if (/(?<![\w-])(please|finally|argh|why|ugh)(?![\w-])/.test(line)) score += 2;
  if (/\b(fuck\w*|shit\w*|damn)\b/.test(line)) score += 1;
  if (/\bfinal\b.*(\bfinal\b|\bv\d)/.test(line)) score += 2;
  if (line.length > 72) score += 1;

  // Default messages from the GitHub web editor.
  if (/^(add files via upload|(update|create|delete) [^ ]+[.][a-z0-9]+)$/.test(line)) score += 4;

  if (conventional && meaningful.length >= 2) score -= 2;

  return Math.max(1, Math.min(10, score));
}
