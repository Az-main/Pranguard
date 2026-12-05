import {
  PanelsTopLeft,
  PlaySquare,
  Keyboard,
  SlidersHorizontal,
  Bell,
  Clock3,
  ContactRound,
  Network,
  ClipboardList,
  LockKeyhole,
} from 'lucide-react';
import type { PageId } from '../types';
export const NAV_ITEMS = [
  ['overview', 'Overview', 'সারসংক্ষেপ', PanelsTopLeft],
  ['demo', 'Live Demo', 'লাইভ ডেমো', PlaySquare],
  ['keyboard', 'Keyboard', 'কিবোর্ড', Keyboard],
  ['setup', 'Setup & Consent', 'সেটআপ ও সম্মতি', SlidersHorizontal],
  ['alerts', 'Tier 1 & 2 Alerts', 'সতর্কতা ১ ও ২', Bell],
  ['safe-check', 'Safe-Check', 'সেফ-চেক', Clock3],
  ['guardian-card', 'Guardian Action Card', 'অভিভাবক কার্ড', ContactRound],
  ['federated', 'Federated Learning', 'ফেডারেটেড লার্নিং', Network],
  ['model-health', 'Evaluation Plan', 'মূল্যায়ন পরিকল্পনা', ClipboardList],
  ['privacy', 'Privacy & Consent', 'গোপনীয়তা ও সম্মতি', LockKeyhole],
] as const satisfies readonly (readonly [PageId, string, string, typeof Keyboard])[];
