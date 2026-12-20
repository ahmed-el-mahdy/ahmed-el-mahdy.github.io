import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, ExternalLink, MessageSquare } from 'lucide-react';
import { HERO_METRICS, PROFILE } from './data/profileData';
import { useTheme } from './hooks/useTheme';
import { missionAudio } from './utils/ambientAudio';
import { Navbar } from './components/Navbar';
import { ScrollWorldCinema } from './components/ScrollWorldCinema';
import { MosadadCaseStudy } from './components/MosadadCaseStudy';
import { ActionAICaseStudy } from './components/ActionAICaseStudy';
import { AgileGovernanceSection } from './components/AgileGovernanceSection';
import { GitHubShowcase } from './components/GitHubShowcase';
import { ExperienceAndCredentials } from './components/ExperienceAndCredentials';
import { ContactSection } from './components/ContactSection';
import { AITwinWidget } from './components/AITwinWidget';
import { InteractiveCarbonBackdrop } from './components/InteractiveCarbonBackdrop';
import { ViewsCounterPill } from './components/PortfolioTelemetryPills';
import {
  CareerVisualMap,
  OverviewPillarInfographic
} from './components/VisualOverviewStrip';

const QUICK_HIGHLIGHTS = [
  { label: 'Mosadad Platform', sub: 'Azure migration & 4 AKS clusters', href: '#mosadad' },
  { label: 'ActionAI Sprint', sub: '10-stage DevSecOps CI/CD', href: '#actionai' },
  { label: 'Agile Delivery', sub: 'Governance & execution flow', href: '#agile' },
  { label: 'Open Source', sub: 'Verified GitHub repositories', href: '#github' }
];

export default function App() {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [twinOpen, setTwinOpen] = useState(false);
  const lastSectionIdRef = useRef<string>('');
  const { resolvedTheme, toggleTheme } = useTheme();

  useEffect(() => {
    if (!soundEnabled) return;
    const sectionIds = [
      'overview',
      'mosadad',
      'actionai',
      'agile',
      'github',
      'experience',
      'stack',
      'contact'
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const filmEl = document.getElementById('scroll-world');
        const filmBottom = filmEl
          ? filmEl.offsetTop + filmEl.offsetHeight - window.innerHeight * 0.75
          : 0;
        if (window.scrollY < filmBottom) return;

        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id !== lastSectionIdRef.current) {
            lastSectionIdRef.current = entry.target.id;
            missionAudio.playCue('section');
            break;
          }
        }
      },
      { rootMargin: '-42% 0px -42% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [soundEnabled]);

  const toggleSound = () => {
    if (soundEnabled) {
      missionAudio.stop();
      setSoundEnabled(false);
    } else {
      missionAudio.start();
      setSoundEnabled(true);
    }
  };

  const enableSound = () => {
    if (!soundEnabled) {
      missionAudio.start();
      setSoundEnabled(true);
    }
  };

  return (
    <div id="top" className="min-h-screen transition-colors duration-200">
      <a
        href="#overview"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:border focus:px-4 focus:py-2 focus:text-xs focus:font-semibold"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--accent)',
          color: 'var(--accent)'
        }}
      >
        Skip to overview
      </a>

      <Navbar
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onOpenTwin={() => setTwinOpen(true)}
        theme={resolvedTheme}
        onToggleTheme={toggleTheme}
      />

      {/* ACT I: Interactive Scroll-Driven Cinema (dark theatrical backdrop in both themes) */}
      <ScrollWorldCinema soundEnabled={soundEnabled} onEnableSound={enableSound} />

      {/* ACT II: Warm Editorial Visual Portfolio */}
      <main
        className="relative overflow-x-clip transition-colors duration-200"
        style={{ backgroundColor: 'var(--bg-canvas)' }}
      >
        <InteractiveCarbonBackdrop />

        {/* Clean, Scannable Executive Overview */}
        <section
          id="overview"
          className="relative z-10 border-t py-24"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              {/* Left: Calm Identity + Clear Actions */}
              <div className="space-y-6 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#experience"
                    className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium transition"
                    style={{
                      backgroundColor: 'var(--forest-soft)',
                      borderColor: 'var(--forest-border)',
                      color: 'var(--forest)'
                    }}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: 'var(--forest)' }}
                    />
                    <span>Hyundai AutoEver Europe · Germany</span>
                  </a>
                  <ViewsCounterPill />
                </div>

                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <div
                    className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border sm:h-28 sm:w-28"
                    style={{
                      borderColor: 'var(--accent-border)',
                      backgroundColor: 'var(--bg-surface)',
                      boxShadow: 'var(--card-shadow)'
                    }}
                  >
                    <img
                      src="/assets/real/ahmed-portrait-suit.webp?v=2"
                      alt="Ahmed Elmahdy"
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <h2
                      className="text-4xl font-semibold tracking-tight sm:text-5xl"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {PROFILE.name}
                    </h2>
                    <p className="text-xl font-medium sm:text-2xl" style={{ color: 'var(--accent)' }}>
                      {PROFILE.role}
                    </p>
                  </div>
                </div>

                <p
                  className="max-w-2xl text-[16.5px] leading-relaxed"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  Designing calm, resilient cloud platforms across Azure, AWS, Kubernetes, and
                  Terraform — from zero-documentation migrations to automated DevSecOps delivery.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={PROFILE.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-ink)'
                    }}
                  >
                    <Download className="h-4 w-4" />
                    <span>Download CV</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setTwinOpen(true)}
                    className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-medium transition"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--ink-primary)'
                    }}
                  >
                    <MessageSquare className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                    <span>Ask AI Twin</span>
                  </button>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-medium transition"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Right: Creative Visual Map (Picture = 1,000 Words) */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-5"
              >
                <CareerVisualMap />
              </motion.div>
            </div>

            {/* 4 Visual Capability Pillars */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: 0.06 }}
              className="mt-10"
            >
              <OverviewPillarInfographic />
            </motion.div>

            {/* Clean Metrics Row (Live Staggered Gold / Platinum / Silver / Bronze Sheen) */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {HERO_METRICS.map((m, idx) => {
                const tierClass = ['sheen-gold', 'sheen-platinum', 'sheen-silver', 'sheen-bronze', 'sheen-gold', 'sheen-platinum'][idx % 6];
                const delayClass = `sheen-d${idx % 6}`;
                return (
                  <motion.div
                    key={m.label}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.34, delay: idx * 0.04 }}
                    whileHover={{ y: -3 }}
                    className={`carbon-panel ${tierClass} sheen-live ${delayClass} p-4`}
                  >
                    <div
                      className="font-brand text-2xl font-bold tracking-tight"
                      style={{ color: 'var(--accent)' }}
                    >
                      {m.value}
                    </div>
                    <div className="mt-1 text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      {m.label}
                    </div>
                    <div className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      {m.sub}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Quick Visual Jump Bar */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {QUICK_HIGHLIGHTS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  whileHover={{ y: -2 }}
                  className="carbon-tile group flex items-center justify-between border px-4 py-3"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border-hairline)'
                  }}
                >
                  <div>
                    <div className="text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      {item.label}
                    </div>
                    <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      {item.sub}
                    </div>
                  </div>
                  <ArrowDownRight
                    className="icon-motion h-4 w-4 shrink-0"
                    style={{ color: 'var(--accent)' }}
                  />
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        <MosadadCaseStudy />
        <ActionAICaseStudy />
        <AgileGovernanceSection />
        <GitHubShowcase />
        <ExperienceAndCredentials />
        <ContactSection />
      </main>

      <AITwinWidget open={twinOpen} onClose={() => setTwinOpen(false)} />
    </div>
  );
}
