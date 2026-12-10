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
