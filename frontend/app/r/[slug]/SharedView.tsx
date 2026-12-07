'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Blaze from '@/components/Blaze/Blaze';
import Shell from '@/components/Court/Shell';
import ErrorCard from '@/components/Court/ErrorCard';
import HallOfShame from '@/components/Results/HallOfShame';
import { recall } from '@/lib/local';
import type { RoastSession } from '@/types';

export default function SharedView({ slug, initial }: { slug: string; initial: RoastSession | null }) {
  // undefined = still looking, null = nowhere to be found
  const [session, setSession] = useState<RoastSession | null | undefined>(initial ?? undefined);

  useEffect(() => {
    if (!initial) setSession(recall(slug));
  }, [slug, initial]);

  return (
    <Shell>
      {session ? (
        <HallOfShame session={session} />
      ) : session === null ? (
        <ErrorCard kind="not-found">
          <Link className="btn" href="/">Roast a new repo</Link>
        </ErrorCard>
      ) : (
        <div className="stage narrow"><Blaze state="reading" /></div>
      )}
    </Shell>
  );
}
