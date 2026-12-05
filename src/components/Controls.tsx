import { useEffect, useRef, type ReactNode, type ButtonHTMLAttributes } from 'react';
import { X } from 'lucide-react';
import { HELPLINES } from '../data/helplines';
export function Button({ className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={'btn focus-ring ' + className} {...props} />;
}
export function Sheet({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => {
      dialog?.close();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="sheet-heading">
        <h2>{title}</h2>
        <Button aria-label="Close" onClick={onClose}>
          <X size={17} />
        </Button>
      </div>
      <div className="stack">{children}</div>
    </dialog>
  );
}
export function Helplines() {
  return (
    <div className="stack">
      <p>Demo directory · entries marked VERIFY await team verification.</p>
      {Object.values(HELPLINES).map((h) => (
        <section className="inset" key={h.name}>
          <h3>{h.name}</h3>
          <span className={h.number === 'VERIFY' ? 'verify' : ''}>{h.number}</span>
          <small>Hours · {h.hours}</small>
        </section>
      ))}
    </div>
  );
}
export function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
