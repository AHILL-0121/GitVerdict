import { NextResponse } from 'next/server';
import type { GitHubError } from './github';

export const fail = (status: number, error: string, message: string) =>
  NextResponse.json({ error, message }, { status });

export function githubFailure(err: GitHubError) {
  if (err.status === 404) return fail(404, 'NOT_FOUND', 'Not found, or private.');
  if (err.status === 429) return fail(429, 'RATE_LIMITED', 'GitHub rate limit reached.');
  if (err.status === 409) return fail(409, 'EMPTY', 'No commits to judge.');
  return fail(502, 'GITHUB_ERROR', 'Failed to fetch commits from GitHub.');
}
