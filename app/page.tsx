import type { Metadata } from "next";
import Link from "next/link";
import { ArchiveFooter } from "@/src/components/ArchiveFooter";
import { ArchiveMasthead } from "@/src/components/ArchiveMasthead";
import { ArrowUpRightIcon, ChevronRightIcon } from "@/src/components/Icons";
import {
  type FeaturedOSCollection,
  LandingArchivePreview,
} from "@/src/components/LandingArchivePreview";
import { OSLogo } from "@/src/components/OSLogo";
import {
  ParallaxFloatPlane,
  ScrollDepthReveal,
  Tilt3DFrame,
} from "@/src/components/MotionPrimitives";
import { ReleaseEmblem } from "@/src/components/ReleaseEmblem";
import { getPlannedCategories } from "@/src/data/categories";
import {
  ANDROID_CATALOG,
  getArchivedCatalogs,
  IOS_CATALOG,
  LINUX_CATALOG,
  MACOS_CATALOG,
  OS_CATALOGS,
  WINDOWS_CATALOG,
} from "@/src/data/os";
import { getOSAccentClasses } from "@/src/lib/archive";
import {
  buildHomeJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from "@/src/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Time Machine · Operating Systems & Software History",
  description:
    "A curated digital museum by BASKEYS STUDIO preserving the milestones, visual emblems, hardware pairings, and cultural moments of Android, iOS, Windows, macOS, Linux, and computing history.",
  path: "/",
  keywords: [
    "Time Machine",
    "Operating System History",
    "Android History 1.0 to 17",
    "iOS History 1 to 27",
    "Windows History 1.0 to 11",
    "macOS History System 1 to 27",
    "Linux Kernel 0.01 to 7.3 and Distributions",
    "Software Archive",
    "BASKEYS STUDIO",
  ],
});

const FEATURED_ANDROID_IDS = [
  "android-1-0",
  "android-1-5",
  "android-4-4",
  "android-5-0",
  "android-12",
  "android-17",
] as const;

const FEATURED_IOS_IDS = [
  "ios-1",
  "ios-4",
  "ios-7",
  "ios-11",
  "ios-26",
  "ios-27",
] as const;

const FEATURED_WINDOWS_IDS = [
  "win-1-0",
  "win-95",
  "win-xp",
  "win-7",
  "win-10",
  "win-11",
] as const;

const FEATURED_MACOS_IDS = [
  "mac-system-1",
  "mac-os-x-10-0",
  "mac-os-x-10-4",
  "mac-os-10-14",
  "mac-os-11",
  "mac-os-27",
] as const;

const FEATURED_LINUX_IDS = [
  "linux-0-01",
  "distro-debian",
  "distro-arch",
  "distro-ubuntu",
  "distro-fedora",
  "linux-7-3",
] as const;

const HERO_PARALLAX_COLUMNS = [
  {
    speed: -0.05,
    tiltDeg: -1.2,
    depthZ: 10,
    items: [
      {
        id: "mac-system-1",
        versionNumber: "1.0",
        label: "System 1",
        year: "1984",
        href: "/os/macos/mac-system-1",
      },
      {
        id: "win-95",
        versionNumber: "95",
        label: "Windows 95",
        year: "1995",
        href: "/os/windows/win-95",
      },
    ],
  },
  {
    speed: 0.06,
    tiltDeg: 1,
    depthZ: 28,
    items: [
      {
        id: "ios-1",
        versionNumber: "1",
        label: "iPhone OS 1",
        year: "2007",
        href: "/os/ios/ios-1",
      },
      {
        id: "android-1-0",
        versionNumber: "1.0",
        label: "Android 1.0",
        year: "2008",
        href: "/os/android/android-1-0",
      },
    ],
  },
  {
    speed: -0.035,
    tiltDeg: -0.8,
    depthZ: 18,
    items: [
      {
        id: "mac-os-11",
        versionNumber: "11",
        label: "macOS 11",
        year: "2020",
        href: "/os/macos/mac-os-11",
      },
      {
        id: "linux-7-3",
        versionNumber: "7.3",
        label: "Linux 7.3",
        year: "2026",
        href: "/os/linux/linux-7-3",
      },
    ],
  },
] as const;

