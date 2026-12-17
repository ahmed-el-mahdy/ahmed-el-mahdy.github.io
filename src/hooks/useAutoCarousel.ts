import { useCallback, useEffect, useRef, useState } from 'react';
import type { PointerEvent, TouchEvent } from 'react';

interface UseAutoCarouselOptions {
  total: number;
  activeIndex: number;
  onStep: (nextIndex: number, direction: 'prev' | 'next', isUserInitiated: boolean) => void;
  intervalMs?: number;
  enabled?: boolean;
}

/**
 * Shared auto-advance + finger touch-swipe controller across all portfolio carousels.
 * Touching or tapping cards NEVER pauses the timer; only fine desktop mouse hover,
 * scrolling offscreen, reduced-motion preference, or the explicit Pause button pauses it.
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
  const [isMouseHovered, setIsMouseHovered] = useState(false);
  const [isInView, setIsInView] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number; startIdx: number } | null>(null);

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

  // Countdown runs continuously on mobile/touch; manual swipes naturally advance to next slide
  const isRunning = autoPlay && enabled && isInView && !isMouseHovered && total > 1;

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
    },
    [onStep, wrapIndex]
  );

  const onTouchCancel = useCallback(() => {
    touchStartRef.current = null;
  }, []);

  return {
    containerRef,
    autoPlay,
    isHoveredOrTouching: isMouseHovered,
    isRunning,
    toggleAutoPlay: () => setAutoPlay((prev) => !prev),
    hoverHandlers: {
      onPointerEnter: (e: PointerEvent<HTMLElement>) => {
        if (
          e.pointerType === 'mouse' &&
          typeof window !== 'undefined' &&
          window.matchMedia?.('(hover: hover) and (pointer: fine)').matches
        ) {
          setIsMouseHovered(true);
        }
      },
      onPointerLeave: (e: PointerEvent<HTMLElement>) => {
        if (e.pointerType === 'mouse') {
          setIsMouseHovered(false);
        }
      }
    },
    touchHandlers: {
      onTouchStart,
      onTouchEnd,
      onTouchCancel
    }
  };
}
