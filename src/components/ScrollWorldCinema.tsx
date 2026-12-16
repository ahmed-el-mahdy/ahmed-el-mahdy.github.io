import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowDown, CheckCircle2, ChevronRight, Volume2 } from 'lucide-react';
import { SCROLL_SCENES } from '../data/profileData';
import { missionAudio, TechSoundCue } from '../utils/ambientAudio';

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
  const lastSceneCueTimeRef = useRef<number>(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [sceneProgress, setSceneProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001
  });

  useEffect(() => {
    return smoothProgress.on('change', (latest) => {
      const total = SCROLL_SCENES.length;
      const scaled = Math.min(Math.max(latest, 0), 0.9999) * total;
      const idx = Math.floor(scaled);
      const localProgress = scaled - idx;
      setSceneProgress(localProgress);
      setActiveIndex((prev) => {
        if (prev !== idx) {
          const now = Date.now();
          if (now - lastSceneCueTimeRef.current >= 280) {
            lastSceneCueTimeRef.current = now;
            const cue = SCROLL_SCENES[idx]?.id as TechSoundCue;
            missionAudio.playCue(cue || 'click');
          }
        }
        return idx;
      });
    });
  }, [smoothProgress]);

  const jumpToScene = (idx: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const scrollable = containerRef.current.offsetHeight - window.innerHeight;
    const targetY = containerTop + (idx / SCROLL_SCENES.length) * scrollable + 20;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const activeScene = SCROLL_SCENES[activeIndex];

  return (
    <section id="scroll-world" ref={containerRef} className="relative h-[460vh] bg-[#05080d]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Seamless 7-Scene Cinematic Layer — Scene 01 Framed High & Clean So Face Is 100% Unobstructed */}
        <div className="absolute inset-0">
          {SCROLL_SCENES.map((scene, idx) => {
            const isActive = idx === activeIndex;
            const scale = isActive ? 1.01 + sceneProgress * 0.06 : idx < activeIndex ? 1.08 : 1.0;
            return (
              <div
                key={scene.id}
                className="absolute inset-0 transition-opacity duration-700 ease-out"
                style={{
                  opacity: isActive ? 1 : 0,
                  zIndex: isActive ? 2 : 1
                }}
              >
                <img
                  src={scene.image}
                  alt={scene.title}
                  loading={idx <= 1 ? 'eager' : 'lazy'}
                  decoding="async"
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  className={`h-full w-full object-cover transition-transform duration-300 ease-out will-change-transform ${
                    idx === 0 ? 'object-[68%_15%] sm:object-[64%_16%]' : 'object-center'
                  }`}
                  style={{ transform: `scale(${scale.toFixed(4)})` }}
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
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#26d7c2]" />
              <span>
                {soundEnabled
                  ? SCENE_SFX_LABELS[activeScene.id] ?? 'LIVE CI/CD TELEMETRY'
                  : 'LIVE CI/CD SCROLL TELEMETRY // TAKE 01'}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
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
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="space-y-3 lg:col-span-7"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`border px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider ${
                      ACCENT_MAP[activeScene.accent]
                    }`}
                  >
                    SCENE {activeScene.index} / 07 · {activeScene.metricBadge}
                  </span>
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
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="carbon-panel hidden p-3.5 sm:block lg:col-span-5"
              >
                <div className="mb-2 flex items-center justify-between border-b border-slate-800 pb-1.5 font-mono text-[10px] uppercase tracking-widest text-slate-400">
                  <span>TELEMETRY // STAGE {activeScene.index}</span>
                  <span className="text-emerald-400">● VERIFIED EVIDENCE</span>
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
                <span className="text-slate-400">Tap step to jump</span>
              </div>
              <div className="grid grid-cols-7 gap-1">
                {SCROLL_SCENES.map((scene, idx) => {
                  const passed = idx < activeIndex;
                  const current = idx === activeIndex;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      onClick={() => jumpToScene(idx)}
                      aria-label={`Jump to scene ${scene.index}: ${scene.stage}`}
                      className={`group flex flex-col gap-1 px-1.5 py-1.5 text-left transition sm:px-2 ${
                        current
                          ? 'bg-[#26d7c2]/15 text-white'
                          : passed
                            ? 'bg-emerald-500/10 text-emerald-300/90 hover:bg-emerald-500/15'
                            : 'text-slate-500 hover:bg-slate-800/60 hover:text-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span>{scene.index}</span>
                        {passed && <CheckCircle2 className="h-3 w-3 text-emerald-400" />}
                      </div>
                      <div className="hidden truncate font-mono text-[10px] font-medium uppercase tracking-wider md:block">
                        {scene.stage}
                      </div>
                      <div className="h-0.5 w-full overflow-hidden bg-slate-800">
                        <div
                          className={`h-full transition-all duration-150 ${
                            passed ? 'bg-emerald-400' : current ? 'bg-[#26d7c2]' : 'bg-transparent'
                          }`}
                          style={{
                            width: passed ? '100%' : current ? `${Math.round(sceneProgress * 100)}%` : '0%'
                          }}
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
