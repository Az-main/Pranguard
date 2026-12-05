import { useState } from 'react';
import { PhoneFrame } from '../components/phone/PhoneFrame';
import { PhoneNotification } from '../components/phone/PhoneNotification';
import { Button, Sheet, Helplines } from '../components/Controls';
import { BreathingExercise } from '../components/BreathingExercise';
import { FriendDraft } from '../components/FriendDraft';
import { useApp } from '../context/AppContext';
type View = 'self' | 'breath' | 'journal' | 'helplines' | 'friend' | null;
export default function AlertsPage() {
  const { alertTier } = useApp();
  const [view, setView] = useState<View>(null);
  const [note, setNote] = useState('');
  function close() {
    setView(null);
    setNote('');
  }
  return (
    <>
      <div className="two-phones" style={{ order: 0 }}>
        {([1, 2] as const).map((tier) => (
          <section key={tier} style={{ order: tier === alertTier ? 0 : 1 }}>
            <h2>
              Tier {tier} · {tier === 1 ? 'Self-care prompt' : 'Peer check-in'}
            </h2>
            <PhoneFrame clock={tier === 1 ? '11:40 PM' : '1:10 AM'}>
              <div className="lockscreen">
                <p className="locktime">{tier === 1 ? '11:40' : '1:10'}</p>
                <PhoneNotification
                  time="now"
                  title={
                    tier === 1
                      ? 'A gentle check-in from PranGuard'
                      : "You don't have to carry this alone"
                  }
                  body={
                    tier === 1
                      ? 'Things have felt heavy lately. Want to take two minutes for yourself?'
                      : 'Want to send a short message to someone you trust?'
                  }
                  onOpen={() => setView(tier === 1 ? 'self' : 'friend')}
                />
              </div>
            </PhoneFrame>
            <p className="caption">
              {tier === 1
                ? 'Nobody else is told at Tier 1.'
                : 'You choose whether to send it. PranGuard does not send anything at Tier 2.'}
            </p>
          </section>
        ))}
      </div>
      {view === 'self' && (
        <Sheet title="Take a moment" onClose={close}>
          <Button onClick={() => setView('breath')}>2-minute breathing</Button>
          <Button onClick={() => setView('journal')}>Write it out</Button>
          <Button onClick={() => setView('helplines')}>Talk to a helpline</Button>
        </Sheet>
      )}
      {view === 'breath' && <BreathingExercise open onClose={close} title="2-minute breathing" />}
      {view === 'journal' && (
        <Sheet title="Write it out" onClose={close}>
          <label>
            What would make today a little easier?
            <textarea
              autoComplete="off"
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </label>
          <small>Not saved, not analysed.</small>
        </Sheet>
      )}
      {view === 'helplines' && (
        <Sheet title="Helplines" onClose={close}>
          <Helplines />
        </Sheet>
      )}
      {view === 'friend' && (
        <Sheet title="Peer check-in" onClose={close}>
          <FriendDraft />
        </Sheet>
      )}
    </>
  );
}
