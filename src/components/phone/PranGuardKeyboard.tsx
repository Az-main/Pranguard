import { useState } from 'react';
import { Globe, Mic, ShieldCheck } from 'lucide-react';
import type { Layout } from '../../types';
import { layouts } from '../../data/content';
const names: Layout[] = ['EN', 'Banglish', 'বাংলা'];
export function PranGuardKeyboard({
  mode,
  highlightKey = '',
  onKey,
  initialLayout = 'EN',
}: {
  mode: 'free' | 'demo';
  highlightKey?: string;
  onKey?: (key: string) => void;
  initialLayout?: Layout;
}) {
  const [layout, setLayout] = useState(initialLayout);
  const [shift, setShift] = useState(false);
  const [numbers, setNumbers] = useState(false);
  const rows = numbers ? ['1234567890', '@#$%&*()-', '+!?/:'] : layouts[layout].rows;
  function press(value: string) {
    if (mode !== 'free') return;
    if (value === 'Globe') {
      setLayout(names[(names.indexOf(layout) + 1) % 3]);
      setNumbers(false);
      setShift(false);
      return;
    }
    if (value === 'Shift') {
      setShift(!shift);
      return;
    }
    if (value === '?123') {
      setNumbers(!numbers);
      return;
    }
    onKey?.(value);
    setShift(false);
  }
  function key(value: string, label: React.ReactNode = value) {
    const hot =
      highlightKey !== '' && highlightKey.toLocaleLowerCase() === value.toLocaleLowerCase();
    return (
      <button
        type="button"
        className={'key focus-ring ' + (hot ? 'lit ' : '') + (value === ' ' ? 'space' : '')}
        disabled={mode === 'demo'}
        key={value}
        aria-label={value === ' ' ? 'Space' : value}
        onClick={() => press(value)}
      >
        {label}
      </button>
    );
  }
  return (
    <div className="ime">
      <div className="ime-head">
        <ShieldCheck size={15} />
        PranGuard · On-device <Mic size={14} />
      </div>
      <div className="suggest">
        {layouts[layout].suggestions.map((word) => (
          <span key={word}>{word}</span>
        ))}
      </div>
      {layout === 'Banglish' && <small>Banglish (phonetic)</small>}
      {rows.map((row, i) => (
        <div className="keyrow" key={row}>
          {i === 2 && key('Shift', '⇧')}
          {Array.from(row).map((c) => key(shift ? c.toUpperCase() : c))}
          {i === 2 && key('Backspace', '⌫')}
        </div>
      ))}
      <div className="keyrow">
        {key('?123', numbers ? 'ABC' : '?123')}
        {key('Globe', <Globe size={14} />)}
        {key(',')}
        {key(' ', layout)}
        {key('.')}
        {key('Enter', '↵')}
      </div>
    </div>
  );
}
