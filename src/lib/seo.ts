import type { Metadata } from "next";
import { getVersionSpecValue } from "@/src/lib/archive";
import type { OSCatalog, OSVersion } from "@/src/types/os";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://timemachine.baskeys.in";

export const SITE_NAME = "Time Machine";
export const STUDIO_NAME = "BASKEYS STUDIO";
export const STUDIO_URL = "https://baskeys.in";
export const ARCHIVE_LAST_MODIFIED_ISO = "2026-12-11T00:00:00.000Z";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  type = "website",
}: PageMetadataOptions): Metadata {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} · ${SITE_NAME}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: `${SITE_NAME} · A Unit of ${STUDIO_NAME}`,
      locale: "en_US",
      type,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildHomeJsonLd(catalogs: readonly OSCatalog[]) {
  const liveCount = catalogs
    .filter((c) => c.status === "archived")
    .reduce((sum, c) => sum + c.versions.length, 0);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description:
          "A museum archive preserving the history of operating systems, software, and technology.",
        publisher: {
          "@type": "Organization",
          name: STUDIO_NAME,
          url: STUDIO_URL,
        },
      },
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: `${SITE_NAME} · Operating Systems & Software History`,
        description: `Archiving ${liveCount} operating system releases and distributions across Android, iOS, Microsoft Windows, macOS, and Linux.`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
    ],
  };
}

export function buildDirectoryJsonLd(catalogs: readonly OSCatalog[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: `${SITE_URL}/systems`,
    name: `All Operating Systems · ${SITE_NAME}`,
    description:
      "Directory of operating system archival wings in Time Machine.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: catalogs.map((catalog, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: catalog.name,
        url: `${SITE_URL}/os/${catalog.slug}`,
      })),
    },
  };
}

export function buildOSCatalogJsonLd(catalog: OSCatalog) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: SITE_NAME,
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "All Systems",
            item: `${SITE_URL}/systems`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: catalog.name,
            item: `${SITE_URL}/os/${catalog.slug}`,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        url: `${SITE_URL}/os/${catalog.slug}`,
        name: `${catalog.name} History (${catalog.spanLabel})`,
        description: catalog.tagline,
        creator: {
          "@type": "Organization",
          name: STUDIO_NAME,
          url: STUDIO_URL,
        },
        ...(catalog.versions.length > 0
          ? {
              mainEntity: {
                "@type": "ItemList",
                numberOfItems: catalog.versions.length,
                itemListElement: catalog.versions.map((v, idx) => ({
                  "@type": "ListItem",
                  position: idx + 1,
                  name: v.publicName,
                  url: `${SITE_URL}/os/${catalog.slug}/${v.id}`,
                })),
              },
            }
          : {}),
      },
    ],
  };
}

export function buildVersionJsonLd(
  catalog: OSCatalog,
  version: OSVersion<string>,
) {
  const url = `${SITE_URL}/os/${catalog.slug}/${version.id}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: SITE_NAME,
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: catalog.name,
            item: `${SITE_URL}/os/${catalog.slug}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: version.publicName,
            item: url,
          },
        ],
      },
      {
        "@type": "TechArticle",
        headline: `${version.publicName} (Version ${version.versionNumber})`,
        description: version.summary,
        url,
        datePublished: version.releaseDate,
        author: {
          "@type": "Organization",
          name: STUDIO_NAME,
          url: STUDIO_URL,
        },
        about: {
          "@type": "SoftwareApplication",
          name: version.publicName,
          operatingSystem: catalog.name,
          softwareVersion: `${version.versionNumber} (${getVersionSpecValue(version)})`,
        },
      },
    ],
  };
}
