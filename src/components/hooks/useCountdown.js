// src/components/hooks/useCountdown.js

import { useState, useEffect, useMemo } from 'react';

export function useCountdown(muhuratISO) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const countdown = useMemo(() => {
    const target = new Date(muhuratISO);
    const isValid = !Number.isNaN(target.getTime());
    if (!isValid) {
      return { valid: false, done: false, days: '--', hours: '--', minutes: '--', seconds: '--' };
    }

    const diff = target.getTime() - now;
    if (diff <= 0) {
      return { valid: true, done: true, days: '00', hours: '00', minutes: '00', seconds: '00' };
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const rem1 = totalSeconds % 86400;
    const hours = Math.floor(rem1 / 3600);
    const rem2 = rem1 % 3600;
    const minutes = Math.floor(rem2 / 60);
    const seconds = rem2 % 60;

    return {
      valid: true,
      done: false,
      days: String(days).padStart(2, '0'),
      hours: String(hours).padStart(2, '0'),
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(seconds).padStart(2, '0'),
    };
  }, [muhuratISO, now]);

  return countdown;
}
