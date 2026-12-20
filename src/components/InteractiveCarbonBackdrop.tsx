import { useEffect, useRef } from 'react';

interface Ripple {
  x: number;
  y: number;
  bornAt: number;
  strength: number;
}

const STEP = 26;
const TWO_PI = Math.PI * 2;
const MAX_RIPPLES = 2;
const RIPPLE_LIFETIME_SEC = 1.25;
const RIPPLE_SPEED_PX_SEC = 180;
const RIPPLE_MIN_SPAWN_DIST_SQ = 85 * 85;
const MOUSE_INFLUENCE_RADIUS_SQ = 195 * 195;

/**
 * Full Act II interactive dot-matrix background:
 * - Clean fixed square lattice of pure circular dots (zero harsh grid lines)
 * - Gentle, minimal mouse wave & calm expanding ripple without visual clutter
 * - Renders directly on a DPR-capped <canvas> with zero React re-renders
 */
export function InteractiveCarbonBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const supportsHover =
      window.matchMedia?.('(hover: hover)').matches ?? true;

    let width = 0;
    let height = 0;
    let offsetX = 0;
    let offsetY = 0;
    let cols = 0;
    let rows = 0;

    let curX = 0;
    let curY = 0;
    let targetX = 0;
    let targetY = 0;
    let pointerActive = false;
    let energy = 0;
    let lastMoveMs = -10000;
    let lastRippleX = -9999;
    let lastRippleY = -9999;

    const ripples: Ripple[] = [];
    let rafId = 0;

    const updateCanvasSize = () => {
      const parent = canvas.parentElement;
      const nextW = parent?.clientWidth || window.innerWidth;
      const nextH = parent?.clientHeight || window.innerHeight;
      if (nextW <= 0 || nextH <= 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = nextW;
      height = nextH;
      offsetX = (width % STEP) * 0.5;
      offsetY = (height % STEP) * 0.5;
      cols = Math.floor((width - offsetX) / STEP) + 1;
      rows = Math.floor((height - offsetY) / STEP) + 1;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!pointerActive && lastMoveMs < 0) {
        targetX = width * 0.55;
        targetY = height * 0.42;
        curX = targetX;
        curY = targetY;
      }
    };

    const spawnRipple = (x: number, y: number, strength: number, nowSec: number) => {
      if (ripples.length >= MAX_RIPPLES) {
        ripples.shift();
      }
      ripples.push({ x, y, bornAt: nowSec, strength });
      lastRippleX = x;
      lastRippleY = y;
    };

    const isDarkTheme = () => document.documentElement.classList.contains('dark');

    const drawStaticFrame = () => {
      if (width <= 0 || height <= 0) return;
      ctx.clearRect(0, 0, width, height);
      const dark = isDarkTheme();

      for (let row = 0; row < rows; row++) {
        const y = offsetY + row * STEP;
        for (let col = 0; col < cols; col++) {
          const x = offsetX + col * STEP;
          const isAnchor = col % 4 === 0 && row % 4 === 0;
          const radius = isAnchor ? 1.35 : 1.0;
          ctx.fillStyle = dark
            ? isAnchor
              ? 'rgba(127, 176, 163, 0.22)'
              : 'rgba(242, 238, 231, 0.11)'
            : isAnchor
              ? 'rgba(43, 91, 83, 0.19)'
              : 'rgba(28, 25, 23, 0.085)';
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, TWO_PI);
          ctx.fill();
        }
      }
    };

    const renderFrame = (nowMs: number) => {
      if (width <= 0 || height <= 0) {
        rafId = window.requestAnimationFrame(renderFrame);
        return;
      }

      const nowSec = nowMs * 0.001;
      curX += (targetX - curX) * 0.12;
      curY += (targetY - curY) * 0.12;

      if (pointerActive && nowMs - lastMoveMs < 500) {
        energy += (1 - energy) * 0.15;
      } else {
        energy *= 0.92;
        if (energy < 0.004) energy = 0;
      }

      let writeIdx = 0;
      for (let i = 0; i < ripples.length; i++) {
        if (nowSec - ripples[i].bornAt < RIPPLE_LIFETIME_SEC) {
          ripples[writeIdx++] = ripples[i];
        }
      }
      ripples.length = writeIdx;

      if (energy === 0 && ripples.length === 0) {
        drawStaticFrame();
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const rippleCount = ripples.length;
      const hasCursorWave = energy > 0.01 && supportsHover;

      for (let row = 0; row < rows; row++) {
        const baseY = offsetY + row * STEP;
        for (let col = 0; col < cols; col++) {
          const baseX = offsetX + col * STEP;
          const isAnchor = col % 4 === 0 && row % 4 === 0;

          let px = baseX;
          let py = baseY;
          let radius = isAnchor ? 1.45 : 1.15;
          let alpha = isAnchor ? 0.27 : 0.21;
          let boost = 0;

          if (hasCursorWave) {
            const dx = baseX - curX;
            const dy = baseY - curY;
            const distSq = dx * dx + dy * dy;
            if (distSq < MOUSE_INFLUENCE_RADIUS_SQ) {
              const dist = Math.sqrt(distSq);
              const falloff = Math.exp(-distSq / (2 * 88 * 88)) * energy;
              const wave = Math.sin(dist * 0.045 - nowSec * 4.0) * 0.5 + 0.5;

              if (dist > 0.5) {
                const inv = 1 / dist;
                const push = (wave - 0.35) * 2.4 * falloff;
                px += dx * inv * push;
                py += dy * inv * push;
              }

              radius += (0.25 + wave * 0.75) * 0.85 * falloff;
              alpha += (0.2 + wave * 0.8) * 0.34 * falloff;
              if (wave * falloff > boost) boost = wave * falloff;
            }
          }

          for (let r = 0; r < rippleCount; r++) {
            const ripple = ripples[r];
            const age = nowSec - ripple.bornAt;
            const ringRadius = age * RIPPLE_SPEED_PX_SEC;
            const maxReach = ringRadius + 58;
            const rDx = baseX - ripple.x;
            const rDy = baseY - ripple.y;

            if (
              rDx > -maxReach &&
              rDx < maxReach &&
              rDy > -maxReach &&
              rDy < maxReach
            ) {
              const rDist = Math.sqrt(rDx * rDx + rDy * rDy);
              const diff = rDist - ringRadius;
              if (diff > -58 && diff < 58) {
                const fade = 1 - age / RIPPLE_LIFETIME_SEC;
                const ringEnv =
                  Math.exp(-(diff * diff) / (2 * 22 * 22)) * fade * ripple.strength;

                py -= ringEnv * 2.2;
                radius += ringEnv * 0.65;
                alpha += ringEnv * 0.26;
                if (ringEnv > boost) boost = ringEnv;
              }
            }
          }

          const clampedAlpha = alpha > 0.5 ? 0.5 : alpha;
          const dark = isDarkTheme();

          if (boost > 0.02) {
            const baseR = dark ? (isAnchor ? 127 : 210) : isAnchor ? 43 : 28;
            const baseG = dark ? (isAnchor ? 176 : 204) : isAnchor ? 91 : 25;
            const baseB = dark ? (isAnchor ? 163 : 194) : isAnchor ? 83 : 23;
            const tColor = boost > 1 ? 1 : boost;
            const cr = Math.round(baseR + ((dark ? 155 : 43) - baseR) * tColor);
            const cg = Math.round(baseG + ((dark ? 196 : 91) - baseG) * tColor);
            const cb = Math.round(baseB + ((dark ? 185 : 83) - baseB) * tColor);
            ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${clampedAlpha.toFixed(3)})`;
          } else {
            ctx.fillStyle = dark
              ? isAnchor
                ? `rgba(127, 176, 163, ${(clampedAlpha * 0.85).toFixed(3)})`
                : `rgba(242, 238, 231, ${(clampedAlpha * 0.45).toFixed(3)})`
              : isAnchor
                ? `rgba(43, 91, 83, ${(clampedAlpha * 0.72).toFixed(3)})`
                : `rgba(28, 25, 23, ${(clampedAlpha * 0.36).toFixed(3)})`;
          }

          ctx.beginPath();
          ctx.arc(px, py, radius, 0, TWO_PI);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const ensureLoop = () => {
      if (!rafId && !document.hidden) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    updateCanvasSize();
    drawStaticFrame();

    if (prefersReduced || !supportsHover) {
      const onStaticResize = () => {
        updateCanvasSize();
        drawStaticFrame();
      };
      window.addEventListener('resize', onStaticResize, { passive: true });
      return () => {
        window.removeEventListener('resize', onStaticResize);
      };
    }

    const onResize = () => {
      updateCanvasSize();
      if (!rafId) {
        drawStaticFrame();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;
      pointerActive = true;
      lastMoveMs = performance.now();

      const dx = e.clientX - lastRippleX;
      const dy = e.clientY - lastRippleY;
      if (dx * dx + dy * dy >= RIPPLE_MIN_SPAWN_DIST_SQ) {
        spawnRipple(e.clientX, e.clientY, 0.75, lastMoveMs * 0.001);
      }
      ensureLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;
      pointerActive = true;
      lastMoveMs = performance.now();
      spawnRipple(e.clientX, e.clientY, 1.0, lastMoveMs * 0.001);
      ensureLoop();
    };

    const onPointerLeave = () => {
      pointerActive = false;
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else if (energy > 0 || ripples.length > 0) {
        ensureLoop();
      }
    };

    const themeObserver = new MutationObserver(() => {
      if (!rafId) {
        drawStaticFrame();
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave, { passive: true });
    window.addEventListener('blur', onPointerLeave, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      themeObserver.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('blur', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-clip"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Subtle Warm Editorial Atmospheric Wash */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(920px circle at 86% 10%, var(--accent-soft), transparent 64%), radial-gradient(840px circle at 12% 84%, var(--accent-warm-soft), transparent 66%)'
          }}
        />
        <canvas ref={canvasRef} className="block h-full w-full" />
      </div>
    </div>
  );
}
