import { ANDROID_ERAS, ANDROID_VERSIONS } from "@/src/data/os/android";
import { IOS_ERAS, IOS_NAMING_SHIFTS, IOS_VERSIONS } from "@/src/data/os/ios";
import {
  MACOS_ERAS,
  MACOS_NAMING_SHIFTS,
  MACOS_VERSIONS,
} from "@/src/data/os/macos";
import {
  WINDOWS_ERAS,
  WINDOWS_LINEAGE_SHIFTS,
  WINDOWS_PARALLEL_TRACKS,
  WINDOWS_VERSIONS,
} from "@/src/data/os/windows";
import type { OSCatalog, OSSlug, OSVersion } from "@/src/types/os";

export const ANDROID_CATALOG: OSCatalog = {
  slug: "android",
  indexCode: "01",
  name: "Android",
  vendor: "Google and the Open Handset Alliance",
  status: "archived",
  accentColorVar: "--accent-android",
  specFieldLabel: "API Level",
  specComparisonKind: "api",
  heroHeadline: "Every Android release from 1.0 to today.",
  spanLabel: "2008 – 2026",
  inceptionYear: "2008",
  tagline:
    "From the first slide-out keyboard handset to adaptive displays and on-device intelligence.",
  architectureNote:
    "Linux kernel foundation, Dalvik and ART managed runtimes, intent-based app communication, and modular updates.",
  eras: ANDROID_ERAS,
  versions: ANDROID_VERSIONS,
};

export const IOS_CATALOG: OSCatalog = {
  slug: "ios",
  indexCode: "02",
  name: "iOS",
  vendor: "Apple Inc.",
  status: "archived",
  accentColorVar: "--accent-ios",
  specFieldLabel: "Platform Generation",
  specComparisonKind: "sdk",
  heroHeadline: "From Project Purple to Liquid Glass and Siri AI.",
  spanLabel: "2007 – 2026",
  inceptionYear: "2007",
  tagline:
    "Multi-touch mobile computing from iPhone OS 1 through flat typography, Dynamic Island, and unified year-based iOS 26 and 27.",
  architectureNote:
    "Built on the Darwin and XNU hybrid kernel (Project Purple), Cocoa Touch UIKit and SwiftUI frameworks, strict app sandboxing, and Secure Enclave biometrics.",
  namingShifts: IOS_NAMING_SHIFTS,
  eras: IOS_ERAS,
  versions: IOS_VERSIONS,
};

export const WINDOWS_CATALOG: OSCatalog = {
  slug: "windows",
  indexCode: "03",
  name: "Windows",
  vendor: "Microsoft Corporation",
  status: "archived",
  accentColorVar: "--accent-windows",
  specFieldLabel: "Kernel Track",
  specComparisonKind: "kernel",
  heroHeadline: "From 16-bit DOS shells to parallel 9x/NT and AI-era PCs.",
  spanLabel: "1985 – 2026",
  inceptionYear: "1985",
  tagline:
    "Forty-one years of desktop computing—spanning MS-DOS shells, the 9x/NT split, XP's unification, and Windows 11 26H2.",
  architectureNote:
    "Evolved from 16-bit cooperative MS-DOS shells and the dual-track 9x/NT split (1993–2001) onto Dave Cutler's unified 32-bit/64-bit NT kernel.",
  namingShifts: WINDOWS_LINEAGE_SHIFTS,
  parallelTracks: WINDOWS_PARALLEL_TRACKS,
  eras: WINDOWS_ERAS,
  versions: WINDOWS_VERSIONS,
};

export const MACOS_CATALOG: OSCatalog = {
  slug: "macos",
  indexCode: "04",
  name: "macOS",
  vendor: "Apple Inc.",
  status: "archived",
  accentColorVar: "--accent-macos",
  specFieldLabel: "Darwin & Architecture",
  specComparisonKind: "sdk",
  heroHeadline: "From the 1984 desktop metaphor to Apple Silicon and Liquid Glass.",
  spanLabel: "1984 – 2026",
  inceptionYear: "1984",
  tagline:
    "Forty-two years of Mac computing—spanning System 1–9, NeXTSTEP Darwin Big Cats, California landmarks, and Apple Silicon.",
  architectureNote:
    "Transitioned from cooperative Macintosh Toolbox ROMs (68k and PowerPC) to the Mach and BSD-derived Darwin XNU kernel across Intel x86-64 and ARM64 Apple Silicon.",
  namingShifts: MACOS_NAMING_SHIFTS,
  eras: MACOS_ERAS,
  versions: MACOS_VERSIONS,
};

export const OS_CATALOGS: readonly OSCatalog[] = [
  ANDROID_CATALOG,
  IOS_CATALOG,
  WINDOWS_CATALOG,
  MACOS_CATALOG,
  {
    slug: "linux",
    indexCode: "05",
    name: "Linux",
    vendor: "Linux Kernel Organization",
    status: "planned",
    accentColorVar: "--ink-secondary",
    specFieldLabel: "Kernel Series",
    specComparisonKind: "sdk",
    spanLabel: "1991 – 2026",
    inceptionYear: "1991",
    tagline:
      "The open-source kernel that began as a university hobby post and quietly came to run clouds, supercomputers, and phones.",
    architectureNote:
      "Monolithic modular UNIX-like kernel maintained globally under GPLv2, powering servers, containers, and Android.",
    eras: [],
    versions: [],
    upcomingMilestones: [
      {
        year: "1991",
        title: "Linux 0.01",
        note: "Linus Torvalds shared the initial 10,239-line kernel prototype on comp.os.minix in Helsinki.",
      },
      {
        year: "1994",
        title: "Linux 1.0",
        note: "Reached production stability for x86 workstations with networking and X Window System compatibility.",
      },
      {
        year: "2003",
        title: "Linux 2.6",
        note: "Introduced the O(1) scheduler, preemptive kernel paths, and modern enterprise hardware scaling.",
      },
      {
        year: "2022",
        title: "Linux 6.x",
        note: "Brought Rust kernel module infrastructure, modern memory management, and broad ARM64 optimization.",
      },
    ],
  },
];

export function getOSCatalog(slug: string): OSCatalog | undefined {
  return OS_CATALOGS.find((catalog) => catalog.slug === slug);
}

export function getArchivedCatalogs(): readonly OSCatalog[] {
  return OS_CATALOGS.filter((catalog) => catalog.status === "archived");
}

export function getOSVersion(
  slug: OSSlug | string,
  versionId: string,
): { catalog: OSCatalog; version: OSVersion<string>; index: number } | undefined {
  const catalog = getOSCatalog(slug);
  if (!catalog) {
    return undefined;
  }

  const index = catalog.versions.findIndex((item) => item.id === versionId);
  if (index === -1) {
    return undefined;
  }

  return {
    catalog,
    version: catalog.versions[index],
    index,
  };
}
