'use client';

import type { RoastSession } from '@/types';
import { SCALE, charges, grade } from '@/lib/verdict';
import { downloadCard } from '@/lib/card';
import CopyButton from '@/components/Share/CopyButton';
import CommitCard from './CommitCard';

export default function HallOfShame({ session }: { session: RoastSession }) {
  const level = Math.min(10, Math.max(1, Math.round(session.averageScore)));
  const list = charges(session.commits);
  const isRepo = !session.repo.startsWith('@');

  return (
    <section aria-label="Case file">
      <div className="case-head">
        <div><p className="mono">Case file</p><h2>{session.repo}</h2></div>
        <div className="stats">
          <div><b>{session.totalCommits}</b>Reviewed</div>
          <div><b>{session.offenses}</b>Offenses</div>
          <div><b>{session.averageScore.toFixed(1)}</b>Shame score</div>
          <div><b>{grade(session.averageScore)}</b>Grade</div>
        </div>
      </div>

      {list.length > 0 && (
        <div className="charges">
          <h3>Charges</h3>
          <ul>{list.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      )}

      <div className="actions start">
        <CopyButton className="btn" label="Copy share link" getText={() => `${window.location.origin}/r/${session.id}`} />
        <button type="button" className="btn ghost" onClick={() => downloadCard(session)}>Download verdict card</button>
        {isRepo && (
          <CopyButton
            className="btn ghost"
            label="Copy README badge"
            getText={() => `[![Git Verdict](${window.location.origin}/api/badge/${session.repo})](${window.location.origin})`}
          />
        )}
      </div>
      {!session.shared && <p className="note">This link only opens in the browser that created it.</p>}

      <div className="layout">
        <div>{session.commits.map((c) => <CommitCard key={c.sha} commit={c} />)}</div>
        <aside className="board" aria-label="Commit shame scale">
          <h3>☠ Commit shame scores</h3>
          <ol reversed>
            {SCALE.map((label, i) => ({ label, n: i + 1 })).reverse().map(({ label, n }) => (
              <li key={n} className={n === level ? 'you' : undefined} aria-current={n === level || undefined}>
                <b>{n}</b>{label}
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
}
