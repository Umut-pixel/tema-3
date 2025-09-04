"use client";

import { useEffect, useRef } from 'react';
import { initGSAP } from '@/lib/gsapClient';

interface ParallaxLayer {
  speed: number;
  className: string;
  children: React.ReactNode;
}

/**
 * Parallax katmanları için container
 * GSAP ScrollTrigger ile yPercent animasyonu
 */
export default function ParallaxLayers() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const setupParallax = async () => {
      const { gsap, ScrollTrigger } = await initGSAP();
      if (!containerRef.current) return;

      const layers = containerRef.current.querySelectorAll('.parallax-layer');
      
      layers.forEach((layer, index) => {
        const speed = parseFloat(layer.getAttribute('data-speed') || '0.5');
        
        gsap.to(layer, {
          yPercent: -50 * speed,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          }
        });
      });
    };

    setupParallax();
  }, []);

  return (
    <div ref={containerRef} className="relative overflow-hidden">
      {/* Background layer */}
      <div 
        className="parallax-layer absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50"
        data-speed="0.3"
      />
      
      {/* Mid layer */}
      <div 
        className="parallax-layer absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"
        data-speed="0.6"
      />
      
      {/* Foreground layer */}
      <div 
        className="parallax-layer absolute inset-0 bg-gradient-to-bl from-transparent via-blue-100/20 to-transparent"
        data-speed="0.9"
      />
    </div>
  );
}
