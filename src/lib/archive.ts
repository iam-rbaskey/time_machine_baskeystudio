import type { ChangelogCategory, OSCatalog, OSVersion } from "@/src/types/os";

export const CHANGELOG_CATEGORIES: readonly ChangelogCategory[] = [
  "UI",
  "SYSTEM",
  "SECURITY",
  "HARDWARE",
  "DEVELOPER",
] as const;

export const CHANGELOG_CATEGORY_LABELS: Record<ChangelogCategory, string> = {
  UI: "Interface",
  SYSTEM: "System",
  SECURITY: "Security",
  HARDWARE: "Hardware",
  DEVELOPER: "Developer",
};

export type SortOrder = "asc" | "desc";

export function formatArchiveIndex(indexZeroBased: number): string {
  return String(indexZeroBased + 1).padStart(2, "0");
}

export function extractReleaseYear(isoDate: string): string {
  return isoDate.slice(0, 4);
}

export function getVersionSpecValue(version: OSVersion<string>): string {
  return version.specValue ?? version.apiLevel ?? `Version ${version.versionNumber}`;
}

export function getVersionShortName(
  version: OSVersion<string>,
  catalogName: string,
): string {
  if (version.shortName) {
    return version.shortName;
  }
  const prefix = `${catalogName} `;
  return version.publicName.startsWith(prefix)
    ? version.publicName.slice(prefix.length)
    : version.publicName;
}

export function formatLongReleaseDate(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map((part) => Number.parseInt(part, 10));
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const monthName = months[m - 1] ?? "";
  return `${monthName} ${d}, ${y}`;
}

export function filterVersions<TEra extends string>(
  versions: readonly OSVersion<TEra>[],
  query: string,
  eraFilter: string,
  sortOrder: SortOrder = "asc",
): OSVersion<TEra>[] {
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = versions.filter((version) => {
    if (eraFilter !== "ALL" && version.era !== eraFilter) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableSegments = [
      version.versionNumber,
      version.publicName,
      version.shortName ?? "",
      version.internalCodename ?? "",
      version.apiLevel ?? "",
      version.specValue ?? "",
      version.supportStatus?.label ?? "",
      version.supportStatus?.detail ?? "",
      version.releaseDate,
      version.releaseDateDisplay,
      formatLongReleaseDate(version.releaseDate),
      version.flagshipDevice,
      version.summary,
      version.culturalEvent.headline,
      version.culturalEvent.year,
      version.culturalEvent.story,
      ...version.headlineFeatures.flatMap((feature) => [
        feature.title,
        feature.detail,
      ]),
      ...version.changelog.flatMap((item) => [
        item.category,
        CHANGELOG_CATEGORY_LABELS[item.category],
        item.entry,
      ]),
    ];

    return searchableSegments.some((segment) =>
      segment.toLowerCase().includes(normalizedQuery),
    );
  });

  return [...filtered].sort((a, b) =>
    sortOrder === "asc"
      ? a.releaseDate.localeCompare(b.releaseDate)
      : b.releaseDate.localeCompare(a.releaseDate),
  );
}

export function getAdjacentVersions<TEra extends string>(
  versions: readonly OSVersion<TEra>[],
  activeId: string,
): {
  prev: OSVersion<TEra> | null;
  next: OSVersion<TEra> | null;
  index: number;
  total: number;
} {
  const index = versions.findIndex((item) => item.id === activeId);
  if (index === -1) {
    return { prev: null, next: null, index: -1, total: versions.length };
  }

  return {
    prev: index > 0 ? versions[index - 1] : null,
    next: index < versions.length - 1 ? versions[index + 1] : null,
    index,
    total: versions.length,
  };
}

export function parseApiRange(apiLevel: string): {
  start: number;
  end: number;
} | null {
  const matches = apiLevel.match(/\d+/g);
  if (!matches || matches.length === 0) {
    return null;
  }

  const start = Number.parseInt(matches[0], 10);
  const end = Number.parseInt(matches[matches.length - 1], 10);
  if (Number.isNaN(start) || Number.isNaN(end)) {
    return null;
  }

  return { start, end };
}

