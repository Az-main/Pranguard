import { ShieldCheck, ChevronRight } from 'lucide-react';
export function PhoneNotification({
  title,
  body,
  time,
  onOpen,
}: {
  title: string;
  body: string;
  time: string;
  onOpen: () => void;
}) {
  return (
    <button type="button" className="notification focus-ring" onClick={onOpen}>
      <small>
        <ShieldCheck size={16} /> PranGuard <time>{time}</time>
      </small>
      <strong>{title}</strong>
      <span>{body}</span>
      <span className="open-detail">
        Open <ChevronRight size={15} />
      </span>
    </button>
  );
}
