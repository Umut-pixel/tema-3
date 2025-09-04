"use client";

import { useEffect, useState, useRef } from 'react';

interface CountUpProps {
  end: number;
  duration?: number;
  delay?: number;
  className?: string;
}

/**
 * Animated counter component that counts up to a target number
 * Triggers when the component comes into view
 */
export default function CountUp({ 
  end, 
  duration = 2, 
  delay = 0,
  className = ""
}: CountUpProps) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            
            const timer = setTimeout(() => {
              const startTime = Date.now();
              const startValue = 0;
              
              const animate = () => {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / (duration * 1000), 1);
                
                // Easing function for smooth animation
                const easeOutQuart = 1 - Math.pow(1 - progress, 4);
                const currentValue = Math.floor(startValue + (end - startValue) * easeOutQuart);
                
                setCount(currentValue);
                
                if (progress < 1) {
                  requestAnimationFrame(animate);
                }
              };
              
              requestAnimationFrame(animate);
            }, delay * 1000);
            
            return () => clearTimeout(timer);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [hasAnimated, end, duration, delay]);

  return (
    <span ref={ref} className={className}>
      {count}
    </span>
  );
}
