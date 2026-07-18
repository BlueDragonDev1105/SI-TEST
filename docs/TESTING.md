# Testing Strategy

The pyramid is unit tests for pure validation/recovery/storage functions, integration tests for the rendered wizard workflow, and a small Playwright layer for critical browser behavior.

Unit responsibilities: `schemas.test.ts` covers email/phone patterns and empty arrays; `draftRecovery.test.ts` covers clamping and prerequisite downgrade; `draftStorage.test.ts` covers round trips, corrupted JSON, unsupported versions, and storage exceptions; `useVisualViewportCssVariables.test.tsx` covers CSS updates and cleanup.

Integration responsibilities: `wizard.integration.test.tsx` covers blocked progression/focus, valid progression, empty services, back retention, and dynamic add/edit/remove. Submission tests should use a mocked `SubmissionService` when the service is replaced with a real API.

E2E responsibilities: `tests/e2e/wizard-flow.spec.ts` completes all three steps, `draft-recovery.spec.ts` reloads a saved draft, and `mobile-layout.spec.ts` checks narrow viewport overflow. Commands are `npm run test`, `npm run test:coverage`, and `npm run test:e2e`.

Browser emulation does not replace physical-device testing. On iOS Safari verify keyboard-open focus, dynamic browser chrome, safe-area padding, and pagehide. On Android Chrome verify resize behavior, back gesture, and orientation. In embedded WebViews verify visualViewport availability, privacy-mode storage, quota failures, and navigation lifecycle. Manually audit keyboard-only navigation, visible focus, labels, error announcements, color contrast, and zoom.
