import { useEffect, useState } from 'react';

export function useAnimatedCounter(target: number, active: boolean, durationMs = 1500): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    let frameId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [target, active, durationMs]);

  return value;
}
