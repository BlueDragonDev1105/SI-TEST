# SI Technical Review

## 1. Component Architecture

### Relevant files

`src/app/App.tsx`, `src/features/wizard/WizardPage.tsx`, `src/features/wizard/components/WizardStepper.tsx`, `src/components/layout/StickyActionBar.tsx`, and the three files under `src/features/wizard/steps/`.

### Relevant functions

`App`, `WizardPage`, `WizardStepper`, `UserInfoStep`, `RequestConfigurationStep`, and `ReviewConfirmStep`.

### Design decision

Feature-oriented boundaries keep step concerns near their schemas, hooks, and services while shared shell/feedback components remain reusable.

```mermaid
flowchart LR
 App --> Provider[WizardProvider]
 Provider --> Page[WizardPage]
 Page --> Stepper
 Page --> UserInfoStep
 Page --> RequestConfigurationStep
 Page --> ReviewConfirmStep
 Page --> StickyActionBar
```

### Alternatives considered

A single large wizard component or route-per-step architecture would be possible.

### Reason for final choice

A large component would mix storage, validation, and presentation. Routes would add URL/deep-link bypass concerns before deep linking is required. The current boundaries map directly to ownership and are easy to test.

## 2. Global State Management

### Relevant files

`WizardProvider.tsx`, `wizardReducer.ts`, `wizardContext.ts`, and RHF calls in the step files.

### Relevant functions

`useForm`, `FormProvider`, `useWizard`, `wizardReducer`, and `useFormContext`.

### Design decision

RHF owns `FormValues`; the reducer owns `currentStep`, hydration, and submission status. Local component state is limited to one-time provider initialization.

### Alternatives considered

Redux Toolkit or Zustand could hold a global object; plain local state could hold everything.

### Reason for final choice

There is no duplicated store copy: adding one would create competing sources of truth. Context communicates workflow actions; RHF context communicates fields; typed services communicate side effects.

## 3. Form Management

### Relevant files

`model/schemas.ts`, `WizardProvider.tsx`, `UserInfoStep.tsx`, `RequestConfigurationStep.tsx`, `ReviewConfirmStep.tsx`, `useStepNavigation.ts`, and `useDraftPersistence.ts`.

### Relevant functions

`useForm`, `FormProvider`, `useFormContext`, `useFieldArray`, `trigger`, `useWatch`, and `form.subscribe`.

### Design decision

RHF provides uncontrolled inputs, narrow subscriptions, first-class arrays, and resolver typing with Zod. `useFieldArray` supplies stable `field.id` keys; `trigger` validates only active fields.

### Alternatives considered

Formik's controlled model, plain controlled React state, and a schema-only custom form abstraction.

### Reason for final choice

Compared with controlled state, RHF reduces parent rerenders and boilerplate for touched/errors. Compared with Formik, it is a better fit for the dynamic array and performance constraint. Zod keeps the validation contract explicit without putting schemas inside presentation components.

## 4. Mobile Keyboard Handling

### Relevant files

`src/styles.css`, `useVisualViewportCssVariables.ts`, `WizardPage.tsx`, and `StickyActionBar.tsx`.

### Relevant functions

`useVisualViewportCssVariables`, its `update` callback, and the shell/action-bar layout.

### Design decision

CSS `100vh`/`100svh`/`100dvh` provides baseline layout; `visualViewport.height` and `offsetTop` update CSS variables as progressive enhancement. `requestAnimationFrame` coalesces rapid resize/scroll events. The main area scrolls and the action bar is sticky with safe-area padding.

### Alternatives considered

Plain `100vh`, a permanently fixed footer, or JavaScript-only height state.

### Reason for final choice

Layout viewport units can include browser chrome and ignore virtual keyboards; fixed overlays can cover focused inputs. The combined CSS/API approach works when the API is absent and adapts when it is present. Focus changes move the step anchor, not the page on every viewport event. Listener and animation cleanup is explicit. Physical device/WebView behavior still requires testing.

## 5. LocalStorage

### Relevant files

`services/draftStorage.ts`, `hooks/useDraftPersistence.ts`, `utils/draftRecovery.ts`, and `useStepNavigation.ts`.

### Relevant functions

`readDraft`, `writeDraft`, `clearDraft`, `flush`, `nearestValidStep`, and navigation callbacks.

### Design decision

