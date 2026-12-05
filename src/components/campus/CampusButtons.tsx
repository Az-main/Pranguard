import type { ReactNode } from 'react';

/**
 * Reusable buttons for the Campus Support module.
 *
 * The handoff asks for a single deep teal for primary actions, 44px minimum
 * tap targets, and a mobile frame of roughly 390 × 844. These two components
 * encode those rules once so every screen stays consistent.
 */

/** Primary action — the single deep teal. */
export function CampusPrimaryButton({
  children,
  onClick,
  fullWidth = true,
  ariaLabel,
}: {
  children: ReactNode;
  onClick: () => void;
  fullWidth?: boolean;
  ariaLabel?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand-700 px-5 py-3 text-[15px] font-semibold leading-tight text-white shadow-pop transition-colors duration-150 hover:bg-brand-800 active:bg-brand-900 ${
        fullWidth ? 'w-full' : ''
      }`}
    >
      {children}
    </button>
  );
}

/** Secondary action — outlined, used for back and alternative paths. */
export function CampusSecondaryButton({
  children,
  onClick,
  fullWidth = true,
  ariaLabel,
}: {
  children: ReactNode;
  onClick: () => void;
  fullWidth?: boolean;
  ariaLabel?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-black/[0.10] bg-white px-5 py-3 text-[15px] font-semibold leading-tight text-ink/80 transition-colors duration-150 hover:bg-black/[0.03] active:bg-black/[0.05] ${
        fullWidth ? 'w-full' : ''
      }`}
    >
      {children}
    </button>
  );
}

/** Text-only action for low-emphasis links such as "Back". */
export function CampusTextButton({
  children,
  onClick,
  ariaLabel,
}: {
  children: ReactNode;
  onClick: () => void;
  ariaLabel?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-1 text-[14.5px] font-semibold text-brand-700 transition-colors hover:text-brand-800"
    >
      {children}
    </button>
  );
}
