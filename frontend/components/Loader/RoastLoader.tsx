'use client';

import { useEffect } from 'react';
import Blaze from '@/components/Blaze/Blaze';
import { deliberate } from '@/lib/sound';

export default function RoastLoader({ target, onCancel }: { target: string; onCancel: () => void }) {
  useEffect(() => deliberate(), []);

  return (
    <section className="center">
      <h2 className="big">Court is in session</h2>
      <div className="stage narrow"><Blaze state="reading" bench /></div>
      <ol className="progress" aria-live="polite">
        <li className="done">Case filed: {target}</li>
        <li className="now">Collecting evidence and deliberating…</li>
        <li>Verdict</li>
      </ol>
      <button className="btn ghost" onClick={onCancel}>Cancel</button>
    </section>
  );
}
