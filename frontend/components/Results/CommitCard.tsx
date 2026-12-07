import type { Commit } from '@/types';
import CopyButton from '@/components/Share/CopyButton';

export default function CommitCard({ commit }: { commit: Commit }) {
  const date = new Date(commit.date);
  const when = Number.isNaN(date.getTime())
    ? ''
    : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <article className="file">
      <span className="score" aria-label={`Shame score ${commit.score} of 10`}>{commit.score}</span>
      <p className="msg">{commit.message}</p>
      <p className="meta">{commit.sha} · {commit.author} · {when}</p>
      <p className="roast"><b>BLAZE:</b> {commit.roast ?? 'No comment from the bench.'}</p>
      {commit.better && <p className="fix">Redemption: {commit.better}</p>}
      {commit.roast && <CopyButton label="Copy roast" getText={() => `"${commit.message}" | BLAZE SAYS: "${commit.roast}"`} />}
      {commit.better && <CopyButton label="Copy better message" getText={() => commit.better!} />}
    </article>
  );
}
