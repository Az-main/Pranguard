import { Panel } from '../components/Controls';
import { targets } from '../data/content';
export default function EvaluationPage() {
  return (
    <div className="stack">
      <Panel title="Planned model">
        <p>
          Quantised DistilBERT / BanglaBERT in TensorFlow Lite, for Bangla, Banglish and English.
          Proposed classes are Safe/Sarcasm, Mild Distress and High-Risk.
        </p>
        <div className="tiles">
          <div className="inset">
            <small>Target · model size</small>
            <h3>&lt; 60 MB</h3>
          </div>
          <div className="inset">
            <small>Target · per sentence</small>
            <h3>&lt; 50 ms</h3>
          </div>
        </div>
      </Panel>
      <Panel title="Evaluation targets">
        <div className="evaltable">
          {targets.map(([metric, value]) => (
            <div key={metric}>
              <strong>{metric}</strong>
              <b>Target {value}</b>
              <small>Not measured yet: results after 17 Dec</small>
            </div>
          ))}
        </div>
        <p>
          Report held-out text classification results by language. The high-risk label refers to an
          annotated example. Clinical predictive validity would require separate evidence.
        </p>
      </Panel>
      <Panel title="Planned data">
        <ul className="bullets">
          <li>
            English · public Reddit SuicideWatch/depression data, about 230k posts per the proposal.
          </li>
          <li>Bangla · public Bengali suicidal-text corpus, licence to be checked.</li>
          <li>Banglish · team-written and collected examples.</li>
          <li>Everyday conversation, jokes and lyrics for false-alarm testing.</li>
        </ul>
      </Panel>
      <Panel title="Planned typing features">
        <p>
          Backspace-to-character ratio, inter-key pauses, 2–4 AM typing spikes and a seven-day
          sentiment trend.
        </p>
      </Panel>
    </div>
  );
}
