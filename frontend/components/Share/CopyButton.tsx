'use client';

import { useState } from 'react';

export default function CopyButton({ getText, label, className }: { getText: () => string; label: string; className?: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(getText());
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
    setTimeout(() => setStatus('idle'), 2000);
  };

  return (
    <button type="button" className={className} onClick={copy} aria-live="polite">
      {status === 'copied' ? '✓ Copied' : status === 'failed' ? 'Copy failed' : label}
    </button>
  );
}
