"use client";

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  x?: number;
  y?: number;
  delay?: number;
  duration?: number;
  className?: string;
}

/**
 * Scroll ile tetiklenen reveal animasyonu
 * IntersectionObserver ile performanslı görünürlük kontrolü
 */
export default function Reveal({ 
  children, 
  x = 0, 
  y = 24, 
  delay = 0, 
  duration = 0.6,
  className = ""
}: RevealProps) {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ 
        opacity: 0, 
        x: x, 
        y: y 
      }}
      animate={inView ? { 
        opacity: 1, 
        x: 0, 
        y: 0 
      } : { 
        opacity: 0, 
        x: x, 
        y: y 
      }}
      transition={{
        duration: duration,
        delay: delay,
        ease: [0.25, 0.46, 0.45, 0.94], // easeOutQuart
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
