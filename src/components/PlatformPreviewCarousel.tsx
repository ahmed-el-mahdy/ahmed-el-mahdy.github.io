import { useCallback, useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { ExternalLink, Globe, Layers, Lock, ShieldCheck, Terminal } from 'lucide-react';
import { useAutoCarousel } from '../hooks/useAutoCarousel';
import { missionAudio } from '../utils/ambientAudio';
import { AutoProgressBar, CarouselAutoControls } from './CarouselAutoControls';

interface PlatformSlide {
  id: string;
  tag: string;
  title: string;
  urlLabel: string;
  liveHref?: string;
  logo: string;
  logoAlt: string;
  accent: string;
  summary: string;
  kpis: { k: string; v: string }[];
  rows: { label: string; status: string; meta: string }[];
  footerNote: string;
}

const AUTO_ADVANCE_MS = 3500;

const PLATFORM_TRIAL_SLIDES: PlatformSlide[] = [
  {
    id: 'mosadad-landing',
    tag: '01 // PUBLIC LANDING PAGE',
    title: 'Mosadad — "Don’t chase. Settle." UAE Motor Recovery',
    urlLabel: 'https://www.mosadad.org',
    liveHref: 'https://www.mosadad.org',
    logo: '/assets/companies/mosadad-logo-mark-white.svg',
    logoAlt: 'Mosadad official logo',
    accent: '#26d7c2',
    summary:
      'UAE national digital infrastructure supported by Hub71 and operating inside the CBUAE Regulatory Sandbox — automating inter-insurer motor subrogation from months to days.',
    kpis: [
      { k: 'Hub71 + CBUAE', v: 'Regulatory Sandbox' },
      { k: 'Rafid & Saaed', v: 'Real-Time Feeds' },
      { k: 'UAE North/Central', v: 'Data Residency' }
    ],
    rows: [
      { label: 'Automated Accident Ingestion (Rafid / Saaed)', status: 'ACTIVE', meta: 'Real-time XML/JSON feed' },
      { label: 'Pre-Funded Virtual Bank Wallet Clearing', status: 'LIVE', meta: 'Multi-insurer settlement' },
      { label: 'Zero-Downtime Azure Edge (APIM + WAF_v2)', status: '200 OK', meta: 'TLS 1.2+ enforced' }
    ],
    footerNote: 'Public platform overview · Visit mosadad.org for official product details'
  },
  {
    id: 'mosadad-entity-portal',
    tag: '02 // INSURER WORKBENCH (ANGULAR 19)',
    title: 'Mosadad Entity Portal — Claims & Subrogation Operations',
    urlLabel: 'entity-portal.mosadad // sanitized-preview',
    logo: '/assets/companies/mosadad-logo-mark-white.svg',
    logoAlt: 'Mosadad official logo',
    accent: '#38bdf8',
    summary:
      'Dedicated Angular 19 portal for UAE insurance carriers backed by Azure AD B2C tenant isolation, Redis token blacklisting, and the Claims .NET 8 microservice.',
    kpis: [
      { k: 'Angular 19', v: 'Insurer SPA' },
      { k: '1 vCPU / 2Gi', v: 'Claims PDF Tuned' },
      { k: 'SCM Locked', v: 'MEX-191 Hardened' }
    ],
    rows: [
      { label: 'Claims Service · Heavy PDF Recovery Pack', status: 'HPA READY', meta: '70% CPU / 80% Mem' },
      { label: 'Quotation & Invoice Validation Workflow', status: 'SYNCED', meta: 'Azure Service Bus' },
      { label: 'B2C Tenant Auth + Redis Revocation Guard', status: 'VERIFIED', meta: 'Zero shared creds' }
    ],
    footerNote: 'Sanitized UI preview — zero customer PII or internal tenant secrets displayed'
  },
  {
    id: 'mosadad-admin-portal',
    tag: '03 // REGULATORY & SETTLEMENT CONSOLE',
    title: 'Mosadad Admin Portal — Wallet Clearing & Compliance',
    urlLabel: 'admin-portal.mosadad // sanitized-preview',
    logo: '/assets/companies/mosadad-logo-mark-white.svg',
    logoAlt: 'Mosadad official logo',
    accent: '#10b981',
    summary:
      'Centralized governance interface for dispute orchestration, settlement reconciliation, and SOC 2 certification -> ISO 27001 / UAE PDPL audit evidence tracking across all 4 environments.',
    kpis: [
      { k: '91,724 Blobs', v: 'Migrated Cleanly' },
      { k: '35 / 31 pts', v: 'MEX-167 Audit' },
      { k: '30-Day Logs', v: 'VNet Flow + LAW' }
    ],
    rows: [
      { label: 'Settlement & TriggerHub Orchestration', status: 'OPERATIONAL', meta: '4 AKS clusters' },
      { label: '18-Key Azure Key Vault CSI Secret Contract', status: 'SEALED', meta: 'Zero plaintext keys' },
      { label: 'Azure Policy UAE Region & Public IP Deny', status: 'ENFORCED', meta: '0 staging IaC drift' }
    ],
    footerNote: 'Sanitized architecture preview — mirrors real production security controls'
  },
  {
    id: 'actionai-gateway',
    tag: '04 // ACTIONAI MICROSERVICE GATEWAY',
    title: 'ActionAI — Accounts-MS OpenAPI & GitOps Portal',
    urlLabel: 'https://actionai.co · accounts-ms/swagger',
    liveHref: 'https://actionai.co',
    logo: '/assets/companies/actionai.svg',
    logoAlt: 'ActionAI official logo',
    accent: '#f5b84b',
    summary:
      'End-to-end onboarded microservice (Accounts-MS) running inside ActionAI’s Azure AKS, Helm Umbrella, Argo CD App-of-Apps, and Strimzi Kafka stack across Dev, QA, and Staging.',
    kpis: [
      { k: '10-Stage CI/CD', v: 'GitHub Actions' },
      { k: '80% Coverage', v: '+ SonarQube + Trivy' },
      { k: 'Dev · QA · Stg', v: 'Auto APIM Swagger' }
    ],
    rows: [
      { label: 'GET /api/v1/accounts/health -> Azure APIM', status: '200 OK', meta: 'Auto Swagger import' },
      { label: 'Argo CD App-of-Apps Helm Values Sync', status: 'HEALTHY', meta: 'Immutable ACR SHA' },
      { label: 'Key Vault Hashed Secret Injection + Teams Alert', status: 'MASKED', meta: 'Zero leaked creds' }
    ],
    footerNote: 'Focused 2–3 month onboarding scope (Mar–May 2026) · Visit actionai.co'
  }
];

export function PlatformPreviewCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const isProgrammaticScrollRef = useRef(false);
  const scrollTimerRef = useRef<number | null>(null);
  const mouseDragRef = useRef<{ x: number; y: number; startIdx: number } | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  // Scroll horizontally inside trackRef ONLY so vertical window scroll position never jumps on auto-advance
  const scrollToSlide = useCallback((nextIdx: number, direction: 'prev' | 'next', isUserInitiated = true) => {
    const total = PLATFORM_TRIAL_SLIDES.length;
    const clamped = (nextIdx + total) % total;
    setActiveIndex(clamped);

    if (isUserInitiated) {
      missionAudio.playCarouselStep(clamped, direction);
    }

    const track = trackRef.current;
    if (!track) return;
    const child = track.children[clamped] as HTMLElement | undefined;
    if (!child) return;

    isProgrammaticScrollRef.current = true;
    const trackRect = track.getBoundingClientRect();
    const childRect = child.getBoundingClientRect();
    const targetLeft = Math.max(0, track.scrollLeft + (childRect.left - trackRect.left));
    track.scrollTo({ left: targetLeft, behavior: 'smooth' });

    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
    }
    scrollTimerRef.current = window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
      scrollTimerRef.current = null;
    }, 520);
  }, []);

  const { containerRef, autoPlay, isRunning, toggleAutoPlay, hoverHandlers, touchHandlers } = useAutoCarousel({
    total: PLATFORM_TRIAL_SLIDES.length,
    activeIndex,
    onStep: scrollToSlide,
    intervalMs: AUTO_ADVANCE_MS
  });

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || isProgrammaticScrollRef.current) return;
    const trackRect = track.getBoundingClientRect();
    let closestIdx = 0;
    let closestDist = Infinity;

    Array.from(track.children).forEach((child, idx) => {
      const dist = Math.abs((child as HTMLElement).getBoundingClientRect().left - trackRect.left);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    if (closestIdx !== activeIndex) {
      setActiveIndex(closestIdx);
    }
  };

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest('a, button')) return;
    mouseDragRef.current = { x: e.clientX, y: e.clientY, startIdx: activeIndex };
  };

  const handleMouseUp = (e: MouseEvent<HTMLDivElement>) => {
    const start = mouseDragRef.current;
    mouseDragRef.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      const direction: 'prev' | 'next' = dx < 0 ? 'next' : 'prev';
      scrollToSlide(start.startIdx + (direction === 'next' ? 1 : -1), direction, true);
    }
  };

  const activeSlide = PLATFORM_TRIAL_SLIDES[activeIndex];

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="carbon-panel no-card-hover mt-8 p-5 sm:p-6"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-4 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#26d7c2]">
            <Globe className="h-3.5 w-3.5" />
            <span>INTERACTIVE PLATFORM TRIAL // AUTO-PLAY 3.5S · SWIPE OR USE ARROWS</span>
          </div>
          <h3 className="mt-1 text-lg font-bold text-white sm:text-xl">
            Browse Landing Pages &amp; Production Portal Views (Mosadad &amp; ActionAI)
          </h3>
        </div>

        <CarouselAutoControls
          activeIndex={activeIndex}
          total={PLATFORM_TRIAL_SLIDES.length}
          intervalSec={3.5}
          autoPlay={autoPlay}
          isRunning={isRunning}
          onPrev={() => scrollToSlide(activeIndex - 1, 'prev', true)}
          onNext={() => scrollToSlide(activeIndex + 1, 'next', true)}
          onToggleAutoPlay={toggleAutoPlay}
          prevAriaLabel="Scroll to previous platform interface"
          nextAriaLabel="Scroll to next platform interface"
        />
      </div>

      {/* Quick Interface Jump Pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {PLATFORM_TRIAL_SLIDES.map((s, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => scrollToSlide(idx, idx >= activeIndex ? 'next' : 'prev', true)}
              className={`inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-[11px] transition ${
                isCurrent
                  ? 'border-[#26d7c2] bg-[#26d7c2]/15 font-semibold text-[#26d7c2]'
                  : 'border-slate-800 bg-[#05080d] text-slate-400 hover:border-slate-600 hover:text-white'
              }`}
            >
              <img src={s.logo} alt={s.logoAlt} className="h-3.5 w-3.5 object-contain" />
              <span>
                0{idx + 1} ·{' '}
                {s.id === 'mosadad-landing'
                  ? 'Mosadad.org'
                  : s.id === 'mosadad-entity-portal'
                    ? 'Entity Portal'
                    : s.id === 'mosadad-admin-portal'
                      ? 'Admin Portal'
                      : 'ActionAI APIM'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Sleek 5-Second Auto-Advance Progress Indicator */}
      <AutoProgressBar
        activeKey={activeIndex}
        isRunning={isRunning}
        durationSec={AUTO_ADVANCE_MS / 1000}
        accentColor={activeSlide.accent}
        className="mt-4"
      />

      {/* Horizontally Scrollable & Touch-Swipeable Browser-Frame Carousel */}
      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => {
          mouseDragRef.current = null;
        }}
        {...touchHandlers}
        className="relative mt-3 flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto pb-3 scroll-smooth touch-pan-x touch-pan-y select-none active:cursor-grabbing"
      >
        {PLATFORM_TRIAL_SLIDES.map((slide) => (
          <div
            key={slide.id}
            className="carbon-panel w-[92%] shrink-0 snap-start border border-slate-800 bg-[#05080d] shadow-2xl sm:w-[86%] lg:w-[78%]"
          >
            {/* Browser Mockup Chrome Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-[#0a0f17] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/75" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
                <span className="ml-2 inline-flex items-center gap-1.5 border border-slate-800 bg-[#05080d] px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                  <Lock className="h-2.5 w-2.5 text-emerald-400" />
                  <span>{slide.urlLabel}</span>
                </span>
              </div>

              {slide.liveHref ? (
                <a
                  href={slide.liveHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[10px] text-[#26d7c2] hover:underline"
                >
                  <span>Open Live Site</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-300">
                  <ShieldCheck className="h-3 w-3" />
                  <span>SANITIZED TRIAL VIEW</span>
                </span>
              )}
            </div>

            {/* Platform Screen Interior */}
            <div className="grid gap-5 p-5 sm:p-6 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-6">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center border bg-[#0c1424] p-2"
                    style={{ borderColor: `${slide.accent}66` }}
                  >
                    <img src={slide.logo} alt={slide.logoAlt} className="h-full w-full object-contain" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: slide.accent }}>
                      {slide.tag}
                    </div>
                    <h4 className="text-base font-bold text-white sm:text-lg">{slide.title}</h4>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">{slide.summary}</p>

                <div className="grid grid-cols-3 gap-2">
                  {slide.kpis.map((kpi) => (
                    <div key={kpi.k} className="carbon-tile border border-slate-800 bg-[#0a0f17] p-2.5">
                      <div className="font-mono text-xs font-bold" style={{ color: slide.accent }}>
                        {kpi.k}
                      </div>
                      <div className="mt-0.5 text-[10px] text-slate-400">{kpi.v}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Simulated Live Portal Telemetry Pane */}
              <div className="flex flex-col justify-between border border-slate-800/90 bg-[#090f19] p-4 lg:col-span-6">
                <div>
                  <div className="mb-3 flex items-center justify-between border-b border-slate-800 pb-2 font-mono text-[10px] text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Terminal className="h-3 w-3" style={{ color: slide.accent }} />
                      <span>INTERFACE MODULES &amp; RUNTIME STATE</span>
                    </span>
                    <Layers className="h-3 w-3 text-slate-500" />
                  </div>
                  <div className="space-y-2.5">
                    {slide.rows.map((row) => (
                      <div
                        key={row.label}
                        className="carbon-tile flex items-center justify-between gap-3 border border-slate-800/80 bg-[#05080d] px-3 py-2.5"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-xs font-medium text-slate-100">{row.label}</div>
                          <div className="font-mono text-[10px] text-slate-400">{row.meta}</div>
                        </div>
                        <span
                          className="shrink-0 border px-2 py-0.5 font-mono text-[9.5px] font-semibold"
                          style={{
                            borderColor: `${slide.accent}55`,
                            backgroundColor: `${slide.accent}18`,
                            color: slide.accent
                          }}
                        >
                          {row.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 border-t border-slate-800/80 pt-2.5 font-mono text-[10px] text-slate-500">
                  {slide.footerNote}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
