"use client";

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * İmleci takip eden blur blob efekti
 * requestAnimationFrame ile performanslı animasyon
 */
export default function CursorBlob() {
  const blobRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const updateCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    // CTA elementlerini dinle
    const ctaElements = document.querySelectorAll('button, a[href], [role="button"]');
    ctaElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    window.addEventListener('mousemove', updateCursor);

    return () => {
      window.removeEventListener('mousemove', updateCursor);
      ctaElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <motion.div
      ref={blobRef}
      className="fixed pointer-events-none z-40 mix-blend-difference"
      animate={{
        x: position.x - 150,
        y: position.y - 150,
        scale: isHovering ? 1.5 : 1,
      }}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 28,
      }}
    >
      <div className="w-80 h-80 rounded-full bg-white/20 blur-xl" />
    </motion.div>
  );
}
