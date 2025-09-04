import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * GSAP ve ScrollTrigger'ı client tarafında register eder
 * SSR uyumlu dinamik import için kullanılır
 */
export const initGSAP = async () => {
  if (typeof window === 'undefined') return;
  
  // ScrollTrigger'ı register et
  gsap.registerPlugin(ScrollTrigger);
  
  // Performans optimizasyonları
  gsap.config({
    nullTargetWarn: false,
    trialWarn: false,
  });
  
  // prefers-reduced-motion desteği
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (prefersReducedMotion) {
    gsap.globalTimeline.timeScale(0.1);
  }
  
  return { gsap, ScrollTrigger };
};

/**
 * GSAP instance'larını temizler
 */
export const cleanupGSAP = () => {
  if (typeof window === 'undefined') return;
  
  ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  gsap.killTweensOf('*');
};
