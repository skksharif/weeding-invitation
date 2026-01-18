// src/components/hooks/useBokeh.js

import { useMemo } from 'react';

export function useBokeh(prefersReducedMotion) {
  const bokeh = useMemo(() => {
    const count = prefersReducedMotion ? 0 : 9;
    return Array.from({ length: count }, (_, i) => {
      const top = (i * 17 + 11) % 100;
      const left = (i * 23 + 9) % 100;
      const size = 120 + ((i * 37) % 140);
      const delay = (i * 0.7) % 5;
      const duration = 14 + (i % 6) * 3;
      const blur = 24 + (i % 5) * 6;
      const opacity = 0.12 + (i % 4) * 0.03;
      return { i, top, left, size, delay, duration, blur, opacity };
    });
  }, [prefersReducedMotion]);

  return bokeh;
}