export default function LandingPage() {
  const archivedCatalogs = getArchivedCatalogs();
  const plannedCategories = getPlannedCategories();
  const totalLiveReleases = archivedCatalogs.reduce(
    (sum, catalog) => sum + catalog.versions.length,
    0,
  );

  const featuredCollections: FeaturedOSCollection[] = [
    {
      slug: "android",
      name: ANDROID_CATALOG.name,
      versions: FEATURED_ANDROID_IDS.map((id) =>
        ANDROID_CATALOG.versions.find((item) => item.id === id),
      ).filter((item): item is NonNullable<typeof item> => Boolean(item)),
    },
    {
      slug: "ios",
      name: IOS_CATALOG.name,
      versions: FEATURED_IOS_IDS.map((id) =>
        IOS_CATALOG.versions.find((item) => item.id === id),
      ).filter((item): item is NonNullable<typeof item> => Boolean(item)),
    },
    {
      slug: "windows",
      name: WINDOWS_CATALOG.name,
      versions: FEATURED_WINDOWS_IDS.map((id) =>
        WINDOWS_CATALOG.versions.find((item) => item.id === id),
      ).filter((item): item is NonNullable<typeof item> => Boolean(item)),
    },
    {
      slug: "macos",
      name: MACOS_CATALOG.name,
      versions: FEATURED_MACOS_IDS.map((id) =>
        MACOS_CATALOG.versions.find((item) => item.id === id),
      ).filter((item): item is NonNullable<typeof item> => Boolean(item)),
    },
    {
      slug: "linux",
      name: LINUX_CATALOG.name,
      versions: FEATURED_LINUX_IDS.map((id) =>
        LINUX_CATALOG.versions.find((item) => item.id === id),
      ).filter((item): item is NonNullable<typeof item> => Boolean(item)),
    },
  ];

  const homeJsonLd = buildHomeJsonLd(OS_CATALOGS);

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink-primary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd) }}
      />

      <ArchiveMasthead catalogs={OS_CATALOGS} activeSlug="home" />

      <main className="flex w-full flex-1 flex-col gap-12 px-4 py-8 sm:gap-16 sm:px-8 sm:py-12 lg:gap-20 lg:px-14 lg:py-16 xl:px-20">
        <section aria-label="Introduction" className="w-full">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-android sm:text-xs">
                Time Machine
              </div>

              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.04] tracking-[-0.035em] text-ink-primary sm:text-5xl lg:text-6xl">
                See how everyday tech grew up.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                Explore the phones, computers, and systems that shaped daily life—explained clearly for everyone, from version 1.0 to today.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/os/android"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-ink-primary px-6 py-2.5 text-sm font-medium text-canvas transition-transform duration-150 hover:opacity-90 active:scale-[0.97]"
                >
                  <span>Start Exploring</span>
                  <ChevronRightIcon />
                </Link>

                <Link
                  href="/systems"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-strong bg-canvas px-6 py-2.5 text-sm font-medium text-ink-primary transition-colors hover:border-ink-primary hover:bg-surface active:scale-[0.97]"
                >
                  <span>All Systems</span>
                  <ArrowUpRightIcon />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                aria-label="Interactive milestone depth preview"
                className="overflow-hidden rounded-3xl bg-surface p-4 sm:p-7"
              >
                <div className="grid grid-cols-3 gap-2.5 py-2 sm:gap-4 sm:py-4">
                  {HERO_PARALLAX_COLUMNS.map((column, colIdx) => (
                    <ParallaxFloatPlane
                      key={colIdx}
                      speed={column.speed}
                      tiltDeg={column.tiltDeg}
                      depthZ={column.depthZ}
                      className={`flex flex-col gap-2.5 sm:gap-4 ${
                        colIdx === 1 ? "mt-5 sm:mt-8" : ""
                      }`}
                    >
                      {column.items.map((item) => (
                        <Tilt3DFrame key={item.id} maxTilt={7}>
                          <Link
                            href={item.href}
                            className="tm-card-interactive flex flex-col items-center rounded-2xl border border-hairline bg-canvas p-3 text-center hover:border-strong sm:p-5"
                          >
                            <div className="tm-depth-front">
                              <ReleaseEmblem
                                versionId={item.id}
                                versionNumber={item.versionNumber}
                                size="sm"
                                className="sm:h-14 sm:w-14"
                              />
                            </div>
                            <span className="mt-2.5 line-clamp-1 font-display text-[11px] font-semibold text-ink-primary sm:mt-3 sm:text-xs">
                              {item.label}
                            </span>
                            <span className="font-mono text-[10px] text-ink-muted">
                              {item.year}
                            </span>
                          </Link>
                        </Tilt3DFrame>
                      ))}
                    </ParallaxFloatPlane>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <ScrollDepthReveal delayMs={40}>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-4 lg:grid-cols-4">
              <div className="flex min-h-[104px] flex-col items-center justify-center rounded-2xl bg-surface p-4 text-center sm:min-h-[128px] sm:p-6">
                <div className="font-display text-3xl font-semibold tracking-[-0.04em] text-ink-primary tabular-nums sm:text-4xl">
                  {totalLiveReleases}
                </div>
                <div className="mt-1.5 text-xs font-medium text-ink-secondary sm:text-sm">
                  Milestones
                </div>
              </div>

              <div className="flex min-h-[104px] flex-col items-center justify-center rounded-2xl bg-surface p-4 text-center sm:min-h-[128px] sm:p-6">
                <div className="whitespace-nowrap font-display text-2xl font-semibold tracking-[-0.04em] text-ink-primary tabular-nums sm:text-4xl">
                  1984–26
                </div>
                <div className="mt-1.5 text-xs font-medium text-ink-secondary sm:text-sm">
                  Years Covered
                </div>
              </div>

              <div className="flex min-h-[104px] flex-col items-center justify-center rounded-2xl bg-surface p-4 text-center sm:min-h-[128px] sm:p-6">
                <div className="font-display text-3xl font-semibold tracking-[-0.04em] text-ink-primary tabular-nums sm:text-4xl">
                  {archivedCatalogs.length}
                </div>
                <div className="mt-1.5 text-xs font-medium text-ink-secondary sm:text-sm">
                  Platforms Live
                </div>
              </div>

              <div className="flex min-h-[104px] flex-col items-center justify-center rounded-2xl bg-surface p-4 text-center sm:min-h-[128px] sm:p-6">
                <div className="font-display text-xl font-semibold tracking-[-0.03em] text-ink-primary sm:text-3xl">
                  For Everyone
                </div>
                <div className="mt-1.5 text-xs font-medium text-ink-secondary sm:text-sm">
                  Zero Tech Jargon
                </div>
              </div>
            </div>
          </ScrollDepthReveal>
        </section>

        <LandingArchivePreview collections={featuredCollections} />

        <ScrollDepthReveal>
          <section
            aria-label="Why Time Machine exists"
            className="tm-lazy-section grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2"
          >
            <div className="flex flex-col justify-between rounded-3xl bg-surface p-6 sm:p-10">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.06em] text-accent-event">
                  Built For Everyone
                </div>
                <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.025em] text-ink-primary sm:text-3xl">
                  Why a museum for software?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  Updates wipe away old designs overnight. Time Machine preserves each era with the iconic devices people held and the real stories behind them.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-full bg-canvas px-3.5 py-1.5 text-xs font-medium text-ink-primary">
                  Custom Visual Icons
                </span>
                <span className="rounded-full bg-canvas px-3.5 py-1.5 text-xs font-medium text-ink-primary">
                  Side-by-Side Comparison
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl bg-surface p-6 sm:p-10">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.06em] text-accent-android">
                  Expanding Archive
                </div>
                <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.025em] text-ink-primary sm:text-3xl">
                  Starting with OS. Growing to all tech.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  Explore Android, iOS, Windows, macOS, and Linux today—with web browsers, creative apps, and iconic gadgets arriving next.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-canvas px-5 py-4">
                <div>
                  <div className="text-[11px] font-medium text-ink-muted">
                    A Unit of
                  </div>
                  <div className="mt-0.5 font-display text-base font-semibold text-ink-primary">
                    BASKEYS STUDIO
                  </div>
                </div>

                <a
                  href="https://baskeys.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full bg-surface px-4 py-2 text-xs font-medium text-ink-primary transition-colors hover:bg-well"
                >
                  Visit baskeys.in
                </a>
              </div>
            </div>
          </section>
        </ScrollDepthReveal>

        <ScrollDepthReveal>
          <section aria-label="Operating system archives" className="tm-lazy-section">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-3xl">
                  Choose a Platform
                </h2>
                <p className="mt-1 text-sm text-ink-secondary">
                  Five complete journeys ready to browse
                </p>
              </div>

              <Link
                href="/systems"
                className="inline-flex items-center gap-1 text-sm font-medium text-ink-primary hover:underline"
              >
                <span>View Directory</span>
                <ChevronRightIcon />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {OS_CATALOGS.map((catalog) => {
                const isArchived = catalog.status === "archived";
                const accent = getOSAccentClasses(catalog.slug);
                return (
                  <Tilt3DFrame key={catalog.slug} maxTilt={4}>
                    <Link
                      href={`/os/${catalog.slug}`}
                      className="tm-card-interactive group flex h-full flex-col justify-between rounded-2xl bg-surface p-6 hover:bg-well"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div
                            className={`tm-depth-front flex h-12 w-12 items-center justify-center rounded-xl bg-canvas transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${
                              isArchived ? accent.text : "text-ink-primary"
                            }`}
                          >
                            <OSLogo slug={catalog.slug} size={24} />
                          </div>

                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                              isArchived
                                ? `${accent.soft} ${accent.text}`
                                : "bg-canvas text-ink-muted"
                            }`}
                          >
                            {isArchived ? "Live" : "Next"}
                          </span>
                        </div>

                        <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.02em] text-ink-primary">
                          {catalog.name}
                        </h3>
                        <div className="mt-0.5 font-mono text-[11px] text-ink-muted">
                          {catalog.spanLabel}
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between text-xs font-medium text-ink-secondary group-hover:text-ink-primary">
                        <span>
                          {isArchived
                            ? `${catalog.versions.length} Milestones`
                            : "Preview"}
                        </span>
                        <ChevronRightIcon className="transition-transform duration-200 group-hover:translate-x-0.5" />
                      </div>
                    </Link>
                  </Tilt3DFrame>
                );
              })}
            </div>
          </section>
        </ScrollDepthReveal>

        <ScrollDepthReveal>
          <section aria-label="Future technology and software archives" className="tm-lazy-section pb-4">
            <div className="mb-6">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-3xl">
                Coming Soon
              </h2>
              <p className="mt-1 text-sm text-ink-secondary">
                Next chapters expanding beyond operating systems
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {plannedCategories.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl bg-surface p-6"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-medium text-accent-spec">
                        {item.span}
                      </span>
                      <span className="text-ink-muted">Next</span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold tracking-[-0.02em] text-ink-primary">
                      {item.label}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </ScrollDepthReveal>
      </main>

      <ArchiveFooter contextLabel="Operating Systems & Software History" />
    </div>
  );
}
