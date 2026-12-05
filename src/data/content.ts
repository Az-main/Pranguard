import type { Contact } from '../types';
export const defaultContacts: Contact[] = [
  { id: 1, name: 'Ammu', relation: 'Mother', phone: '01X-XXXX-XXXX' },
  { id: 2, name: 'Rafi', relation: 'Friend', phone: '01X-XXXX-XXXX' },
];
export const consent = [
  'I understand PranGuard analyses my typing on this phone',
  'I choose the people who may be alerted',
  'I know I can pause or uninstall at any time',
];
export const templates = [
  'আমার কয়েকদিন একটু খারাপ যাচ্ছে। একটু কথা বলতে পারবি?',
  "Hey, I've been having a rough few days. Can we talk later?",
];
export const reasons = [
  'It was a joke',
  'Song lyrics or a quote',
  'I was writing for someone else',
  "I'm not okay, but I'm safe now",
];
export const guardianSteps = [
  'Call or go to her now. Stay calm.',
  'Ask directly and kindly: “Are you thinking about ending your life? You can tell me.”',
  'Listen more than you talk. Stay with her if she says yes.',
  'Get help together. Seek emergency assistance if there is immediate danger.',
];
export const say = [
  'I’m here.',
  'I’m not angry.',
  'Thank you for telling me.',
  'We’ll get through this together.',
];
export const avoid = [
  '“Think about what people will say.”',
  'Lecturing or blaming',
  'Promising to keep it secret',
  'Leaving her alone',
  'Asking to see her phone',
];
export const tiers = ['Monitoring', 'Self-care', 'Peer check-in', 'Safe-Check + Guardian card'];
export const tierDetails = [
  ['Self-care prompt', 'A private, gentle check-in after several difficult days.'],
  ['Peer check-in nudge', 'The student can prepare a message for someone they trust.'],
  [
    'Safe-Check + Guardian Action Card',
    'Tier 3 alerts only the contacts you chose, only after a 3-minute Safe-Check you can cancel, and never shares your messages.',
  ],
];
export const layouts = {
  EN: { rows: ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'], suggestions: ['I', 'you', 'today'] },
  Banglish: { rows: ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'], suggestions: ['ami', 'tumi', 'bhalo'] },
  বাংলা: {
    rows: ['অআইউএওকখগঘ', 'চছজঝটঠডঢতথ', 'দধনপফবভমযর', 'লশসহ়ািীুূেো্'],
    suggestions: ['আমি', 'আজ', 'ভালো'],
  },
};
export const federatedSteps = [
  ['Local models', 'Phones A, B and C each start with a local model, version v1.0.'],
  [
    'Local feedback',
    'Phone A records the fictional feedback “It was a joke”. The proposed model trains on the phone.',
  ],
  [
    'Encrypted update',
    'Phone A contributes an encrypted weight update (Δw). The message text stays on the phone.',
  ],
  ['Federated averaging', 'A server combines model updates from participating phones.'],
  [
    'Updated models',
    'Version v1.1 returns to all three phones. Better recognition of Banglish slang is a goal for future testing.',
  ],
];
export const targets = [
  ['High-risk recall', '≥ 0.90'],
  ['Precision on jokes, sarcasm and lyrics', '≥ 0.85'],
  ['Macro F1', '≥ 0.80'],
];
export const badgeText = 'Prototype · scripted demo data';
