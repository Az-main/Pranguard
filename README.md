# PranGuard

**An opt-in Android keyboard that notices quiet distress, on the device, and helps the right person reach out in time.**

PranGuard reads Bangla, Banglish and English together with typing rhythm: backspaces, long pauses and late-night typing. An on-device model tells a joke from real distress. Escalation is gentle and runs in three tiers: a private self-care prompt, then a nudge to message a friend the student chose, and only in a crisis a 3-minute Safe-Check followed by a Guardian Action Card. No message ever leaves the phone.

*Aethermind 2026 · Medical & Healthcare · SDG Target 3.4*

## Links

| | |
| --- | --- |
| Live demo | https://az-main.github.io/Pranguard/ |
| Video pitch | https://youtu.be/xR_5GF7rJIs?si=F4F5s531fh9PWA9q |
| Pitch deck |https://drive.google.com/file/d/1650uGs0f2T2PpPKIwoksVDNwRTAGvEwo/view?usp=sharing |

## Round 1 status

This repository holds the **static, scripted frontend mockup** for the Round 1 submission. All conversations and signal values are pre-authored. It contains no backend, database, API or AI code, makes no network calls and stores nothing. The on-device model, Android keyboard and escalation engine are built during the 11–20 December 2026 build window.

---

## System architecture (proposed product)

```mermaid
flowchart TD
    K["PranGuard keyboard<br/>Android IME"] -->|"text, on device only"| N["On-device NLP classifier<br/>BanglaBERT / DistilBERT · TFLite int8"]
    K -->|"keystroke timing"| S["Keystroke dynamics<br/>backspace ratio · pauses · 2–4 AM typing"]
    N -->|"Safe/Sarcasm · Mild · High-risk"| R["Risk engine<br/>multi-message context + 7-day trend"]
    S --> R
    R --> T1["Tier 1 · private self-care prompt"]
    R --> T2["Tier 2 · peer check-in nudge"]
    R --> T3["Tier 3 · 3-minute Safe-Check"]
    T3 -->|"no response"| G["Guardian Action Card + SMS"]
    N -.->|"encrypted weight updates only"| F["Federated aggregation"]
```

| Layer | Role | Implementation plan |
| --- | --- | --- |
| **1. Edge inference** | Analyses text inside the phone, so nothing personal leaves the device | DistilBERT / BanglaBERT, knowledge distillation + 8-bit quantisation, TensorFlow Lite. Targets: model < 60 MB, < 50 ms per sentence |
| **2. Code-mixed classifier** | Separates everyday dark humour from real distress | Fine-tuned transformer with 3 classes: **Safe/Sarcasm · Mild Distress · High-Risk** |
| **3. Behavioural signals** | Reads *how* someone types, not just what | Backspace-to-character ratio, inter-key pauses, 2–4 AM typing spikes, 7-day sentiment trend |
| **4. Escalation and action** | Responds in proportion to risk, with the student in control | Local notifications, 3-minute Safe-Check (PIN/biometric cancel), Guardian Action Card with do/say/avoid guidance and one-tap helpline |
| **Federated learning** | Learns new Bangla/Banglish slang without collecting messages | On-device weight updates from false-alarm feedback; only encrypted weights are aggregated |

**Data plan.** An English base from public mental-health corpora (e.g. the Suicide and Depression Detection dataset, 230k+ labelled posts), plus everyday conversation data to reduce false alarms. On top of that come Bangla and romanised-Bangla (Banglish) samples, synthetic and collected, for localisation. Evaluation uses precision, recall and F1, with recall on high-risk prioritised and false positives on jokes minimised.

**Privacy and safety by design.** Zero-cloud text policy; explicit opt-in with student-chosen contacts; context-aware thresholds plus the Safe-Check buffer, so a song lyric or a joke never reaches a guardian; the guardian receives guidance, never message content.

### Escalation tiers

| Tier | Trigger (design) | What happens | Who sees it |
| --- | --- | --- | --- |
| 1 · Mild | Persistent low mood over several days | Calm notification: breathing exercise, journal, helpline | Student only |
| 2 · Rising | Distress rising over 48–72 h | Nudge plus a ready message to a trusted friend | Student decides |
| 3 · Crisis | High-risk language + strong keystroke anomalies | 3-minute Safe-Check; if unanswered, a Guardian Action Card goes to chosen contacts | Chosen guardian (no messages shared) |

---

