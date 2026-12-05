export type PageId =
  | 'overview'
  | 'demo'
  | 'keyboard'
  | 'setup'
  | 'alerts'
  | 'safe-check'
  | 'guardian-card'
  | 'federated'
  | 'model-health'
  | 'privacy';
export type Contact = { id: number; name: string; relation: string; phone: string };
export type Message = { from: 'me' | 'them'; text: string };
export type Layout = 'EN' | 'Banglish' | 'বাংলা';
