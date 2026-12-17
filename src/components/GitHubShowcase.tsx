import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Cloud, Code2, ExternalLink, GitBranch, Layers, ServerCog, Star } from 'lucide-react';
import { CACHED_REPOS, GitHubRepoItem, PROFILE } from '../data/profileData';
import { useAutoCarousel } from '../hooks/useAutoCarousel';
import { missionAudio } from '../utils/ambientAudio';
import { AutoProgressBar, CarouselAutoControls } from './CarouselAutoControls';
import { RepoCategoryBanner, RepoMiniInfographic } from './RepoInfographics';

const GITHUB_AUTO_MS = 3500;

interface LiveRepoApi {
  name: string;
  stargazers_count: number;
  language: string | null;
  pushed_at: string;
}

type RepoFilter = 'All' | GitHubRepoItem['category'];

const FILTER_TABS: { id: RepoFilter; label: string; icon: typeof Layers }[] = [
  { id: 'All', label: 'All', icon: Layers },
  { id: 'Platform Reference', label: 'Platform Reference', icon: ServerCog },
  { id: 'AI & Automation', label: 'AI & Automation', icon: Bot },
  { id: 'AWS & DevOps', label: 'AWS & DevOps', icon: Cloud }
];

export function GitHubShowcase() {
  const [repos, setRepos] = useState<GitHubRepoItem[]>(CACHED_REPOS);
  const [filter, setFilter] = useState<RepoFilter>('All');
  const [liveSynced, setLiveSynced] = useState(false);
  const [launchingRepo, setLaunchingRepo] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=100&sort=updated`, {
      signal: controller.signal,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      headers: { Accept: 'application/vnd.github+json' }
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: LiveRepoApi[] | null) => {
        if (controller.signal.aborted || !Array.isArray(data)) return;
        const map = new Map(
          data
            .filter((r) => r && typeof r.name === 'string')
            .map((r) => [r.name.toLowerCase(), r])
        );
        setRepos(
          CACHED_REPOS.map((item) => {
            const live = map.get(item.name.toLowerCase());
            if (!live) return item;
            return {
              ...item,
              stars: typeof live.stargazers_count === 'number' ? live.stargazers_count : item.stars,
              language: typeof live.language === 'string' && live.language.trim() ? live.language : item.language
            };
          })
        );
        setLiveSynced(true);
      })
      .catch(() => {
        // Fallback silently to verified cached repository metadata
      });

    return () => {
      controller.abort();
    };
  }, []);

  const visible = filter === 'All' ? repos : repos.filter((r) => r.category === filter);
  const activeTabIdx = Math.max(
    0,
    FILTER_TABS.findIndex((t) => t.id === filter)
  );

  const selectFilterTab = useCallback((nextIdx: number, _direction: 'prev' | 'next', isUserInitiated = true) => {
    const total = FILTER_TABS.length;
    const bounded = (nextIdx + total) % total;
    setFilter(FILTER_TABS[bounded].id);
    if (isUserInitiated) {
      missionAudio.playRepoFilter(bounded);
    }
  }, []);

  const { containerRef, autoPlay, isRunning, toggleAutoPlay, hoverHandlers, touchHandlers } = useAutoCarousel({
    total: FILTER_TABS.length,
    activeIndex: activeTabIdx,
    onStep: selectFilterTab,
    intervalMs: GITHUB_AUTO_MS
  });

  const handleFilterChange = (tabId: RepoFilter, tabIdx: number) => {
    setFilter(tabId);
    missionAudio.playRepoFilter(tabIdx);
  };

  const handleCardLaunch = (repoName: string, idx: number) => {
    setLaunchingRepo(repoName);
    missionAudio.playRepoLaunch(idx);
    window.setTimeout(() => {
      setLaunchingRepo((cur) => (cur === repoName ? null : cur));
    }, 650);
  };

  return (
    <section id="github" className="relative z-10 border-t border-slate-800/80 bg-[#070b12]/32 py-24">
      <div
        ref={containerRef}
        {...hoverHandlers}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-6 border-b border-slate-800/80 pb-8 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#26d7c2]">
              <GitBranch className="h-3.5 w-3.5" />
              <span>PUBLIC ARCHITECTURE BLUEPRINTS // {liveSynced ? 'LIVE GITHUB API SYNCED' : 'VERIFIED REPOSITORIES'}</span>
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              <span className="block">Open-Source Platform</span>
              <span className="mt-1 block text-2xl font-semibold text-[#26d7c2] sm:text-3xl">
                &amp; Automation Repositories
              </span>
            </h2>
          </div>

          {/* Interactive Icon Filter Tabs + Auto-Sweep Control */}
          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <CarouselAutoControls
              activeIndex={activeTabIdx}
              total={FILTER_TABS.length}
              intervalSec={3.5}
              autoPlay={autoPlay}
              isRunning={isRunning}
              onPrev={() => selectFilterTab(activeTabIdx - 1, 'prev', true)}
              onNext={() => selectFilterTab(activeTabIdx + 1, 'next', true)}
              onToggleAutoPlay={toggleAutoPlay}
              prevAriaLabel="Previous repository category"
              nextAriaLabel="Next repository category"
            />
            <div role="tablist" aria-label="Filter open-source repositories by domain" className="flex flex-wrap items-center gap-2">
            {FILTER_TABS.map((tab, idx) => {
              const Icon = tab.icon;
              const isActive = filter === tab.id;
              const count = tab.id === 'All' ? repos.length : repos.filter((r) => r.category === tab.id).length;
              return (
                <motion.button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleFilterChange(tab.id, idx)}
                  className={`carbon-tile inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-xs transition ${
                    isActive
                      ? 'border-[#26d7c2] bg-[#26d7c2]/15 font-semibold text-[#26d7c2] shadow-[0_0_20px_rgba(38,215,194,0.16)]'
                      : 'border-slate-800 bg-[#05080d] text-slate-300 hover:border-slate-600 hover:text-white'
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 shrink-0 ${isActive ? 'text-[#26d7c2]' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-sm px-1.5 py-0.5 text-[10px] ${
                      isActive ? 'bg-[#26d7c2]/20 text-[#26d7c2]' : 'bg-slate-900 text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </motion.button>
              );
            })}
            </div>
          </div>
        </div>

        {/* Dynamic Category Live Motion Infographic (Swipeable + 5s Progress) */}
        <div {...touchHandlers} className="touch-pan-y">
          <AutoProgressBar
            activeKey={filter}
            isRunning={isRunning}
            durationSec={GITHUB_AUTO_MS / 1000}
            className="mt-5"
          />
          <AnimatePresence mode="wait">
            <RepoCategoryBanner key={filter} activeFilter={filter} />
          </AnimatePresence>
        </div>

        {/* Animated Repository Cards with Per-Repo Live SVG Infographic + Launch SFX & Redirect */}
        <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((repo, idx) => {
              const isLaunching = launchingRepo === repo.name;
              return (
                <motion.a
                  key={repo.name}
                  layout
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: isLaunching ? 0.97 : 1
                  }}
                  exit={{ opacity: 0, scale: 0.95, y: 8 }}
                  transition={{ duration: 0.28, delay: Math.min(idx * 0.04, 0.24) }}
                  whileTap={{ scale: 0.97 }}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleCardLaunch(repo.name, idx)}
                  className={`carbon-panel group flex flex-col justify-between p-5 ${
                    isLaunching ? 'border-[#26d7c2] shadow-[0_0_32px_rgba(38,215,194,0.28)]' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      <span>{repo.category}</span>
                      <span className="inline-flex items-center gap-1 text-slate-400 transition group-hover:text-[#26d7c2]">
                        <span className="text-[9.5px] opacity-0 transition group-hover:opacity-100">
                          {isLaunching ? 'OPENING...' : 'GITHUB'}
                        </span>
                        <ExternalLink className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>

                    <h3 className="mt-2 font-mono text-sm font-semibold text-white transition group-hover:text-[#26d7c2]">
                      {repo.name}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-slate-300">{repo.description}</p>

                    {/* Per-Repository Animated Architecture Infographic */}
                    <RepoMiniInfographic repoName={repo.name} />

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {repo.highlights.map((h) => (
                        <span
                          key={h}
                          className="border border-slate-800 bg-[#05080d] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-3 font-mono text-[11px] text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Code2 className="h-3.5 w-3.5 text-sky-400" />
                      {repo.language}
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-300">
                      <Star className="h-3.5 w-3.5 text-amber-400" />
                      {repo.stars}
                    </span>
                  </div>
                </motion.a>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-slate-800/80 bg-[#05080d] px-5 py-4 font-mono text-xs text-slate-400">
          <span>Showing {visible.length} of 22 public repositories · Enterprise repos (Mosadad / ActionAI) kept private by NDA.</span>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => missionAudio.playRepoLaunch(0)}
            className="inline-flex items-center gap-1.5 text-[#26d7c2] hover:underline"
          >
            <span>Inspect full GitHub profile (@{PROFILE.githubUsername})</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