## Round 1 frontend: how it is built

| Part | Detail |
| --- | --- |
| **Framework** | React 18 + TypeScript (strict mode), built with Vite 6 |
| **Routing** | Hash router (`src/routes.ts`), 10 screens, each code-split with `React.lazy` |
| **State** | One in-memory session context (`src/context/AppContext.tsx`) for consent, contacts, language and alert tier. Reloading resets everything, by design |
| **Scripted playback engine** | `timeline()` in `LiveDemoPage.tsx` compiles each scenario's steps (type, backspace, pause, send, incoming) into per-character frames at a configurable typing speed. Authored keyframes (`src/data/demoScenarios.ts`) drive the typing signals, class scores and tier at 1× or 2× speed |
| **Phone simulation** | `PhoneFrame`, `ChatApp` and `PranGuardKeyboard`: a working on-screen keyboard with English, Banglish and Bangla (বাংলা) layouts, shift and number modes |
| **Visualisation** | Recharts 7-day signal trend; Lucide icons |
| **Styling** | Tailwind CSS 3 plus a custom design system (`src/layout.css`), responsive from 375 px phones to desktop |
| **Bilingual UI** | Navigation switches between English and Bangla |
| **Privacy guarantees** | No `fetch`, storage APIs or third-party requests; the production build bundles everything locally |
| **Delivery** | GitHub Actions builds on every push to `main` and deploys to GitHub Pages (`.github/workflows/deploy.yml`) |

### Project structure

```
src/
├── App.tsx                 # app shell, navigation, lazy page loading
├── routes.ts               # hash routing
├── context/AppContext.tsx  # in-memory session state
├── data/
│   ├── demoScenarios.ts    # 4 authored scenarios + signal keyframes
│   ├── content.ts          # tiers, layouts, guardian card copy
│   └── helplines.ts        # verified helpline entries
├── components/
│   ├── phone/              # PhoneFrame, ChatApp, PranGuardKeyboard, notifications
│   ├── SignalTrendChart.tsx, SupportPathway.tsx, BreathingExercise.tsx, FriendDraft.tsx
│   └── Controls.tsx, ui/Modal.tsx
└── pages/                  # the 10 screens
```

### Screens

| Screen | Route |
| --- | --- |
| Live Demo (default) | [#/demo](https://az-main.github.io/Pranguard/#/demo) |
| Keyboard | [#/keyboard](https://az-main.github.io/Pranguard/#/keyboard) |
| Setup & Consent | [#/setup](https://az-main.github.io/Pranguard/#/setup) |
| Tier 1 & 2 Alerts | [#/alerts](https://az-main.github.io/Pranguard/#/alerts) |
| Safe-Check | [#/safe-check](https://az-main.github.io/Pranguard/#/safe-check) |
| Guardian Action Card | [#/guardian-card](https://az-main.github.io/Pranguard/#/guardian-card) |
| Federated Learning | [#/federated](https://az-main.github.io/Pranguard/#/federated) |
| Privacy & Consent | [#/privacy](https://az-main.github.io/Pranguard/#/privacy) |
| Evaluation Plan | [#/model-health](https://az-main.github.io/Pranguard/#/model-health) |
| Overview | [#/overview](https://az-main.github.io/Pranguard/#/overview) |

## Run locally

Requires Node.js and npm.

```sh
npm install
npm run dev        # development server
npm run typecheck  # strict TypeScript check
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Tools and libraries

| Category | Used |
| --- | --- |
| Open-source libraries | React, TypeScript, Vite, Tailwind CSS, Lucide React (icons), Recharts (charts) |
| Build and hosting | GitHub Actions, GitHub Pages |
| AI assistance | Claude (Anthropic) and OpenAI Codex, used as coding assistants for code generation, refactoring, review and testing, under the team's direction |

The concept, proposal, scenario scripts, Bangla/Banglish example texts, signal values and evaluation targets are the team's own.

## Licence

MIT. See [LICENSE](LICENSE).

## Safety notes

All people and contact data in the demo are fictional, and no real contact is ever called or messaged. The Kaan Pete Roi number was taken from kaanpeteroi.org on 4 December 2026; the national emergency number shows VERIFY until confirmed. Scenario classifications are illustrations: clinical performance has not been established, and the care guidance awaits counsellor review.

*If you are struggling, talk to someone. Kaan Pete Roi (emotional support, Bangladesh): 09612-119911.*
