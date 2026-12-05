import { useState } from 'react';
import { Smartphone, LockKeyhole, Server, ArrowDown, MessageSquareOff } from 'lucide-react';
import { Button, Panel } from '../components/Controls';
import { federatedSteps } from '../data/content';
import { useApp } from '../context/AppContext';
export default function FederatedPage() {
  const [step, setStep] = useState(0);
  const { feedback } = useApp();
  return (
    <div className="learning">
      <Panel title={federatedSteps[step][0]}>
        <small>Step {step + 1} of 5</small>
        <div className="diagram" key={step}>
          <div className="nodes">
            {['A', 'B', 'C'].map((letter) => (
              <div
                key={letter}
                className={'node ' + (step === 1 && letter === 'A' ? 'selected' : '')}
              >
                <Smartphone size={34} />
                <b>Phone {letter}</b>
                <span>{step === 4 ? 'v1.1' : 'v1.0'}</span>
              </div>
            ))}
          </div>
          {step >= 2 && (
            <>
              <ArrowDown style={{ transform: step === 4 ? 'rotate(180deg)' : undefined }} />
              <div className="wire">
                <LockKeyhole /> {step === 4 ? 'Updated model' : 'Encrypted Δw'}{' '}
                <MessageSquareOff size={18} /> No text uploaded
              </div>
              <div className="node">
                <Server /> Federated averaging
              </div>
            </>
          )}
        </div>
        <p>{federatedSteps[step][1]}</p>
        {step === 1 && feedback && <p className="notice">Your demo feedback · {feedback}</p>}
        <div className="actions">
          <Button disabled={step === 0} onClick={() => setStep(step - 1)}>
            Back
          </Button>
          <Button className="primary" onClick={() => setStep(step === 4 ? 0 : step + 1)}>
            {step === 4 ? 'Restart' : 'Next'}
          </Button>
        </div>
        <small>Concept for the build window, shown here as an illustration.</small>
      </Panel>
    </div>
  );
}
