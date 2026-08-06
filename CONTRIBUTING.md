# Contributing

Thanks for helping improve EQ Legends Companion. Development is Windows-first because the app,
installer, and live-log integration target EverQuest Legends on Windows.

## Prerequisites

- Windows 10 or 11, x64
- Node.js 24.19.0 (the repository's `.node-version`; supported range: 24.18.x through 24.x)
- npm 11.17.0
- Git

EverQuest Legends is optional for most work. Unit and golden-window tests use committed,
privacy-scrubbed fixtures. The live Electron E2E suite needs a real, sufficiently populated game
log and is therefore a maintainer-machine gate rather than a portable first-run check.

## Fork and clone

Create a GitHub fork, clone that fork, and keep the canonical repository as `upstream`:

```powershell
git clone https://github.com/<your-account>/everquest-companion.git
Set-Location everquest-companion
git remote add upstream https://github.com/jmoyers/everquest-companion.git
git fetch upstream
git switch -c feature/short-description upstream/main
```

Before starting another change, refresh from upstream and rebase your topic branch:

```powershell
git fetch upstream
git rebase upstream/main
```

Do not push release tags from a fork. Release metadata, update feeds, signing, and publishing are
owned by the canonical repository.

## Install and run

Confirm the expected tools, then perform a lockfile-exact install:

```powershell
node --version
npm --version
npm ci
npm run deps:electron
npm run dev
```

The repository sets `ignore-scripts=true`, so dependency lifecycle hooks do not run during
`npm ci`. `deps:electron` deliberately pre-warms Electron's platform binary as a visible,
repeatable step.

The app normally discovers the EverQuest Legends install and most-recent character log. For a
development-only override, point `EQ_LOG_PATH` at one log file before starting the app:

```powershell
$env:EQ_LOG_PATH = 'C:\path\to\Logs\eqlog_Character_server.txt'
npm run dev
```

The log may be live and growing. Never edit, truncate, or write test data into it.

## Verification

Run these gates before opening a pull request:

```powershell
npm run typecheck
npm run lint
npm test
npm run build
```

For main-process or renderer changes, maintainers with a real game log should also run
`npm run test:e2e`. Tests that expose a world-model bug should gain a scrubbed fixture and a
golden expectation; never commit a raw player log.

Development errors are written to `%APPDATA%\everquest-companion-dev\errors.log`; installed-app
errors are written to `%APPDATA%\everquest-companion\errors.log`. The dev terminal also reports
messages prefixed with `[everquest-companion:error]`.

## Pull requests and commits

- Base pull requests on `jmoyers/everquest-companion:main`.
- Keep each branch focused on one change and avoid unrelated cleanup.
- Use clear, detailed commit messages that explain the user-visible outcome and important design
  constraints.
- Commit source, scrubbed fixtures, and intentionally generated datasets only. Do not commit
  `node_modules`, build output, TypeScript build caches, real logs, credentials, or local state.
- Keep the tree buildable while making multi-file changes. Create a referenced file before adding
  the import that consumes it.

See [`AGENTS.md`](AGENTS.md) for architecture, world-model laws, fixture handling, release rules,
and the full verification model.
