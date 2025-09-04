import { useEffect, useLayoutEffect } from 'react';

/**
 * SSR uyumlu layout effect hook
 * Client tarafında useLayoutEffect, server tarafında useEffect kullanır
 */
export const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
