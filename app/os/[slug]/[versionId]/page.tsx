import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchiveFooter } from "@/src/components/ArchiveFooter";
import { ArchiveMasthead } from "@/src/components/ArchiveMasthead";
import { ChevronLeftIcon, ChevronRightIcon } from "@/src/components/Icons";
import { SpecimenDossier } from "@/src/components/SpecimenDossier";
import {
  getArchivedCatalogs,
  getOSVersion,
  OS_CATALOGS,
} from "@/src/data/os";
import { getAdjacentVersions } from "@/src/lib/archive";

interface SpecimenPageProps {
  params: Promise<{ slug: string; versionId: string }>;
}

export function generateStaticParams() {
  return getArchivedCatalogs().flatMap((catalog) =>
    catalog.versions.map((version) => ({
      slug: catalog.slug,
      versionId: version.id,
    })),
  );
}

export async function generateMetadata({
  params,
}: SpecimenPageProps): Promise<Metadata> {
  const { slug, versionId } = await params;
  const match = getOSVersion(slug, versionId);

  if (!match) {
    return { title: "Release Not Found" };
  }

  return {
    title: `${match.version.publicName} (${match.version.versionNumber}) · ${match.catalog.name}`,
    description: match.version.summary,
  };
}

export default async function SpecimenPage({ params }: SpecimenPageProps) {
  const { slug, versionId } = await params;
  const match = getOSVersion(slug, versionId);

  if (!match) {
    notFound();
  }

  const { catalog, version, index } = match;
  const { prev, next } = getAdjacentVersions(catalog.versions, version.id);
  const eraLabel =
    catalog.eras.find((era) => era.id === version.era)?.label ?? version.era;
  const timelineHref = `/os/${catalog.slug}?v=${version.id}`;

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink-primary">
      <ArchiveMasthead catalogs={OS_CATALOGS} activeSlug={catalog.slug} />

      <div className="border-b border-hairline bg-surface">
        <div className="flex w-full flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8 lg:px-14 xl:px-20">
          <Link
            href={timelineHref}
            className="flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-ink-primary"
          >
            <ChevronLeftIcon />
            <span>Back to {catalog.name} Timeline</span>
          </Link>

          <span className="text-xs text-ink-muted">
            {version.publicName} · Version {version.versionNumber}
          </span>
        </div>
      </div>

      <main className="flex-1 bg-canvas">
        <SpecimenDossier
          catalog={catalog}
          version={version}
          specimenNumber={index + 1}
          totalSpecimens={catalog.versions.length}
          eraLabel={eraLabel}
          actionsSlot={
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href={timelineHref}
                className="rounded-full border border-strong bg-canvas px-4 py-2 text-xs font-medium text-ink-primary hover:border-ink-primary"
              >
                Open in Timeline
              </Link>

              <div className="flex overflow-hidden rounded-full border border-strong bg-canvas divide-x divide-hairline">
                {prev ? (
                  <Link
                    href={`/os/${catalog.slug}/${prev.id}`}
                    className="flex items-center gap-1 px-3 py-2 text-xs font-medium text-ink-primary hover:bg-well"
                  >
                    <ChevronLeftIcon />
                    <span>{prev.versionNumber}</span>
                  </Link>
                ) : (
                  <span className="flex items-center gap-1 px-3 py-2 text-xs text-ink-muted">
                    <ChevronLeftIcon />
                    <span>Start</span>
                  </span>
                )}

                {next ? (
                  <Link
                    href={`/os/${catalog.slug}/${next.id}`}
                    className="flex items-center gap-1 px-3 py-2 text-xs font-medium text-ink-primary hover:bg-well"
                  >
                    <span>{next.versionNumber}</span>
                    <ChevronRightIcon />
                  </Link>
                ) : (
                  <span className="flex items-center gap-1 px-3 py-2 text-xs text-ink-muted">
                    <span>Latest</span>
                    <ChevronRightIcon />
                  </span>
                )}
              </div>
            </div>
          }
        />
      </main>

      <ArchiveFooter
        contextLabel={`${catalog.name} · ${version.publicName} (${version.versionNumber})`}
      />
    </div>
  );
}
