# Application & Contract Request Wizard

Production-oriented, mobile-first three-step intake wizard built with React, TypeScript, Material UI, React Hook Form, and Zod.

## Features

- Three linear steps: user information, optional request configuration, and read-only review.
- Blur and edit-time validation with explicit email and North American phone patterns.
- Dynamic `useFieldArray` services with stable React Hook Form IDs.
- Versioned, debounced, crash-resilient LocalStorage drafts.
- Sticky safe-area action bar and progressive Visual Viewport support for mobile keyboards.
- Accessible labels, error relationships, focus management, live submission status, and duplicate-submit protection.
- Typed mock submission with success/failure states and a small application error boundary.

## Technology Choices

Vite provides fast development and a small production bundle. React Hook Form is the single editable-data source of truth; Zod schemas are passed through `@hookform/resolvers`. Material UI supplies accessible primitives and responsive layout. Vitest/Testing Library cover unit and integration behavior, while Playwright contains three critical end-to-end scenarios.

## Local Setup

```bash
npm install
npm run dev
```

## Scripts

`npm run dev` starts Vite. `npm run lint`, `npm run format`, `npm run format:check`, and `npm run typecheck` run static quality checks. `npm run test` and `npm run test:coverage` run Vitest. `npm run test:e2e` runs Playwright against the preview server. `npm run build` creates the production bundle. `npm run check` runs lint, formatting check, typecheck, tests, and build.

## Validation Behavior

Full name is trimmed and required. Email uses `EMAIL_REGEX` (`/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/`). Contact number uses `PHONE_REGEX`, accepting a 10-digit North American number with optional `+1` and spaces, dots, hyphens, or parentheses. It does not claim to validate every international numbering plan. A service row requires a non-empty name and an integer quantity from 1 to 999; the array itself may be empty.

## Draft Recovery

`useDraftPersistence` subscribes to React Hook Form values, writes one versioned object after 500 ms of inactivity, and flushes on navigation, `visibilitychange`, and `pagehide`. `draftStorage` catches all storage/JSON errors. `draftRecovery` clamps saved steps and downgrades to the nearest structurally valid prerequisite. Incomplete active-step values are preserved by the dedicated draft schema. A draft is removed only after a successful submission.

## Mobile Viewport and Keyboard Strategy

The shell uses `100vh` fallback, then `100svh`/`100dvh`, with a CSS variable set by `useVisualViewportCssVariables` when `window.visualViewport` exists. Resize and scroll events are coalesced with `requestAnimationFrame`; CSS remains the fallback when the API is unavailable. The action bar is sticky within the viewport-sized shell, includes `env(safe-area-inset-bottom)`, and the main region reserves bottom space so focused inputs are not covered. CSS alone is not sufficient for WebViews and iOS keyboard/chrome changes, so Visual Viewport is progressive enhancement rather than the only layout mechanism.

## Accessibility

Semantic sections and headings, explicit labels, `aria-current="step"`, MUI `aria-invalid`, helper-text descriptions, visible focus rings, keyboard buttons, and `role="status"`/`role="alert"` submission messaging are included. Failed progression requests scoped validation and focuses the first invalid control.

## Project Structure

`src/app` composes the app and theme. `src/features/wizard/model` owns types, schemas, defaults, constants, and step definitions. `state` owns workflow reducer/context; `hooks` own navigation, persistence, focus, and viewport integration; `services` own LocalStorage and mock submission. `steps` contains the three feature screens. `components/layout` and `components/feedback` contain shared shell/status UI.

## Testing and Production Build

```bash
npm run check
npm run test:e2e
```

Playwright browsers may need `npx playwright install`. Build output is created with `npm run build` and can be served with `npm run preview`.

## Deployment

Deploy the `dist` directory to Vercel, Netlify, or another static host after `npm run build`. Repository URL: **[fill after publishing]**. Live deployment URL: **[fill after publishing]**. No links are fabricated in this submission.

## Technical Notes

Schemas and field definitions remain modular in `model/schemas.ts`, `model/constants.ts`, and `model/stepDefinitions.ts`; step components only register/render fields and do not contain schema logic. Cross-device viewport recalculation combines stable CSS `svh`/`dvh` units with the direct CSS-variable updates in `useVisualViewportCssVariables`, allowing keyboard-aware enhancement without application-wide rerenders.

Known limitations include the intentionally North American phone format, mock rather than server-backed submission, and the need for physical iOS/Android/WebView validation.
