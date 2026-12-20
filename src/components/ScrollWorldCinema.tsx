import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import {
  Activity,
  ArrowDown,
  BadgeCheck,
  Boxes,
  CheckCircle2,
  ChevronRight,
  Layers,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Terminal,
  Volume2,
  Workflow,
  Zap
} from 'lucide-react';
import type { ComponentType } from 'react';

const SCENE_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  init: Terminal,
  terraform: Layers,
  k8s: Boxes,
  cicd: Workflow,
  security: ShieldCheck,
  ai: Sparkles,
  live: Activity
};
import { SCROLL_SCENES } from '../data/profileData';
import { missionAudio, TechSoundCue } from '../utils/ambientAudio';

const SCENE_AUTO_SEC = 2.5;
const MAX_SCROLL_BOOST = 3.0;

const SCENE_SFX_LABELS: Record<string, string> = {
  init: 'NATURAL AMBIENCE // SFX: CODING + GIT PUSH',
  terraform: 'NATURAL AMBIENCE // SFX: CLOUD PROVISIONING',
  k8s: 'NATURAL AMBIENCE // SFX: K8S POD ROLLOUT',
  cicd: 'NATURAL AMBIENCE // SFX: VERSION TAG + PIPELINE',
  security: 'NATURAL AMBIENCE // SFX: SECURITY PATCH LOCK',
  ai: 'NATURAL AMBIENCE // SFX: AI AGENT TRIGGER',
  live: 'NATURAL AMBIENCE // SFX: 200 OK DEPLOYED'
};

interface ScrollWorldCinemaProps {
  soundEnabled: boolean;
  onEnableSound: () => void;
}

const ACCENT_MAP = {
  teal: 'text-[#26d7c2] border-[#26d7c2]/50 bg-[#26d7c2]/10',
  cyan: 'text-sky-300 border-sky-400/50 bg-sky-400/10',
  emerald: 'text-emerald-300 border-emerald-400/50 bg-emerald-400/10',
  amber: 'text-amber-300 border-amber-400/50 bg-amber-400/10'
};

