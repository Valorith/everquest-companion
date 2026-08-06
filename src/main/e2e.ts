/**
 * Headless integration-test mode (`EQ_E2E=1`), used by `npm run test:e2e`.
 *
 * The user plays EQ while the app runs, so an integration test must never take the
 * screen. This flag keeps every window hidden (`show:false` + no `show()`/`showInactive()` call,
 * in `windows.ts`), skips the single-instance lock (so the test instance doesn't quit against
 * the running dev app), disables the GPU-process sandbox for the hidden test renderer, and
 * suppresses background sound-pack provisioning (the last three live in `index.ts`). The GPU
 * switch is E2E-only: some locked-down Windows developer shells cannot start Electron's
 * disposable GPU child, while none of these hidden assertions exercise GPU isolation.
 * Everything else — the
 * real log scan, the engine, every IPC channel, the renderer bundle — runs untouched, so
 * the test asserts against production behavior.
 *
 * The remaining isolation behavior — `userData` pointed at a fresh temp dir before electron-store is
 * constructed, so a run can never read or clobber the user's real store / errors.log —
 * now lives in `channel.ts`, which owns that decision for all three channels (prod / dev
 * / e2e). This module is a pure flag: zero side effects, zero footprint when the env var
 * is absent, and safe to import from anywhere.
 */
export const E2E = process.env.EQ_E2E === '1'
