export type BlazeState =
  | 'angry'     // landing and a spicy verdict
  | 'furious'   // repo score of 6 or more
  | 'reading'   // loading
  | 'happy'     // acquitted
  | 'smug'      // a few offenses, nothing serious
  | 'confused'  // repo or session not found
  | 'shocked'   // no commits to judge
  | 'sleepy';   // rate limit or mistrial

export type Mood = 'gentle' | 'standard' | 'savage';

export interface RawCommit {
  sha: string;
  message: string;
  author: string;
  date: string;
}

export interface Commit extends RawCommit {
  score: number;
  roast?: string;
  better?: string;
}

export interface RoastSession {
  id: string;
  /** "owner/repo", or "@username" for a rap sheet */
  repo: string;
  fetchedAt: string;
  totalCommits: number;
  offenses: number;
  averageScore: number;
  mood: Mood;
  /** true when stored on the server, so the link works for others */
  shared: boolean;
  commits: Commit[];
}
