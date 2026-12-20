import { useEffect, useState } from 'react';
import { Download, Menu, MessageSquare, Moon, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { PROFILE } from '../data/profileData';
import type { ResolvedTheme } from '../hooks/useTheme';
import { VersionPill } from './PortfolioTelemetryPills';

interface NavbarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenTwin: () => void;
  theme: ResolvedTheme;
  onToggleTheme: () => void;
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

export function Navbar({
  soundEnabled,
  onToggleSound,
  onOpenTwin,
  theme,
  onToggleTheme
}: NavbarProps) {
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
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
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
    <header
      className="site-header fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: 'var(--bg-header)',
        borderColor: 'var(--border-hairline)'
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#top" className="group flex shrink-0 items-center gap-2.5">
          <div
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-brand text-xs font-bold transition"
            style={{
              backgroundColor: 'var(--accent-soft)',
              borderColor: 'var(--accent-border)',
              color: 'var(--accent)'
            }}
          >
            AE
          </div>
          <div className="flex items-center gap-2 leading-tight">
            <span
              className="whitespace-nowrap font-brand text-[16px] font-semibold tracking-tight"
              style={{ color: 'var(--ink-primary)' }}
            >
              Ahmed Elmahdy
            </span>
            <span className="hidden sm:inline-flex">
              <VersionPill compact />
            </span>
          </div>
        </a>

        {/* Calm Sans-Serif Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-4 lg:flex xl:gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className="relative whitespace-nowrap py-1 text-[13.5px] font-medium transition"
                style={{ color: isActive ? 'var(--accent)' : 'var(--ink-secondary)' }}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Light / Dark Theme Toggle (follows OS by default) */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="flex h-8 w-8 items-center justify-center rounded-lg border transition"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--ink-secondary)'
            }}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
            title={soundEnabled ? 'Mute sound' : 'Enable sound'}
            className="flex h-8 w-8 items-center justify-center rounded-lg border transition"
            style={{
              backgroundColor: soundEnabled ? 'var(--accent-soft)' : 'var(--bg-surface)',
              borderColor: soundEnabled ? 'var(--accent-border)' : 'var(--border-hairline)',
              color: soundEnabled ? 'var(--accent)' : 'var(--ink-secondary)'
            }}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenTwin}
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition sm:flex"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--ink-primary)'
            }}
          >
            <MessageSquare className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
            <span>Ask AI</span>
          </button>

          <a
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition sm:flex"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-ink)'
            }}
          >
            <Download className="h-3.5 w-3.5 shrink-0" />
            <span>CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-8 w-8 items-center justify-center rounded-lg border lg:hidden"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--ink-primary)'
            }}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div
          className="border-t px-4 py-4 lg:hidden"
          style={{
            backgroundColor: 'var(--bg-drawer)',
            borderColor: 'var(--border-hairline)'
          }}
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border px-3 py-2 text-sm font-medium transition"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--ink-primary)'
                }}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenTwin();
              }}
              className="flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium"
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent-border)',
                color: 'var(--accent)'
              }}
            >
              <MessageSquare className="h-4 w-4" />
              <span>Ask AI</span>
            </button>
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)'
              }}
            >
              <Download className="h-4 w-4" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      )}

      {/* Subtle Scroll Progress Hairline */}
      <div className="h-[2px] w-full" style={{ backgroundColor: 'var(--border-hairline)' }}>
        <div
          className="h-full transition-[width] duration-75"
          style={{
            width: `${scrollPct.toFixed(1)}%`,
            background: 'linear-gradient(90deg, var(--accent), var(--accent-warm))'
          }}
        />
      </div>
    </header>
  );
}
