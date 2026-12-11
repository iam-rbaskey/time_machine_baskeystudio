# Time Machine

**A living digital museum preserving the design evolution, technical shifts, flagship hardware pairings, and cultural turning points of modern operating systems and computing software.**

Maintained as **A Unit of [BASKEYS STUDIO](https://baskeys.in)**.

---

## Live Archive Coverage (`1984 – 2026`)

Time Machine catalogs **124 archival entries** across all five foundational operating system wings:

| Wing | Span | Entries | Highlights & Architectural Coverage |
| :--- | :--- | :--- | :--- |
| **Android** | `2008 – 2026` | `24` | `Android 1.0` through `Android 17` across Genesis, Holo, Material, and Modern adaptive eras (`API 1 – API 37`). |
| **iOS** | `2007 – 2026` | `20` | Project Purple `iPhone OS 1` through `iOS 18` and calendar-year `iOS 26` / `iOS 27` (Liquid Glass & conversational Siri AI). |
| **Microsoft Windows** | `1985 – 2026` | `17` | 16-bit MS-DOS shells (`1.0 – 3.11`), parallel `Windows 9x` and `NT 3.1 – 2000` tracks, unified NT (`XP – 8.1`), and servicing eras (`Windows 10` & `Windows 11 26H2`). |
| **macOS** | `1984 – 2026` | `28` | Classic `System 1 – Mac OS 9` (68k & PowerPC), Darwin `Big Cats` (`10.0 Cheetah – 10.7 Lion`), California Landmarks (`10.8 – 10.15`), and `11 Big Sur – 27 Golden Gate` (Apple Silicon). |
| **Linux** | `1991 – 2026` | `35` | `19` mainline/LTS kernel milestones (`0.01` through `6.1 – 6.18 LTS` and active `7.3.8`) plus `16` distributions spanning Slackware, Debian, Red Hat (RPM), SUSE, Arch, and independent lineages. |

---

## Core Capabilities

- **Story & Gallery Views**: Switch between horizontal chronological timeline storytelling and full searchable specimen cards (`StoryView` / `GalleryGrid`) inside `TimelineWorkbench`.
- **Interactive Milestone Comparison**: Side-by-side `ComparisonDrawer` diffing release dates, kernel/API/architecture lineage shifts, launch hardware, and changelog distribution across any two releases in a wing.
- **Architectural & Rolling-Release Support**:
  - **Dual-Track Filtering**: Filter Windows parallel tracks (`Windows 9x` vs. `Windows NT`) and Linux lineages (`Linux Kernel` vs. `Debian`, `Red Hat`, `Arch`, `SUSE & Slackware`, and `Independent & Source`).
  - **Rolling & Versionless Releases**: Models non-sequential rolling distributions (`Arch Linux`, `openSUSE Tumbleweed`, `Kali Linux`, `Gentoo`), immutable OS images (`SteamOS 3.x`, `NixOS`), LTS servicing timelines, and calendar-year jumps (`15 -> 26`, `18 -> 26`).
- **124 Bespoke Vector Emblems**: Flat/two-tone `64x64` geometric SVG artwork tailored for every release and distribution in `ReleaseEmblem.tsx`.
- **Light & Matte Dark Themes**: Immediate client/system-aware theme toggle (`ThemeToggle`) in the masthead powered by pre-paint inline initialization (zero flash) and matte adaptive CSS custom properties.
- **Full Technical SEO**: Canonical routes, dynamic `generateMetadata`, OpenGraph/Twitter metadata, `sitemap.xml`, `robots.txt`, and `schema.org` JSON-LD graphs (`WebSite`, `CollectionPage`, `BreadcrumbList`, `TechArticle`).

---

## Tech Stack

- **Framework**: Next.js `16.5.1` (App Router, `cacheComponents: true`)
- **UI Runtime**: React `19.3.1` (React Server Components by default; isolated `"use client"` interactive islands)
- **Language**: TypeScript `^5` (`strict: true`)
- **Styling**: Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`) with matte daylight & graphite palette tokens (`globals.css`)
- **Typography**: `Plus Jakarta Sans`, `Geist`, and `Geist Mono` (`tabular-nums`) via `next/font/google`

---

## Project Structure

```text
app/
├── layout.tsx                   # Fonts, global SEO metadata, and pre-paint theme script
├── globals.css                  # Light/Dark matte palette & adaptive SVG emblem variables
├── page.tsx                     # Curated museum landing & interactive 5-OS showcase
├── systems/page.tsx             # Full directory of operating system wings
├── os/[slug]/page.tsx           # Wing timeline workbench & metadata
├── os/[slug]/[versionId]/page.tsx # Standalone crawlable specimen dossier routes
├── sitemap.ts & robots.ts       # XML sitemap & crawler policies
src/
├── types/os.ts                  # Typed OS, Era, Kernel Track, Rolling & Sub-version interfaces
├── data/os/                     # Strictly typed datasets (android, ios, windows, macos, linux)
├── lib/archive.ts               # Filtering, accent mapping, comparison deltas & formatters
├── lib/seo.ts                   # Shared metadata & schema.org JSON-LD builders
└── components/                  # Masthead, ThemeToggle, TimelineWorkbench, Dossier, Drawer, Emblems
```

---

## Local Development

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Verification Commands

Run TypeScript type-checking, ESLint, and production build checks after changes:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

---

## Future Roadmap (Beyond OS)

Time Machine is architected to expand into broader software and computing hardware archives:

1. **Web Browsers & Engines** (`1993 – 2026`): Mosaic, Netscape, IE, Firefox, WebKit, Chromium
2. **Design & Creative Software** (`1987 – 2026`): Classic paint programs through modern collaborative vector tools
3. **Developer Tools & Languages** (`1972 – 2026`): Shells, version control, runtimes, and compilers
4. **Landmark Computing Hardware** (`1977 – 2026`): Personal computers, mobile devices, and custom silicon transitions

---

A Unit of **[BASKEYS STUDIO](https://baskeys.in)**
