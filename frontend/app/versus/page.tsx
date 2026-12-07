'use client';

import { useEffect, useState } from 'react';
import Blaze from '@/components/Blaze/Blaze';
import Shell from '@/components/Court/Shell';
import { parseTarget } from '@/lib/repo';
import { grade } from '@/lib/verdict';
import { deliberate, gavel } from '@/lib/sound';

type Side = { name: string; averageScore: number; offenses: number; totalCommits: number; worst: { message: string } };

export default function VersusPage() {
  const [names, setNames] = useState(['', '']);
  const [sides, setSides] = useState<Side[] | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => (busy ? deliberate() : undefined), [busy]);
  useEffect(() => { if (sides) gavel(); }, [sides]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSides(null);
    if (!names.every((n) => parseTarget(n))) return setError('Enter two repos (owner/repo) or @usernames.');
    setError('');
    setBusy(true);
    try {
      setSides(await Promise.all(names.map(async (name) => {
        const res = await fetch(`/api/score?target=${encodeURIComponent(name.trim())}`);
        const data = await res.json();
        if (!res.ok) throw new Error(`${name}: ${data.message}`);
        return { name: name.trim(), ...data } as Side;
      })));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'The trial collapsed.');
    } finally {
      setBusy(false);
    }
  };

  const [a, b] = sides ?? [];
  const worse = a && b && a.averageScore !== b.averageScore ? (a.averageScore > b.averageScore ? a : b) : null;

  return (
    <Shell>
      <section className="center">
        <h2 className="big">Trial by comparison</h2>
        <div className="stage tiny"><Blaze state={sides ? 'furious' : 'smug'} /></div>
        <form onSubmit={submit} noValidate>
          {names.map((value, i) => (
            <input
              key={i}
              type="text"
              aria-label={i ? 'Second defendant' : 'First defendant'}
              placeholder={i ? 'second owner/repo' : 'first owner/repo'}
              value={value}
              autoCapitalize="none"
              spellCheck={false}
              onChange={(e) => setNames(names.map((n, j) => (j === i ? e.target.value : n)))}
            />
          ))}
          <button className="btn" type="submit" disabled={busy}>{busy ? 'Weighing…' : 'Compare'}</button>
          {error && <p className="form-error" role="alert">{error}</p>}
        </form>
        {sides && (
          <div aria-live="polite">
            <h2 className="outcome">{worse ? `Guilty: ${worse.name}` : 'Hung jury: equally shameful'}</h2>
            <div className="grid">
              {sides.map((s, i) => (
                <div key={i} className="err">
                  <h3>{s.name}</h3>
                  <p className="grade">{grade(s.averageScore)}</p>
                  <p>Shame {s.averageScore}/10 · {s.offenses} offenses in {s.totalCommits} commits</p>
                  <p className="mono">Worst: {s.worst.message}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </Shell>
  );
}
