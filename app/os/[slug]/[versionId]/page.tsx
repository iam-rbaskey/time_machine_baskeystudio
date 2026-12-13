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
import {
  getAdjacentVersions,
  getVersionHeadingLabel,
  getVersionSpecValue,
} from "@/src/lib/archive";
import {
  buildPageMetadata,
  buildVersionJsonLd,
  serializeJsonLd,
} from "@/src/lib/seo";

interface SpecimenPageProps {
  params: Promise<{ slug: string; versionId: string }>;
}

export const instant = false;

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
    return buildPageMetadata({
      title: "Release Not Found",
      description: "The requested release dossier could not be found.",
      path: `/os/${slug}/${versionId}`,
    });
  }

  const { catalog, version } = match;
  return buildPageMetadata({
    title: `${version.publicName} (${version.versionNumber}) · ${catalog.name}`,
    description: `${version.summary} Released ${version.releaseDateDisplay} (${getVersionSpecValue(version)}, ${version.flagshipDevice}).`,
    path: `/os/${catalog.slug}/${version.id}`,
    type: "article",
    keywords: [
      version.publicName,
      `${catalog.name} ${version.versionNumber}`,
      version.internalCodename ?? catalog.name,
      version.flagshipDevice,
      getVersionSpecValue(version),
      `${catalog.name} history`,
    ],
  });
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
  const versionJsonLd = buildVersionJsonLd(catalog, version);

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink-primary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(versionJsonLd) }}
      />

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
            {version.publicName} · {getVersionHeadingLabel(version)}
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
                    <span>{prev.versionBadgeLabel ?? prev.versionNumber}</span>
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
                    <span>{next.versionBadgeLabel ?? next.versionNumber}</span>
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
