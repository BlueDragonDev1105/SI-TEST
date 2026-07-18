# ADR 002: Draft Persistence

The hook subscribes to RHF values and debounces a complete versioned object for 500 ms. It flushes on step navigation, `visibilitychange`, and `pagehide`; `draftStorage.ts` owns JSON and LocalStorage error handling. Writing every keystroke is noisy and increases quota pressure. Saving only on step changes loses work during refresh. Per-field keys make versioning and atomic recovery harder. IndexedDB is appropriate for larger/offline data later, but LocalStorage is sufficient for this small payload.
