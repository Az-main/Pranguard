# PranGuard

PranGuard is a proposed opt-in Android keyboard for Bangla, Banglish and English. This interactive mockup shows a private self-care prompt, a user-directed peer check-in and a three-minute Safe-Check leading to a fictional guardian card.

## Links

| | |
| --- | --- |
| Live demo | https://az-main.github.io/Pranguard/ |
| Video pitch | _add the YouTube link here_ |
| Pitch deck | _add the Google Drive PDF link here_ |

## Round 1 status

Static, scripted frontend mockup. All four example conversations and signal values are prewritten. The free keyboard, demo contact form, PIN pad and journal hold temporary screen state. Reloading resets the session. The production build bundles the interface, icons and charts locally. It has no application network calls, persistent storage, backend, AI, SMS, calling or device integration. The proposed AI implementation is planned for the 11–20 December 2026 build window. Targets on Evaluation Plan await measurement.

## Screens

Append the hash to the deployed site URL.

| Screen | Route |
| --- | --- |
| Live Demo (default) | [#/demo](#/demo) |
| Keyboard | [#/keyboard](#/keyboard) |
| Setup & Consent | [#/setup](#/setup) |
| Tier 1 & 2 Alerts | [#/alerts](#/alerts) |
| Safe-Check | [#/safe-check](#/safe-check) |
| Guardian Action Card | [#/guardian-card](#/guardian-card) |
| Federated Learning | [#/federated](#/federated) |
| Privacy & Consent | [#/privacy](#/privacy) |
| Evaluation Plan | [#/model-health](#/model-health) |
| Overview | [#/overview](#/overview) |

## Run

Use Node.js with npm. From the directory containing package.json:

```sh
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

For hosting, serve the generated dist directory as a static site. This repository deploys it to GitHub Pages with the workflow in .github/workflows/deploy.yml. Installed packages and build output are not committed.

## Tech stack

React 18, TypeScript, Vite 6, Tailwind CSS 3, Lucide React and Recharts. The project retains the supplied dependency versions and lockfile.

## Tools and AI used

Claude (Anthropic) reviewed the original frontend against the proposal, wrote the build specification, and reviewed and tested this build. OpenAI Codex adapted the team's frontend and written build specification, implemented the scripted scenarios, screens and styling, and assisted with validation. Icons come from Lucide and the trend illustration uses Recharts. The site is built and hosted with GitHub Actions and GitHub Pages. The team supplied the proposal, existing source, example texts, final scripted values and evaluation targets. Any additional tools used in creating the original material should be disclosed by the team before submission.

## Licence

MIT. See LICENSE.

## Safety and demo details

All people and contact data shown are fictional. Keep demo contacts masked. The Kaan Pete Roi number and hours were taken from kaanpeteroi.org on 4 December 2026. The national emergency number displays VERIFY until the team checks the official information. The care guidance awaits counselor review. Demo contact buttons preview actions entirely within the interface. Scenario classifications are illustrations, and clinical performance has not been established. No real contact receives a call or message. The proposed federated learning flow is illustrated only.
