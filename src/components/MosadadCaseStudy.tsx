import { useCallback, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ExternalLink, GitCompareArrows, Layers, Shield, ShieldCheck, Server } from 'lucide-react';
import { MOSADAD_ARCH_NODES, MOSADAD_BEFORE_AFTER, MOSADAD_MIGRATION_PHASES } from '../data/profileData';
import { useAutoCarousel } from '../hooks/useAutoCarousel';
import { missionAudio } from '../utils/ambientAudio';
import { AutoProgressBar, CarouselAutoControls } from './CarouselAutoControls';
import { MosadadInfographic } from './PortfolioInfographics';
import { PlatformPreviewCarousel } from './PlatformPreviewCarousel';

const ARCH_AUTO_MS = 3000;

export function MosadadCaseStudy() {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [securityMode, setSecurityMode] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'architecture' | 'migration' | 'hardening'>('architecture');
  const slideDirRef = useRef<'prev' | 'next'>('next');

  const selectedNode = MOSADAD_ARCH_NODES[selectedIdx] ?? MOSADAD_ARCH_NODES[0];

  const selectNode = useCallback((nextIdx: number, direction: 'prev' | 'next', isUserInitiated = true) => {
    const total = MOSADAD_ARCH_NODES.length;
    const bounded = (nextIdx + total) % total;
    slideDirRef.current = direction;
    setSelectedIdx(bounded);
    if (isUserInitiated) {
      missionAudio.playTopologyNode(bounded);
    }
  }, []);

  const { containerRef, autoPlay, isRunning, toggleAutoPlay, hoverHandlers, touchHandlers } = useAutoCarousel({
    total: MOSADAD_ARCH_NODES.length,
    activeIndex: selectedIdx,
    onStep: selectNode,
    intervalMs: ARCH_AUTO_MS,
    enabled: activeTab === 'architecture'
  });

  return (
    <section id="mosadad" className="relative z-10 border-t border-slate-800/80 bg-[#070b12]/32 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-800/80 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2.5 border border-[#26d7c2]/40 bg-[#26d7c2]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#26d7c2]">
              <img src="/assets/companies/mosadad-logo-mark-white.svg" alt="Mosadad official logo" className="h-4 w-4 object-contain" />
              <span>FLAGSHIP CASE STUDY 01 // PRIMARY OWNERSHIP</span>
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              <span className="block">Mosadad Platform</span>
              <span className="mt-1 block text-2xl font-semibold text-[#26d7c2] sm:text-3xl">
                UAE National Motor Recovery Infrastructure
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Supported by <strong className="text-white">Hub71</strong> and operating in the{' '}
              <strong className="text-white">CBUAE Regulatory Sandbox</strong> (&ldquo;Don&apos;t chase. Settle.&rdquo;).
              Inherited the Azure cloud platform with <strong className="text-[#26d7c2]">zero documentation</strong> — executed a
              full <strong className="text-white">cross-subscription Azure migration (same Entra tenant)</strong> across all 4
              environments (<code className="text-sky-300">DEV → QA → STAGING → PROD</code>) via{' '}
              <code className="text-sky-300">iac</code> (Terraform) &amp; <code className="text-sky-300">k8s-manifests</code>,
              achieving <strong className="text-white">100% functional parity</strong>, <strong className="text-white">0 staging IaC drift</strong>, and directly driving the security compliance integration &amp; remediation roadmap toward <strong className="text-white">SOC 2 certification &amp; ISO 27001 readiness</strong> (with zero downtime).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://mosadad.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-slate-700 bg-slate-900/90 px-4 py-2 font-mono text-xs text-slate-200 transition hover:border-[#26d7c2] hover:text-[#26d7c2]"
            >
              <span>mosadad.org</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Verified Delivery Evidence Strip */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { k: '7 + 2', v: '.NET 8 Services + Angular Portals' },
            { k: '24 HPA', v: 'Tiered Scaling (CPU 70% / Mem 80%)' },
            { k: '2–8 Nodes', v: 'Standard_D4as_v5 Autoscaler' },
            { k: '91,724', v: 'Blobs Migrated (Staging2)' },
            { k: '35 / 31 pts', v: 'MEX-167 Staging Security Epic' },
            { k: '30-Day', v: 'VNet Flow Logs + Log Analytics' }
          ].map((stat) => (
            <div key={stat.v} className="carbon-panel p-4">
              <div className="font-mono text-xl font-bold text-[#26d7c2]">{stat.k}</div>
              <div className="mt-1 text-xs text-slate-400">{stat.v}</div>
            </div>
          ))}
        </div>

        {/* Visual Architecture & Migration Infographic */}
        <MosadadInfographic />

        {/* Interactive Horizontal Platform Trial Carousel (Scroll Left & Right) */}
        <PlatformPreviewCarousel />

        {/* View Switcher Bar Positioned Directly Above Controlled Panel */}
        <div
          id="mosadad-views"
          className="mt-10 flex flex-col justify-between gap-4 border border-slate-800/90 bg-[#05080d]/90 p-4 sm:p-5 lg:flex-row lg:items-center"
        >
          <div className="min-w-0">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#26d7c2]">
              MOSADAD DEEP-DIVE VIEWS // SELECT VIEW BELOW
            </div>
            <div className="mt-1 text-sm font-medium text-slate-300">
              Switch immediately between Interactive System Topology, Cross-Subscription Azure Migration, and Before vs. After Hardening.
            </div>
          </div>
          <div
            role="tablist"
            aria-label="Mosadad case study views"
            className="grid shrink-0 grid-cols-1 gap-1 border border-slate-800 bg-[#090f19] p-1 min-[420px]:grid-cols-3 sm:inline-flex"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'architecture'}
              aria-controls="mosadad-tabpanel"
              onClick={() => {
                setActiveTab('architecture');
                missionAudio.playTabSwitch(0);
              }}
              className={`px-3 py-2 text-center font-mono text-xs transition ${
                activeTab === 'architecture' ? 'bg-[#26d7c2] font-semibold text-[#05080d]' : 'text-slate-400 hover:text-white'
              }`}
            >
              Interactive Topology
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'migration'}
              aria-controls="mosadad-tabpanel"
              onClick={() => {
                setActiveTab('migration');
                missionAudio.playTabSwitch(1);
              }}
              className={`px-3 py-2 text-center font-mono text-xs transition ${
                activeTab === 'migration' ? 'bg-[#26d7c2] font-semibold text-[#05080d]' : 'text-slate-400 hover:text-white'
              }`}
            >
              Subscription Migration
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'hardening'}
              aria-controls="mosadad-tabpanel"
              onClick={() => {
                setActiveTab('hardening');
                missionAudio.playTabSwitch(2);
              }}
              className={`px-3 py-2 text-center font-mono text-xs transition ${
                activeTab === 'hardening' ? 'bg-[#26d7c2] font-semibold text-[#05080d]' : 'text-slate-400 hover:text-white'
              }`}
            >
              Before vs. After
            </button>
          </div>
        </div>

        <motion.div
          id="mosadad-tabpanel"
          role="tabpanel"
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
        >
        {activeTab === 'architecture' ? (
          <div
            ref={containerRef}
            {...hoverHandlers}
            {...touchHandlers}
            className="mt-8 grid gap-6 touch-pan-y lg:grid-cols-12"
          >
            {/* Left Interactive Clickable System Topology */}
            <div className="carbon-panel p-6 lg:col-span-7">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                    INTERACTIVE SYSTEM ARCHITECTURE // AUTO-SWEEP 3S · SWIPE OR CLICK
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-white">
                    UAE Traffic Feeds → Portals → APIM/WAF → AKS Core → Bank Wallets
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <CarouselAutoControls
                    activeIndex={selectedIdx}
                    total={MOSADAD_ARCH_NODES.length}
                    intervalSec={3}
                    autoPlay={autoPlay}
                    isRunning={isRunning}
                    onPrev={() => selectNode(selectedIdx - 1, 'prev', true)}
                    onNext={() => selectNode(selectedIdx + 1, 'next', true)}
                    onToggleAutoPlay={toggleAutoPlay}
                    prevAriaLabel="Inspect previous architecture node"
                    nextAriaLabel="Inspect next architecture node"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setSecurityMode((s) => !s);
                      missionAudio.playCue('security');
                    }}
                    className={`inline-flex h-8 items-center gap-1.5 border px-2.5 font-mono text-[11px] transition ${
                      securityMode
                        ? 'border-emerald-400/70 bg-emerald-500/15 text-emerald-300'
                        : 'border-slate-700 bg-slate-900 text-slate-400 hover:text-white'
                    }`}
                  >
                    {securityMode ? <ShieldCheck className="h-3.5 w-3.5" /> : <Shield className="h-3.5 w-3.5" />}
                    <span>Security: {securityMode ? 'ON' : 'OFF'}</span>
                  </button>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {MOSADAD_ARCH_NODES.map((node, index) => {
                  const isSelected = index === selectedIdx;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => selectNode(index, index >= selectedIdx ? 'next' : 'prev', true)}
                      className={`carbon-tile group relative flex flex-col justify-between border p-4 text-left transition ${
                        isSelected
                          ? 'border-[#26d7c2] bg-[#26d7c2]/10 shadow-[0_0_25px_rgba(38,215,194,0.14)]'
                          : securityMode
                            ? 'border-emerald-500/30 bg-[#0a1019]/90 hover:border-[#26d7c2]/60'
                            : 'border-slate-800 bg-[#0a1019]/90 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                          0{index + 1} // {node.category}
                        </span>
                        {securityMode && (
                          <span className="inline-flex items-center gap-1 border border-emerald-500/40 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[9px] text-emerald-300">
                            <ShieldCheck className="h-2.5 w-2.5" />
                            HARDENED
                          </span>
                        )}
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-base font-semibold text-white">{node.label}</span>
                        <ArrowRight
                          className={`h-4 w-4 transition ${
                            isSelected ? 'translate-x-0.5 text-[#26d7c2]' : 'text-slate-600 group-hover:text-slate-300'
                          }`}
                        />
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-xs text-slate-400">{node.summary}</p>
                    </button>
                  );
                })}
              </div>

              {/* 7 Microservices Pill Row */}
              <div className="mt-5 border-t border-slate-800 pt-4">
                <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-slate-400">
                  <Server className="h-3.5 w-3.5 text-[#26d7c2]" />
                  <span>Production AKS Microservices (.NET 8 + Kustomize k8s-manifests)</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Claims (1 vCPU / 2Gi)', 'IntHub', 'Invoice', 'Quotation', 'Settlement', 'Tenant (B2C Auth Hub)', 'TriggerHub'].map(
                    (svc) => (
                      <span
                        key={svc}
                        className="border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 font-mono text-[11px] text-sky-200"
                      >
                        {svc}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Right Selected Node Inspector */}
            <div className="carbon-panel relative flex flex-col justify-between p-6 lg:col-span-5 lg:min-h-[430px]">
              <AutoProgressBar
                activeKey={selectedNode.id}
                isRunning={isRunning}
                durationSec={ARCH_AUTO_MS / 1000}
                className="absolute left-0 right-0 top-0 z-10"
              />
              <motion.div
                key={`${selectedNode.id}-${securityMode}`}
                initial={{ opacity: 0, x: slideDirRef.current === 'next' ? 14 : -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
                className="flex h-full flex-col justify-between"
              >
                <div className="space-y-5">
                  <div className="border-b border-slate-800 pb-4">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-widest text-[#26d7c2]">
                      <span>NODE INSPECTOR // {selectedNode.category}</span>
                      <span className="text-slate-400">0{selectedIdx + 1} / 0{MOSADAD_ARCH_NODES.length}</span>
                    </div>
                    <h3 className="mt-1 text-2xl font-bold text-white">{selectedNode.label}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{selectedNode.summary}</p>
                  </div>

                  <div>
                    <div className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sky-300">
                      <Layers className="h-4 w-4" />
                      <span>Engineering Implementation</span>
                    </div>
                    <ul className="space-y-2">
                      {selectedNode.specs.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#26d7c2]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`border p-4 transition ${
                      securityMode
                        ? 'border-emerald-500/40 bg-emerald-500/10'
                        : 'border-slate-800 bg-slate-900/50 opacity-75'
                    }`}
                  >
                    <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-300">
                      <ShieldCheck className="h-4 w-4" />
                      <span>Verified Security &amp; Compliance Controls</span>
                    </div>
                    <ul className="space-y-1.5">
                      {selectedNode.securityControls.map((ctrl) => (
                        <li key={ctrl} className="font-mono text-xs leading-relaxed text-emerald-100/90">
                          → {ctrl}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-800 pt-4 font-mono text-[11px] text-slate-400">
                  Governance: UAE North &amp; Central Policy · SOC 2 Certification Roadmap → ISO 27001 Readiness · UAE PDPL (Law 45/2021) · CyRAACS Engagement
                </div>
              </motion.div>
            </div>
          </div>
        ) : activeTab === 'migration' ? (
          <div className="mt-8 space-y-6">
            <div className="carbon-panel flex flex-col justify-between gap-4 p-6 md:flex-row md:items-center">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#26d7c2]">
                  <GitCompareArrows className="h-4 w-4" />
                  <span>AZURE CROSS-SUBSCRIPTION MIGRATION // SAME ENTRA TENANT</span>
                </div>
                <h3 className="text-xl font-bold text-white">
                  Full Terraform IaC Re-Provisioning &amp; Kubernetes Parity Rollout (DEV → QA → STAGING → PROD)
                </h3>
                <p className="max-w-3xl text-sm text-slate-300">
                  Rebuilt every environment cleanly inside target Azure subscriptions using modular Terraform (<code className="text-sky-300">iac</code>)
                  and declarative Kubernetes manifests (<code className="text-sky-300">k8s-manifests</code>), bringing all four environments live with{' '}
                  <strong className="text-white">100% functional parity</strong> plus embedded infrastructure, security, and CI/CD workflow upgrades.
                </p>
              </div>
              <div className="shrink-0 border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 font-mono text-xs text-emerald-300">
                <div>STATUS: 4 / 4 ENVS LIVE</div>
                <div className="text-[11px] text-emerald-200/80">100% Legacy Parity + Upgrades</div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {MOSADAD_MIGRATION_PHASES.map((phase) => (
                <div key={phase.env} className="carbon-panel flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <span className="border border-[#26d7c2]/50 bg-[#26d7c2]/15 px-2.5 py-1 font-mono text-xs font-bold text-[#26d7c2]">
                        {phase.env}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">{phase.stage}</span>
                    </div>
                    <div className="mt-4 space-y-3 text-sm">
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-sky-300">Terraform IaC Provisioning</div>
                        <p className="mt-1 text-slate-300">{phase.iacScope}</p>
                      </div>
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-sky-300">Kubernetes &amp; Config Rollout</div>
                        <p className="mt-1 text-slate-300">{phase.k8sScope}</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 border-t border-slate-800 pt-3">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">Embedded Upgrades</div>
                    <ul className="mt-1.5 space-y-1">
                      {phase.upgrades.map((u) => (
                        <li key={u} className="flex items-center gap-2 text-xs text-slate-200">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          <span>{u}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {MOSADAD_BEFORE_AFTER.map((row) => (
              <div key={row.area} className="carbon-panel p-6">
                <div className="font-mono text-xs uppercase tracking-widest text-[#26d7c2]">{row.area}</div>
                <div className="mt-4 space-y-3">
                  <div className="border-l-2 border-amber-500/70 bg-amber-500/5 p-3">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-amber-300">BEFORE RECOVERY</div>
                    <p className="mt-1 text-sm text-slate-300">{row.before}</p>
                  </div>
                  <div className="border-l-2 border-emerald-400 bg-emerald-500/10 p-3">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">AFTER STABILIZATION</div>
                    <p className="mt-1 text-sm text-white">{row.after}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        </motion.div>
      </div>
    </section>
  );
}
