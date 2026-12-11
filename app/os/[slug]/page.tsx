import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchiveFooter } from "@/src/components/ArchiveFooter";
import { ArchiveMasthead } from "@/src/components/ArchiveMasthead";
import { ArrowUpRightIcon, ChevronLeftIcon } from "@/src/components/Icons";
import { OSLogo } from "@/src/components/OSLogo";
import { TimelineWorkbench } from "@/src/components/TimelineWorkbench";
import { getArchivedCatalogs, getOSCatalog, OS_CATALOGS } from "@/src/data/os";
import { getOSAccentClasses } from "@/src/lib/archive";
import {
  buildOSCatalogJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from "@/src/lib/seo";

interface OSPageProps {
  params: Promise<{ slug: string }>;
}

// OSPage branches on the URL slug at the root of the page, so there is no shared non-slug shell.
export const instant = false;

export function generateStaticParams() {
  return OS_CATALOGS.map((catalog) => ({
    slug: catalog.slug,
  }));
}

export async function generateMetadata({
  params,
}: OSPageProps): Promise<Metadata> {
  const { slug } = await params;
  const catalog = getOSCatalog(slug);

  if (!catalog) {
    return buildPageMetadata({
      title: "System Not Found",
      description: "The requested operating system wing was not found.",
      path: `/os/${slug}`,
    });
  }

  return buildPageMetadata({
    title: `${catalog.name} History (${catalog.spanLabel})`,
    description: `${catalog.tagline} Complete release timeline, icons, launch hardware, and cultural context for ${catalog.name}.`,
    path: `/os/${catalog.slug}`,
    keywords: [
      `${catalog.name} version history`,
      `${catalog.name} timeline`,
      `${catalog.name} releases`,
      catalog.vendor,
      "Time Machine",
    ],
  });
}

export default async function OSPage({ params }: OSPageProps) {
  const { slug } = await params;
  const catalog = getOSCatalog(slug);

  if (!catalog) {
    notFound();
  }

  const catalogJsonLd = buildOSCatalogJsonLd(catalog);

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink-primary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(catalogJsonLd) }}
      />

      <ArchiveMasthead catalogs={OS_CATALOGS} activeSlug={catalog.slug} />

      {catalog.status === "archived" ? (
        <TimelineWorkbench catalog={catalog} />
      ) : (
        <main className="w-full flex-1 px-4 py-10 sm:px-8 lg:px-14 lg:py-14 xl:px-20">
          <Link
            href="/systems"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-ink-primary"
          >
            <ChevronLeftIcon />
            <span>All Operating Systems</span>
          </Link>

          <section
            aria-labelledby={`wing-title-${catalog.slug}`}
            className="mt-6 rounded-3xl bg-surface p-7 sm:p-10 lg:p-14"
          >
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div className="flex items-start gap-5">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-canvas text-ink-primary">
                  <OSLogo slug={catalog.slug} size={36} />
                </div>

                <div>
                  <div className="text-xs font-medium text-ink-muted">
                    {catalog.vendor} · {catalog.spanLabel}
                  </div>
                  <h1
                    id={`wing-title-${catalog.slug}`}
                    className="mt-1 font-display text-4xl font-semibold tracking-[-0.03em] text-ink-primary sm:text-5xl lg:text-6xl"
                  >
                    {catalog.name}
                  </h1>
                </div>
              </div>

              <span className="rounded-full bg-canvas px-4 py-1.5 text-xs font-medium text-ink-secondary">
                Coming Soon to Time Machine
              </span>
            </div>

            <p className="mt-6 max-w-3xl text-base leading-[1.7] text-ink-secondary sm:text-lg">
              {catalog.tagline}
            </p>

            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted">
              {catalog.architectureNote}
            </p>
          </section>

          {catalog.upcomingMilestones && catalog.upcomingMilestones.length > 0 ? (
            <section aria-label="Planned milestone highlights" className="mt-10">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-4">
                <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink-primary sm:text-3xl">
                  Upcoming Highlights in This Wing
                </h2>
                <span className="text-xs text-ink-muted">
                  Selected historical eras slated for this archive
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {catalog.upcomingMilestones.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-3xl bg-surface p-6 sm:p-7"
                  >
                    <div className="font-mono text-xs font-medium text-accent-spec">
                      {item.year}
                    </div>
                    <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-ink-primary">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-surface p-7 sm:p-9">
            <div>
              <div className="font-display text-lg font-semibold text-ink-primary">
                Explore the live Android, iOS, Windows, and macOS collections today
              </div>
              <div className="mt-1 text-sm text-ink-secondary">
                {getArchivedCatalogs().reduce((sum, item) => sum + item.versions.length, 0)} major releases across Android (2008 – 2026), iOS (2007 – 2026), Windows (1985 – 2026), and macOS (1984 – 2026) are live to browse and compare now.
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {getArchivedCatalogs().map((item) => {
                const accent = getOSAccentClasses(item.slug);
                return (
                  <Link
                    key={item.slug}
                    href={`/os/${item.slug}`}
                    className={`flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-medium text-canvas transition-transform duration-150 hover:opacity-90 active:scale-[0.98] ${accent.bg}`}
                  >
                    <span>{item.name}</span>
                    <ArrowUpRightIcon />
                  </Link>
                );
              })}
            </div>
          </div>
        </main>
      )}

      <ArchiveFooter contextLabel={`${catalog.name} (${catalog.spanLabel})`} />
    </div>
  );
}
