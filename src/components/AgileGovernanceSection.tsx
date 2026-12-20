import { useCallback, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarClock, CheckCircle2, FolderKanban, GitPullRequestArrow, Users } from 'lucide-react';
import { AGILE_CADENCES, JIRA_EPICS_TREE } from '../data/profileData';
import { useAutoCarousel } from '../hooks/useAutoCarousel';
import { missionAudio } from '../utils/ambientAudio';
import { AutoProgressBar, CarouselAutoControls } from './CarouselAutoControls';
import { AgileFlowInfographic } from './PortfolioInfographics';
import { AgileStepMiniDiagram } from './AgileStepMiniDiagram';

const AGILE_AUTO_MS = 3000;

export function AgileGovernanceSection() {
  const [selectedEpicIdx, setSelectedEpicIdx] = useState(0);
  const [selectedStoryIdx, setSelectedStoryIdx] = useState(0);
  const slideDirRef = useRef<'prev' | 'next'>('next');

  const epic = JIRA_EPICS_TREE[selectedEpicIdx];
  const story = epic.stories[selectedStoryIdx] ?? epic.stories[0];

  const allSteps = useMemo(
    () => JIRA_EPICS_TREE.flatMap((ep, epicIdx) => ep.stories.map((_, storyIdx) => ({ epicIdx, storyIdx }))),
    []
  );

  const flatIndex = Math.max(
    0,
    allSteps.findIndex((s) => s.epicIdx === selectedEpicIdx && s.storyIdx === selectedStoryIdx)
  );

  const selectFlatStep = useCallback(
    (nextFlatIdx: number, direction: 'prev' | 'next', isUserInitiated = true) => {
      const total = allSteps.length;
      const bounded = (nextFlatIdx + total) % total;
      const target = allSteps[bounded];
      if (!target) return;
      slideDirRef.current = direction;
      setSelectedEpicIdx(target.epicIdx);
      setSelectedStoryIdx(target.storyIdx);
      if (isUserInitiated) {
        missionAudio.playAgileCue(target.epicIdx, target.storyIdx);
      }
    },
    [allSteps]
  );

  const { containerRef, autoPlay, isRunning, toggleAutoPlay, hoverHandlers, touchHandlers } = useAutoCarousel({
    total: allSteps.length,
    activeIndex: flatIndex,
    onStep: selectFlatStep,
    intervalMs: AGILE_AUTO_MS
  });

  const handleSelectEpic = (idx: number) => {
    slideDirRef.current = idx >= selectedEpicIdx ? 'next' : 'prev';
    setSelectedEpicIdx(idx);
    setSelectedStoryIdx(0);
    missionAudio.playAgileCue(idx);
  };

  const handleSelectStory = (idx: number) => {
    slideDirRef.current = idx >= selectedStoryIdx ? 'next' : 'prev';
    setSelectedStoryIdx(idx);
    missionAudio.playAgileCue(selectedEpicIdx, idx);
  };

  return (
    <section id="agile" className="relative z-10 border-t border-slate-800/80 bg-[#070b12]/32 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-800/80 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-amber-300">
              <Users className="h-3.5 w-3.5" />
              <span>Leadership &amp; Alignment</span>
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              <span className="block">How Teams Ship Together</span>
              <span className="mt-1 block text-xl font-medium text-[#26d7c2] sm:text-2xl">
                From Strategy to Daily Delivery
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Great platform engineering doesn&apos;t happen in isolation. I partner directly with{' '}
              <strong className="text-white">Management &amp; Product Owners</strong> in weekly alignment sessions to translate
              business &amp; regulatory goals into structured <strong className="text-[#26d7c2]">Jira Epics → Stories → Sub-tasks</strong>,
              define clear ownership across cross-functional teams, and unblock engineers daily with crisp documentation and delivery specs.
            </p>
          </div>

          <div className="carbon-panel shrink-0 px-4 py-3 font-mono text-xs">
            <div className="text-[10px] uppercase tracking-widest text-[#26d7c2]">DELIVERY METHODOLOGY</div>
            <div className="mt-1 text-white">Agile Scrum · Jira · Confluence</div>
            <div className="text-slate-400">Daily Standups · Weekly PO Reviews</div>
          </div>
        </div>

        {/* Visual Agile Delivery Loop Infographic */}
        <AgileFlowInfographic />

        {/* 2 Visual Collaboration Scenes: Daily Standup & Weekly Leadership */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {AGILE_CADENCES.map((cadence) => (
            <div key={cadence.id} className="carbon-panel group overflow-hidden">
              <div className="relative overflow-hidden border-b border-slate-800 bg-[#05080d]">
                <img
                  src={cadence.image}
                  alt={cadence.title}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05080d]/90 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="border border-[#26d7c2]/50 bg-[#05080d]/90 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#26d7c2] backdrop-blur">
                    {cadence.badge}
                  </span>
                  <span className="font-mono text-[10px] text-slate-300">{cadence.participants}</span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-sky-300">
                  <CalendarClock className="h-3.5 w-3.5" />
                  <span>Operating Rhythm</span>
                </div>
                <h3 className="mt-1.5 text-xl font-bold text-white">{cadence.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{cadence.summary}</p>
                <ul className="mt-4 space-y-2 border-t border-slate-800/80 pt-4">
                  {cadence.outputs.map((out) => (
                    <li key={out} className="flex items-start gap-2 text-xs text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#26d7c2]" />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Jira Decomposition Engine: Business Vision -> Epic -> Stories -> Sub-tasks -> Team Enablement */}
        <div
          ref={containerRef}
          {...hoverHandlers}
          {...touchHandlers}
          className="carbon-panel no-card-hover mt-8 p-6 touch-pan-y sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-6 lg:flex-row lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#26d7c2]">
                <FolderKanban className="h-4 w-4" />
                <span>Visual Breakdown · Auto 3s</span>
              </div>
              <h3 className="mt-1 text-2xl font-bold text-white">
                How I Break Executive Decisions Into Team-Ready Delivery
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <CarouselAutoControls
                activeIndex={flatIndex}
                total={allSteps.length}
                intervalSec={3}
                autoPlay={autoPlay}
                isRunning={isRunning}
                onPrev={() => selectFlatStep(flatIndex - 1, 'prev', true)}
                onNext={() => selectFlatStep(flatIndex + 1, 'next', true)}
                onToggleAutoPlay={toggleAutoPlay}
                prevAriaLabel="Inspect previous Jira story"
                nextAriaLabel="Inspect next Jira story"
              />
              {JIRA_EPICS_TREE.map((item, idx) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleSelectEpic(idx)}
                  className={`border px-3 py-1.5 font-mono text-xs transition ${
                    selectedEpicIdx === idx
                      ? 'border-[#26d7c2] bg-[#26d7c2]/15 font-semibold text-[#26d7c2]'
                      : 'border-slate-800 bg-[#05080d] text-slate-400 hover:border-slate-600 hover:text-white'
                  }`}
                >
                  EPIC: {item.key}
                </button>
              ))}
            </div>
          </div>

          {/* Active Epic Vision Banner */}
          <div className="mt-6 grid gap-4 border border-slate-800 bg-[#05080d] p-5 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="font-mono text-[10px] uppercase tracking-widest text-amber-300">
                BUSINESS &amp; MANAGEMENT VISION // {epic.meetingForum}
              </div>
              <div className="mt-1 text-lg font-semibold text-white">{epic.title}</div>
              <p className="mt-1.5 text-sm text-slate-300">{epic.businessVision}</p>
            </div>
            <div className="flex flex-col justify-center border-t border-slate-800 pt-3 font-mono text-xs lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
              <span className="text-[10px] uppercase tracking-wider text-slate-400">VERIFIED BOARD OUTCOME</span>
              <span className="mt-1 text-sm font-bold text-emerald-400">{epic.pointsBadge}</span>
              <span className="mt-1 text-[11px] text-slate-400">Tracked via Jira + Confluence + SharePoint</span>
            </div>
          </div>

          {/* Stories -> Sub-tasks Split */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            {/* Left: Selectable Jira Stories */}
            <div className="space-y-2.5 lg:col-span-5">
              <div className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                STEP 1 — SCOPED STORIES (CLICK TO INSPECT SUB-TASKS &amp; OWNERSHIP)
              </div>
              {epic.stories.map((st, idx) => {
                const active = idx === selectedStoryIdx;
                return (
                  <button
                    key={st.key}
                    type="button"
                    onClick={() => handleSelectStory(idx)}
                    className={`carbon-tile relative w-full overflow-hidden border p-4 text-left transition ${
                      active
                        ? 'border-[#26d7c2] bg-[#26d7c2]/10 text-white'
                        : 'border-slate-800 bg-[#0a0f17] text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className="text-[#26d7c2]">{st.key}</span>
                      <span className="text-emerald-400">{st.status}</span>
                    </div>
                    <div className="mt-1 text-sm font-semibold text-white">{st.title}</div>
                    <div className="mt-1 font-mono text-[11px] text-slate-400">Owner: {st.owner}</div>
                    {active && (
                      <AutoProgressBar
                        activeKey={`${epic.key}-${st.key}`}
                        isRunning={isRunning}
                        durationSec={AGILE_AUTO_MS / 1000}
                        accentColor="var(--accent)"
                        className="absolute bottom-0 left-0 right-0"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right: Sub-tasks & Team Enablement Output */}
            <div className="relative flex flex-col justify-between overflow-hidden border border-slate-800 bg-[#0a0f17] p-6 lg:col-span-7">
              <AutoProgressBar
                activeKey={`${epic.key}-${story.key}`}
                isRunning={isRunning}
                durationSec={AGILE_AUTO_MS / 1000}
                className="absolute left-0 right-0 top-0 z-10"
              />
              <motion.div
                key={`${epic.key}-${story.key}`}
                initial={{ opacity: 0, x: slideDirRef.current === 'next' ? 14 : -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                <div className="border-b border-slate-800 pb-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-[#26d7c2]">STORY {story.key} // SUB-TASK BREAKDOWN</span>
                    <span className="border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-300">
                      {story.status}
                    </span>
                  </div>
                  <h4 className="mt-1 text-xl font-bold text-white">{story.title}</h4>
                  <div className="mt-1 font-mono text-xs text-sky-300">Ownership Matrix: {story.owner}</div>
                </div>

                {/* Visual decomposition flow diagram */}
                <AgileStepMiniDiagram
                  epicKey={epic.key}
                  storyKey={story.key}
                  subtaskCount={story.subtasks.length}
                  status={story.status}
                />

                <div>
                  <div className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-300">
                    <GitPullRequestArrow className="h-4 w-4 text-[#26d7c2]" />
                    <span>Actionable Sub-tasks Executed</span>
                  </div>
                  <ul className="space-y-2.5">
                    {story.subtasks.map((task, idx) => (
                      <li key={task} className="flex items-start gap-2.5 border border-slate-800/80 bg-[#05080d] p-3 text-sm text-slate-200">
                        <span className="mt-0.5 font-mono text-[11px] font-semibold text-[#26d7c2]">0{idx + 1}</span>
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border border-[#26d7c2]/30 bg-[#26d7c2]/10 p-4">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#26d7c2]">
                    FEEDING THE TEAM // ENABLEMENT &amp; VISIBILITY
                  </div>
                  <p className="mt-1.5 text-sm text-slate-100">{story.teamEnablement}</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
