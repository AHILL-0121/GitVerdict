import type { RawCommit } from '@/types';
import type { Target } from '@/lib/repo';

export class GitHubError extends Error {
  constructor(public status: number) {
    super(`GitHub ${status}`);
  }
}

const clean = (value: unknown, max: number) =>
  String(value ?? '').split('\n')[0].replace(/<[^>]*>/g, '').slice(0, max);

/** Latest commits (up to 50), without merges and bots. */
export async function fetchCommits(target: Target): Promise<RawCommit[]> {
  const url =
    target.kind === 'repo'
      ? `https://api.github.com/repos/${target.name}/commits?per_page=100`
      : `https://api.github.com/search/commits?q=author:${target.name}&sort=author-date&order=desc&per_page=100`;

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'GitVerdict/1.0',
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  const res = await fetch(url, { headers, cache: 'no-store', signal: AbortSignal.timeout(10_000) });
  if (!res.ok) {
    // Search answers 422 for a user that does not exist.
    const status = res.status === 403 ? 429 : res.status === 422 ? 404 : res.status;
    throw new GitHubError(status);
  }

  const data = await res.json();
  const items: any[] = Array.isArray(data) ? data : data.items ?? [];

  return items
    .filter((c) => {
      const message = String(c.commit?.message ?? '');
      const author = String(c.commit?.author?.name ?? '');
      return (
        (c.parents?.length ?? 1) < 2 &&
        !/^merge (branch|pull request|remote)/i.test(message) &&
        c.author?.type !== 'Bot' &&
        !author.endsWith('[bot]')
      );
    })
    .slice(0, 50)
    .map((c) => ({
      sha: String(c.sha ?? '').slice(0, 7),
      message: clean(c.commit?.message, 200),
      author: clean(c.commit?.author?.name ?? 'Unknown', 80),
      date: String(c.commit?.author?.date ?? ''),
    }));
}
