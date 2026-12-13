# Project Rules: Time Machine (OS Archival Platform)

## Stack & Architecture
- Framework: Next.js (App Router), TypeScript (strict), Tailwind CSS.
- Prefer React Server Components by default; isolate `"use client"` strictly to interactive timeline controls, view switchers, filters, keyboard navigation, and comparison drawers.
- Data must be strictly typed and isolated per OS (`src/data/os/android.ts`, ready for `ios.ts`, `windows.ts`, `macos.ts`, `linux.ts`). Never hardcode timeline entries inside JSX components.

## Visual & Anti-Slop Constraints
- Aesthetic direction: Clean Apple product showcase meets minimalist matte museum archive. Pure white canvas (`#FFFFFF`), soft matte neutral tiles (`#F5F5F7`), bold tight-tracked 2026 neo-grotesque typography, full-screen desktop width with fluid mobile layouts, and custom vector emblems for every OS and release.
- BANNED UI PATTERNS (never use):
  - No gradients of any kind (background, text, or border gradients).
  - No glassmorphism (`backdrop-blur`), neon glows, colored box-shadows, or heavy drop-shadows.
  - No extra wrapper background panels around navbar links.
  - No slash (`/` or `\`) decorative text separators in the UI.
  - No emojis anywhere in the UI or data.
  - No cliché AI icons (no sparkles, rockets, lightning bolts, magic wands) or SaaS hype.
- ALLOWED UI PRIMITIVES:
  - Pure white canvas (`#FFFFFF`) paired with matte neutral surface panels (`#F5F5F7`) and subtle inset wells (`#EBEBEF`).
  - Clean rounded matte cards (`16px` to `24px` radius), large crisp navbar icons, and bespoke flat/two-tone geometric SVG release emblems.
  - Approachable human-first editorial labels paired with `tabular-nums` numbers where aligned.

## Light Matte Color Palette (CSS Variables)
- `--bg-canvas`: `#FFFFFF` (Pure Gallery White)
- `--bg-surface`: `#F5F5F7` (Apple Matte Surface)
- `--bg-well`: `#EBEBEF` (Pressed Matte Stone)
- `--border-hairline`: `#E5E5EA`
- `--border-strong`: `#D2D2D7`
- `--ink-primary`: `#1D1D1F` (Matte Charcoal)
- `--ink-secondary`: `#515154` (Muted Slate)
- `--ink-muted`: `#86868B` (Subtle Pewter)
- `--accent-android`: `#557A52` (Matte Sage Leaf)
- `--accent-android-soft`: `#EBF0EA` (Whisper Matte Sage)
- `--accent-event`: `#B35D3E` (Matte Terracotta)
- `--accent-event-soft`: `#F6ECE8` (Whisper Matte Terracotta)
- `--accent-spec`: `#8C723E` (Matte Warm Brass)
- `--accent-spec-soft`: `#F5F0E4` (Whisper Matte Brass)

## Verification Gate
- After any multi-file edit, run `npx tsc --noEmit`, `npm run lint`, and `npm run build`. Fix all errors before reporting done.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
