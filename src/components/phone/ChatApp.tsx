import type { ReactNode } from 'react';
import { MessageCircle, PencilLine } from 'lucide-react';
import type { Message } from '../../types';
export function ChatApp({
  contactName,
  messages,
  draft,
  keyboard,
  onDraft,
}: {
  contactName: string;
  messages: Message[];
  draft: string;
  keyboard: ReactNode;
  onDraft?: (value: string) => void;
}) {
  return (
    <div className="chat">
      <div className="chat-head">
        <span className="avatar">{contactName.slice(0, 1)}</span>
        <div>
          <small>Messages</small>
          <h3>{contactName}</h3>
        </div>
        <MessageCircle size={20} />
      </div>
      <div className="conversation">
        {messages.map((m, i) => (
          <p className={'bubble ' + m.from} key={i}>
            {m.text}
          </p>
        ))}
      </div>
      <div className="compose">
        <PencilLine size={15} />
        {onDraft ? (
          <textarea
            autoComplete="off"
            spellCheck={false}
            aria-label="Free keyboard draft"
            value={draft}
            onChange={(e) => onDraft(e.target.value)}
            placeholder="Write a demo message…"
          />
        ) : (
          <span>{draft || 'Scripted message preview…'}</span>
        )}
      </div>
      {keyboard}
    </div>
  );
}
