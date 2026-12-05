import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';

import { Modal } from './ui/Modal';

/** Breathing phases for a 4-4-4 box-breathing style cycle. */
const PHASES = [
  { label: 'Breathe in', labelBn: 'শ্বাস নিন', seconds: 4, key: 'in' as const },
  { label: 'Hold', labelBn: 'ধরে রাখুন', seconds: 4, key: 'hold' as const },
  { label: 'Breathe out', labelBn: 'শ্বাস ছাড়ুন', seconds: 4, key: 'out' as const },
];

/**
 * Guided breathing exercise with start, pause and reset.
 *
 * The Tier 1 sheet mounts a fresh two-minute session each time it opens.
 */
export function BreathingExercise({
  open,
  onClose,
  title = 'Guided breathing',
  showLanguageToggle = true,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  showLanguageToggle?: boolean;
}) {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [bangla, setBangla] = useState(false);
  const phaseIndex = Math.floor(elapsed / 4) % PHASES.length;
  const phase = PHASES[phaseIndex];
  const secondsLeft = phase.seconds - (elapsed % 4);
  const cycles = Math.floor(elapsed / 12);
  const complete = elapsed >= 120;

  useEffect(() => {
    if (!open || !running || complete) return;
    const timer = window.setInterval(() => setElapsed((value) => Math.min(120, value + 1)), 1000);
    return () => window.clearInterval(timer);
  }, [open, running, complete]);

  const handleReset = () => {
    setRunning(false);
    setElapsed(0);
  };

  const phaseScale =
    phase.key === 'in' ? 'scale-110' : phase.key === 'out' ? 'scale-90' : 'scale-100';

  const isFresh = cycles === 0 && secondsLeft === PHASES[0].seconds && phaseIndex === 0;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      description={`4-4-4 cycle · ${cycles} cycle${cycles === 1 ? '' : 's'} completed`}
      labelId="breathing-title"
    >
      <div className="relative mx-auto grid h-[188px] w-[188px] place-items-center">
        <span className="absolute inset-0 rounded-full bg-brand-200/50 animate-pulse-ring" />
        <span
          className={`absolute inset-0 rounded-full bg-brand-200/70 transition-transform duration-[4000ms] ease-in-out ${phaseScale}`}
        />
        <span className="absolute inset-6 rounded-full bg-white/80 backdrop-blur-sm" />
        <div className="relative text-center">
          <p className="text-[14px] font-semibold text-brand-800">
            {bangla ? phase.labelBn : phase.label}
          </p>
          <p className="tabular mt-1 text-[38px] font-bold leading-none tracking-[-0.04em] text-ink">
            {secondsLeft}
          </p>
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          disabled={complete}
          onClick={() => setRunning((r) => !r)}
          className="focus-ring inline-flex h-11 items-center gap-2 rounded-xl bg-brand-700 px-6 text-[13.5px] font-semibold text-white shadow-pop transition-colors hover:bg-brand-800"
        >
          {running ? (
            <Pause className="h-[16px] w-[16px]" strokeWidth={2} aria-hidden="true" />
          ) : (
            <Play className="h-[16px] w-[16px]" strokeWidth={2} aria-hidden="true" />
          )}
          {complete ? 'Two minutes complete' : running ? 'Pause' : isFresh ? 'Start' : 'Resume'}
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="focus-ring inline-flex h-11 items-center gap-2 rounded-xl border border-black/[0.09] bg-white px-4 text-[13.5px] font-semibold text-ink/75 transition-colors hover:bg-black/[0.03]"
        >
          <RotateCcw className="h-[15px] w-[15px]" strokeWidth={2} aria-hidden="true" />
          Reset
        </button>

        {showLanguageToggle ? (
          <button
            type="button"
            onClick={() => setBangla((b) => !b)}
            className="focus-ring inline-flex h-11 items-center rounded-xl border border-black/[0.09] bg-white px-4 text-[13.5px] font-semibold text-ink/75 transition-colors hover:bg-black/[0.03]"
          >
            {bangla ? 'English' : 'বাংলা'}
          </button>
        ) : null}
      </div>

      <p className="mt-5 text-center text-[11.5px] leading-relaxed text-muted">
        Stop at any time. This exercise is a general wellbeing technique, not a treatment or a
        substitute for professional care.
      </p>
    </Modal>
  );
}
