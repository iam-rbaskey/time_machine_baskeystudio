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

const FUTURE_TECH_COLLECTIONS = [
  {
    code: "01",
    title: "Web Browsers & Engines",
    span: "1993 – 2026",
    description:
      "Mosaic, Netscape, Internet Explorer, Firefox, WebKit, and Chromium—tracing how the document web became an application runtime.",
  },
  {
    code: "02",
    title: "Design & Creative Software",
    span: "1987 – 2026",
    description:
      "Early bitmap paint editors, Illustrator, Photoshop, Sketch, and collaborative vector tools that changed visual craft.",
  },
  {
    code: "03",
    title: "Developer Tools & Languages",
    span: "1972 – 2026",
    description:
      "Unix shells, source control milestones, compilers, Node.js, TypeScript, and modern local-first toolchains.",
  },
  {
    code: "04",
    title: "Landmark Computing Hardware",
    span: "1977 – 2026",
    description:
      "Personal computers, early smartphones, handheld gaming devices, and custom silicon transitions paired with their software.",
  },
] as const;

export default function LandingPage() {
  const archivedCatalogs = getArchivedCatalogs();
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

      <main className="flex w-full flex-1 flex-col gap-10 px-4 py-10 sm:px-8 lg:gap-14 lg:px-14 lg:py-16 xl:px-20">
        <section aria-label="Introduction" className="w-full">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-accent-android">
                <span>Time Machine</span>
                <span aria-hidden="true" className="text-ink-muted">
                  ·
                </span>
                <a
                  href="https://baskeys.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-secondary transition-colors hover:text-ink-primary"
                >
                  A Unit of BASKEYS STUDIO
                </a>
              </div>

              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.04] tracking-[-0.035em] text-ink-primary sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
                A living museum of the software and technology that shaped today.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-[1.7] text-ink-secondary sm:text-lg">
                Software moves so fast that entire eras disappear behind overnight updates. Time Machine exists to preserve those turning points—starting with operating systems and growing into browsers, creative software, developer tools, and landmark hardware.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/os/android"
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink-primary px-6 py-3 text-sm font-medium text-canvas transition-transform duration-150 hover:opacity-90 active:scale-[0.98]"
                >
                  <span>Explore Android</span>
                  <ChevronRightIcon />
                </Link>

                <Link
                  href="/os/ios"
                  className="inline-flex items-center gap-1.5 rounded-full border border-strong bg-canvas px-6 py-3 text-sm font-medium text-ink-primary transition-colors hover:border-ink-primary hover:bg-surface"
                >
                  <span>Explore iOS</span>
                  <ChevronRightIcon />
                </Link>

                <Link
                  href="/os/windows"
                  className="inline-flex items-center gap-1.5 rounded-full border border-strong bg-canvas px-6 py-3 text-sm font-medium text-ink-primary transition-colors hover:border-ink-primary hover:bg-surface"
                >
                  <span>Explore Windows</span>
                  <ChevronRightIcon />
                </Link>

                <Link
                  href="/os/macos"
                  className="inline-flex items-center gap-1.5 rounded-full border border-strong bg-canvas px-6 py-3 text-sm font-medium text-ink-primary transition-colors hover:border-ink-primary hover:bg-surface"
                >
                  <span>Explore macOS</span>
                  <ChevronRightIcon />
                </Link>

                <Link
                  href="/os/linux"
                  className="inline-flex items-center gap-1.5 rounded-full border border-strong bg-canvas px-6 py-3 text-sm font-medium text-ink-primary transition-colors hover:border-ink-primary hover:bg-surface"
                >
                  <span>Explore Linux</span>
                  <ChevronRightIcon />
                </Link>

                <Link
                  href="/systems"
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-medium text-ink-secondary transition-colors hover:text-ink-primary"
                >
                  <span>All Wings</span>
                  <ArrowUpRightIcon />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 lg:mt-12 lg:grid-cols-4">
            <div className="flex min-h-[140px] flex-col items-center justify-center rounded-2xl bg-surface p-5 text-center sm:min-h-[152px] sm:p-6">
              <div className="font-display text-3xl font-semibold tracking-[-0.04em] text-ink-primary tabular-nums sm:text-4xl lg:text-5xl">
                {totalLiveReleases}
              </div>
              <div className="mt-2 text-xs font-medium text-ink-secondary sm:text-sm">
                Releases Live Now
              </div>
            </div>

            <div className="flex min-h-[140px] flex-col items-center justify-center rounded-2xl bg-surface p-5 text-center sm:min-h-[152px] sm:p-6">
              <div className="whitespace-nowrap font-display text-2xl font-semibold tracking-[-0.04em] text-ink-primary tabular-nums sm:text-4xl lg:text-5xl">
                1984–26
              </div>
              <div className="mt-2 text-xs font-medium text-ink-secondary sm:text-sm">
                Forty-Two Years Tracked
              </div>
            </div>

            <div className="flex min-h-[140px] flex-col items-center justify-center rounded-2xl bg-surface p-5 text-center sm:min-h-[152px] sm:p-6">
              <div className="font-display text-3xl font-semibold tracking-[-0.04em] text-ink-primary tabular-nums sm:text-4xl lg:text-5xl">
                {archivedCatalogs.length} of {OS_CATALOGS.length}
              </div>
              <div className="mt-2 text-xs font-medium text-ink-secondary sm:text-sm">
                All Five OS Wings Live
              </div>
            </div>

            <div className="flex min-h-[140px] flex-col items-center justify-center rounded-2xl bg-surface p-5 text-center sm:min-h-[152px] sm:p-6">
              <div className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink-primary sm:text-3xl">
                Beyond OS
              </div>
              <div className="mt-2 text-xs font-medium text-ink-secondary sm:text-sm">
                Software & Tech Next
              </div>
            </div>
          </div>
        </section>

        <LandingArchivePreview collections={featuredCollections} />

        <section
          aria-label="Why Time Machine exists"
          className="grid grid-cols-1 gap-5 lg:grid-cols-2"
        >
          <div className="flex flex-col justify-between rounded-3xl bg-surface p-7 sm:p-10 lg:p-12">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.06em] text-accent-event">
                Why It Exists
              </div>
              <h2 className="mt-2.5 font-display text-2xl font-semibold leading-tight tracking-[-0.025em] text-ink-primary sm:text-3xl">
                Preserving context, not just version numbers.
              </h2>
              <p className="mt-4 text-sm leading-[1.7] text-ink-secondary sm:text-base">
                Changelogs alone miss why a release mattered. Time Machine connects each milestone to the phone or computer it launched on, the visual emblem that represented it, and the cultural moment happening around it—so anyone can understand how computing actually changed.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-canvas p-4">
                <div className="text-xs font-semibold text-ink-primary">
                  Visual Iconography
                </div>
                <div className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  Custom vector emblems crafted for every OS release and distribution milestone.
                </div>
              </div>
              <div className="rounded-2xl bg-canvas p-4">
                <div className="text-xs font-semibold text-ink-primary">
                  Side-by-Side Diffs
                </div>
                <div className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  Compare generations across years, kernel tracks, and launch hardware.
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl bg-surface p-7 sm:p-10 lg:p-12">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.06em] text-accent-android">
                Expanding Scope
              </div>
              <h2 className="mt-2.5 font-display text-2xl font-semibold leading-tight tracking-[-0.025em] text-ink-primary sm:text-3xl">
                Starting with Operating Systems. Built for all of tech history.
              </h2>
              <p className="mt-4 text-sm leading-[1.7] text-ink-secondary sm:text-base">
                Android, iOS, Microsoft Windows, macOS, and Linux are all live in Time Machine today. Beyond operating systems, the archive is structured to welcome histories of web browsers, creative software, developer platforms, and defining consumer hardware.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-canvas px-5 py-4">
              <div>
                <div className="text-xs font-medium text-ink-muted">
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

        <section aria-label="Operating system archives">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-3xl">
                Operating System Wings
              </h2>
              <p className="mt-1 text-sm text-ink-secondary">
                Android, iOS, Windows, macOS, and Linux are all open to explore
              </p>
            </div>

            <Link
              href="/systems"
              className="inline-flex items-center gap-1 text-sm font-medium text-ink-primary hover:underline"
            >
              <span>View Full Directory</span>
              <ChevronRightIcon />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {OS_CATALOGS.map((catalog) => {
              const isArchived = catalog.status === "archived";
              const accent = getOSAccentClasses(catalog.slug);
              return (
                <Link
                  key={catalog.slug}
                  href={`/os/${catalog.slug}`}
                  className="group flex flex-col justify-between rounded-2xl bg-surface p-6 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-well active:scale-[0.99]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl bg-canvas transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${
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
                        ? `${catalog.versions.length} Releases`
                        : "Preview Wing"}
                    </span>
                    <ChevronRightIcon className="transition-transform duration-200 group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section aria-label="Future technology and software archives">
          <div className="mb-5">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-3xl">
              Beyond Operating Systems
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Future technology and software collections planned for Time Machine
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FUTURE_TECH_COLLECTIONS.map((item) => (
              <div
                key={item.code}
                className="flex flex-col justify-between rounded-2xl bg-surface p-6"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-medium text-accent-spec">
                      {item.span}
                    </span>
                    <span className="text-ink-muted">Planned</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold tracking-[-0.02em] text-ink-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <ArchiveFooter contextLabel="Operating Systems & Software History" />
    </div>
  );
}
