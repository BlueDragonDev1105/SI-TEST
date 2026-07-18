# ADR 003: Mobile Viewport

The shell uses `100vh` fallback followed by `100svh`/`100dvh`; `useVisualViewportCssVariables` progressively reads `visualViewport.height`/`offsetTop`, coalesces resize/scroll with `requestAnimationFrame`, and cleans up. The action bar is sticky rather than permanently fixed, and uses `env(safe-area-inset-bottom)`. Plain `100vh` ignores keyboard/chrome changes; a fixed footer can cover focused controls; JavaScript-only height control fails without the API and is brittle. Physical iOS, Android, and WebView checks remain necessary.
