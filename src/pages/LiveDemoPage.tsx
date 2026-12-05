import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw, Activity, ArrowRight, Clock3 } from 'lucide-react';
import { DEMO_SCENARIOS, type DemoScenario, type RiskClass } from '../data/demoScenarios';
import { tiers } from '../data/content';
import type { Message } from '../types';
import { PhoneFrame } from '../components/phone/PhoneFrame';
import { PranGuardKeyboard } from '../components/phone/PranGuardKeyboard';
import { ChatApp } from '../components/phone/ChatApp';
import { Button, Panel } from '../components/Controls';
import { SignalTrendChart } from '../components/SignalTrendChart';
import { useApp } from '../context/AppContext';

type Snapshot = { at: number; draft: string; messages: Message[]; key: string };
function timeline(scenario: DemoScenario) {
  let at = 0,
    draft = '';
  let messages: Message[] = [];
  const frames: Snapshot[] = [];
  function record(key = '') {
    frames.push({ at, draft, messages, key });
  }
  record();
  for (const step of scenario.steps) {
    if (step.kind === 'pause') {
      record();
      at += step.ms;
      continue;
    }
    if (step.kind === 'type') {
      for (const char of step.text) {
        at += 1000 / (step.cps ?? 8);
        draft += char;
        record(char);
      }
    } else if (step.kind === 'backspace') {
      for (let i = 0; i < step.count; i++) {
        at += 1000 / (step.cps ?? 8);
        draft = Array.from(draft).slice(0, -1).join('');
        record('Backspace');
      }
    } else if (step.kind === 'incoming') {
      messages = [...messages, { from: 'them', text: step.text }];
      record();
    } else {
      messages = [...messages, { from: 'me', text: draft }];
      draft = '';
      record('Enter');
    }
  }
  return {
    frames,
    end: Math.max(at, scenario.keyframes[scenario.keyframes.length - 1].atMs) + 300,
  };
}
const classLabels: Record<RiskClass, string> = {
  safe: 'Safe / Sarcasm',
  mild: 'Mild Distress',
  high: 'High-Risk',
};
function logTime(clock: string, elapsed: number) {
  const [h, m] = clock.split(' ')[0].split(':').map(Number);
  const start =
    ((h % 12) + (clock.endsWith('PM') ? 12 : 0)) * 3600 + m * 60 + Math.floor(elapsed / 1000);
  return [Math.floor(start / 3600) % 24, Math.floor(start / 60) % 60, start % 60]
    .map((n) => String(n).padStart(2, '0'))
    .join(':');
}
function Player({ scenario }: { scenario: DemoScenario }) {
  const { setAlertTier } = useApp();
  const [elapsed, setElapsed] = useState(0),
    [running, setRunning] = useState(false),
    [rate, setRate] = useState(1);
  const { frames, end } = useMemo(() => timeline(scenario), [scenario]);
  const finished = elapsed >= end;
  useEffect(() => {
    if (!running || finished) return;
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now(),
        delta = (now - last) * rate;
      last = now;
      setElapsed((previous) => Math.min(end, previous + delta));
    }, 50);
    return () => clearInterval(timer);
  }, [running, finished, rate, end]);
  const visible = frames.filter((f) => f.at <= elapsed);
  const shot = visible[visible.length - 1];
  const history = scenario.keyframes.filter((f) => f.atMs <= elapsed),
    f = history[history.length - 1];
  const classes = Object.entries(classLabels) as [RiskClass, string][];
  const leading = classes.reduce((a, b) => (f.classScores[b[0]] > f.classScores[a[0]] ? b : a));
  return (
    <>
      <div className="transport">
        <div className="transport-controls">
          <Button
            className="primary"
            onClick={() => {
              if (finished) setElapsed(0);
              setRunning(finished || !running);
            }}
          >
            {running && !finished ? <Pause size={16} /> : <Play size={16} />}{' '}
            {finished ? 'Replay' : running ? 'Pause' : 'Play'}
          </Button>
          <Button
            onClick={() => {
              setElapsed(0);
              setRunning(false);
            }}
          >
            <RotateCcw size={15} /> Restart
          </Button>
          <Button
            aria-label={'Playback speed ' + rate + '×'}
            onClick={() => setRate(rate === 1 ? 2 : 1)}
          >
            {rate}×
          </Button>
        </div>
        <progress aria-label="Scenario playback" max={end} value={elapsed} />
        <span className="elapsed">{Math.floor(elapsed / 1000)} s</span>
      </div>
      <div className="split live">
        <section className="phone-stage">
          <div className="stage-head">
            <span className="eyebrow">Student’s phone</span>
            <span>
              <Clock3 size={13} />
              {scenario.clock}
            </span>
          </div>
          <PhoneFrame clock={scenario.clock} label="Fictional message exchange">
            <ChatApp
              contactName={scenario.contactName}
              messages={shot.messages}
              draft={shot.draft}
              keyboard={
                <PranGuardKeyboard
                  mode="demo"
                  initialLayout={scenario.id === 'lowmood' ? 'বাংলা' : 'Banglish'}
                  highlightKey={elapsed - shot.at < 220 ? shot.key : ''}
                />
              }
            />
          </PhoneFrame>
        </section>
        <div className="analysis stack">
          <div className="analysis-head">
            <Activity size={20} />
            <h2>
              On-device analysis <small>(scripted)</small>
            </h2>
          </div>
          <Panel title="Typing signals">
            <dl className={'metrics ' + f.level}>
              {[
                ['Typing speed', f.typingCpm + ' chars/min'],
                ['Backspace ratio', Math.round(f.backspaceRatio * 100) + '%'],
                ['Longest pause', f.longestPauseSec + ' s'],
                ['Late-night typing', (f.lateNight ? 'On' : 'Off') + ' · ' + scenario.clock],
              ].map(([key, value]) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </Panel>
          <Panel title="Text classification">
            {classes.map(([key, label]) => (
              <div className={'score ' + key} key={key}>
                <div>
                  <span>
                    {label}
                    {key === leading[0] && <small> · highest</small>}
                  </span>
                  <b>{Math.round(f.classScores[key] * 100)}%</b>
                </div>
                <progress max={1} value={f.classScores[key]} />
              </div>
            ))}
            <small>Model: on-device DistilBERT / BanglaBERT (planned) · values scripted</small>
          </Panel>
          <Panel title="7-day trend">
            <SignalTrendChart data={scenario.trend7d} />
            <small>Sustained change over days matters more than one message.</small>
          </Panel>
          <Panel title="Escalation tier">
            <ol className="tierbar">
              {tiers.map((tier, i) => (
                <li aria-current={f.tier === i ? 'step' : undefined} key={tier}>
                  <b>{i}</b>
                  {tier}
                </li>
              ))}
            </ol>
          </Panel>
          <Panel title="Event log">
            <ol className="eventlog">
              {history
                .slice()
                .reverse()
                .map((entry) => (
                  <li key={entry.atMs}>
                    <time>{logTime(scenario.clock, entry.atMs)}</time>
                    {entry.note}
                  </li>
                ))}
            </ol>
          </Panel>
        </div>
      </div>
      {finished && (
        <section className="result" role="status">
          <h2>Scenario outcome</h2>
          <p>{scenario.outcome}</p>
          {f.tier === 0 ? (
            <p>Nothing happens. The keyboard stays silent.</p>
          ) : (
            <a
              className="btn primary focus-ring"
              href={f.tier === 3 ? '#/safe-check' : '#/alerts'}
              onClick={() => {
                if (f.tier === 1 || f.tier === 2) setAlertTier(f.tier);
              }}
            >
              {['', 'See Tier 1 notification', 'See Tier 2 nudge', 'Open Safe-Check'][f.tier]}{' '}
              <ArrowRight size={15} />
            </a>
          )}
        </section>
      )}
    </>
  );
}
export default function LiveDemoPage() {
  const { language } = useApp();
  const [choice, setChoice] = useState(0);
  return (
    <>
      <div className="scenario-picker" aria-label="Choose a scenario">
        {DEMO_SCENARIOS.map((s, i) => (
          <Button key={s.id} aria-pressed={choice === i} onClick={() => setChoice(i)}>
            {language === 'bn' ? s.titleBn : s.title}
          </Button>
        ))}
      </div>
      <p className="intro-note">
        Values are pre-written for this prototype. The real on-device model is planned for the 11–20
        Dec build window.
      </p>
      <Player key={choice} scenario={DEMO_SCENARIOS[choice]} />
    </>
  );
}
