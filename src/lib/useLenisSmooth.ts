import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { useIsomorphicLayoutEffect } from './useIsomorphicLayoutEffect';

/**
 * Lenis smooth scroll hook
 * Route değişiminde otomatik cleanup yapar
 */
export const useLenisSmooth = () => {
  const lenisRef = useRef<Lenis | null>(null);

  useIsomorphicLayoutEffect(() => {
    // Client tarafında Lenis'i initialize et
    if (typeof window === 'undefined') return;

    lenisRef.current = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    // RAF ile smooth scroll'u güncelle
    function raf(time: number) {
      lenisRef.current?.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Scroll event'lerini dinle
    lenisRef.current.on('scroll', (e) => {
      // Custom scroll event'leri burada handle edilebilir
    });

    return () => {
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  return lenisRef.current;
};