function parseUtcDate(isoDate: string): {
  year: number;
  month: number;
  day: number;
  utcMs: number;
} {
  const [y, m, d] = isoDate.split("-").map((part) => Number.parseInt(part, 10));
  return {
    year: y,
    month: m,
    day: d,
    utcMs: Date.UTC(y, m - 1, d),
  };
}

export interface VersionComparisonDelta<TEra extends string = string> {
  earlier: OSVersion<TEra>;
  later: OSVersion<TEra>;
  swapped: boolean;
  totalDays: number;
  elapsedLabel: string;
  specDeltaLabel: string;
  eraTransitionLabel: string;
  categoryCounts: {
    category: ChangelogCategory;
    earlierCount: number;
    laterCount: number;
  }[];
}

function formatEraLabel(era: string): string {
  const customMap: Record<string, string> = {
    skeuomorphic: "Skeuomorphic",
    flat: "Flat Design",
    custom: "Customization",
    intelligence: "Liquid Glass & AI",
  };
  if (customMap[era]) return customMap[era];
  if (!era) return era;
  return era.charAt(0).toUpperCase() + era.slice(1).toLowerCase();
}

export function computeVersionDelta<TEra extends string>(
  first: OSVersion<TEra>,
  second: OSVersion<TEra>,
  catalog?: Pick<OSCatalog<string>, "specComparisonKind" | "versions">,
): VersionComparisonDelta<TEra> {
  const swapped = first.releaseDate > second.releaseDate;
  const earlier = swapped ? second : first;
  const later = swapped ? first : second;

  const start = parseUtcDate(earlier.releaseDate);
  const end = parseUtcDate(later.releaseDate);

  const totalDays = Math.max(
    0,
    Math.round((end.utcMs - start.utcMs) / (1000 * 60 * 60 * 24)),
  );

  let years = end.year - start.year;
  let months = end.month - start.month;
  let days = end.day - start.day;

  if (days < 0) {
    const prevMonthLastDay = new Date(
      Date.UTC(end.year, end.month - 1, 0),
    ).getUTCDate();
    days += prevMonthLastDay;
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const parts: string[] = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? "year" : "years"}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? "month" : "months"}`);
  if (parts.length === 0) parts.push(`${days} ${days === 1 ? "day" : "days"}`);
  const elapsedLabel = `${parts.join(", ")} (${totalDays.toLocaleString("en-US")} days)`;

  let specDeltaLabel = `${getVersionSpecValue(earlier)} to ${getVersionSpecValue(later)}`;

  if (catalog?.specComparisonKind === "api" && earlier.apiLevel && later.apiLevel) {
    const startApi = parseApiRange(earlier.apiLevel);
    const endApi = parseApiRange(later.apiLevel);
    if (startApi && endApi) {
      const jump = endApi.end - startApi.start;
      specDeltaLabel =
        jump === 0
          ? "Same API generation"
          : `${Math.abs(jump)} ${Math.abs(jump) === 1 ? "API level" : "API levels"} apart`;
    }
  } else if (catalog?.versions && catalog.versions.length > 0) {
    const earlierIdx = catalog.versions.findIndex((v) => v.id === earlier.id);
    const laterIdx = catalog.versions.findIndex((v) => v.id === later.id);
    if (earlierIdx !== -1 && laterIdx !== -1) {
      const steps = Math.abs(laterIdx - earlierIdx);
      const hasYearJump =
        Number.parseInt(earlier.versionNumber, 10) <= 18 &&
        Number.parseInt(later.versionNumber, 10) >= 26;
      specDeltaLabel = hasYearJump
        ? `${steps} major releases apart (includes 18 to 26 year jump)`
        : steps === 0
          ? "Same major release"
          : `${steps} major ${steps === 1 ? "release" : "releases"} apart`;
    }
  }

  const eraTransitionLabel =
    earlier.era === later.era
      ? `Both in ${formatEraLabel(earlier.era)}`
      : `${formatEraLabel(earlier.era)} to ${formatEraLabel(later.era)}`;

  const categoryCounts = CHANGELOG_CATEGORIES.map((category) => ({
    category,
    earlierCount: earlier.changelog.filter((c) => c.category === category).length,
    laterCount: later.changelog.filter((c) => c.category === category).length,
  }));

  return {
    earlier,
    later,
    swapped,
    totalDays,
    elapsedLabel,
    specDeltaLabel,
    eraTransitionLabel,
    categoryCounts,
  };
}
