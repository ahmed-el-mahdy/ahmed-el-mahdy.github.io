import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

interface CarouselAutoControlsProps {
  activeIndex: number;
  total: number;
  intervalSec: number;
  autoPlay: boolean;
  isRunning?: boolean;
  onPrev: () => void;
  onNext: () => void;
  onToggleAutoPlay: () => void;
  prevAriaLabel: string;
  nextAriaLabel: string;
}

/**
 * Shared Prev / Counter / Next / Play-Pause toolbar used by auto-advancing showcase sections.
 */
export function CarouselAutoControls({
  activeIndex,
  total,
  intervalSec,
  autoPlay,
  isRunning,
  onPrev,
  onNext,
  onToggleAutoPlay,
  prevAriaLabel,
  nextAriaLabel
}: CarouselAutoControlsProps) {
  const pad = (n: number) => String(n).padStart(2, '0');
  const activeDot = isRunning ?? autoPlay;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={onPrev}
        aria-label={prevAriaLabel}
        className="carbon-tile inline-flex h-8 w-8 items-center justify-center border border-slate-700 bg-[#05080d] text-slate-200 transition hover:border-[#26d7c2] hover:text-[#26d7c2]"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      <span className="min-w-[52px] text-center font-mono text-xs tabular-nums text-slate-300">
        {pad(activeIndex + 1)} / {pad(total)}
      </span>

      <button
        type="button"
        onClick={onNext}
        aria-label={nextAriaLabel}
        className="carbon-tile inline-flex h-8 w-8 items-center justify-center border border-slate-700 bg-[#05080d] text-slate-200 transition hover:border-[#26d7c2] hover:text-[#26d7c2]"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      <button
        type="button"
        onClick={onToggleAutoPlay}
        aria-label={autoPlay ? `Pause ${intervalSec}-second auto-slide` : `Resume ${intervalSec}-second auto-slide`}
        aria-pressed={autoPlay}
        className={`carbon-tile inline-flex h-8 items-center gap-1.5 border px-2.5 font-mono text-[10.5px] font-semibold tracking-wider transition ${
          autoPlay
            ? 'border-[#26d7c2]/55 bg-[#26d7c2]/12 text-[#26d7c2] hover:bg-[#26d7c2]/20'
            : 'border-slate-700 bg-[#05080d] text-slate-400 hover:border-slate-500 hover:text-slate-200'
        }`}
      >
        {autoPlay ? <Pause className="h-3 w-3 shrink-0" /> : <Play className="h-3 w-3 shrink-0" />}
        <span>{autoPlay ? `AUTO ${intervalSec}S` : 'PAUSED'}</span>
        {activeDot && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />}
      </button>
    </div>
  );
}

interface AutoProgressBarProps {
  activeKey: string | number;
  isRunning: boolean;
  durationSec: number;
  accentColor?: string;
  className?: string;
}

/**
 * Sleek 2px timer bar synced to the active auto-advance window.
 */
export function AutoProgressBar({
  activeKey,
  isRunning,
  durationSec,
  accentColor = '#26d7c2',
  className = ''
}: AutoProgressBarProps) {
  return (
    <div className={`h-[2px] w-full overflow-hidden bg-slate-800/80 ${className}`} aria-hidden="true">
      {isRunning ? (
        <motion.div
          key={`${activeKey}-running`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: durationSec, ease: 'linear' }}
          className="h-full w-full origin-left"
          style={{ backgroundColor: accentColor }}
        />
      ) : (
        <div
          className="h-full w-1/4 opacity-40"
          style={{ backgroundColor: accentColor }}
        />
      )}
    </div>
  );
}
