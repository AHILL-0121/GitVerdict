import { NextResponse } from 'next/server';
import { parseTarget } from '@/lib/repo';
import { summarize } from '@/lib/verdict';
import { GitHubError, fetchCommits } from '@/lib/server/github';
import { roastCommits } from '@/lib/server/groq';
import { fail, githubFailure } from '@/lib/server/http';
import { allow } from '@/lib/server/ratelimit';
import { saveSession } from '@/lib/server/sessions';
import type { Mood, RoastSession } from '@/types';

export const maxDuration = 30;

const MOODS: Mood[] = ['gentle', 'standard', 'savage'];

/** Browsers send Origin on POST; this stops other sites from spending the Groq key. */
function sameOrigin(request: Request): boolean {
  try {
    const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
    return new URL(request.headers.get('origin') ?? '').host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail(403, 'FORBIDDEN', 'Cross-origin requests are not allowed.');
  if (!(await allow(request, 'roast', 5))) return fail(429, 'RATE_LIMITED', 'BLAZE needs a break.');

  const body: any = await request.json().catch(() => null);
  const target = typeof body?.target === 'string' ? parseTarget(body.target) : null;
  if (!target) return fail(400, 'INVALID_INPUT', 'Send a "target" of owner/repo or @username.');
  const mood: Mood = MOODS.includes(body.mood) ? body.mood : 'standard';
  const subject = target.kind === 'user' ? `@${target.name}` : target.name;

  try {
    const commits = await fetchCommits(target);
    if (!commits.length) return fail(409, 'EMPTY', 'No commits to judge.');

    const { worst, ...summary } = summarize(commits);
    const roasts = await roastCommits(worst, subject, mood);

    const session: RoastSession = {
      id: `${target.name.replace('/', '-')}-${crypto.randomUUID().slice(0, 8)}`,
      repo: subject,
      fetchedAt: new Date().toISOString(),
      ...summary,
      mood,
      shared: false,
      commits: worst.map((c) => ({ ...c, ...roasts.get(c.sha) })),
    };
    session.shared = await saveSession(session);

    return NextResponse.json(session);
  } catch (err) {
    if (err instanceof GitHubError) return githubFailure(err);
    console.error('[Roast]', err);
    return fail(503, 'GROQ_UNAVAILABLE', 'The judge could not reach a verdict.');
  }
}
