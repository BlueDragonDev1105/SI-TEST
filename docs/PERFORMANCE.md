# Performance Notes

## Before

```tsx
const values = watch();
return <WizardStep values={values} />;
```

Calling root-level `watch()` subscribes the top-level wizard to every keystroke and passes a new object through unrelated components. Every service row can rerender when one sibling changes.

## After (this project)

`useDraftPersistence` calls `form.subscribe({ formState: { values: true }, callback })` and schedules a 500 ms write without rendering the wizard. `ReviewConfirmStep` calls `useWatch({ control })` only because its display must update. `RequestConfigurationStep` uses `useFieldArray`, and its `ServiceRow` is `memo`ized with row-specific `index`, stable `field.id`, and `remove` callback.

## Expected Impact

- Typing in Step 1 updates the registered control and persistence timer, not a root `watch()` render.
- Editing one service row narrows display work to the row and RHF's field subscriptions.
- Autosave is coalesced into one complete-object write after the debounce and flushed at lifecycle boundaries.

These are expected effects, not invented benchmark numbers. To reproduce: run the app in development, open React DevTools Profiler, record typing/editing actions, and compare the highlighted component tree with a temporary root `watch()` branch.
