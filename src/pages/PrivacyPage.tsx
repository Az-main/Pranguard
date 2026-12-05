import { useState } from 'react';
import { Panel } from '../components/Controls';
import { useApp } from '../context/AppContext';
export default function PrivacyPage() {
  const { paused, setPaused } = useApp();
  const [late, setLate] = useState(true),
    [alerts, setAlerts] = useState(true);
  return (
    <div className="stack">
      <Panel title="Privacy in the proposed keyboard">
        <div className="tiles">
          {[
            [
              'Zero-cloud text processing',
              'Typed text, notes and chat logs would stay on-device. The design calls for deleting temporary text immediately after local scoring.',
            ],
            [
              'Opt-in',
              'The student enables the keyboard in Setup, chooses contacts and can pause at any time.',
            ],
            [
              'Contact privacy',
              'At Tier 3 the chosen contacts receive guidance in the Guardian Action Card. Private messages are excluded.',
            ],
            [
              'False-alarm protection',
              'The design considers sarcasm, multiple messages over time and typing rhythm. A three-minute Safe-Check offers a chance to cancel.',
            ],
          ].map(([title, body]) => (
            <article className="inset" key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </Panel>
      <Panel title="Preview consent settings">
        {[
          { label: 'Pause PranGuard', value: paused, set: setPaused },
          { label: 'Late-night signals', value: late, set: setLate },
          { label: 'Allow Tier 3 contact alerts', value: alerts, set: setAlerts },
        ].map(({ label, value, set }) => (
          <label className="setting" key={label}>
            <input type="checkbox" checked={value} onChange={(e) => set(e.target.checked)} />
            {label}
            <b>{value ? 'On' : 'Off'}</b>
          </label>
        ))}
        <p>These switches illustrate settings. The scripted scenarios always play as authored.</p>
      </Panel>
      <p className="notice">
        This Round 1 prototype stores nothing and sends nothing. Everything you see is scripted.
      </p>
    </div>
  );
}
