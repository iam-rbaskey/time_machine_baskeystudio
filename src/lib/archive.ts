import type {
  ChangelogCategory,
  OSCatalog,
  OSSlug,
  OSVersion,
} from "@/src/types/os";

export interface OSAccentClasses {
  text: string;
  bg: string;
  soft: string;
}

const ACCENT_BY_SLUG: Record<OSSlug, OSAccentClasses> = {
  android: {
    text: "text-accent-android",
    bg: "bg-accent-android",
    soft: "bg-accent-android-soft",
  },
  ios: {
    text: "text-accent-ios",
    bg: "bg-accent-ios",
    soft: "bg-accent-ios-soft",
  },
  windows: {
    text: "text-accent-windows",
    bg: "bg-accent-windows",
    soft: "bg-accent-windows-soft",
  },
  macos: {
    text: "text-accent-macos",
    bg: "bg-accent-macos",
    soft: "bg-accent-macos-soft",
  },
  linux: {
    text: "text-accent-linux",
    bg: "bg-accent-linux",
    soft: "bg-accent-linux-soft",
  },
};

export function getOSAccentClasses(slug: OSSlug): OSAccentClasses {
  return ACCENT_BY_SLUG[slug];
}

export const CHANGELOG_CATEGORIES: readonly ChangelogCategory[] = [
  "UI",
  "SYSTEM",
  "SECURITY",
  "HARDWARE",
  "DEVELOPER",
] as const;

export const CHANGELOG_CATEGORY_LABELS: Record<ChangelogCategory, string> = {
  UI: "Look & Design",
  SYSTEM: "Speed & Core",
  SECURITY: "Safety & Privacy",
  HARDWARE: "Devices",
  DEVELOPER: "For Builders",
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

export function getVersionBadgeLabel(version: OSVersion<string>): string {
  if (version.versionBadgeLabel) {
    return version.versionBadgeLabel;
  }
  if (version.releaseModel === "rolling" || version.releaseModel === "source") {
    return "Rolling";
  }
  return `v${version.versionNumber}`;
}

export function getVersionHeadingLabel(version: OSVersion<string>): string {
  if (version.releaseModel === "rolling") {
    return "Rolling Release Model";
  }
  if (version.releaseModel === "source") {
    return "Rolling Source Release";
  }
  if (version.releaseModel === "immutable" && version.versionNumber.toLowerCase().includes("rolling")) {
    return "Immutable Rolling Model";
  }
  if (version.releaseModel === "kernel") {
    return `Kernel ${version.versionNumber}`;
  }
  return `Version ${version.versionNumber}`;
}

export function getVersionTimelineDateLabel(version: OSVersion<string>): string {
  return version.foundedSpan ?? formatLongReleaseDate(version.releaseDate);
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
  trackFilter: string = "ALL",
): OSVersion<TEra>[] {
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = versions.filter((version) => {
    if (eraFilter !== "ALL" && version.era !== eraFilter) {
      return false;
    }

    if (
      trackFilter !== "ALL" &&
      version.lineageTrack?.id !== trackFilter
    ) {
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
      version.endOfSupport ?? "",
      version.lineageTrack?.label ?? "",
      version.supportStatus?.label ?? "",
      version.supportStatus?.detail ?? "",
      version.releaseModel ?? "",
      version.versionBadgeLabel ?? "",
      version.packageFormat ?? "",
      version.foundedSpan ?? "",
      version.releaseDate,
      version.releaseDateDisplay,
      formatLongReleaseDate(version.releaseDate),
      version.flagshipDevice,
      version.summary,
      version.culturalEvent.headline,
      version.culturalEvent.year,
      version.culturalEvent.story,
      ...(version.subVersions ?? []).flatMap((sv) => [
        sv.version,
        sv.span,
        sv.detail,
      ]),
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
    "dos-shell": "DOS Graphical Shell",
    "dual-track": "Dual-Track Split",
    "unified-nt": "Unified NT Desktop",
    "waas-ai": "WaaS & AI-Era PCs",
    "classic-mac": "Classic Macintosh",
    "big-cats": "Mac OS X Big Cats",
    california: "California Landmarks",
    "silicon-glass": "Apple Silicon & Liquid Glass",
    "kernel-genesis": "Kernel Genesis",
    "kernel-enterprise": "Enterprise & Cloud Kernel",
    "kernel-modern": "Memory-Safe Kernel",
    "distro-roots": "Root Distribution Families",
    "distro-modern": "Modern Distro Variants",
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
  } else if (catalog?.specComparisonKind === "kernel") {
    const earlierTrack = earlier.lineageTrack?.label;
    const laterTrack = later.lineageTrack?.label;
    if (earlierTrack && laterTrack) {
      if (earlierTrack === laterTrack) {
        specDeltaLabel = `${getVersionSpecValue(earlier)} to ${getVersionSpecValue(later)}`;
      } else {
        specDeltaLabel = `${earlierTrack} to ${laterTrack}`;
      }
    }
  } else if (catalog?.versions && catalog.versions.length > 0) {
    const earlierIdx = catalog.versions.findIndex((v) => v.id === earlier.id);
    const laterIdx = catalog.versions.findIndex((v) => v.id === later.id);
    if (earlierIdx !== -1 && laterIdx !== -1) {
      const steps = Math.abs(laterIdx - earlierIdx);
      const prevNum = Number.parseInt(earlier.versionNumber, 10);
      const nextNum = Number.parseInt(later.versionNumber, 10);
      const hasYearJump =
        !Number.isNaN(prevNum) &&
        !Number.isNaN(nextNum) &&
        prevNum <= 18 &&
        nextNum >= 26;
      const prevBranchLabel =
        later.id.startsWith("mac-os-") ? "15" : "18";
      specDeltaLabel =
        steps === 0
          ? "Same major release"
          : `${steps} major ${steps === 1 ? "release" : "releases"} apart${
              hasYearJump ? ` (includes ${prevBranchLabel} to 26 year jump)` : ""
            }`;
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
