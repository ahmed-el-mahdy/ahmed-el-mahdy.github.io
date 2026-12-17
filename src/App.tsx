import { useEffect, useRef, useState } from 'react';
import { Bot, Download, ExternalLink, Terminal } from 'lucide-react';
import { HERO_METRICS, PROFILE } from './data/profileData';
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

export default function App() {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [twinOpen, setTwinOpen] = useState(false);
  const lastSectionIdRef = useRef<string>('');

  useEffect(() => {
    if (!soundEnabled) return;
    const sectionIds = ['overview', 'mosadad', 'actionai', 'agile', 'github', 'experience', 'stack', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const filmEl = document.getElementById('scroll-world');
        const filmBottom = filmEl ? filmEl.offsetTop + filmEl.offsetHeight - window.innerHeight * 0.75 : 0;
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
    <div id="top" className="min-h-screen bg-[#05080d] text-slate-100">
      <a
        href="#overview"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:border focus:border-[#26d7c2] focus:bg-[#05080d] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[#26d7c2]"
      >
        Skip to engineering overview
      </a>
      <Navbar soundEnabled={soundEnabled} onToggleSound={toggleSound} onOpenTwin={() => setTwinOpen(true)} />

      {/* ACT I: Interactive Scroll-Driven Mission-Control Cinema */}
      <ScrollWorldCinema soundEnabled={soundEnabled} onEnableSound={enableSound} />

      {/* ACT II: Verified Engineering Hub (Zero Dummy Data) */}
      <main className="relative overflow-x-clip bg-[#05080d]">
        <InteractiveCarbonBackdrop />
        {/* Executive Identity & Verified Metrics Banner */}
        <section id="overview" className="relative z-10 border-t border-slate-800/80 bg-[#05080d]/20 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#26d7c2]">
                    <Terminal className="h-4 w-4" />
                    <span>ACT II // VERIFIED ENGINEERING EVIDENCE</span>
                  </div>
                  <a
                    href="#experience"
                    className="inline-flex items-center gap-1.5 border border-sky-400/40 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-sky-300 transition hover:border-sky-300"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span>NOW @ HYUNDAI AUTOEVER EUROPE · HYUNDAI &amp; GENESIS · GERMANY</span>
                  </a>
                  <ViewsCounterPill />
                </div>
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden border border-[#26d7c2]/55 bg-[#0a0f17] shadow-[0_0_28px_rgba(38,215,194,0.18)] sm:h-28 sm:w-28">
                    <img
                      src="/assets/real/ahmed-portrait-suit.webp?v=2"
                      alt="Ahmed Elmahdy — Real Formal Suit Portrait"
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover object-center"
                    />
                    <span
                      title="Verified Real Photograph (Unedited)"
                      className="absolute bottom-1.5 right-1.5 h-2.5 w-2.5 rounded-full border border-[#05080d] bg-emerald-400"
                    />
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                      <span className="block">{PROFILE.name}</span>
                      <span className="mt-0.5 block text-2xl font-semibold text-[#26d7c2] sm:text-3xl lg:text-[34px]">
                        {PROFILE.role}
                      </span>
                    </h2>
                    <p className="pt-1 font-mono text-xs tracking-wide text-sky-300">{PROFILE.subRole}</p>
                  </div>
                </div>
                <p className="max-w-3xl text-base leading-relaxed text-slate-300">{PROFILE.headlineBio}</p>
              </div>

              <div className="flex flex-col gap-2.5 lg:col-span-4">
                <button
                  type="button"
                  onClick={() => setTwinOpen(true)}
                  className="flex items-center justify-center gap-2 bg-[#26d7c2] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#05080d] transition hover:bg-[#5ce5d5]"
                >
                  <Bot className="h-4 w-4" />
                  <span>Ask My Verified AI Twin</span>
                </button>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={PROFILE.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 border border-slate-700 bg-slate-900 px-3 py-2.5 font-mono text-xs text-slate-200 transition hover:border-[#26d7c2] hover:text-[#26d7c2]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>CV PDF</span>
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 border border-slate-700 bg-slate-900 px-3 py-2.5 font-mono text-xs text-slate-200 transition hover:border-[#26d7c2] hover:text-[#26d7c2]"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {HERO_METRICS.map((m) => (
                <div key={m.label} className="carbon-panel p-4">
                  <div className="telemetry-glow font-mono text-2xl font-bold text-[#26d7c2]">{m.value}</div>
                  <div className="mt-1 text-xs font-semibold text-white">{m.label}</div>
                  <div className="mt-0.5 text-[11px] text-slate-400">{m.sub}</div>
                </div>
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