export function ScrollWorldCinema({ soundEnabled, onEnableSound }: ScrollWorldCinemaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);
  const timelineRef = useRef<number>(0);
  const prevScrollRef = useRef<number>(0);
  const scrollBoostRef = useRef<number>(0);
  const lastSceneCueTimeRef = useRef<number>(0);
  const activeIndexRef = useRef<number>(0);
  const boostDisplayRef = useRef<number>(1);
  const hasUserScrolledFilmRef = useRef<boolean>(false);
  const exitedToOverviewRef = useRef<boolean>(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isInView, setIsInView] = useState(true);
  const [filmExited, setFilmExited] = useState(false);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  const applyVisualFrame = useCallback((pos: number, triggerSound: boolean, syncAll = false) => {
    const total = SCROLL_SCENES.length;
    const safePos = Math.min(Math.max(pos, 0), total - 0.0001);
    const idx = Math.floor(safePos);
    const localProgress = safePos - idx;
    const sceneChanged = activeIndexRef.current !== idx;

    if (syncAll || sceneChanged) {
      for (let i = 0; i < total; i++) {
        const img = imageRefs.current[i];
        if (img && i !== idx) {
          img.style.transform = i < idx ? 'scale(1.06)' : 'scale(1.00)';
        }
        const bar = barRefs.current[i];
        if (bar) {
          const fill = i < idx ? 1 : i === idx ? localProgress : 0;
          bar.style.transform = `scaleX(${fill.toFixed(4)})`;
        }
      }
    }

    const activeImg = imageRefs.current[idx];
    if (activeImg) {
      const scale = 1.01 + localProgress * 0.05;
      activeImg.style.transform = `scale(${scale.toFixed(4)})`;
    }
    const activeBar = barRefs.current[idx];
    if (activeBar) {
      activeBar.style.transform = `scaleX(${localProgress.toFixed(4)})`;
    }

    if (sceneChanged) {
      activeIndexRef.current = idx;
      setActiveIndex(idx);
      if (triggerSound) {
        const now = Date.now();
        if (now - lastSceneCueTimeRef.current >= 320) {
          lastSceneCueTimeRef.current = now;
          const cue = SCROLL_SCENES[idx]?.id as TechSoundCue;
          missionAudio.playCue(cue || 'click');
        }
      }
    }
  }, []);

  const exitFilmToOverview = useCallback(() => {
    if (exitedToOverviewRef.current) return;
    exitedToOverviewRef.current = true;
    scrollBoostRef.current = 0;
    if (boostDisplayRef.current !== 1) {
      boostDisplayRef.current = 1;
      setSpeedMultiplier(1);
    }
    timelineRef.current = SCROLL_SCENES.length - 0.0001;
    applyVisualFrame(timelineRef.current, false, true);
    setFilmExited(true);

    if (typeof document !== 'undefined' && typeof window !== 'undefined') {
      const overview = document.getElementById('overview');
      if (overview && window.scrollY < overview.offsetTop - 24) {
        window.scrollTo({ top: overview.offsetTop, behavior: 'smooth' });
      }
    }
  }, [applyVisualFrame]);

  useEffect(() => {
    applyVisualFrame(timelineRef.current, false, true);
  }, [applyVisualFrame]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (typeof window !== 'undefined') {
      const rect = el.getBoundingClientRect();
      setIsInView(rect.bottom > 0 && rect.top < (window.innerHeight || 900));
    }

    if (typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      const total = SCROLL_SCENES.length;
      const delta = latest - prevScrollRef.current;
      prevScrollRef.current = latest;

      if (latest <= 0.02) {
        hasUserScrolledFilmRef.current = false;
        if (exitedToOverviewRef.current) {
          exitedToOverviewRef.current = false;
          setFilmExited(false);
        }
      }

      if (autoPlay) {
        if (delta > 0) {
          if (exitedToOverviewRef.current) return;
          hasUserScrolledFilmRef.current = true;
          const next = timelineRef.current + delta * total * 1.45;
          if (next >= total || latest >= 0.88) {
            exitFilmToOverview();
            return;
          }
          timelineRef.current = next;
          scrollBoostRef.current = Math.min(MAX_SCROLL_BOOST, scrollBoostRef.current + delta * 30);
          applyVisualFrame(next, true);
        } else if (delta < 0 && latest < 0.96) {
          if (exitedToOverviewRef.current) {
            exitedToOverviewRef.current = false;
            setFilmExited(false);
          }
          scrollBoostRef.current = 0;
          timelineRef.current = Math.max(0, timelineRef.current + delta * total * 1.45);
          applyVisualFrame(timelineRef.current, true, true);
        }
      } else {
        timelineRef.current = Math.min(Math.max(latest, 0), 0.9999) * total;
        applyVisualFrame(timelineRef.current, true, true);
      }
    });
  }, [scrollYProgress, autoPlay, applyVisualFrame, exitFilmToOverview]);

  useEffect(() => {
    if (!autoPlay || !isInView || filmExited) {
      scrollBoostRef.current = 0;
      if (boostDisplayRef.current !== 1) {
        boostDisplayRef.current = 1;
        setSpeedMultiplier(1);
      }
      return;
    }

    let rafId = 0;
    let lastTs = performance.now();
    const total = SCROLL_SCENES.length;

    const tick = (ts: number) => {
      if (exitedToOverviewRef.current) return;
      const dt = Math.min((ts - lastTs) / 1000, 0.08);
      lastTs = ts;

      if (scrollBoostRef.current > 0) {
        scrollBoostRef.current *= Math.exp(-dt * 3.2);
        if (scrollBoostRef.current < 0.05) {
          scrollBoostRef.current = 0;
        }
      }

      const effectiveMult = 1 + scrollBoostRef.current;
      const displayMult = Math.round(effectiveMult * 2) / 2;
      if (displayMult !== boostDisplayRef.current) {
        boostDisplayRef.current = displayMult;
        setSpeedMultiplier(displayMult);
      }

      const nextPos = timelineRef.current + (dt * effectiveMult) / SCENE_AUTO_SEC;
      if (nextPos >= total) {
        if (hasUserScrolledFilmRef.current || prevScrollRef.current > 0.03) {
          exitFilmToOverview();
          return;
        }
        timelineRef.current = nextPos % total;
        applyVisualFrame(timelineRef.current, true, true);
      } else {
        timelineRef.current = nextPos;
        applyVisualFrame(nextPos, true);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [autoPlay, isInView, filmExited, applyVisualFrame, exitFilmToOverview]);

  const jumpToScene = (idx: number) => {
    exitedToOverviewRef.current = false;
    setFilmExited(false);
    timelineRef.current = idx;
    scrollBoostRef.current = 0;
    if (boostDisplayRef.current !== 1) {
      boostDisplayRef.current = 1;
      setSpeedMultiplier(1);
    }
    applyVisualFrame(idx, true, true);

    if (!autoPlay && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const containerTop = window.scrollY + rect.top;
      const scrollable = containerRef.current.offsetHeight - window.innerHeight;
      const targetY = containerTop + (idx / SCROLL_SCENES.length) * scrollable + 20;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const activeScene = SCROLL_SCENES[activeIndex];
  const nextSceneIdx = (activeIndex + 1) % SCROLL_SCENES.length;

  return (
    <section id="scroll-world" ref={containerRef} className="relative h-[220vh] bg-[#05080d]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Seamless 7-Scene Cinematic Layer — Scene 01 Framed High & Clean So Face Is 100% Unobstructed */}
        <div className="absolute inset-0">
          {SCROLL_SCENES.map((scene, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={scene.id}
                className="absolute inset-0 transition-opacity duration-500 ease-out"
                style={{
                  opacity: isActive ? 1 : 0,
                  zIndex: isActive ? 2 : 1
                }}
              >
                <img
                  ref={(el) => {
                    imageRefs.current[idx] = el;
                  }}
                  src={scene.image}
                  alt={scene.title}
                  loading={idx === 0 || idx === activeIndex || idx === nextSceneIdx ? 'eager' : 'lazy'}
                  decoding="async"
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  className={`h-full w-full object-cover will-change-transform ${
                    idx === 0 ? 'object-[68%_15%] sm:object-[64%_16%]' : 'object-center'
                  }`}
                />
              </div>
            );
          })}

          {/* Subtle Lower & Left Gradient Only — Keeps Upper-Right Portrait Crystal Clear */}
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#05080d] via-[#05080d]/35 to-[#05080d]/55" />
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#05080d]/85 via-[#05080d]/25 to-transparent" />
          <div className="scanline-overlay pointer-events-none absolute inset-0 z-10 opacity-35" />
        </div>

        {/* Clean Unobstructed Canvas Layout: Minimal Top Bar + Bottom Mission-Control Console & 7-Step Dock */}
        <div className="relative z-20 mx-auto flex h-full max-w-7xl flex-col justify-between px-4 pb-5 pt-16 sm:px-6 lg:px-8">
          {/* Minimal Top Status Pill Only — Never Overlaps Portrait Head/Forehead */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <div className="flex items-center gap-2 border border-slate-800/80 bg-[#05080d]/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#26d7c2] backdrop-blur-md">
              <span className={`h-2 w-2 rounded-full ${autoPlay ? 'animate-pulse bg-[#26d7c2]' : 'bg-slate-500'}`} />
              <span>
                {speedMultiplier > 1
                  ? `SCROLL BOOST ${speedMultiplier.toFixed(1)}X // FAST-FORWARD`
                  : soundEnabled
                    ? SCENE_SFX_LABELS[activeScene.id] ?? 'LIVE CI/CD TELEMETRY'
                    : 'CINEMA AUTO-PLAY 2.5S // SCROLL TO SPEED UP'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setAutoPlay((prev) => !prev)}
                aria-pressed={autoPlay}
                aria-label={autoPlay ? 'Pause 2.5-second cinema auto-play' : 'Resume 2.5-second cinema auto-play'}
                className={`flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[11px] backdrop-blur transition ${
                  autoPlay
                    ? 'border-[#26d7c2]/55 bg-[#26d7c2]/15 text-[#26d7c2] hover:bg-[#26d7c2]/25'
                    : 'border-slate-700/80 bg-[#05080d]/80 text-slate-300 hover:border-[#26d7c2] hover:text-white'
                }`}
              >
                {autoPlay && speedMultiplier > 1 ? (
                  <>
                    <Zap className="h-3.5 w-3.5 text-amber-300" />
                    <span className="text-amber-300">BOOST {speedMultiplier.toFixed(1)}X</span>
                  </>
                ) : autoPlay ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span>AUTO 2.5S</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span>PAUSED</span>
                  </>
                )}
              </button>
              {!soundEnabled && (
                <button
                  type="button"
                  onClick={onEnableSound}
                  className="flex items-center gap-1.5 border border-[#26d7c2]/45 bg-[#05080d]/80 px-2.5 py-1 font-mono text-[11px] text-[#26d7c2] backdrop-blur transition hover:bg-[#26d7c2]/15"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>Enter with sound</span>
                </button>
              )}
              <a
                href="#overview"
                className="flex items-center gap-1 border border-slate-700/80 bg-[#05080d]/80 px-2.5 py-1 font-mono text-[11px] text-slate-300 backdrop-blur transition hover:border-[#26d7c2] hover:text-white"
              >
                <span>Skip Film</span>
                <ArrowDown className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Bottom Mission-Control Stack: Headline + Code Card + Anchored 7-Step Pipeline Bar */}
          <div className="space-y-4">
            <div className="grid items-end gap-5 lg:grid-cols-12">
              <motion.div
                key={activeScene.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className="space-y-3 lg:col-span-7"
              >
                <div className="flex flex-wrap items-center gap-2">
                  {(() => {
                    const SceneIcon = SCENE_ICONS[activeScene.id] ?? Terminal;
                    return (
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider ${
                          ACCENT_MAP[activeScene.accent]
                        }`}
                      >
                        <SceneIcon className="h-3.5 w-3.5 shrink-0" />
                        <span>SCENE {activeScene.index} / 07 · {activeScene.metricBadge}</span>
                      </span>
                    );
                  })()}
                  <span className="hidden font-mono text-xs text-slate-400 sm:inline">{activeScene.command}</span>
                </div>

                {(() => {
                  const [headline, subHeadline] = activeScene.title.split(' — ');
                  const accentText =
                    activeScene.accent === 'emerald'
                      ? 'text-emerald-300'
                      : activeScene.accent === 'amber'
                        ? 'text-amber-300'
                        : activeScene.accent === 'cyan'
                          ? 'text-sky-300'
                          : 'text-[#26d7c2]';
                  return (
                    <h1 className="font-bold tracking-tight text-white">
                      <span className="block text-2xl leading-[1.12] sm:text-4xl lg:text-[42px]">
                        {headline}
                      </span>
                      {subHeadline && (
                        <span className={`mt-1 block text-lg font-semibold leading-[1.2] sm:text-2xl lg:text-[27px] ${accentText}`}>
                          {subHeadline}
                        </span>
                      )}
                    </h1>
                  );
                })()}

                <p className="max-w-xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {activeScene.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                  <a
                    href="#mosadad"
                    className="inline-flex items-center gap-2 bg-[#26d7c2] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#05080d] transition hover:bg-[#5ce5d5]"
                  >
                    <span>Inspect Mosadad Architecture</span>
                    <ChevronRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#actionai"
                    className="inline-flex items-center gap-2 border border-slate-700 bg-[#0a0f17]/90 px-4 py-2 font-mono text-xs uppercase tracking-wider text-slate-200 transition hover:border-[#26d7c2] hover:text-[#26d7c2]"
                  >
                    <span>Explore ActionAI CI/CD</span>
                  </a>
                </div>
              </motion.div>

              {/* Right Synchronized Terminal Telemetry Snippet */}
              <motion.div
                key={`${activeScene.id}-code`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className="carbon-panel hidden p-3.5 sm:block lg:col-span-5"
              >
                <div className="mb-2 flex items-center justify-between border-b border-slate-800 pb-1.5 font-mono text-[10px] uppercase tracking-widest text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    {(() => {
                      const SceneIcon = SCENE_ICONS[activeScene.id] ?? Terminal;
                      return <SceneIcon className="h-3.5 w-3.5 text-[#26d7c2]" />;
                    })()}
                    <span>{activeScene.id === 'live' ? 'HTTP/2 200 OK · LIVE' : `STAGE ${activeScene.index}`}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    <span>VERIFIED EVIDENCE</span>
                  </span>
                </div>
                <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-[#26d7c2]">
                  {activeScene.codeSnippet}
                </pre>
              </motion.div>
            </div>

            {/* Bottom-Anchored 7-Stage Pipeline Dock — Completely Off Portrait Face */}
            <div className="border border-slate-800/90 bg-[#05080d]/88 p-1.5 backdrop-blur-md">
              <div className="mb-1 flex items-center justify-between px-1.5 font-mono text-[10px] text-[#26d7c2] md:hidden">
                <span>
                  STAGE {activeScene.index}/07 · {activeScene.stage.toUpperCase()}
                </span>
                <span className="text-slate-400">Tap step · Scroll speeds up</span>
              </div>
              <div className="grid grid-cols-7 gap-1">
                {SCROLL_SCENES.map((scene, idx) => {
                  const passed = idx < activeIndex;
                  const current = idx === activeIndex;
                  const StepIcon = SCENE_ICONS[scene.id] ?? Terminal;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      onClick={() => jumpToScene(idx)}
                      aria-label={`Jump to scene ${scene.index}: ${scene.stage}`}
                      className={`group flex flex-col gap-1 rounded-md px-1.5 py-1.5 text-left transition sm:px-2 ${
                        current
                          ? 'bg-[#26d7c2]/15 text-white'
                          : passed
                            ? 'bg-emerald-500/10 text-emerald-300/90 hover:bg-emerald-500/15'
                            : 'text-slate-500 hover:bg-slate-800/60 hover:text-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span className="inline-flex items-center gap-1">
                          <StepIcon className={`h-3 w-3 shrink-0 ${current ? 'text-[#26d7c2]' : passed ? 'text-emerald-400' : 'text-slate-500'}`} />
                          <span>{scene.index}</span>
                        </span>
                        {passed && <CheckCircle2 className="h-3 w-3 text-emerald-400" />}
                      </div>
                      <div className="hidden truncate font-mono text-[10px] font-medium uppercase tracking-wider md:block">
                        {scene.stage}
                      </div>
                      <div className="h-0.5 w-full overflow-hidden bg-slate-800">
                        <div
                          ref={(el) => {
                            barRefs.current[idx] = el;
                          }}
                          className={`h-full w-full origin-left will-change-transform ${
                            passed ? 'bg-emerald-400' : current ? 'bg-[#26d7c2]' : 'bg-transparent'
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
