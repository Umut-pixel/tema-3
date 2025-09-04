"use client";

import { useEffect, useRef } from 'react';
import { initGSAP } from '@/lib/gsapClient';

/**
 * SVG stroke-draw animasyonu
 * Scroll ile tetiklenen çizim efekti
 */
export default function SVGAnimation() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const setupSVGAnimation = async () => {
      const { gsap, ScrollTrigger } = await initGSAP();
      if (!svgRef.current) return;

      const paths = svgRef.current.querySelectorAll('path');
      
      // Her path'i başlangıçta gizle
      gsap.set(paths, { strokeDasharray: "1000", strokeDashoffset: "1000" });

      // Scroll ile animasyon
      gsap.to(paths, {
        strokeDashoffset: 0,
        duration: 2,
        ease: "power2.inOut",
        stagger: 0.2,
        scrollTrigger: {
          trigger: svgRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        }
      });
    };

    setupSVGAnimation();
  }, []);

  return (
    <div className="flex justify-center items-center p-8">
      <svg
        ref={svgRef}
        width="200"
        height="200"
        viewBox="0 0 200 200"
        className="stroke-blue-600 stroke-2 fill-none"
      >
        {/* Daire */}
        <path
          d="M100 20 A80 80 0 1 1 100 180 A80 80 0 1 1 100 20"
          strokeLinecap="round"
        />
        
        {/* İç çizgiler */}
        <path
          d="M100 20 L100 180"
          strokeLinecap="round"
        />
        <path
          d="M20 100 L180 100"
          strokeLinecap="round"
        />
        
        {/* Köşegenler */}
        <path
          d="M20 20 L180 180"
          strokeLinecap="round"
        />
        <path
          d="M180 20 L20 180"
          strokeLinecap="round"
        />
        
        {/* Merkez nokta */}
        <circle
          cx="100"
          cy="100"
          r="8"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
