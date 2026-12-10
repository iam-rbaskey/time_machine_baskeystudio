import { ANDROID_ERAS, ANDROID_VERSIONS } from "@/src/data/os/android";
import type { OSCatalog, OSSlug, OSVersion } from "@/src/types/os";

export const ANDROID_CATALOG: OSCatalog = {
  slug: "android",
  indexCode: "01",
  name: "Android",
  vendor: "Google and the Open Handset Alliance",
  status: "archived",
  accentColorVar: "--accent-android",
  specFieldLabel: "API Level",
  spanLabel: "2008 – 2026",
  inceptionYear: "2008",
  tagline:
    "From the first slide-out keyboard handset to adaptive displays and on-device intelligence.",
  architectureNote:
    "Linux kernel foundation, Dalvik and ART managed runtimes, intent-based app communication, and modular updates.",
  eras: ANDROID_ERAS,
  versions: ANDROID_VERSIONS,
};

export const OS_CATALOGS: readonly OSCatalog[] = [
  ANDROID_CATALOG,
  {
    slug: "ios",
    indexCode: "02",
    name: "iOS",
    vendor: "Apple Inc.",
    status: "planned",
    accentColorVar: "--ink-secondary",
    specFieldLabel: "SDK Version",
    spanLabel: "2007 – 2026",
    inceptionYear: "2007",
    tagline:
      "Multi-touch mobile computing from iPhone OS 1.0 through the App Store era, flat typography, and Apple Intelligence.",
    architectureNote:
      "Built on the XNU hybrid kernel and Cocoa Touch frameworks, pairing hardware-tuned graphics with strict app sandboxing.",
    eras: [],
    versions: [],
    upcomingMilestones: [
      {
        year: "2007",
        title: "iPhone OS 1.0",
        note: "Capacitive multi-touch interface, mobile Safari, and visual voicemail without a third-party app store.",
      },
      {
        year: "2008",
        title: "iPhone OS 2.0",
        note: "Launch of the App Store, opening native iPhone hardware to independent software developers worldwide.",
      },
      {
        year: "2013",
        title: "iOS 7",
        note: "Sweeping departure from skeuomorphic leather and felt toward layered translucency, Control Center, and AirDrop.",
      },
      {
        year: "2020",
        title: "iOS 14",
        note: "Home Screen widgets, App Library organization, and App Tracking Transparency privacy controls.",
      },
    ],
  },
  {
    slug: "windows",
    indexCode: "03",
    name: "Windows",
    vendor: "Microsoft Corporation",
    status: "planned",
    accentColorVar: "--ink-secondary",
    specFieldLabel: "NT Build",
    spanLabel: "1985 – 2026",
    inceptionYear: "1985",
    tagline:
      "Personal computing's widest-reaching desktop timeline, from tiled MS-DOS shells and the Start menu to modern Arm laptops.",
    architectureNote:
      "Evolved from 16-bit cooperative shells over MS-DOS into the preemptive 32-bit and 64-bit Windows NT kernel.",
    eras: [],
    versions: [],
    upcomingMilestones: [
      {
        year: "1985",
        title: "Windows 1.0",
        note: "Introduced mouse-driven tiled windows, Paintbrush, and Notepad atop MS-DOS.",
      },
      {
        year: "1995",
        title: "Windows 95",
        note: "Debuted the Start menu, Taskbar, and Plug and Play hardware configuration to mainstream households.",
      },
      {
        year: "2001",
        title: "Windows XP",
        note: "Unified consumer stability onto the NT kernel with the iconic Luna interface and Bliss landscape.",
      },
      {
        year: "2021",
        title: "Windows 11",
        note: "Centered taskbar geometry, Snap Layouts windowing, DirectStorage, and Copilot+ PC architecture.",
      },
    ],
  },
  {
    slug: "macos",
    indexCode: "04",
    name: "macOS",
    vendor: "Apple Inc.",
    status: "planned",
    accentColorVar: "--ink-secondary",
    specFieldLabel: "Darwin Release",
    spanLabel: "1984 – 2026",
    inceptionYear: "1984",
    tagline:
      "Forty years of desktop craft, spanning the original Macintosh System Software, NeXTSTEP UNIX rebirth, and Apple Silicon.",
    architectureNote:
      "Transitioned from classic cooperative Macintosh System Software to the Mach and BSD-derived Darwin UNIX foundation.",
    eras: [],
    versions: [],
    upcomingMilestones: [
      {
        year: "1984",
        title: "System 1",
        note: "Brought the desktop metaphor, Finder, Trash, and overlapping bitmap windows to personal computing.",
      },
      {
        year: "2001",
        title: "Mac OS X 10.0 Cheetah",
        note: "Merged NeXTSTEP UNIX reliability with the translucent Aqua interface and Dock.",
      },
      {
        year: "2006",
        title: "Mac OS X 10.4 Tiger",
        note: "Added Spotlight search, Dashboard widgets, and spanned the PowerPC-to-Intel processor transition.",
      },
      {
        year: "2020",
        title: "macOS 11 Big Sur",
        note: "Redesigned control surfaces alongside the historic migration from Intel x86 to custom Apple Silicon.",
      },
    ],
  },
  {
    slug: "linux",
    indexCode: "05",
    name: "Linux",
    vendor: "Linux Kernel Organization",
    status: "planned",
    accentColorVar: "--ink-secondary",
    specFieldLabel: "Kernel Series",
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
