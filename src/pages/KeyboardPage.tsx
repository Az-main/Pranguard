import { useState } from 'react';
import { PhoneFrame } from '../components/phone/PhoneFrame';
import { ChatApp } from '../components/phone/ChatApp';
import { PranGuardKeyboard } from '../components/phone/PranGuardKeyboard';
import { Panel } from '../components/Controls';
export default function KeyboardPage() {
  const [draft, setDraft] = useState('');
  function typeKey(key: string) {
    setDraft((previous) => {
      if (key === 'Backspace') return Array.from(previous).slice(0, -1).join('');
      return previous + (key === 'Enter' ? '\n' : key);
    });
  }
  return (
    <div className="split">
      <PhoneFrame clock="9:15 PM">
        <ChatApp
          contactName="Rafi"
          messages={[]}
          draft={draft}
          onDraft={setDraft}
          keyboard={<PranGuardKeyboard mode="free" onKey={typeKey} />}
        />
      </PhoneFrame>
      <div className="stack">
        <Panel title="Try the keyboard">
          <p>
            Use the globe key for English, Banglish or বাংলা. This practice draft stays in this
            screen until you leave.
          </p>
        </Panel>
        <Panel title="The proposed keyboard">
          <p>
            With consent, the Android keyboard would process text and typing rhythm on the phone,
            including pauses, deletions and time of night.
          </p>
          <p>
            A small shield marks the keyboard. Private text would be discarded after processing and
            excluded from uploads and guardian cards.
          </p>
        </Panel>
        <div className="stack">
          {[
            ['setup', 'Setup & Consent'],
            ['demo', 'Live Demo'],
            ['privacy', 'Privacy & Consent'],
          ].map(([id, title]) => (
            <a className="tilelink focus-ring" key={id} href={'#/' + id}>
              {title} →
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
