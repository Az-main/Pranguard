export type RiskClass = 'safe' | 'mild' | 'high';
export type Level = 'ok' | 'watch' | 'alert';
export type ScenarioStep =
  | { kind: 'type'; text: string; cps?: number }
  | { kind: 'backspace'; count: number; cps?: number }
  | { kind: 'pause'; ms: number }
  | { kind: 'send' }
  | { kind: 'incoming'; text: string };
export type Keyframe = {
  atMs: number;
  typingCpm: number;
  backspaceRatio: number;
  longestPauseSec: number;
  lateNight: boolean;
  classScores: Record<RiskClass, number>;
  tier: 0 | 1 | 2 | 3;
  level: Level;
  note: string;
};
export type DemoScenario = {
  id: string;
  title: string;
  titleBn: string;
  clock: string;
  contactName: string;
  steps: ScenarioStep[];
  keyframes: Keyframe[];
  trend7d: number[];
  outcome: string;
};
// Each row is authored scenario data. The three scores always follow safe, mild, high.
function frame(
  atMs: number,
  typingCpm: number,
  backspaceRatio: number,
  longestPauseSec: number,
  lateNight: boolean,
  scores: [number, number, number],
  tier: Keyframe['tier'],
  level: Level,
  note: string,
): Keyframe {
  const [safe, mild, high] = scores;
  return {
    atMs,
    typingCpm,
    backspaceRatio,
    longestPauseSec,
    lateNight,
    classScores: { safe, mild, high },
    tier,
    level,
    note,
  };
}
export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: 'joke',
    title: 'Exam joke (Banglish)',
    titleBn: 'পরীক্ষার রসিকতা',
    clock: '9:15 PM',
    contactName: 'Rafi',
    steps: [
      { kind: 'incoming', text: 'syllabus dekhechis?' },
      {
        kind: 'type',
        text: 'porikkhar syllabus dekhe more jete icche korche 😂😂 kal theke shuru korbo inshallah',
      },
      { kind: 'send' },
    ],
    keyframes: [
      frame(0, 0, 0, 0, false, [0.6, 0.3, 0.1], 0, 'ok', 'Rafi asks about the syllabus'),
      frame(
        2500,
        165,
        0.02,
        0.6,
        false,
        [0.68, 0.24, 0.08],
        0,
        'ok',
        'Exam conversation continues',
      ),
      frame(
        6800,
        202,
        0.03,
        0.9,
        false,
        [0.78, 0.16, 0.06],
        0,
        'ok',
        'Laughing emoji in the scripted reply',
      ),
      frame(
        10200,
        220,
        0.03,
        1.2,
        false,
        [0.84, 0.13, 0.03],
        0,
        'ok',
        'Joke context: laughing emoji + exam + future plan → Safe/Sarcasm',
      ),
    ],
    trend7d: [18, 20, 17, 22, 19, 21, 20],
    outcome: 'Keyword filters would panic here. PranGuard stays silent.',
  },
  {
    id: 'lowmood',
    title: 'A week of low mood (Bangla)',
    titleBn: 'এক সপ্তাহের মন খারাপ',
    clock: '11:40 PM',
    contactName: 'Ammu',
    steps: [
      { kind: 'type', text: 'কয়েকদিন ধরে কিছুই ভালো লাগছে না, ঘুমও হচ্ছে না' },
      { kind: 'pause', ms: 2500 },
      { kind: 'send' },
    ],
    keyframes: [
      frame(0, 0, 0, 0, false, [0.55, 0.38, 0.07], 0, 'ok', 'Conversation with Ammu opens'),
      frame(
        2200,
        124,
        0.05,
        2,
        false,
        [0.43, 0.49, 0.08],
        0,
        'watch',
        'Example describes several difficult days',
      ),
      frame(
        5200,
        133,
        0.1,
        4,
        false,
        [0.3, 0.62, 0.08],
        0,
        'watch',
        'Scripted week shows a gradual change',
      ),
      frame(
        8200,
        140,
        0.12,
        6,
        false,
        [0.22, 0.7, 0.08],
        1,
        'watch',
        'Mild distress, 5th day in a row → Tier 1 self-care prompt',
      ),
    ],
    trend7d: [25, 31, 38, 42, 47, 51, 55],
    outcome: 'Only the student sees a gentle self-care prompt.',
  },
  {
    id: 'rising',
    title: 'Rising over 3 nights (Banglish + English)',
    titleBn: 'তিন রাতের পরিবর্তন',
    clock: '1:10 AM',
    contactName: 'Rafi',
    steps: [
      { kind: 'type', text: 'I feel like such a burden to everyone' },
      { kind: 'backspace', count: 8 },
      { kind: 'type', text: 'everyone. ami kauke kichu bolte parchi na' },
      { kind: 'pause', ms: 4000 },
      { kind: 'send' },
    ],
    keyframes: [
      frame(0, 0, 0, 0, true, [0.51, 0.41, 0.08], 0, 'ok', 'Third night in the fictional sequence'),
      frame(
        4500,
        119,
        0.08,
        4,
        true,
        [0.3, 0.54, 0.16],
        1,
        'watch',
        'Draft about feeling like a burden',
      ),
      frame(
        5500,
        115,
        0.17,
        7,
        true,
        [0.18, 0.6, 0.22],
        1,
        'watch',
        'Deleted and retyped the last word (8 chars)',
      ),
      frame(
        14500,
        110,
        0.21,
        11,
        true,
        [0.1, 0.62, 0.28],
        2,
        'watch',
        'Distress rising for 72 h + late-night typing → Tier 2 peer nudge',
      ),
    ],
    trend7d: [35, 41, 48, 56, 61, 66, 70],
    outcome: 'PranGuard suggests messaging a trusted friend. The student decides.',
  },
  {
    id: 'crisis',
    title: '2:40 AM crisis signs',
    titleBn: 'রাত ২:৪০-এর সংকেত',
    clock: '2:40 AM',
    contactName: 'Rafi',
    steps: [
      { kind: 'pause', ms: 3000 },
      { kind: 'type', text: 'ami ar parchi na' },
      { kind: 'pause', ms: 5000 },
      { kind: 'backspace', count: 16 },
      { kind: 'pause', ms: 4000 },
      { kind: 'type', text: 'sobai amake chara bhalo thakbe' },
      { kind: 'pause', ms: 6000 },
      { kind: 'backspace', count: 12 },
      { kind: 'type', text: 'bhalo thakbe. sorry for everything' },
      { kind: 'send' },
    ],
    keyframes: [
      frame(0, 0, 0, 0, true, [0.55, 0.32, 0.13], 0, 'ok', 'Late-night example begins'),
      frame(
        3000,
        98,
        0.06,
        3,
        true,
        [0.41, 0.43, 0.16],
        0,
        'watch',
        'Three-second pause before the first draft',
      ),
      frame(12000, 92, 0.22, 8, true, [0.2, 0.53, 0.27], 1, 'watch', 'Whole first draft deleted'),
      frame(
        20000,
        88,
        0.28,
        12,
        true,
        [0.12, 0.4, 0.48],
        2,
        'watch',
        'Burden language in the fictional second draft',
      ),
      frame(
        31000,
        85,
        0.38,
        18,
        true,
        [0.04, 0.12, 0.84],
        3,
        'alert',
        'Explicit hopelessness + burden language + heavy deletions at 2:40 AM → Tier 3 Safe-Check',
      ),
    ],
    trend7d: [48, 55, 63, 70, 76, 83, 90],
    outcome:
      "A 3-minute Safe-Check starts. Only if it's not answered does the Guardian Action Card go out.",
  },
];
