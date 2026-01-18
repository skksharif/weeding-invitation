// src/components/hooks/usePetals.js

import { useMemo } from 'react';

export function usePetals(prefersReducedMotion) {
  const petals = useMemo(() => {
    const count = prefersReducedMotion ? 0 : 8;
    return Array.from({ length: count }, (_, i) => {
      const left = (i * 13 + 7) % 100;
      const size = 10 + ((i * 7) % 10);
      const delay = (i * 0.6) % 4;
      const duration = 9 + (i % 5);
      const drift = -18 + (i % 6) * 6;
      const rot = (i % 2 === 0 ? 1 : -1) * (18 + (i % 6) * 8);
      return { i, left, size, delay, duration, drift, rot };
    });
  }, [prefersReducedMotion]);

  return petals;
}
