# This is a Nimbus app

Created from the Nimbus template by `create_nimbus_app`, and deployed by Nimbus —
not by another platform's CLI, not by a GitHub Action in this repo.

**Everything that touches the platform goes through the Nimbus MCP server**, which
carries the caller's identity — the only thing that tells Nimbus which organization
and which app a request belongs to. Any connection to it works: the Nimbus connector,
or the `nimbus` plugin
([`lanzark/nimbus-plugin`](https://github.com/lanzark/nimbus-plugin)) that
`.claude/settings.json` enables in Claude Code. If you have no Nimbus tools, stop and
ask the user to connect Nimbus (in Claude Code: `/plugin install nimbus@lanzark`, then
`/mcp`) — never reach for `gh`, a personal access token, or another deploy tool
instead.

**The MCP server describes itself.** Its own instructions and prompts are the
authority on which tools exist and how to create, configure, clone, push and ship an
app; read them there rather than assuming a flow from this file. Guidance that lives
in the server reaches every app and every client at once — a copy pinned here would
go stale the moment the platform changes.

Two facts about this repository that the server cannot know:

- **`.nimbus.yml`** at the root decides how this app is built. Keep it minimal:
  `build.strategy: auto` is right unless the app genuinely needs a Dockerfile, in
  which case rename `Dockerfile.example` and set `strategy: dockerfile`.
- **Never commit a secret.** `.env*` is gitignored and `.claude/settings.json`
  denies reading it. Configuration belongs in Nimbus, where values are stored
  encrypted and are never readable back.

## Code quality

This is a real product surface, not a scaffold — leave it looking deliberate.

- Build with the App Router under `src/app`. Server Components by default; add
  `"use client"` only where interactivity actually requires it.
- Build every screen with **`@lanzark/nimbus-ui`**. Its README
  (`node_modules/@lanzark/nimbus-ui/README.md`) is the catalog and the rules for the
  installed version: read it before writing UI. Write a component of your own only
  for what it does not have, with its tokens (`bg-card`, `text-muted-foreground`…).
- The brand lives only in `src/app/theme.ts`: no color literals anywhere else. Style
  with Tailwind v4 (configured via `@tailwindcss/postcss`); dark mode follows the theme.
- Prefer fewer, simpler layouts over clever ones. No broken spacing, no misaligned
  elements, no placeholder copy left behind.
- `npm run build` must pass before you push — it is the same build Nimbus runs, so a
  failure here is a failed deploy. `npm run lint` before committing.
- This template uses **npm**, not pnpm. Keep `package-lock.json` committed and in
  sync; both build strategies install from it.
- The app must listen on `$PORT`. `next start` reads it — never hardcode a port.
- `/api/health` is a plain liveness endpoint. Keep it cheap and dependency-free — it
  has to answer on a container that has only just booted.

## Branding / favicon

When applying organization branding from `get_company_branding` /
`nimbus://design-guide`:

- If `favicon_url` is set, download it to `src/app/icon.png` (or `icon.svg` /
  `icon.ico` matching the file type).
- **Never** add `src/app/favicon.ico` — the App Router always injects that file and
  it will override `icon.*` in the browser tab.
- If `favicon_url` is empty, keep this template's Nimbus `src/app/icon.svg`.

@AGENTS.md
