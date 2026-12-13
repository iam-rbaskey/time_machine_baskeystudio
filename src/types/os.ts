export type AndroidEra = "genesis" | "holo" | "material" | "modern";
export type IOSEra = "skeuomorphic" | "flat" | "custom" | "intelligence";
export type WindowsEra = "dos-shell" | "dual-track" | "unified-nt" | "waas-ai";
export type MacOSEra = "classic-mac" | "big-cats" | "california" | "silicon-glass";
export type LinuxEra =
  | "kernel-genesis"
  | "kernel-enterprise"
  | "kernel-modern"
  | "distro-roots"
  | "distro-modern";

export type ReleaseModel =
  | "fixed"
  | "lts"
  | "rolling"
  | "source"
  | "immutable"
  | "kernel";

export type ChangelogCategory =
  | "UI"
  | "SYSTEM"
  | "SECURITY"
  | "HARDWARE"
  | "DEVELOPER";

export type OSSlug = "android" | "ios" | "windows" | "macos" | "linux";

export interface OSFeature {
  title: string;
  detail: string;
}

export interface OSChangelogEntry {
  category: ChangelogCategory;
  entry: string;
}

export interface OSCulturalEvent {
  headline: string;
  year: string;
  story: string;
}

export interface OSSupportStatus {
  state: "active" | "extended-security" | "legacy";
  label: string;
  detail: string;
}

export interface OSLineageTrack {
  id: string;
  label: string;
}

export interface OSSubVersion {
  version: string;
  span: string;
  detail: string;
}

export interface OSMediaAsset {
  src: string;
  alt: string;
  label: string;
  caption?: string;
  kind: "photo" | "studio";
  credit?: string;
  creditUrl?: string;
}

export interface OSVersion<TEra extends string = AndroidEra> {
  id: string; // e.g., "android-1-0", "ios-7", "win-95"
  versionNumber: string; // e.g., "1.0", "4.4", "17", "26", "95", "Rolling"
  versionBadgeLabel?: string; // Overrides default "v{versionNumber}" chip on cards (e.g., "Rolling", "k7.3", "13 Trixie")
  releaseModel?: ReleaseModel;
  packageFormat?: string; // e.g., ".deb (apt)", ".rpm (dnf)", "pacman"
  foundedSpan?: string; // e.g., "Founded 2002 · Continuous Rolling"
  publicName: string; // e.g., "Android KitKat", "iOS 26", "Windows 95"
  shortName?: string; // e.g., "KitKat", "iOS 26", "Windows 95"
  internalCodename: string | null; // e.g., "Key Lime Pie", "Alpine", "Chicago"
  apiLevel?: string; // Android-specific API range
  specValue?: string; // Generalized spec string (SDK, kernel/build, etc.)
  releaseDate: string; // ISO "2008-09-23"
  releaseDateDisplay: string; // "23 Sep 2008"
  endOfSupport?: string; // e.g., "Dec 31, 2001", "Active (26H2: Oct 10, 2028)"
  era: TEra;
  lineageTrack?: OSLineageTrack;
  subVersions?: readonly OSSubVersion[];
  flagshipDevice: string; // Launch hardware or platform target
  deviceImage?: OSMediaAsset;
  releaseImage?: OSMediaAsset;
  supportStatus?: OSSupportStatus;
  versionJumpNote?: string;
  summary: string; // 2 concise editorial sentences
  headlineFeatures: OSFeature[]; // 4–6 concrete features
  changelog: OSChangelogEntry[]; // 4–6 specific technical changes
  culturalEvent: OSCulturalEvent;
}

export interface OSEraDefinition {
  id: string;
  code: string;
  label: string;
  span: string;
  description: string;
}

export interface OSNamingShift {
  span: string;
  label: string;
  detail: string;
}

export interface PlannedMilestonePreview {
  year: string;
  title: string;
  note: string;
}

export interface OSCatalog<TEra extends string = string> {
  slug: OSSlug;
  indexCode: string;
  name: string;
  vendor: string;
  status: "archived" | "planned";
  accentColorVar: string;
  specFieldLabel: string;
  specComparisonKind: "api" | "sdk" | "kernel";
  heroHeadline?: string;
  spanLabel: string;
  inceptionYear: string;
  tagline: string;
  architectureNote: string;
  namingShifts?: readonly OSNamingShift[];
  shiftsHeading?: string;
  trackFilterLabel?: string;
  parallelTracks?: readonly {
    id: string;
    label: string;
    span: string;
    description: string;
  }[];
  eras: readonly OSEraDefinition[];
  versions: readonly OSVersion<TEra>[];
  upcomingMilestones?: readonly PlannedMilestonePreview[];
}
