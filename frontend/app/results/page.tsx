'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Blaze from '@/components/Blaze/Blaze';
import Shell from '@/components/Court/Shell';
import HallOfShame from '@/components/Results/HallOfShame';
import { lastId, recall } from '@/lib/local';
import { verdictSounds } from '@/lib/sound';
import { grade, sentence, verdictFace } from '@/lib/verdict';
import type { RoastSession } from '@/types';

export default function ResultsPage() {
  const router = useRouter();
  const [session, setSession] = useState<RoastSession | null>(null);
  const [reading, setReading] = useState(false);

  useEffect(() => {
    const stored = recall(lastId());
    if (!stored) return router.replace('/');
    setSession(stored);
    return verdictSounds();
  }, [router]);

  if (!session) return null;

  const acquitted = session.offenses === 0;

  return (
    <Shell>
      {reading ? (
        <HallOfShame session={session} />
      ) : (
        <section className={acquitted ? 'center' : 'center shake'}>
          <p className="display muted">In the matter of <span className="mono">{session.repo}</span></p>
          <div className="stage narrow"><Blaze state={verdictFace(session)} bench slam={!acquitted} /></div>
          <div className={acquitted ? 'stamp long' : 'stamp'}>{acquitted ? 'Acquitted' : 'Roasted'}</div>
          <h2>Grade: {grade(session.averageScore)} · Shame {session.averageScore.toFixed(1)} / 10</h2>
          <p className="sentence">Sentence: {sentence(session.averageScore)}</p>
          <button className="btn" onClick={() => { setReading(true); window.scrollTo(0, 0); }}>Read the case files</button>
        </section>
      )}
    </Shell>
  );
}
