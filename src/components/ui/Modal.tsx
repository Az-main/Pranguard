import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';

/**
 * Accessible modal shell — used by the breathing exercise, the notification
 * centre, the profile panel and the mood check-in editor.
 */
export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  maxWidth = 'max-w-[460px]',
  labelId,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  maxWidth?: string;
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

  // Prevent the page behind the modal from scrolling.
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-sm">
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        onClick={onClose}
        aria-label="Close dialog"
        tabIndex={-1}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelId ?? 'modal-title'}
        className={`relative w-full ${maxWidth} max-h-[90vh] animate-fade-up overflow-y-auto rounded-card border border-black/[0.06] bg-white p-6 shadow-pop scroll-thin`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3
              id={labelId ?? 'modal-title'}
              className="text-[16px] font-bold tracking-[-0.01em] text-ink"
            >
              {title}
            </h3>
            {description ? (
              <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{description}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="focus-ring -mr-1 -mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-lg text-muted hover:bg-black/[0.05]"
            aria-label="Close dialog"
          >
            <X className="h-[17px] w-[17px]" />
          </button>
        </div>

        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}
