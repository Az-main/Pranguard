import { Panel } from '../components/Controls';
import { SupportPathway } from '../components/SupportPathway';
export default function OverviewPage() {
  return (
    <div className="stack">
      <section className="hero">
        <small>Medical & Healthcare</small>
        <h2>An on-device early-warning keyboard for suicide risk.</h2>
        <p>
          PranGuard is an opt-in concept for Bangla, Banglish and English. Personal text stays on
          the phone.
        </p>
        <div className="actions">
          <a className="btn focus-ring" href="#/demo">
            Watch live demo →
          </a>
          <a className="btn focus-ring" href="#/keyboard">
            See the keyboard →
          </a>
        </div>
      </section>
      <Panel title="The problem">
        <div className="tiles">
          {[
            ['Late recognition', 'Friends and family may miss a difficult period.'],
            [
              'Privacy concerns',
              'Students may hesitate to share private writing with a cloud service.',
            ],
            [
              'False alarms',
              'An exam joke can sound serious when a keyword filter misses the context.',
            ],
          ].map(([h, t]) => (
            <article className="inset" key={h}>
              <h3>{h}</h3>
              <p>{t}</p>
            </article>
          ))}
        </div>
      </Panel>
      <Panel title="How the proposed keyboard works">
        <ol className="numberlist">
          <li>Edge AI inference engine processes text locally.</li>
          <li>A bilingual context classifier models Bangla, Banglish and English examples.</li>
          <li>A typing-rhythm tracker adds pauses, deletions and time-of-night context.</li>
          <li>A tiered alert engine selects a prompt or Guardian Action Card.</li>
        </ol>
      </Panel>
      <SupportPathway />
      <Panel title="Design features">
        <div className="tiles">
          {[
            ['Keystroke dynamics', 'demo'],
            ['Guardian Action Cards', 'guardian-card'],
            ['Safe-Check buffer', 'safe-check'],
            ['Federated learning', 'federated'],
          ].map(([label, id]) => (
            <a className="tilelink focus-ring" key={id} href={'#/' + id}>
              {label} →
            </a>
          ))}
        </div>
      </Panel>
      <p className="notice">UN SDG 3 · Target 3.4: promote mental health and well-being.</p>
    </div>
  );
}
