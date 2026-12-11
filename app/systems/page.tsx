import type { Metadata } from "next";
import Link from "next/link";
import { ArchiveFooter } from "@/src/components/ArchiveFooter";
import { ArchiveMasthead } from "@/src/components/ArchiveMasthead";
import { ArrowUpRightIcon } from "@/src/components/Icons";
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

      <main className="w-full flex-1 px-4 py-10 sm:px-8 lg:px-14 lg:py-14 xl:px-20">
        <div className="max-w-3xl">
          <div className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
            Archive Directory
          </div>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-[-0.035em] text-ink-primary sm:text-5xl lg:text-6xl">
            Operating systems across time.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
            Time Machine preserves the design shifts, technical breakthroughs, and cultural moments of the operating systems that shaped personal and mobile computing—with browsers, creative software, and computing hardware planned next.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {OS_CATALOGS.map((catalog) => {
            const isArchived = catalog.status === "archived";
            const accent = getOSAccentClasses(catalog.slug);
            const href = `/os/${catalog.slug}`;

            return (
              <Link
                key={catalog.slug}
                href={href}
                className="group flex flex-col justify-between rounded-3xl bg-surface p-7 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-well active:scale-[0.99] sm:p-9"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-canvas transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${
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
                        ? `${catalog.versions.length} Releases Live`
                        : "Coming Soon"}
                    </span>
                  </div>

                  <h2 className="mt-6 font-display text-3xl font-semibold tracking-[-0.025em] text-ink-primary">
                    {catalog.name}
                  </h2>

                  <div className="mt-1 text-xs font-medium text-ink-muted">
                    {catalog.vendor} · {catalog.spanLabel}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {catalog.tagline}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-hairline pt-4 text-xs font-semibold text-ink-primary">
                  <span>
                    {isArchived ? "Explore Collection" : "Preview History"}
                  </span>
                  <ArrowUpRightIcon className="text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink-primary" />
                </div>
              </Link>
            );
          })}
        </div>
      </main>

      <ArchiveFooter contextLabel="All Operating System Archives" />
    </div>
  );
}
