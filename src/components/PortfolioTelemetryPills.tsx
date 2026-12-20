import { useEffect, useState } from 'react';
import { Eye, Tag } from 'lucide-react';

export const PORTFOLIO_VERSION = {
  semver: 'v2.0.7',
  release: 'Dec 2026',
  codename: 'Warm Editorial'
} as const;

const SESSION_KEY = 'elmahdy_portfolio_counted_v2';
const CACHE_KEY = 'elmahdy_portfolio_views_cache_v2';
const COUNTER_BASE = 'https://abacus.jasoncameron.dev';
const COUNTER_NS = 'ahmed-el-mahdy.github.io';
const COUNTER_KEY = 'visits';

let sharedViewsPromise: Promise<number | null> | null = null;

function fetchSharedViews(): Promise<number | null> {
  if (sharedViewsPromise) return sharedViewsPromise;

  let alreadyCounted = false;
  try {
    alreadyCounted = window.sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    alreadyCounted = false;
  }

  const action = alreadyCounted ? 'get' : 'hit';
  sharedViewsPromise = fetch(`${COUNTER_BASE}/${action}/${COUNTER_NS}/${COUNTER_KEY}`, {
    credentials: 'omit',
    referrerPolicy: 'no-referrer'
  })
    .then((res) => (res.ok ? res.json() : null))
    .then((data: { value?: unknown } | null) => {
      if (data && typeof data.value === 'number' && Number.isFinite(data.value) && data.value >= 0) {
        try {
          window.sessionStorage.setItem(SESSION_KEY, '1');
          window.localStorage.setItem(CACHE_KEY, String(data.value));
        } catch {
          // ignore storage restrictions
        }
        return data.value;
      }
      return null;
    })
    .catch(() => null);

  return sharedViewsPromise;
}

export function usePortfolioViews() {
  const [views, setViews] = useState<number | null>(() => {
    try {
      const cached = window.localStorage.getItem(CACHE_KEY);
      const parsed = cached ? Number.parseInt(cached, 10) : NaN;
      return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
    } catch {
      return null;
    }
  });
  const [live, setLive] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetchSharedViews().then((val) => {
      if (!mounted || val === null) return;
      setViews(val);
      setLive(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  return { views, live };
}

export function VersionPill({ compact = false }: { compact?: boolean }) {
  return (
    <span
      title={`Portfolio Release ${PORTFOLIO_VERSION.semver} · ${PORTFOLIO_VERSION.codename} (${PORTFOLIO_VERSION.release})`}
      className="inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium tracking-wide"
      style={{
        backgroundColor: 'var(--accent-soft)',
        borderColor: 'var(--accent-border)',
        color: 'var(--accent)'
      }}
    >
      <Tag className="h-2.5 w-2.5 shrink-0" />
      <span>{PORTFOLIO_VERSION.semver}</span>
      {!compact && <span className="hidden text-slate-400 sm:inline">· {PORTFOLIO_VERSION.release}</span>}
    </span>
  );
}

export function ViewsCounterPill() {
  const { views, live } = usePortfolioViews();
  const formatted = views !== null ? views.toLocaleString('en-US') : '—';

  return (
    <span
      title="Real-time privacy-safe portfolio audience views (zero cookies, GDPR-friendly)"
      className="inline-flex shrink-0 items-center gap-1.5 border border-slate-700/90 bg-[#0a0f17] px-2.5 py-1 font-mono text-[10.5px] text-slate-300"
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${live ? 'animate-pulse bg-emerald-400' : 'bg-sky-400'}`}
        aria-hidden="true"
      />
      <Eye className="h-3 w-3 shrink-0 text-[#26d7c2]" />
      <span className="font-semibold text-white">{formatted}</span>
      <span className="text-slate-400">VIEWS</span>
    </span>
  );
}
