import { useCallback, useEffect, useRef, useState } from 'react';
import type { TouchEvent } from 'react';

interface UseAutoCarouselOptions {
  total: number;
  activeIndex: number;
  onStep: (nextIndex: number, direction: 'prev' | 'next', isUserInitiated: boolean) => void;
  intervalMs?: number;
  enabled?: boolean;
}

/**
 * Shared auto-advance (default 5s) + finger touch-swipe controller.
 * Pauses cleanly when hovered, touched, offscreen, or when reduced-motion is preferred,
 * and distinguishes horizontal swipes from vertical page scrolling.
 */
export function useAutoCarousel({
  total,
  activeIndex,
  onStep,
  intervalMs = 5000,
  enabled = true
}: UseAutoCarouselOptions) {
  const [autoPlay, setAutoPlay] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isHoveredOrTouching, setIsHoveredOrTouching] = useState(false);
  const [isInView, setIsInView] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number; startIdx: number } | null>(null);
  const touchReleaseTimerRef = useRef<number | null>(null);

  const wrapIndex = useCallback(
    (index: number) => (index + total) % total,
    [total]
  );

  // Pause background auto-advance whenever the carousel is scrolled outside the viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (touchReleaseTimerRef.current !== null) {
        window.clearTimeout(touchReleaseTimerRef.current);
      }
    };
  }, []);

  // Reset the full intervalMs countdown after every activeIndex change, swipe, or unpause
  const isRunning = autoPlay && enabled && isInView && !isHoveredOrTouching && total > 1;

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setTimeout(() => {
      onStep(wrapIndex(activeIndex + 1), 'next', false);
    }, intervalMs);
    return () => window.clearTimeout(timer);
  }, [isRunning, activeIndex, intervalMs, onStep, wrapIndex]);

  const onTouchStart = useCallback(
    (e: TouchEvent<HTMLElement>) => {
      if (e.touches.length !== 1) return;
      if (touchReleaseTimerRef.current !== null) {
        window.clearTimeout(touchReleaseTimerRef.current);
        touchReleaseTimerRef.current = null;
      }
      setIsHoveredOrTouching(true);
      touchStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        startIdx: activeIndex
      };
    },
    [activeIndex]
  );

  const onTouchEnd = useCallback(
    (e: TouchEvent<HTMLElement>) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (start && e.changedTouches.length > 0) {
        const dx = e.changedTouches[0].clientX - start.x;
        const dy = e.changedTouches[0].clientY - start.y;
        // Require intentional horizontal swipe so vertical scrolling is never hijacked
        if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.15) {
          const direction: 'prev' | 'next' = dx < 0 ? 'next' : 'prev';
          const delta = direction === 'next' ? 1 : -1;
          onStep(wrapIndex(start.startIdx + delta), direction, true);
        }
      }
      touchReleaseTimerRef.current = window.setTimeout(() => {
        setIsHoveredOrTouching(false);
        touchReleaseTimerRef.current = null;
      }, 450);
    },
    [onStep, wrapIndex]
  );

  const onTouchCancel = useCallback(() => {
    touchStartRef.current = null;
    setIsHoveredOrTouching(false);
  }, []);

  return {
    containerRef,
    autoPlay,
    isHoveredOrTouching,
    isRunning,
    toggleAutoPlay: () => setAutoPlay((prev) => !prev),
    hoverHandlers: {
      onMouseEnter: () => setIsHoveredOrTouching(true),
      onMouseLeave: () => setIsHoveredOrTouching(false)
    },
    touchHandlers: {
      onTouchStart,
      onTouchEnd,
      onTouchCancel
    }
  };
}
