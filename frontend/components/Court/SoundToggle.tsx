'use client';

import { useEffect, useState } from 'react';
import { gavel, setSound, soundOn } from '@/lib/sound';

export default function SoundToggle() {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(soundOn()), []);

  return (
    <button
      type="button"
      className="link"
      aria-pressed={on}
      onClick={() => { setSound(!on); setOn(!on); if (!on) gavel(); }}
    >
      Sound: {on ? 'on' : 'off'}
    </button>
  );
}
