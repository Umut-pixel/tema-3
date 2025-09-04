"use client";

import Image from "next/image";
import { forwardRef, useEffect, useImperativeHandle, useState } from "react";

interface Slide {
  id: number;
  image: string;
  alt?: string;
}

export interface HeroSliderProps {
  slides: Slide[];
  autoPlayInterval?: number; // ms
  onIndexChange?: (index: number) => void;
  transitionDurationMs?: number; // ms
}

export interface HeroSliderHandle {
  next: () => void;
  prev: () => void;
  goTo: (i: number) => void;
}

const HeroSlider = forwardRef<HeroSliderHandle, HeroSliderProps>(({ slides, autoPlayInterval = 5000, onIndexChange, transitionDurationMs = 1600 }, ref) => {
  const [index, setIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [isFading, setIsFading] = useState(false);
  const [currentVisible, setCurrentVisible] = useState(true);

  // Auto-slide effect (use fade transition)
  useEffect(() => {
    const timer = setInterval(() => {
      startFadeTo((index + 1) % slides.length);
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [slides.length, autoPlayInterval, index]);

  // Notify parent when index changes
  useEffect(() => {
    onIndexChange?.(index);
  }, [index, onIndexChange]);

  // Imperative handlers
  useImperativeHandle(ref, () => ({
    next: () => startFadeTo((index + 1) % slides.length),
    prev: () => startFadeTo((index - 1 + slides.length) % slides.length),
    goTo: (i: number) => startFadeTo(((i % slides.length) + slides.length) % slides.length),
  }), [index, slides.length]);

  const startFadeTo = (target: number) => {
    if (target === index) return;
    setPrevIndex(index);
    setCurrentVisible(false);
    setIndex(target);
    setIsFading(true);
    // allow current to fade in after mount
    window.setTimeout(() => setCurrentVisible(true), 20);
    // End fade after duration
    window.setTimeout(() => {
      setIsFading(false);
      setPrevIndex(null);
    }, transitionDurationMs);
  };

  return (
    <section id="hero" className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Crossfade stack */}
      <div className="absolute inset-0">
        {prevIndex !== null && isFading && (
          <Image
            key={`prev-${prevIndex}`}
            src={slides[prevIndex].image}
            alt={slides[prevIndex].alt || "Previous slide"}
            fill
            priority
            className="object-cover transition-opacity ease-in-out"
            style={{ transitionDuration: `${transitionDurationMs}ms`, opacity: 0 }}
            sizes="100vw"
          />
        )}
        <Image
          key={`cur-${index}`}
          src={slides[index].image}
          alt={slides[index].alt || "Hero background"}
          fill
          priority
          className="object-cover transition-opacity ease-in-out"
          style={{ transitionDuration: `${transitionDurationMs}ms`, opacity: currentVisible ? 1 : 0 }}
          sizes="100vw"
        />
      </div>

      {/* Dots navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`w-3 h-3 rounded-full ${i === index ? "bg-white" : "bg-white/50"}`}
            onClick={() => startFadeTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
});

export default HeroSlider;


