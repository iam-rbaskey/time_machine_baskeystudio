import type { Metadata } from "next";
import Link from "next/link";
import { ArchiveFooter } from "@/src/components/ArchiveFooter";
import { ArchiveMasthead } from "@/src/components/ArchiveMasthead";
import { ArrowUpRightIcon } from "@/src/components/Icons";
import {
  ScrollDepthReveal,
  Tilt3DFrame,
} from "@/src/components/MotionPrimitives";
import { OSLogo } from "@/src/components/OSLogo";
import { OS_CATALOGS } from "@/src/data/os";
import { getOSAccentClasses } from "@/src/lib/archive";
import {
  buildDirectoryJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from "@/src/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "All Operating Systems",
  description:
    "Browse every operating system wing in Time Machine: Android (2008–2026), iOS (2007–2026), Microsoft Windows (1985–2026), macOS (1984–2026), and Linux (1991–2026).",
  path: "/systems",
  keywords: [
    "All Operating Systems",
    "Android timeline",
    "iOS timeline",
    "Windows timeline",
    "macOS timeline",
    "Linux timeline",
    "Time Machine archive",
  ],
});

export default function SystemsPage() {
  const directoryJsonLd = buildDirectoryJsonLd(OS_CATALOGS);

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink-primary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(directoryJsonLd) }}
      />

      <ArchiveMasthead catalogs={OS_CATALOGS} activeSlug="systems" />

      <main className="w-full flex-1 px-4 py-8 sm:px-8 sm:py-12 lg:px-14 lg:py-14 xl:px-20">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
            Directory
          </div>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.035em] text-ink-primary sm:text-5xl lg:text-6xl">
            Pick a system to explore.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:mt-4 sm:text-base lg:text-lg">
            See how phones, desktops, and open-source software changed over time—with clear icons, famous devices, and real stories.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {OS_CATALOGS.map((catalog, idx) => {
            const isArchived = catalog.status === "archived";
            const accent = getOSAccentClasses(catalog.slug);
            const href = `/os/${catalog.slug}`;

            return (
              <ScrollDepthReveal key={catalog.slug} delayMs={idx * 45}>
                <Tilt3DFrame maxTilt={4} className="h-full">
                  <Link
                    href={href}
                    className="tm-card-interactive tm-lazy-section group flex h-full flex-col justify-between rounded-3xl bg-surface p-6 hover:bg-well sm:p-8"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className={`tm-depth-front flex h-14 w-14 items-center justify-center rounded-2xl bg-canvas transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${
                            isArchived ? accent.text : "text-ink-primary"
                          }`}
                        >
                          <OSLogo slug={catalog.slug} size={28} />
                        </div>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            isArchived
                              ? `${accent.soft} ${accent.text}`
                              : "bg-canvas text-ink-muted"
                          }`}
                        >
                          {isArchived
                            ? `${catalog.versions.length} Milestones`
                            : "Coming Soon"}
                        </span>
                      </div>

                      <h2 className="mt-6 font-display text-2xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-3xl">
                        {catalog.name}
                      </h2>

                      <div className="mt-1 text-xs font-medium text-ink-muted">
                        {catalog.vendor} · {catalog.spanLabel}
                      </div>

                      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink-secondary">
                        {catalog.tagline}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4 text-xs font-semibold text-ink-primary">
                      <span>
                        {isArchived ? "Open Timeline" : "Preview History"}
                      </span>
                      <ArrowUpRightIcon className="text-ink-muted transition-colors duration-200 group-hover:text-ink-primary" />
                    </div>
                  </Link>
                </Tilt3DFrame>
              </ScrollDepthReveal>
            );
          })}
        </div>
      </main>

      <ArchiveFooter contextLabel="All Operating System Archives" />
    </div>
  );
}
