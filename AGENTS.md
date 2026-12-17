# indiegala-reveal-all-keys

Adds a "Reveal all" button to each bundle in the IndieGala library that reveals only that bundle's keys. Single-file Tampermonkey userscript (`indiegala-reveal-all-keys.user.js`), no build step, no dependencies.

## Cold start
- Read `HANDOFF.md`, `TASKS.md` and `DECISIONS.md` before exploring or editing.

## Commands
- Syntax check: `node --check indiegala-reveal-all-keys.user.js`
- There is no test suite.

## Rules
- Bump `@version` on every script change. Pushing to `main` publishes it: `@updateURL`/`@downloadURL` point there.
- Keep `@name` unchanged: Tampermonkey treats a new name as a new script.
- Revealing a key can't be undone. Always ask for confirmation before revealing; never test against real unrevealed keys.
- `@icon` uses Google's favicon service for indiegala.com.
- License: GPL-3.0-or-later.
