import { useEffect, useState } from 'react';
import { Fingerprint, ShieldCheck, RotateCcw } from 'lucide-react';
import { PhoneFrame } from '../components/phone/PhoneFrame';
import { Button, Sheet, Helplines, Panel } from '../components/Controls';
import { FriendDraft } from '../components/FriendDraft';
import { useApp } from '../context/AppContext';
import { reasons } from '../data/content';
function SafeCheck() {
  const { contacts, setFeedback } = useApp();
  const [remaining, setRemaining] = useState(180),
    [fast, setFast] = useState(false);
  const [cancelled, setCancelled] = useState(false),
    [reason, setReason] = useState('');
  const [dialog, setDialog] = useState<'pin' | 'help' | 'friend' | null>(null),
    [pin, setPin] = useState(''),
    [error, setError] = useState('');
  const expired = remaining === 0 && !cancelled;
  useEffect(() => {
    if (cancelled || expired) return;
    let last = performance.now();
    const timer = setInterval(() => {
      const now = performance.now(),
        delta = (now - last) / 1000;
      last = now;
      setRemaining((v) => Math.max(0, v - delta * (fast ? 18 : 1)));
    }, 100);
    return () => clearInterval(timer);
  }, [fast, cancelled, expired]);
  useEffect(() => {
    if (expired) setDialog(null);
  }, [expired]);
  const seconds = Math.ceil(remaining);
  function confirm() {
    setCancelled(true);
    setDialog(null);
  }
  function digit(n: string) {
    const next = pin + n;
    setError('');
    if (next === '1234') {
      confirm();
      return;
    }
    if (next.length === 4) {
      setPin('');
      setError('Try the demo PIN 1234.');
      return;
    }
    setPin(next);
  }
  return (
    <>
      <div className="split">
        <PhoneFrame clock="2:43 AM">
          <div className="phone-content stack safe">
            <ShieldCheck size={36} />
            {cancelled ? (
              <>
                <h2>Alert cancelled</h2>
                {!reason ? (
                  <>
                    <p>Was this a false alarm?</p>
                    {reasons.map((r) => (
                      <Button
                        key={r}
                        onClick={() => {
                          setReason(r);
                          setFeedback(r);
                        }}
                      >
                        {r}
                      </Button>
                    ))}
                  </>
                ) : (
                  <>
                    <p>
                      Thanks. In the proposed design your phone learns from this privately, and your
                      text never leaves it.
                    </p>
                    <a href="#/federated">See the learning illustration →</a>
                    {reason === reasons[3] && (
                      <>
                        <Button onClick={() => setDialog('help')}>Talk to a helpline</Button>
                        <Button onClick={() => setDialog('friend')}>Tier 2 peer check-in</Button>
                      </>
                    )}
                  </>
                )}
              </>
            ) : expired ? (
              <>
                <h2>Support card sent to {contacts.map((c) => c.name).join(' and ')}</h2>
                <p>They received guidance, not your messages.</p>
                <span className="verify">Prototype: no SMS is actually sent.</span>
                <a className="btn primary focus-ring" href="#/guardian-card">
                  See what they received
                </a>
              </>
            ) : (
              <>
                <h2>
                  Are you okay?<small lang="bn">তুমি কি ঠিক আছো?</small>
                </h2>
                <p>
                  PranGuard noticed signs that tonight may be very hard. If you're safe, let us
                  know. If we don't hear from you in 3 minutes, we'll send a support card to the
                  people you chose.
                </p>
                <div className="clockface" role="timer">
                  {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
                </div>
                <label className="check">
                  <input
                    type="checkbox"
                    checked={fast}
                    onChange={(e) => setFast(e.target.checked)}
                  />
                  Demo: fast-forward
                </label>
                <Button
                  className="primary"
                  onClick={() => {
                    setPin('');
                    setError('');
                    setDialog('pin');
                  }}
                >
                  I'm safe
                </Button>
                <Button onClick={() => setDialog('help')}>Talk to someone now</Button>
                <Button onClick={() => setDialog('friend')}>Message a friend</Button>
              </>
            )}
          </div>
        </PhoneFrame>
        <Panel title="Three minutes to check in">
          <p>
            This scripted Tier 3 preview uses Nusrat and her chosen fictional contacts. Fast-forward
            plays a full countdown in ten seconds. In a real situation, a missed check-in alone
            cannot establish someone’s safety.
          </p>
        </Panel>
      </div>
      {dialog === 'pin' && (
        <Sheet title="Confirm you’re safe" onClose={() => setDialog(null)}>
          <p>Demo PIN: 1234</p>
          <output aria-label="PIN entered">{'●'.repeat(pin.length) || '—'}</output>
          <div className="pinpad">
            {'1234567890'.split('').map((n) => (
              <Button key={n} onClick={() => digit(n)}>
                {n}
              </Button>
            ))}
            <Button onClick={() => setPin(pin.slice(0, -1))}>⌫</Button>
            <Button aria-label="Use demo fingerprint" onClick={confirm}>
              <Fingerprint />
            </Button>
          </div>
          {error && <small role="status">{error}</small>}
        </Sheet>
      )}
      {dialog === 'help' && (
        <Sheet title="Helplines" onClose={() => setDialog(null)}>
          <Helplines />
        </Sheet>
      )}
      {dialog === 'friend' && (
        <Sheet title="Peer check-in" onClose={() => setDialog(null)}>
          <FriendDraft />
        </Sheet>
      )}
    </>
  );
}
export default function SafeCheckPage() {
  const [run, setRun] = useState(0);
  return (
    <>
      <div className="actions restart">
        <Button onClick={() => setRun(run + 1)}>
          <RotateCcw size={16} />
          Restart Safe-Check
        </Button>
      </div>
      <SafeCheck key={run} />
    </>
  );
}
