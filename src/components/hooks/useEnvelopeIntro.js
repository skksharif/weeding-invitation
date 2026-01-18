// src/components/hooks/useEnvelopeIntro.js

import { useState, useEffect } from 'react';

export function useEnvelopeIntro(prefersReducedMotion) {
  const [showIntro, setShowIntro] = useState(!prefersReducedMotion);
  const [introPhase, setIntroPhase] = useState('closed'); // closed -> open -> done

  useEffect(() => {
    if (prefersReducedMotion) {
      setShowIntro(false);
      setIntroPhase('done');
      return;
    }

    // Sequence: closed (initial) -> open (envelope opens) -> done (fade out)
    setShowIntro(true);
    setIntroPhase('closed');

    // Coordinated smooth timing
    const t1 = setTimeout(() => setIntroPhase('open'), 800);   // Start opening envelope
    const t2 = setTimeout(() => setIntroPhase('done'), 3500);  // Start fade out
    const t3 = setTimeout(() => setShowIntro(false), 4200);    // Remove from DOM

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [prefersReducedMotion]);

  return { showIntro, setShowIntro, introPhase, setIntroPhase };
}
