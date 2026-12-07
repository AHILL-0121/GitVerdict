import { NextResponse } from 'next/server';
import { parseTarget } from '@/lib/repo';
import { summarize } from '@/lib/verdict';
import { GitHubError, fetchCommits } from '@/lib/server/github';
import { fail, githubFailure } from '@/lib/server/http';
import { allow } from '@/lib/server/ratelimit';

/** Score only, no AI. Used by the repo-vs-repo trial. */
export async function GET(request: Request) {
  if (!(await allow(request, 'score', 20))) return fail(429, 'RATE_LIMITED', 'Too many requests.');
  const target = parseTarget(new URL(request.url).searchParams.get('target') ?? '');
  if (!target) return fail(400, 'INVALID_INPUT', 'Use owner/repo or @username.');

  try {
    const commits = await fetchCommits(target);
    if (!commits.length) return fail(409, 'EMPTY', 'No commits to judge.');
    const { worst, ...summary } = summarize(commits);
    return NextResponse.json({ ...summary, worst: worst[0] });
  } catch (err) {
    if (err instanceof GitHubError) return githubFailure(err);
    console.error('[Score]', err);
    return fail(502, 'GITHUB_ERROR', 'Failed to fetch commits.');
  }
}
