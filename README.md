# front-end-userprofile

React + TypeScript single-page application starter, configured to follow
[Devin_React_Frontend_Engineering_Guide.md](./Devin_React_Frontend_Engineering_Guide.md).

## Stack

| Area            | Choice                                                                                  |
| --------------- | --------------------------------------------------------------------------------------- |
| UI library      | react 19.2.8 / react-dom 19.2.8 (exact pins, npm `latest` dist-tag)                     |
| Language        | TypeScript 6.0 with `strict: true`                                                      |
| Build tool      | Vite 8 (`@vitejs/plugin-react`)                                                         |
| Linting         | ESLint 10 flat config + `eslint-plugin-react-hooks`, `typescript-eslint` (type-checked) |
| Formatting      | Prettier 3 (`eslint-config-prettier` avoids rule conflicts)                             |
| Tests           | Vitest 4 + React Testing Library, jsdom environment                                     |
| Package manager | npm (`package-lock.json` is committed)                                                  |

## Requirements

- Node.js >= 22.13 (ESLint 10 and Vite 8 require it); Node 22.23.2 is used in CI-equivalent local runs
- npm 10+

## Setup

```bash
npm install   # or: npm ci  (deterministic install from package-lock.json)
```

## Commands

| Command                 | Purpose                                                            |
| ----------------------- | ------------------------------------------------------------------ |
| `npm run dev`           | Start the Vite dev server (http://localhost:5173) with HMR         |
| `npm run build`         | Type-check (`tsc -b`) and produce the production bundle in `dist/` |
| `npm run preview`       | Serve the production build locally (http://localhost:4173)         |
| `npm run typecheck`     | TypeScript project-wide type check, no emit                        |
| `npm run lint`          | ESLint over all TypeScript sources                                 |
| `npm run lint:fix`      | ESLint with autofix                                                |
| `npm run format`        | Format the repository with Prettier                                |
| `npm run format:check`  | Verify formatting without writing                                  |
| `npm test`              | Run the Vitest suite once                                          |
| `npm run test:watch`    | Run Vitest in watch mode                                           |
| `npm run test:coverage` | Run tests with a coverage report                                   |

## Project structure

```
.
├── index.html                # Vite entry HTML
├── eslint.config.js          # ESLint flat config (React Hooks + typed rules)
├── vite.config.ts            # Vite + Vitest configuration
├── tsconfig.json             # Project references
├── tsconfig.app.json         # App compiler options (strict)
├── tsconfig.node.json        # Config-file compiler options (strict)
├── public/                   # Static assets served as-is
└── src
    ├── main.tsx              # React root, StrictMode
    ├── App.tsx               # App shell
    ├── App.test.tsx          # Component test for the shell
    ├── index.css             # Global styles / design tokens
    ├── features/             # Feature-based modules
    │   └── profile/          # Profile screen, field editors, phone editor + tests
    └── test/setup.ts         # Vitest setup (jest-dom matchers, cleanup)
```

Code is organized by feature: each folder under `src/features` owns its UI,
local state and tests. Shared/global concerns live at the `src` root.

## Screens

- **Profile** (`features/profile/ProfileScreen.tsx`) — lists Name, Phone number,
  Email, Birthday and Postal code. Every row is a button; activating it opens
  that field's editor.
- **Phone number editor** (`features/profile/PhoneNumberEditor.tsx`) — country
  calling code select, phone input with a clear button, on-screen numeric keypad,
  and "Send via WhatsApp" / "Send via SMS" actions that stay disabled until at
  least 7 digits are entered.
- **Generic field editor** (`features/profile/FieldEditor.tsx`) — labelled input
  plus Save for the remaining fields.

Navigation is local component state in `App.tsx` (no router dependency yet).
Closing or saving an editor returns to the profile and restores focus to the row
that was edited.

## Testing

Vitest runs in a `jsdom` environment with globals enabled. `src/test/setup.ts`
registers `@testing-library/jest-dom` matchers and cleans up the DOM after every
test. Tests target user-visible behaviour via accessible roles rather than
implementation details.

## Troubleshooting

- `EBADENGINE` / ESLint failing to start: upgrade Node to >= 22.13.
- Port already in use: `npm run dev -- --port 5174`.
- Stale type-check results: remove `node_modules/.tmp` and rerun `npm run typecheck`.

## Deployment

`npm run build` emits a static bundle in `dist/`, deployable to any static host
or CDN. Configure security headers (CSP, HSTS, `X-Content-Type-Options`) at the
hosting layer, and never place secrets in client-side environment variables.
