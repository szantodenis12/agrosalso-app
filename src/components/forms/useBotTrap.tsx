'use client';
import { useEffect, useRef, useState } from 'react';
import { isLikelyBot } from '@/lib/anti-spam';

/** Honeypot field + fill timer for a public form. Render `honeypotField` as the form's last child. */
export function useBotTrap() {
  const [honeypot, setHoneypot] = useState('');
  const mountedAt = useRef(Date.now());

  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  const isBot = (texts: string[]) =>
    isLikelyBot({ honeypot, elapsedMs: Date.now() - mountedAt.current, texts });

  const honeypotField = (
    <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
      <input
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
      />
    </div>
  );

  return { isBot, honeypotField };
}
