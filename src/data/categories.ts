import { OS_CATALOGS } from "@/src/data/os";

export interface ArchiveCategoryItem {
  id: string;
  label: string;
  href: string;
  slug?: string;
}

export interface ArchiveCategory {
  id: string;
  code: string;
  label: string;
  shortLabel: string;
  href: string;
  span: string;
  status: "live" | "planned";
  description: string;
  items: readonly ArchiveCategoryItem[];
}

export const ARCHIVE_CATEGORIES: readonly ArchiveCategory[] = [
  {
    id: "operating-systems",
    code: "00",
    label: "Operating Systems",
    shortLabel: "Systems",
    href: "/systems",
    span: "1984 – 2026",
    status: "live",
    description:
      "Mobile, desktop, workstation, and open-source kernel histories spanning Android, iOS, Windows, macOS, and Linux.",
    items: OS_CATALOGS.map((catalog) => ({
      id: catalog.slug,
      label: catalog.name,
      href: `/os/${catalog.slug}`,
      slug: catalog.slug,
    })),
  },
  {
    id: "web-browsers",
    code: "01",
    label: "Web Browsers & Engines",
    shortLabel: "Browsers",
    href: "/systems",
    span: "1993 – 2026",
    status: "planned",
    description:
      "Mosaic, Netscape, Internet Explorer, Firefox, WebKit, and Chromium—tracing how the document web became an application runtime.",
    items: [],
  },
  {
    id: "creative-software",
    code: "02",
    label: "Design & Creative Software",
    shortLabel: "Software",
    href: "/systems",
    span: "1987 – 2026",
    status: "planned",
    description:
      "Early bitmap paint editors, Illustrator, Photoshop, Sketch, and collaborative vector tools that changed visual craft.",
    items: [],
  },
  {
    id: "developer-tools",
    code: "03",
    label: "Developer Tools & Languages",
    shortLabel: "Dev Tools",
    href: "/systems",
    span: "1972 – 2026",
    status: "planned",
    description:
      "Unix shells, source control milestones, compilers, Node.js, TypeScript, and modern local-first toolchains.",
    items: [],
  },
  {
    id: "computing-hardware",
    code: "04",
    label: "Landmark Computing Hardware",
    shortLabel: "Hardware",
    href: "/systems",
    span: "1977 – 2026",
    status: "planned",
    description:
      "Personal computers, early smartphones, handheld gaming devices, and custom silicon transitions paired with their software.",
    items: [],
  },
] as const;

export function getLiveCategories(): readonly ArchiveCategory[] {
  return ARCHIVE_CATEGORIES.filter((cat) => cat.status === "live");
}

export function getPlannedCategories(): readonly ArchiveCategory[] {
  return ARCHIVE_CATEGORIES.filter((cat) => cat.status === "planned");
}

/**
 * When only one category ("Operating Systems") is live, the desktop masthead surfaces
 * its individual wings directly. Once more categories become live in the future,
 * the navbar automatically switches to listing strictly category names to prevent crowding.
 */
export function isCategoryOnlyNavMode(): boolean {
  return getLiveCategories().length > 1;
}
