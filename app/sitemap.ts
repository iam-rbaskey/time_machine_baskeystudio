import type { MetadataRoute } from "next";
import { getArchivedCatalogs, OS_CATALOGS } from "@/src/data/os";
import { ARCHIVE_LAST_MODIFIED_ISO, SITE_URL } from "@/src/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const defaultLastModified = new Date(ARCHIVE_LAST_MODIFIED_ISO);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: defaultLastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/systems`,
      lastModified: defaultLastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const osRoutes: MetadataRoute.Sitemap = OS_CATALOGS.map((catalog) => ({
    url: `${SITE_URL}/os/${catalog.slug}`,
    lastModified: defaultLastModified,
    changeFrequency: "weekly",
    priority: catalog.status === "archived" ? 0.9 : 0.6,
  }));

  const versionRoutes: MetadataRoute.Sitemap = getArchivedCatalogs().flatMap(
    (catalog) =>
      catalog.versions.map((version) => ({
        url: `${SITE_URL}/os/${catalog.slug}/${version.id}`,
        lastModified: defaultLastModified,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
  );

  return [...staticRoutes, ...osRoutes, ...versionRoutes];
}
