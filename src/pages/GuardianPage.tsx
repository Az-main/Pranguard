import { useState } from 'react';
import { PhoneFrame } from '../components/phone/PhoneFrame';
import { PhoneNotification } from '../components/phone/PhoneNotification';
import { Panel, Button } from '../components/Controls';
import { useApp } from '../context/AppContext';
import { avoid, guardianSteps, say } from '../data/content';
import { HELPLINES } from '../data/helplines';
export default function GuardianPage() {
  const { contacts } = useApp();
  const [selected, setSelected] = useState(contacts[0].id),
    [open, setOpen] = useState(false),
    [toast, setToast] = useState('');
  const person = contacts.find((c) => c.id === selected) ?? contacts[0];
  return (
    <div className="split">
      <PhoneFrame clock="2:46 AM" label={"Guardian's phone (" + person.name + ')'}>
        <div className="phone-content stack">
          <label>
            Preview for
            <select
              value={selected}
              onChange={(e) => {
                setSelected(Number(e.target.value));
                setOpen(false);
                setToast('');
              }}
            >
              {contacts.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          {!open ? (
            <PhoneNotification
              time="2:46 AM"
              title="Guardian Action Card"
              body="Nusrat may be going through a very hard time right now. Open the PranGuard card for what to do. Her messages are private and not included."
              onOpen={() => setOpen(true)}
            />
          ) : (
            <>
              <h2>Guardian Action Card</h2>
              <h3>What happened</h3>
              <p>
                In this scenario, Nusrat’s phone shows late-night distress language and an unusual
                typing pattern. She did not answer the three-minute check-in. Time: 2:46 AM.
              </p>
              <p className="notice">Private messages not included.</p>
              <h3>What to do now</h3>
              <ol className="numberlist">
                {guardianSteps.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
              <h3>Say</h3>
              <ul className="bullets">
                {say.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <h3>Avoid</h3>
              <ul className="bullets">
                {avoid.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              {[
                ['Call Nusrat', '01X-XXXX-XXXX'],
                ['Call helpline', HELPLINES.emotionalSupport.number],
                ['Emergency', HELPLINES.nationalEmergency.number],
              ].map(([name, number]) => (
                <Button
                  key={name}
                  onClick={() => setToast(name + ' · Prototype: no call is placed.')}
                >
                  <strong>{name}</strong>
                  <span className={number === 'VERIFY' ? 'verify' : ''}>{number}</span>
                </Button>
              ))}
              {toast && <p role="status">{toast}</p>}
              <small>General suicide-prevention guidance. Counselor review is pending.</small>
              <Button
                onClick={() => {
                  setOpen(false);
                  setToast('');
                }}
              >
                Back to SMS preview
              </Button>
            </>
          )}
        </div>
      </PhoneFrame>
      <Panel title="Why a card, not an alarm?">
        <p>
          The card gives a chosen family member or friend concrete steps for checking in. It leaves
          the student’s messages private and is addressed only to people they selected.
        </p>
      </Panel>
    </div>
  );
}