One key (`DRAFT_STORAGE_KEY`) stores one atomic versioned object. Writes are debounced 500 ms and flushed on navigation, `visibilitychange`, and `pagehide`. Zod parses the restored object; malformed or unsupported data is removed/ignored. Submission clears only after the typed service resolves.

### Alternatives considered

Every-keystroke writes, save-on-navigation only, per-field keys, or IndexedDB.

### Reason for final choice

The chosen compromise protects recent work without excessive synchronous I/O and keeps recovery atomic. LocalStorage exceptions are caught; a later larger/offline product could move this boundary to IndexedDB or a server.

## 6. Performance Optimization

### Relevant files

`docs/PERFORMANCE.md`, `hooks/useDraftPersistence.ts`, `RequestConfigurationStep.tsx`, and `ReviewConfirmStep.tsx`.

### Relevant functions

`form.subscribe`, `ServiceRow`, and `useWatch`.

### Design decision

The project avoids root `watch()`, subscribes persistence outside the render path, scopes display observation to review, and memoizes service rows.

### Alternatives considered

Passing the complete `watch()` object through `WizardPage`.

### Reason for final choice

The before version invalidates the entire wizard tree on each keystroke. The after version narrows work to field consumers and a timer. Impact is labeled expected; `docs/PERFORMANCE.md` provides a React DevTools Profiler procedure and no invented metrics.

## 7. Testing Strategy

### Relevant files

`src/features/wizard/model/schemas.test.ts`, `utils/draftRecovery.test.ts`, `services/draftStorage.test.ts`, `wizard.integration.test.tsx`, `hooks/useVisualViewportCssVariables.test.tsx`, and `tests/e2e/*.spec.ts`.

### Relevant functions

Test cases exercise regex constants, `nearestValidStep`, storage boundaries, rendered buttons/inputs, and viewport cleanup.

### Design decision

Highest priority is progression blocking/focus, dynamic arrays, draft recovery/clearing, duplicate-submit guard in `useStepNavigation`, and mobile viewport behavior because these are workflow/data-loss risks.

### Alternatives considered

Snapshot-only UI tests or a large E2E suite.

### Reason for final choice

Accessible interaction tests provide useful behavior coverage without brittle implementation details. Physical devices remain appropriate for keyboard, safe area, WebView lifecycle, and privacy-mode LocalStorage checks.

## 8. Scalability

### Relevant files

`model/constants.ts`, `WizardPage.tsx`, `state/`, and `services/`.

### Relevant functions

`STEP_DEFINITIONS`, `useStepNavigation`, and the service boundaries.

### Design decision

The current registry and feature folders are intentionally small and explicit.

### Alternatives considered

For ten times the features, route/deep-link integration, a declarative step registry, server-backed drafts, generated API contracts, component documentation, CI quality gates, and possibly a state machine become candidates.

### Reason for final choice

Those changes solve future branching, collaboration, or API complexity, but would add indirection now. A state machine is justified only when the workflow branches/loops materially.

## 9. Technical Challenge

### Relevant files

`useVisualViewportCssVariables.ts`, `styles.css`, and `StickyActionBar.tsx`.

### Relevant functions

The hook's `update` callback and cleanup return function.

### Design decision

The primary challenge was inconsistent layout/visual viewport behavior across browser chrome, virtual keyboards, and embedded WebViews. CSS units provide the fallback; Visual Viewport updates CSS variables when available; rAF coalesces event frequency; sticky actions and safe-area spacing avoid permanent overlap.

### Alternatives considered

Plain `100vh`, fixed footer, or JavaScript-only stateful height.

### Reason for final choice

The combined approach degrades safely and avoids forcing React rerenders for each viewport event. Limitations include browser-specific keyboard scroll behavior and the need for physical device testing.

## 10. Future Improvements

### Relevant files

`docs/TESTING.md`, `useVisualViewportCssVariables.ts`, and the draft/submission services.

### Relevant functions

Viewport update/cleanup and storage boundaries are the likely extension points.

### Design decision

The highest-value next improvement is a real-device matrix covering iOS Safari, Android Chrome, and representative WebViews, followed by an accessibility audit and server-backed draft recovery.

### Alternatives considered

Cosmetic animations or additional UI features.

### Reason for final choice

Device and accessibility evidence directly protects completion, focus, and data recovery; cosmetic work would not reduce the highest current risk.
