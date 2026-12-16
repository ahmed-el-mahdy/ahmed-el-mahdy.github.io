import { useEffect, useState } from 'react';
import { Download, Menu, Terminal, Volume2, VolumeX, X } from 'lucide-react';
import { PROFILE } from '../data/profileData';
import { VersionPill } from './PortfolioTelemetryPills';

interface NavbarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenTwin: () => void;
}

const NAV_LINKS = [
  { label: 'Cinema', href: '#scroll-world' },
  { label: 'Mosadad', href: '#mosadad' },
  { label: 'ActionAI', href: '#actionai' },
  { label: 'Agile', href: '#agile' },
  { label: 'GitHub', href: '#github' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' }
];

export function Navbar({ soundEnabled, onToggleSound, onOpenTwin }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeHref, setActiveHref] = useState('#scroll-world');

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
            break;
          }
        }
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800/80 bg-[#05080d]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="group flex shrink-0 items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#26d7c2]/55 bg-[#26d7c2]/10 font-brand text-xs font-bold tracking-wider text-[#26d7c2] transition group-hover:border-[#26d7c2] group-hover:bg-[#26d7c2]/20">
            AE
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="whitespace-nowrap font-brand text-[14px] font-bold tracking-[0.14em] text-white">
                ELMAHDY <span className="text-[#26d7c2]">//</span> CLOUD
              </span>
              <span className="hidden sm:inline-flex">
                <VersionPill compact />
              </span>
            </div>
            <div className="hidden whitespace-nowrap font-mono text-[10px] font-medium tracking-[0.16em] text-slate-400 sm:block">
              PLATFORM // DEVSECOPS
            </div>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-4 xl:gap-5 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative whitespace-nowrap py-1 font-mono text-xs tracking-wide transition ${
                  isActive ? 'text-[#26d7c2]' : 'text-slate-300 hover:text-[#26d7c2]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#26d7c2]" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute studio ambience and tech sound effects' : 'Enable studio ambience and tech sound effects'}
            className={`flex items-center gap-1.5 whitespace-nowrap border px-2.5 py-1.5 font-mono text-[11px] transition ${
              soundEnabled
                ? 'border-[#26d7c2]/60 bg-[#26d7c2]/15 text-[#26d7c2]'
                : 'border-slate-700/80 bg-slate-900/80 text-slate-400 hover:border-slate-500 hover:text-slate-200'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5 shrink-0" /> : <VolumeX className="h-3.5 w-3.5 shrink-0" />}
            <span className="hidden xl:inline">{soundEnabled ? 'AUDIO ON' : 'AUDIO OFF'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenTwin}
            className="flex items-center gap-1.5 whitespace-nowrap border border-cyan-500/40 bg-cyan-500/10 px-2.5 py-1.5 font-mono text-[11px] text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-500/20"
          >
            <Terminal className="h-3.5 w-3.5 shrink-0" />
            <span>AI TWIN</span>
          </button>

          <a
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 whitespace-nowrap bg-[#26d7c2] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#05080d] transition hover:bg-[#5ce5d5] sm:flex"
          >
            <Download className="h-3.5 w-3.5 shrink-0" />
            <span>CV.PDF</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex items-center justify-center border border-slate-700/80 bg-slate-900/80 p-1.5 text-slate-300 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800 bg-[#05080d]/95 px-4 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border border-slate-800 bg-[#0a0f17] px-3 py-2 font-mono text-xs text-slate-200 hover:border-[#26d7c2] hover:text-[#26d7c2]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-1.5 bg-[#26d7c2] px-3 py-2 font-mono text-xs font-semibold text-[#05080d]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      )}

      {/* Subtle Global Telemetry Scroll Progress Bar */}
      <div className="h-[2px] w-full bg-slate-900">
        <div
          className="h-full bg-gradient-to-r from-[#26d7c2] via-sky-400 to-emerald-400 transition-[width] duration-75"
          style={{ width: `${scrollPct.toFixed(1)}%` }}
        />
      </div>
    </header>
  );
}
