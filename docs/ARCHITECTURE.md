# Architecture

```mermaid
flowchart TD
  App --> AppProviders[WizardProvider]
  AppProviders --> RHF[useForm / FormProvider]
  AppProviders --> Workflow[Wizard reducer/context]
  AppProviders --> Persistence[useDraftPersistence]
  Persistence --> Storage[draftStorage]
  Storage --> LocalStorage[(LocalStorage)]
  App --> Page[WizardPage]
  Page --> Stepper[WizardStepper]
  Page --> Current[Current step]
  Current --> User[UserInfoStep]
  Current --> Request[RequestConfigurationStep]
  Current --> Review[ReviewConfirmStep]
  Page --> Actions[StickyActionBar]
  Page --> Viewport[useVisualViewportCssVariables]
  Viewport --> CSS[CSS custom properties / viewport shell]
  Actions --> Submit[mockSubmission]
  Submit --> Clear[clearDraft after success]
```

## Boundaries and Data Flow

`App` composes the theme, error boundary, and `WizardProvider`. `WizardProvider` initializes RHF and the small workflow reducer. Editable values never enter the reducer: steps use `useFormContext`, the request step owns `useFieldArray`, and review uses scoped `useWatch`. The reducer contains current step, hydration metadata, and submission status only. Local state is limited to the provider's one-time draft initialization.

Navigation is centralized in `useStepNavigation`: `trigger` receives the active step's explicit field list, back skips validation, and submit disables itself while the typed service is pending. `WizardPage` selects the current step and composes the shell. `StickyActionBar` is sticky inside the scrollable viewport shell, with safe-area padding.

## Validation and Persistence

Zod schemas in `model/schemas.ts` are the resolver contract. `draftValuesSchema` is intentionally structural rather than business-validating so an incomplete active step can be restored. `draftRecovery` validates prerequisites before clamping the saved step. `useDraftPersistence` uses RHF's subscription API, a 500 ms timer, one atomic JSON object, and lifecycle flushes. Storage failures are swallowed at the boundary and cannot crash rendering.

## Submission and Error Handling

The typed mock service resolves a reference by default and can reject in tests. Successful submission clears the draft; failure leaves it in place. `ErrorBoundary` renders a safe reload affordance without exposing stack traces. Missing `visualViewport`, malformed JSON, unsupported versions, and storage quota/privacy failures all use safe fallbacks.

## Why No Two-Way Store Synchronization

RHF already owns field registration, dirty state, validation, and dynamic arrays. Mirroring those values into Redux/Zustand would create competing writes and reconciliation bugs. Context/reducer is reserved for workflow metadata, which keeps the data flow one-way and inspectable.
