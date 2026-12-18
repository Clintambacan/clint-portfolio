import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Enables Lenis smooth scrolling when reduced motion is not requested.
 */
export function useSmoothScroll(disabled = false) {
  useEffect(() => {
    if (disabled) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [disabled]);
}
