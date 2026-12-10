export type AndroidEra = "genesis" | "holo" | "material" | "modern";
export type IOSEra = "skeuomorphic" | "flat" | "custom" | "intelligence";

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

export interface OSVersion<TEra extends string = AndroidEra> {
  id: string; // e.g., "android-1-0", "ios-7"
  versionNumber: string; // e.g., "1.0", "4.4", "17", "26"
  publicName: string; // e.g., "Android KitKat", "iOS 26"
  shortName?: string; // e.g., "KitKat", "iOS 26"
  internalCodename: string | null; // e.g., "Key Lime Pie", "Project Purple"
  apiLevel?: string; // Android-specific API range (e.g., "API 19–20")
  specValue?: string; // Generalized spec string for OSes without API levels
  releaseDate: string; // ISO "2008-09-23"
  releaseDateDisplay: string; // "23 Sep 2008"
  era: TEra;
  flagshipDevice: string; // e.g., "HTC Dream (T-Mobile G1)", "iPhone 4"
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
  specComparisonKind: "api" | "sdk";
  heroHeadline?: string;
  spanLabel: string;
  inceptionYear: string;
  tagline: string;
  architectureNote: string;
  namingShifts?: readonly OSNamingShift[];
  eras: readonly OSEraDefinition[];
  versions: readonly OSVersion<TEra>[];
  upcomingMilestones?: readonly PlannedMilestonePreview[];
}
