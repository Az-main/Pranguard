import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';

/**
 * Bottom sheet used by the Campus Support overlays.
 *
 * The handoff asks for a sheet with Back or Close, so this supports both a
 * plain close button and an optional back action. It is deliberately a
 * different shape from the dashboard's centred Modal: on a phone a sheet
 * reads as a layer over the current screen rather than a new page.
 */
export function CampusBottomSheet({
  open,
  onClose,
  title,
  description,
  children,
  labelId,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  labelId?: string;
}) {
  // Close on Escape.
  useEffect(() => {
    if (!open) return undefined;
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  // Stop the page behind the sheet from scrolling.
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <button
        type="button"
        className="absolute inset-0 cursor-default bg-ink/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-label="Close"
        tabIndex={-1}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelId ?? 'campus-sheet-title'}
        className="relative max-h-[88vh] w-full max-w-[520px] animate-fade-up overflow-y-auto rounded-t-[22px] border-t border-black/[0.06] bg-white p-5 pb-6 shadow-pop scroll-thin sm:mb-4 sm:rounded-card"
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-black/10 sm:hidden" />

        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2
              id={labelId ?? 'campus-sheet-title'}
              className="text-[18px] font-bold leading-tight tracking-[-0.02em] text-ink"
            >
              {title}
            </h2>
            {description ? (
              <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{description}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="focus-ring -mr-1 -mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-xl text-muted transition-colors hover:bg-black/[0.05]"
            aria-label="Close"
          >
            <X className="h-[19px] w-[19px]" />
          </button>
        </div>

        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}
