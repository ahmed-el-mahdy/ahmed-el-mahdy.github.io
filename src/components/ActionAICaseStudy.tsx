import { useCallback, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, GitBranch, Shield, Workflow } from 'lucide-react';
import { ACTIONAI_PIPELINE_STAGES } from '../data/profileData';
import { useAutoCarousel } from '../hooks/useAutoCarousel';
import { missionAudio } from '../utils/ambientAudio';
import { AutoProgressBar, CarouselAutoControls } from './CarouselAutoControls';
import { ActionAIInfographic } from './PortfolioInfographics';
import { ActionAIVisualSummary } from './VisualOverviewStrip';
import { ActionAIPipelineMiniDiagram } from './ActionAIPipelineMiniDiagram';

const PIPELINE_AUTO_MS = 3000;

export function ActionAICaseStudy() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const slideDirRef = useRef<'prev' | 'next'>('next');
  const stage = ACTIONAI_PIPELINE_STAGES[selectedIdx];

  const selectStage = useCallback((nextIdx: number, direction: 'prev' | 'next', isUserInitiated = true) => {
    const total = ACTIONAI_PIPELINE_STAGES.length;
    const bounded = (nextIdx + total) % total;
    slideDirRef.current = direction;
    setSelectedIdx(bounded);
    if (isUserInitiated) {
      missionAudio.playPipelineStage(bounded);
    }
  }, []);

  const { containerRef, autoPlay, isRunning, toggleAutoPlay, hoverHandlers, touchHandlers } = useAutoCarousel({
    total: ACTIONAI_PIPELINE_STAGES.length,
    activeIndex: selectedIdx,
    onStep: selectStage,
    intervalMs: PIPELINE_AUTO_MS
  });

  return (
    <section id="actionai" className="relative z-10 border-t border-slate-800/80 bg-[#05080d]/20 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-800/80 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-sky-400/40 bg-sky-400/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-sky-300">
              <img src="/assets/companies/actionai.svg" alt="ActionAI official logo" className="h-4 w-4 rounded-sm object-contain" />
              <span>Case Study 02 · Mar–May 2026</span>
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              <span className="block">ActionAI</span>
              <span className="mt-1 block text-xl font-medium text-slate-100 sm:text-2xl">
                Microservice Onboarding (<code className="text-[#26d7c2]">Accounts-MS</code>)
              </span>
            </h2>
            <p className="text-sm text-slate-300 sm:text-base">
              Inside a <strong className="text-white">16-microservice platform</strong>, onboarded a brand-new{' '}
              <strong className="text-[#26d7c2]">Accounts-MS</strong> service from empty repo to live Swagger/APIM across 3 environments.
            </p>
            <details className="group pt-1">
              <summary className="cursor-pointer list-none text-xs font-medium text-[#26d7c2] hover:underline">
                + Read sprint scope details
              </summary>
              <p className="mt-2 max-w-2xl rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-sm leading-relaxed text-slate-300">
                Joined the <strong className="text-white">16-microservice ActionAI platform</strong> for a focused{' '}
                <strong className="text-white">2–3 month delivery sprint</strong>. Analyzed the existing Azure AKS, Helm Umbrella,
                Argo CD App-of-Apps, Strimzi KRaft Kafka, and modular Terraform stack; improved shared CI/CD workflows &amp; docs;
                and owned <strong className="text-[#26d7c2]">end-to-end onboarding of Accounts-MS (1 new service added to the 16-service estate) from empty repo to live Swagger/APIM across Dev, QA, and Staging</strong>.
              </p>
            </details>
          </div>

          <div className="carbon-panel sheen-platinum sheen-live sheen-d1 shrink-0 px-4 py-3 text-xs text-slate-300">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] uppercase tracking-widest text-amber-300">Verified Scope</span>
              <span className="font-mono text-[10px] text-[#26d7c2]">1 / 16 owned</span>
            </div>
            {/* Mini 4x4 visual grid: 15 platform Helm charts + 1 highlighted Accounts-MS */}
            <div className="mt-2 grid grid-cols-8 gap-1" aria-label="16 platform Helm charts with 1 owned microservice highlighted">
              {Array.from({ length: 16 }).map((_, idx) => (
                <span
                  key={idx}
                  title={idx === 0 ? 'Accounts-MS (End-to-End Owned)' : 'Existing Platform Chart'}
                  className="h-2.5 w-2.5 rounded-[3px] border"
                  style={
                    idx === 0
                      ? { backgroundColor: 'var(--accent)', borderColor: 'var(--accent)' }
                      : { backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-strong)' }
                  }
                />
              ))}
            </div>
            <div className="mt-2 font-semibold text-white">16-Chart Platform · 1 Owned</div>
            <div className="text-slate-400">Accounts-MS · Dev · QA · Staging</div>
          </div>
        </div>

        {/* Visual 4-Step Sprint Infographic */}
        <div className="mt-8">
          <ActionAIVisualSummary />
        </div>

        {/* Visual 10-Stage DevSecOps Pipeline Infographic */}
        <ActionAIInfographic />

        {/* Interactive 10-Stage DevSecOps Pipeline Explorer */}
        <div
          ref={containerRef}
          {...hoverHandlers}
          {...touchHandlers}
          className="mt-8 grid gap-6 touch-pan-y lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-widest text-slate-400">
              <span className="flex items-center gap-2">
                <Workflow className="h-4 w-4 text-[#26d7c2]" />
                <span>10-Stage Delivery Pipeline · Auto 3s</span>
              </span>
              <CarouselAutoControls
                activeIndex={selectedIdx}
                total={ACTIONAI_PIPELINE_STAGES.length}
                intervalSec={3}
                autoPlay={autoPlay}
                isRunning={isRunning}
                onPrev={() => selectStage(selectedIdx - 1, 'prev', true)}
                onNext={() => selectStage(selectedIdx + 1, 'next', true)}
                onToggleAutoPlay={toggleAutoPlay}
                prevAriaLabel="Inspect previous pipeline job"
                nextAriaLabel="Inspect next pipeline job"
              />
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {ACTIONAI_PIPELINE_STAGES.map((item, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => selectStage(idx, idx >= selectedIdx ? 'next' : 'prev', true)}
                    className={`carbon-tile relative flex items-center justify-between overflow-hidden border px-3.5 py-3 text-left transition ${
                      active
                        ? 'border-[#26d7c2] bg-[#26d7c2]/15 text-white'
                        : 'border-slate-800 bg-[#0a0f17] text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    <div>
                      <div className="font-mono text-[10px] text-slate-400">
                        JOB {item.step} · {item.tool}
                      </div>
                      <div className="mt-0.5 text-sm font-semibold">{item.name}</div>
                    </div>
                    <CheckCircle2 className={`h-4 w-4 shrink-0 ${active ? 'text-[#26d7c2]' : 'text-emerald-500/60'}`} />
                    {active && (
                      <AutoProgressBar
                        activeKey={item.step}
                        isRunning={isRunning}
                        durationSec={PIPELINE_AUTO_MS / 1000}
                        accentColor="var(--accent)"
                        className="absolute bottom-0 left-0 right-0"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="carbon-panel relative flex flex-col justify-between p-6 lg:col-span-5">
            <AutoProgressBar
              activeKey={stage.step}
              isRunning={isRunning}
              durationSec={PIPELINE_AUTO_MS / 1000}
              className="absolute left-0 right-0 top-0 z-10"
            />
            <motion.div
              key={stage.step}
              initial={{ opacity: 0, x: slideDirRef.current === 'next' ? 14 : -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className="flex h-full flex-col justify-between"
            >
              <div className="space-y-5">
                <div className="border-b border-slate-800 pb-3.5">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-[#26d7c2]">
                    STAGE {stage.step} / 10 // {stage.tool}
                  </div>
                  <h3 className="mt-1 text-2xl font-bold text-white">{stage.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{stage.summary}</p>
                </div>

                {/* Bespoke visual mini-infographic for this CI/CD stage */}
                <ActionAIPipelineMiniDiagram step={stage.step} />

                <div>
                  <div className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-300">
                    <Shield className="h-4 w-4" />
                    <span>Implemented Security &amp; Reliability Controls</span>
                  </div>
                  <ul className="space-y-2">
                    {stage.controls.map((c) => (
                      <li key={c} className="flex items-start gap-2 text-sm text-slate-200">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border border-slate-800 bg-[#05080d] p-4">
                  <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-sky-300">
                    <GitBranch className="h-3.5 w-3.5" />
                    <span>Surrounding Platform Stack Integrated Into</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[11px] text-slate-300">
                    {['Argo CD App-of-Apps', 'Helm Umbrella Charts', 'Strimzi Kafka (KRaft)', 'mTLS', 'Azure Key Vault', 'Azure APIM', 'Headlamp', 'Modular Terraform'].map(
                      (tech) => (
                        <span key={tech} className="border border-slate-800 bg-slate-900 px-2 py-0.5">
                          {tech}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-800 pt-3 font-mono text-[11px] text-slate-400">
                Deliverables: Repo creation · ConfigMaps &amp; env vars · Key Vault secret injection · Swagger/APIM · Dev/QA/Staging verification
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
