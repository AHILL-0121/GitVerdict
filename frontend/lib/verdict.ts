import type { BlazeState, Commit, RawCommit, RoastSession } from '@/types';
import { scoreCommit } from './scorer';

export const SCALE = ['Clean…ish', 'Acceptable', 'Not great', 'Tolerable', 'A bit sus', 'Meh', 'Suspicious', 'Questionable', 'Disaster', 'Pure chaos'];

export const isOffense = (c: { score: number }) => c.score >= 4;

/** Scores every commit; the repo score covers all of them, not just the worst. */
export function summarize(raw: RawCommit[]) {
  const scored: Commit[] = raw.map((c) => ({ ...c, score: scoreCommit(c.message) }));
  const average = scored.reduce((sum, c) => sum + c.score, 0) / (scored.length || 1);
  return {
    totalCommits: scored.length,
    offenses: scored.filter(isOffense).length,
    averageScore: Math.round(average * 10) / 10,
    worst: [...scored].sort((a, b) => b.score - a.score).slice(0, 10),
  };
}

export function grade(average: number): string {
  if (average <= 1.5) return 'A';
  if (average <= 2.5) return 'B';
  if (average <= 3.5) return 'C';
  if (average <= 5) return 'D';
  return 'F';
}

export function sentence(average: number): string {
  if (average <= 2.5) return 'Time served. Do not make the court regret this.';
  if (average <= 5) return 'Ten hours of writing descriptive commit messages.';
  return 'Forty hours of writing descriptive commit messages.';
}

export function verdictFace(session: Pick<RoastSession, 'offenses' | 'averageScore'>): BlazeState {
  if (session.offenses === 0) return 'happy';
  if (session.averageScore >= 6) return 'furious';
  if (session.averageScore >= 3) return 'angry';
  return 'smug';
}

const CHARGES: Array<[RegExp, string]> = [
  [/\bwip\b/i, 'WIP in the first degree'],
  [/^fix(ed)?\b/i, 'aggravated "fix"'],
  [/\bfinal\b/i, 'filing a final that was not final'],
  [/^.{0,10}$/, 'criminally short messaging'],
  [/.*/, 'general commit misconduct'],
];

/** Each offending commit is booked under the first charge it matches. */
export function charges(commits: Commit[]): string[] {
  const counts = new Map<string, number>();
  for (const c of commits.filter(isOffense)) {
    const [, name] = CHARGES.find(([re]) => re.test(c.message.trim()))!;
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return Array.from(counts, ([name, n]) => `${n} count${n > 1 ? 's' : ''} of ${name}`);
}
