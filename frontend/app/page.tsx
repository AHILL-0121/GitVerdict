'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import RepoInput from '@/components/Input/RepoInput';
import Blaze from '@/components/Blaze/Blaze';
import RoastLoader from '@/components/Loader/RoastLoader';
import Shell from '@/components/Court/Shell';
import ErrorCard, { failureFor, type Failure } from '@/components/Court/ErrorCard';
import { remember } from '@/lib/local';
import type { Mood, RoastSession } from '@/types';

const SCRAPS: Array<[string, React.CSSProperties]> = [
  ['fix', { left: '8%', top: '8%', rotate: '-12deg' }],
  ['asdf', { left: '3%', top: '38%', rotate: '7deg' }],
  ['final FINAL v2', { left: 0, top: '63%', rotate: '-5deg' }],
  ['oops', { right: '8%', top: '6%', rotate: '10deg' }],
  ['merge conflict', { right: 0, top: '36%', rotate: '-8deg' }],
  ['wip', { right: '6%', top: '62%', rotate: '5deg' }],
];

type View =
  | { name: 'form' }
  | { name: 'loading'; target: string }
  | { name: 'failed'; kind: Failure; target: string; mood: Mood };

export default function HomePage() {
  const router = useRouter();
  const [view, setView] = useState<View>({ name: 'form' });
  const abortRef = useRef<AbortController | null>(null);

  const reset = () => {
    abortRef.current?.abort();
    setView({ name: 'form' });
  };

  const roast = async (target: string, mood: Mood) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setView({ name: 'loading', target });

    try {
      const res = await fetch('/api/roast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target, mood }),
        signal: controller.signal,
      });
      if (!res.ok) return setView({ name: 'failed', kind: failureFor(res.status), target, mood });

      remember((await res.json()) as RoastSession);
      router.push('/results');
    } catch {
      if (!controller.signal.aborted) setView({ name: 'failed', kind: 'mistrial', target, mood });
    }
  };

  return (
    <Shell onHome={reset}>
      {view.name === 'loading' ? (
        <RoastLoader target={view.target} onCancel={reset} />
      ) : view.name === 'failed' ? (
        <ErrorCard kind={view.kind}>
          {(view.kind === 'mistrial' || view.kind === 'recess') && (
            <button className="btn" onClick={() => roast(view.target, view.mood)}>Retry</button>
          )}
          <button className="btn ghost" onClick={reset}>Try another</button>
        </ErrorCard>
      ) : (
        <section className="center landing">
          <h1 className="title">Git Verdict</h1><br />
          <p className="tag display">Your commits, judged</p><br />
          <p className="bubble">Paste a repo URL. I dare you.</p>
          <div className="stage">
            <Blaze bench />
            {SCRAPS.map(([text, style]) => (
              <span key={text} className={text.length > 8 ? 'scrap long' : 'scrap'} style={style} aria-hidden="true">{text}</span>
            ))}
          </div>
          <RepoInput onSubmit={roast} />
        </section>
      )}
    </Shell>
  );
}
