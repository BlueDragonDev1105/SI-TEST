# ADR 001: Form State

React Hook Form is the only editable-data source of truth. `WizardProvider` owns `useForm` and `FormProvider`; steps consume `useFormContext`, and `RequestConfigurationStep` owns `useFieldArray`. React Context/useReducer stores only current step and submission metadata.

Formik would be viable but generally causes broader controlled-form updates. Plain React state would duplicate registration, touched state, and array bookkeeping. Zustand/Redux Toolkit would introduce a second copy and two-way synchronization risk. A later change would be justified by a server-synchronized, multi-page workflow or branching state machine, not by ordinary field growth.
