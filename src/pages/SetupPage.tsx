import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { consent } from '../data/content';
import { PhoneFrame } from '../components/phone/PhoneFrame';
import { Button, Panel, Sheet } from '../components/Controls';
const titles = [
  'Welcome',
  'Your consent',
  'Emergency contacts',
  'Enable the keyboard',
  'Setup complete',
];
export default function SetupPage() {
  const s = useApp(),
    step = s.setupStep;
  const [dialog, setDialog] = useState(false);
  const [draftContacts, setDraftContacts] = useState(s.contacts);
  const valid =
    draftContacts.length > 0 &&
    draftContacts.every((c) => c.name.trim() && c.relation.trim() && c.phone === '01X-XXXX-XXXX');
  const allowed = [true, s.agreed.every(Boolean), valid, s.enabled && s.switched, true][step];
  return (
    <div className="split">
      <PhoneFrame clock="9:15 PM">
        <div className="phone-content stack">
          <small>Setup · Step {step + 1} of 5</small>
          <progress value={step + 1} max={5} />
          <ShieldCheck size={36} />
          <h2>{titles[step]}</h2>
          {step === 0 && (
            <p>
              PranGuard keeps watch quietly, on your phone only. Explore the proposed Android setup
              with fictional details.
            </p>
          )}
          {step === 1 && (
            <>
              <p>
                The proposed keyboard reads what you type and how you type it, processes it on this
                phone and never uploads the text. You can pause it at any time.
              </p>
              {consent.map((text, i) => (
                <label className="check" key={text}>
                  <input
                    type="checkbox"
                    checked={s.agreed[i]}
                    onChange={(e) =>
                      s.setAgreed(s.agreed.map((v, j) => (j === i ? e.target.checked : v)))
                    }
                  />
                  {text}
                </label>
              ))}
            </>
          )}
          {step === 2 && (
            <>
              <p>
                Use fictional contacts. They are contacted only at Tier 3 after an unanswered
                3-minute Safe-Check. They never see your messages.
              </p>
              {draftContacts.map((c) => (
                <fieldset key={c.id} className="contact">
                  <legend>Demo contact</legend>
                  {(['name', 'relation', 'phone'] as const).map((field) => (
                    <label key={field}>
                      {field}
                      <input
                        value={c[field]}
                        autoComplete="off"
                        onChange={(e) =>
                          setDraftContacts(
                            draftContacts.map((x) =>
                              x.id === c.id ? { ...x, [field]: e.target.value } : x,
                            ),
                          )
                        }
                      />
                    </label>
                  ))}
                  <Button
                    disabled={draftContacts.length === 1}
                    onClick={() => setDraftContacts(draftContacts.filter((x) => x.id !== c.id))}
                  >
                    Remove
                  </Button>
                </fieldset>
              ))}
              <small>Use the masked phone value 01X-XXXX-XXXX for every fictional contact.</small>
              <Button
                disabled={draftContacts.length >= 3}
                onClick={() =>
                  setDraftContacts([
                    ...draftContacts,
                    {
                      id: Math.max(...draftContacts.map((c) => c.id)) + 1,
                      name: '',
                      relation: '',
                      phone: '01X-XXXX-XXXX',
                    },
                  ])
                }
              >
                Add contact
              </Button>
            </>
          )}
          {step === 3 && (
            <>
              <small>Mock Android settings</small>
              <p>Settings › System › Keyboard › On-screen keyboards</p>
              <label className="check">
                <input
                  type="checkbox"
                  checked={s.enabled}
                  onChange={() => {
                    if (s.enabled) {
                      s.setEnabled(false);
                      s.setSwitched(false);
                    } else setDialog(true);
                  }}
                />
                PranGuard Keyboard
              </label>
              <Button disabled={!s.enabled || s.switched} onClick={() => s.setSwitched(true)}>
                {s.switched ? 'PranGuard keyboard selected' : 'Switch to PranGuard keyboard'}
              </Button>
            </>
          )}
          {step === 4 && (
            <>
              <p>Keyboard on · {s.contacts.map((c) => c.name).join(', ')}</p>
              <label className="check">
                <input
                  type="checkbox"
                  checked={s.paused}
                  onChange={(e) => s.setPaused(e.target.checked)}
                />
                Pause PranGuard
              </label>
              <small>{s.paused ? 'Paused in this mock setup' : 'Enabled in this mock setup'}</small>
              <a href="#/keyboard">Try the keyboard →</a>
              <a href="#/demo">Watch the live demo →</a>
            </>
          )}
          <div className="actions">
            {step > 0 && <Button onClick={() => s.setSetupStep(step - 1)}>Back</Button>}
            {step < 4 && (
              <Button
                className="primary"
                disabled={!allowed}
                onClick={() => {
                  if (step === 2)
                    s.setContacts(
                      draftContacts.map((c) => ({
                        ...c,
                        name: c.name.trim(),
                        relation: c.relation.trim(),
                      })),
                    );
                  s.setSetupStep(step + 1);
                }}
              >
                {step === 0 ? 'Get started' : 'Next'}
              </Button>
            )}
          </div>
        </div>
      </PhoneFrame>
      <Panel title="What consent covers">
        <p>
          The student decides whether to enable the proposed keyboard and who can receive a Tier 3
          support card. Go through setup to change the fictional names shown in the alert previews.
        </p>
      </Panel>
      {dialog && (
        <Sheet title="Use this input method?" onClose={() => setDialog(false)}>
          <p>
            This input method may be able to collect all the text you type. This is why everything
            stays on your phone.
          </p>
          <div className="actions">
            <Button onClick={() => setDialog(false)}>Cancel</Button>
            <Button
              className="primary"
              onClick={() => {
                s.setEnabled(true);
                setDialog(false);
              }}
            >
              OK
            </Button>
          </div>
        </Sheet>
      )}
    </div>
  );
}
