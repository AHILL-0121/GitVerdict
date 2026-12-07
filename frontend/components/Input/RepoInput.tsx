'use client';

import { useState } from 'react';
import { parseTarget } from '@/lib/repo';
import type { Mood } from '@/types';

const MOODS: Mood[] = ['gentle', 'standard', 'savage'];

export default function RepoInput({ onSubmit }: { onSubmit: (target: string, mood: Mood) => void }) {
  const [value, setValue] = useState('');
  const [mood, setMood] = useState<Mood>('standard');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (parseTarget(value)) onSubmit(value.trim(), mood);
    else setError('Enter owner/repo, a GitHub URL, or @username');
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="repo">File charges against</label>
      <input
        id="repo"
        type="text"
        inputMode="url"
        value={value}
        onChange={(e) => { setValue(e.target.value); setError(''); }}
        placeholder="owner/repo or @username"
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        aria-invalid={!!error}
        aria-describedby={error ? 'repo-error' : undefined}
      />
      <button className="btn" type="submit">Roast it</button>
      <fieldset className="mood">
        <legend>Judge&apos;s mood</legend>
        {MOODS.map((m) => (
          <label key={m}>
            <input type="radio" name="mood" checked={mood === m} onChange={() => setMood(m)} /> {m}
          </label>
        ))}
      </fieldset>
      {error && <p id="repo-error" className="form-error" role="alert">{error}</p>}
    </form>
  );
}
