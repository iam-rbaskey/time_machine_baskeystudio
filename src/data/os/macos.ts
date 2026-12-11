import type {
  MacOSEra,
  OSEraDefinition,
  OSNamingShift,
  OSVersion,
} from "@/src/types/os";

export const MACOS_NAMING_SHIFTS: readonly OSNamingShift[] = [
  {
    span: "1984 – 1996",
    label: "System Software 1 – 7",
    detail:
      "Initially shipped simply as 'System' and Finder on 400 KB floppy disks, evolving through cooperative MultiFinder multitasking and 32-bit clean addressing.",
  },
  {
    span: "1997 – 2000",
    label: "Mac OS 8 – 9",
    detail:
      "Formally rebranded to Mac OS with the 7.6 update to license Macintosh clones cleanly before modernizing with the Platinum appearance and PowerPC-only System 9.",
  },
  {
    span: "2001 – 2019",
    label: "Mac OS X, OS X & macOS 10.x",
    detail:
      "Launched version 10.0 on the NeXTSTEP Darwin UNIX kernel through Big Cats (10.0–10.7), shortened to OS X in 2012, and renamed macOS in 2016 alongside Sierra.",
  },
  {
    span: "2020 – Present",
    label: "macOS 11–15 & 26–27 Calendar Jump",
    detail:
      "Retired the two-decade '10.x' prefix with macOS 11 Big Sur for Apple Silicon, then skipped versions 16–25 after Sequoia to unify OS numbering at macOS 26 in 2025.",
  },
] as const;

export const MACOS_ERAS: readonly OSEraDefinition[] = [
  {
    id: "classic-mac",
    code: "ERA 01",
    label: "Classic Mac",
    span: "1984 – 1999",
    description:
      "From the original 128K desktop metaphor and overlapping bitmap windows through MultiFinder, TrueType typography, Platinum UI, and the Classic bridge.",
  },
  {
    id: "big-cats",
    code: "ERA 02",
    label: "Big Cats",
    span: "2001 – 2011",
    description:
      "The NeXTSTEP UNIX rebirth powered by the Darwin kernel, translucent Aqua glass, Intel Rosetta migration, Time Machine backups, and 64-bit purity.",
  },
  {
    id: "california",
    code: "ERA 03",
    label: "California Landmarks",
    span: "2012 – 2019",
    description:
      "Free annual releases integrating iCloud, Metal graphics, Yosemite flat translucency, APFS flash storage, Mojave Dark Mode, and pure 64-bit execution.",
  },
  {
    id: "silicon-glass",
    code: "ERA 04",
    label: "Silicon & Liquid Glass",
    span: "2020 – 2026",
    description:
      "M-series Apple Silicon performance, macOS 11 through 15 continuity tools, and the year-numbered Liquid Glass era of macOS 26 Tahoe and 27 Golden Gate.",
  },
] as const;

export const MACOS_VERSIONS: readonly OSVersion<MacOSEra>[] = [
  {
    id: "mac-system-1",
    versionNumber: "1.0",
    publicName: "Macintosh System 1",
    shortName: "System 1",
    internalCodename: "Macintosh System 1.0",
    specValue: "Classic Toolbox · 68k",
    releaseDate: "1984-01-24",
    releaseDateDisplay: "24 Jan 1984",
    era: "classic-mac",
    flagshipDevice: "Macintosh 128K",
    supportStatus: {
      state: "legacy",
      label: "Motorola 68000 Debut",
      detail:
        "Single-tasking ROM Toolbox and Finder 1.0 architecture designed to fit in 128 KB of RAM and a single 400 KB Sony microfloppy drive.",
    },
    summary:
      "Unveiled alongside the Macintosh 128K, System 1 brought overlapping bitmap windows, pull-down menus, and direct mouse manipulation to mainstream personal computing. Rather than typed shell commands, users dragged file icons onto printers and the corner Trash can inside an intuitive visual workspace.",
    headlineFeatures: [
      {
        title: "Desktop Metaphor, Finder & Trash",
        detail:
          "Represented disks, folders, and documents as draggable crisp monochrome icons across a virtual desktop workspace.",
      },
      {
        title: "Overlapping Windows & Menu Bar",
        detail:
          "Anchored a single persistent top menu bar with Apple Desk Accessories, File dialogs, and pixel-accurate overlapping window panes.",
      },
      {
        title: "MacPaint & MacWrite WYSIWYG Suite",
        detail:
          "Paired proportionally spaced bitmap fonts directly with ImageWriter dot-matrix print output.",
      },
      {
        title: "QuickDraw ROM Graphics Engine",
        detail:
          "Executed crisp region clipping, XOR rubber-banding, and rounded rectangles directly from a compact 64 KB ROM.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Created Finder 1.0 spatial file management, pull-down menus, radio buttons, and movable dialog alerts designed by Susan Kare and Bill Atkinson.",
      },
      {
        category: "SYSTEM",
        entry:
          "Managed single-application execution inside 128 KB RAM via Cooperative Switcher foundations and resource-fork executable bundles.",
      },
      {
        category: "HARDWARE",
        entry:
          "Controlled a 512x342 monochrome CRT display, mechanical mouse, and 400 KB 3.5-inch Sony floppy drive on an 8 MHz Motorola 68000.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Standardized Macintosh Toolbox Pascal-calling traps in ROM with dual data-fork and resource-fork Macintosh File System (MFS) storage.",
      },
    ],
    culturalEvent: {
      headline: "The '1984' Super Bowl Spot Introduces Point-and-Click Computing",
      year: "1984",
      story:
        "Two days after Ridley Scott's iconic '1984' Super Bowl XVIII commercial aired, Steve Jobs pulled the Macintosh 128K from a canvas bag at Flint Center and let it introduce itself via speech synthesis. Computing shifted permanently from amber terminal prompts to visual direct manipulation.",
    },
  },
  {
    id: "mac-system-6",
    versionNumber: "6.0",
    publicName: "System 6",
    shortName: "System 6",
    internalCodename: "System Software 6.0",
    specValue: "Classic Toolbox · MultiFinder",
    releaseDate: "1988-04-30",
    releaseDateDisplay: "30 Apr 1988",
    era: "classic-mac",
    flagshipDevice: "Macintosh SE & Macintosh II",
    summary:
      "Refining five rapid early System iterations into a lean, rock-solid platform, System 6 perfected cooperative multitasking through built-in MultiFinder. Lightweight enough to fit on a single 800 KB diskette, it anchored color Macintosh II workstations and compact classroom Macs for years.",
    headlineFeatures: [
      {
        title: "Integrated Cooperative MultiFinder",
        detail:
          "Let users run Aldus PageMaker, Word, and Finder concurrently by clicking window backgrounds or choosing applications from the Apple menu.",
      },
      {
        title: "24-Bit Color QuickDraw Support",
        detail:
          "Enabled Macintosh II nuBus graphics cards to render photographic colors while staying lean enough for black-and-white compact Macs.",
      },
      {
        title: "HFS Hierarchical Folder Trees",
        detail:
          "Consolidated nested folder hierarchies and MacroMaker keyboard automation cleanly into everyday desktop workflows.",
      },
      {
        title: "Lean 300 KB Memory Footprint",
        detail:
          "Booted briskly off dual floppy drives or early SCSI hard disks with predictable latency favored by music studios and print shops.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Stabilized MultiFinder application switching, CloseView accessibility zoom, and Color Control Panel swatch pickers.",
      },
      {
        category: "SYSTEM",
        entry:
          "Integrated background spooling via PrintMonitor so laser printing ran concurrently without locking the active application.",
      },
      {
        category: "HARDWARE",
        entry:
          "Expanded ADB keyboard and mouse bus drivers, AppleTalk Phase 2 networking, and high-density 1.44 MB FDHD SuperDrive support.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Introduced the Sound Manager API and standardized Notification Manager alerts for background utilities.",
      },
    ],
    culturalEvent: {
      headline: "Desktop Publishing Explosion Anchors Early Print & Design Studios",
      year: "1988",
      story:
        "Combined with PostScript LaserWriter printers, Aldus PageMaker, and Adobe Illustrator running smoothly under System 6 MultiFinder, the Macintosh cornered magazine layout and graphic design. Many musicians and kiosks clung to System 6 well into the 1990s for its snappy speed.",
    },
  },
  {
    id: "mac-system-7",
    versionNumber: "7.0",
    publicName: "System 7",
    shortName: "System 7",
    internalCodename: "Big Bang",
    specValue: "Classic 32-bit · 68k & PowerPC",
    releaseDate: "1991-05-13",
    releaseDateDisplay: "13 May 1991",
    era: "classic-mac",
    flagshipDevice: "Macintosh Quadra & PowerMac 6100",
    summary:
      "The largest classic Mac overhaul of its decade, System 7 made cooperative MultiFinder permanent, introduced razor-sharp TrueType outline fonts, and added desktop Aliases. Spanning six years of updates, it carried Macintosh hardware smoothly through Apple's landmark transition from Motorola 68k chips to PowerPC.",
    headlineFeatures: [
      {
        title: "Always-On Multitasking & Application Menu",
        detail:
          "Eliminated single-app mode entirely and placed a live process switcher on the right edge of the menu bar.",
      },
      {
        title: "TrueType Fonts & Virtual Memory",
        detail:
          "Rendered smooth scalable typography at any point size on screen or printer while paging hard-disk virtual memory cleanly.",
      },
      {
        title: "32-Bit Clean Addressing & Aliases",
        detail:
          "Unlocked gigabytes of virtual address space beyond the 8 MB barrier and let users place non-duplicating Alias shortcuts anywhere.",
      },
      {
        title: "QuickTime & File Sharing Extensions",
        detail:
          "Spawned modular Extensions and Control Panels folders alongside built-in peer-to-peer AppleShare networking and digital video.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Added shaded 3D color Finder windows, Drag-and-Drop AppleScript droplets, Trash persistence across reboots, and expandable folder triangles.",
      },
      {
        category: "SYSTEM",
        entry:
          "Transitioned Macintosh OS cleanly onto RISC PowerPC microprocessors starting with System 7.1.2 via transparent 68LC040 hardware emulation.",
      },
      {
        category: "HARDWARE",
        entry:
          "Dropped 1 MB Macs to embrace 68030/68040 Quadras, Color PowerBooks, and early NuBus/PCI Power Macintosh towers.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Launched Apple Events inter-application messaging, AppleScript automation, QuickDraw GX, and the Macintosh 68k-to-PowerPC Fat Binary format.",
      },
    ],
    culturalEvent: {
      headline: "RISC PowerPC Migration and Clone Licensing Birth the 'Mac OS' Name",
      year: "1994",
      story:
        "After the AIM alliance shipped RISC Power Macintosh systems running 68k code seamlessly inside System 7's emulator, Apple rebranded System 7.6 in 1997 as 'Mac OS' to prepare licensing to third-party clone makers like Power Computing.",
    },
  },
  {
    id: "mac-os-8",
    versionNumber: "8.0",
    publicName: "Mac OS 8",
    shortName: "Mac OS 8",
    internalCodename: "Tempo",
    specValue: "Classic · 68040 & PowerPC",
    releaseDate: "1997-07-26",
    releaseDateDisplay: "26 Jul 1997",
    era: "classic-mac",
    flagshipDevice: "Power Macintosh G3 & iMac G3",
    summary:
      "After Apple's ambitious Copland OS project collapsed, Mac OS 8 salvaged its signature chiseled Platinum interface and multithreaded Finder onto the classic architecture. Within a year, its Bondi-blue Mac OS 8.5 era powered the hit iMac G3 that rescued Apple from near bankruptcy.",
    headlineFeatures: [
      {
        title: "Chiseled Platinum Appearance & Themes",
        detail:
          "Brought Copland's tactile silver 3D buttons, sticky pull-down menus, and spring-loaded Finder folders to every Mac desktop.",
      },
      {
        title: "Multithreaded PowerPC Finder",
        detail:
          "Separated file copying and Trash emptying onto background threads so users could keep browsing without desktop freezes.",
      },
      {
        title: "HFS Plus (Mac OS Extended) & Sherlock",
        detail:
          "Introduced space-efficient HFS+ volumes in 8.1 and Sherlock federated internet search in 8.5.",
      },
      {
        title: "Contextual Menus & Built-In Web Setup",
        detail:
          "Integrated Control-click contextual actions, Java runtime tools, and Open Transport TCP/IP Internet setup.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Shipped Copland's charcoal-trimmed Platinum widget kit, tabbed pop-up bottom drawers, and contextual right-click menus.",
      },
      {
        category: "SYSTEM",
        entry:
          "Rebuilt Finder in native PowerPC C++ code, added HFS+ 32-bit block allocation (8.1), and dropped Motorola 68040 support in Mac OS 8.5.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added native USB peripheral support (8.1/8.5) specifically powering the colorful slot-loading and tray-loading iMac G3 line.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Released early Carbon pre-transition APIs alongside Sherlock internet search plugins and Appearance Manager theme hooks.",
      },
    ],
    culturalEvent: {
      headline: "The Translucent iMac G3 Revival Under Returning Steve Jobs",
      year: "1998",
      story:
        "Having ended Macintosh clone licensing and scrapped Copland, Steve Jobs paired Mac OS 8.1 and 8.5 with Jony Ive's Bondi-blue iMac G3—shipping without a floppy drive and turning USB and Plug-and-Play dial-up into an overnight consumer hit.",
    },
  },
  {
    id: "mac-os-9",
    versionNumber: "9.0",
    publicName: "Mac OS 9",
    shortName: "Mac OS 9",
    internalCodename: "Sonata",
    specValue: "Classic · PowerPC Only",
    releaseDate: "1999-10-23",
    releaseDateDisplay: "23 Oct 1999",
    era: "classic-mac",
    flagshipDevice: "iBook G3 & Power Mac G4",
    supportStatus: {
      state: "legacy",
      label: "Final Classic Branch",
      detail:
        "Marked the end of cooperative classic Mac OS (9.2.2 in Dec 2001), serving for years as the 'Classic Environment' compatibility layer inside Mac OS X.",
    },
    summary:
      "Billed as 'the best Internet OS ever' with 50 new features, Mac OS 9 served as the graceful closing chapter of the 16-bit/32-bit Classic Toolbox architecture. Adding Keychain security, multiple user logins, AirPort wireless support, and Carbon runtime parity, it built the essential bridge into Mac OS X.",
    headlineFeatures: [
      {
        title: "Multiple Users & Voiceprint Passwords",
        detail:
          "Allowed shared classroom and family Macs to isolate desktop preferences, encrypted files, and simplified Kid-safe app panels.",
      },
      {
        title: "System Keychain & File Encryption",
        detail:
          "Centralized website logins and asymmetric file security inside a unified encrypted vault.",
      },
      {
        title: "Sherlock 2 & Software Update",
        detail:
          "Introduced channel-based online shopping search and automatic over-the-internet Apple driver patching.",
      },
      {
        title: "CarbonLib Bridge to Mac OS X",
        detail:
          "Allowed developers to compile one binary running cleanly on both Mac OS 9 and the upcoming UNIX-based Mac OS X.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Introduced metallic brushed Sherlock 2 window styling, Speech login verification, and tabbed Finder control strips.",
      },
      {
        category: "SYSTEM",
        entry:
          "Rebuilt file-sharing entirely over TCP/IP, expanded Carbon 1.x API compatibility, and hardened the Classic compatibility environment for OS X.",
      },
      {
        category: "SECURITY",
        entry:
          "Added 56-bit and 128-bit encrypted Apple File Security and multi-account user permission profiles.",
      },
      {
        category: "HARDWARE",
        entry:
          "Bundled built-in 802.11b AirPort Wi-Fi stack, FireWire 400 video capture, and Power Mac G4 Velocity Engine AltiVec acceleration.",
      },
    ],
    culturalEvent: {
      headline: "Steve Jobs Stages a Mock Funeral for Mac OS 9 at WWDC 2002",
      year: "2002",
      story:
        "Nearly three years after Mac OS 9's debut, Steve Jobs wheeled a flower-draped coffin onto the WWDC keynote stage and read a playful eulogy for 'Classic Mac OS'—urging hesitant Adobe and Quark developers to finish migrating cleanly to Mac OS X.",
    },
  },
  {
    id: "mac-os-x-10-0",
    versionNumber: "10.0",
    publicName: "Mac OS X 10.0 Cheetah",
    shortName: "10.0 Cheetah",
    internalCodename: "Cheetah",
    specValue: "Darwin 1.3 · PowerPC",
    releaseDate: "2001-03-24",
    releaseDateDisplay: "24 Mar 2001",
    era: "big-cats",
    flagshipDevice: "PowerBook G4 Titanium & iMac G3",
    summary:
      "Replacing seventeen years of fragile cooperative memory with Apple's NeXTSTEP-derived Darwin UNIX kernel, Mac OS X 10.0 delivered true protected memory and preemptive multitasking. Unveiled with the fluid translucent Aqua interface and Dock, it rebuilt the Macintosh foundation for modern computing.",
    headlineFeatures: [
      {
        title: "Aqua Translucent Glass & Dock",
        detail:
          "Replaced sharp grey Platinum edges with shimmering candy buttons, drop shadows, Genie window minimize effects, and a live magnifying Dock.",
      },
      {
        title: "Darwin XNU Kernel & Preemptive Multitasking",
        detail:
          "Isolated crashing apps cleanly behind Mach and BSD protected memory so one runaway task no longer froze the entire machine.",
      },
      {
        title: "Quartz PDF Vector Graphics Engine",
        detail:
          "Rendered anti-aliased PostScript/PDF typography, alpha transparency, and smooth vector compositions natively at the display server layer.",
      },
      {
        title: "Classic Compatibility Environment",
        detail:
          "Booted Mac OS 9 transparently inside a sandboxed container so legacy Photoshop and Quark workflows kept running on day one.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Debuted the Aqua human interface language, genie minimize animations, global menu bar, and Terminal access to BSD UNIX tools.",
      },
      {
        category: "SYSTEM",
        entry:
          "Launched Darwin 1.3 combining the Mach 3.0 microkernel, FreeBSD userland, protected memory, and preemptive scheduling.",
      },
      {
        category: "HARDWARE",
        entry:
          "Introduced OpenGL acceleration and Apple-native power management for PowerPC G3 and G4 desktops and PowerBooks.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Delivered the Objective-C Cocoa framework descended from NeXTSTEP alongside Carbon migration APIs for classic apps.",
      },
    ],
    culturalEvent: {
      headline: "Rebuilding Apple Around NeXTSTEP Saves the Mac From Technical Collapse",
      year: "2001",
      story:
        "After years of failed OS projects, Apple spent $429 million buying NeXT in 1996—bringing Steve Jobs and NeXTSTEP home to become Mac OS X. Though Cheetah felt sluggish and lacked DVD playback on launch day, every modern Mac and iPhone still runs its exact Darwin core.",
    },
  },
  {
    id: "mac-os-x-10-1",
    versionNumber: "10.1",
    publicName: "Mac OS X 10.1 Puma",
    shortName: "10.1 Puma",
    internalCodename: "Puma",
    specValue: "Darwin 1.4 / 5 · PowerPC",
    releaseDate: "2001-09-25",
    releaseDateDisplay: "25 Sep 2001",
    era: "big-cats",
    flagshipDevice: "iBook G3 White & iMac G4",
    summary:
      "Released just six months after Cheetah as a free upgrade disk for existing owners, Puma tackled 10.0's notorious sluggishness and missing multimedia basics. Faster menu responsiveness, native DVD playback, CD burning, and ColorSync calibration made Mac OS X genuinely viable for daily work.",
    headlineFeatures: [
      {
        title: "System-Wide Speed & Responsiveness Fix",
        detail:
          "Cut application launch delays and menu lag dramatically so Aqua animations felt responsive on standard G3 and G4 hardware.",
      },
      {
        title: "Native DVD Player & Finder CD Burning",
        detail:
          "Brought optical disc authoring directly into Finder windows alongside Apple's native DVD Player app.",
      },
      {
        title: "ColorSync & Image Capture Integration",
        detail:
          "Integrated plug-and-play digital camera importing and ICC print profile matching for graphic professionals.",
      },
      {
        title: "Customizable Finder Toolbars & SMB",
        detail:
          "Added Finder top-bar eject/volume controls and built-in SMB Windows file sharing alongside AppleTalk.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Added top-right menu bar status icons (Battery, Clock, Volume, Airport), Dock customization, and faster Aqua menu rendering.",
      },
      {
        category: "SYSTEM",
        entry:
          "Upgraded to Darwin 1.4 / 5.x kernel optimizations, shrinking app launch latency by up to 2–3x and adding SMB client networking.",
      },
      {
        category: "HARDWARE",
        entry:
          "Delivered native DVD playback, Finder CD-R burning, and expanded Canon/Nikon USB digital camera and printer support.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Expanded Cocoa AppleScriptability, Quartz OpenGL interoperability, and Image Capture device plugin SDKs.",
      },
    ],
    culturalEvent: {
      headline: "First Free Mac OS X Rescue Update Turns Early Skeptics Around",
      year: "2001",
      story:
        "Recognizing Cheetah had launched unfinished, Apple waived the usual $129 box fee and handed out Mac OS X 10.1 Puma CDs free at Apple Retail Stores and via $19.95 shipping—making 10.1 the real starting point for mainstream adoption.",
    },
  },
  {
    id: "mac-os-x-10-2",
    versionNumber: "10.2",
    publicName: "Mac OS X 10.2 Jaguar",
    shortName: "10.2 Jaguar",
    internalCodename: "Jaguar",
    specValue: "Darwin 6 · PowerPC",
    releaseDate: "2002-08-24",
    releaseDateDisplay: "24 Aug 2002",
    era: "big-cats",
    flagshipDevice: "iMac G4 & PowerBook G4",
    summary:
      "The first Mac release marketed publicly by its feline codename, Jaguar debuted Quartz Extreme hardware GPU compositing alongside Apple's own Mail junk filtering and iChat. It also introduced Bonjour zero-configuration local networking, ending tedious IP configuration across studios and dorms.",
    headlineFeatures: [
      {
        title: "Quartz Extreme GPU Window Compositing",
        detail:
          "Offloaded window shadows, transparency, and resizing from the CPU straight onto AGP 3D graphics processors.",
      },
      {
        title: "Rendezvous (Bonjour) Zero-Config Networking",
        detail:
          "Discovered Macs, printers, and shared playlists automatically over local networks using multicast DNS without central servers.",
      },
      {
        title: "iChat AIM Messaging & Adaptive Mail Filter",
        detail:
          "Introduced native AOL Instant Messenger chat alongside Bayesian spam detection in Mail and a unified Address Book.",
      },
      {
        title: "Spring-Loaded Folders & Inkwell",
        detail:
          "Brought classic Mac spring-loaded Finder dragging into Aqua alongside Inkwell handwriting recognition for stylus tablets.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Added spring-loaded Finder folders, universal search fields inside Finder toolbars, and smoother sub-pixel anti-aliasing.",
      },
      {
        category: "SYSTEM",
        entry:
          "Introduced Quartz Extreme OpenGL desktop compositing, CUPS Unix printing architecture, and Rendezvous/Bonjour mDNS service discovery.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added hardware-accelerated graphics offloading on ATI Radeon and NVIDIA GeForce2 MX GPUs plus Universal Access zoom.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Merged GCC 3.1 toolchain, zero-config mDNSResponder APIs, and full CUPS PostScript driver compatibility.",
      },
    ],
    culturalEvent: {
      headline: "Public 'Big Cat' Marketing Debuts Alongside the 'Switch' Campaign",
      year: "2002",
      story:
        "Apple boxed Jaguar in spotted fur-print packaging—marking the first release branded openly by its cat codename—just as its Ellen Feiss and 'Switch' TV ads urged frustrated Windows XP users to jump to a fast, virus-free Mac.",
    },
  },
  {
    id: "mac-os-x-10-3",
    versionNumber: "10.3",
    publicName: "Mac OS X 10.3 Panther",
    shortName: "10.3 Panther",
    internalCodename: "Panther",
    specValue: "Darwin 7 · PowerPC",
    releaseDate: "2003-10-24",
    releaseDateDisplay: "24 Oct 2003",
    era: "big-cats",
    flagshipDevice: "Power Mac G5 & Aluminum PowerBook",
    summary:
      "Replacing white Aqua stripes with sleek brushed metal, Panther transformed everyday multitasking through Exposé instant window tiling and Fast User Switching cube transitions. Combined with FileVault encryption and a rebuilt Finder, it made Mac OS X the benchmark for workstation polish.",
    headlineFeatures: [
      {
        title: "Expose One-Keystroke Window Tiling",
        detail:
          "Fanned out dozens of overlapping application windows smoothly across the screen with a single hot corner or F9 keypress.",
      },
      {
        title: "Fast User Switching 3D Cube",
        detail:
          "Rotated the entire desktop across a hardware-accelerated 3D cube to swap user sessions instantly without closing open apps.",
      },
      {
        title: "Brushed Metal Finder & Sidebar",
        detail:
          "Introduced the left-hand Favorites Places sidebar, instant live-typing file filtering, and native ZIP archive creation.",
      },
      {
        title: "FileVault AES-128 & iChat AV",
        detail:
          "Added on-the-fly home directory encryption alongside crisp video conferencing over the bundled iSight webcam.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Shipped Expose all-window scaling, Show Desktop swoop, Brushed Metal Finder sidebar, and 3D Fast User Switching animation.",
      },
      {
        category: "SYSTEM",
        entry:
          "Migrated Safari out of beta to default browser status, upgraded BSD 5.0 kernel hooks, and built Apple Font Book management.",
      },
      {
        category: "SECURITY",
        entry:
          "Introduced FileVault 128-bit AES sparse-image encryption and built-in Secure Empty Trash file overwriting.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added 64-bit G5 dual-processor tuning for the Power Mac G5 alongside Xcode 1.0 developer tools and X11 on Mac.",
      },
    ],
    culturalEvent: {
      headline: "Panther's Expose Sends Ripple Through Desktop Window Management",
      year: "2003",
      story:
        "Exposé solved the clutter of dozens of overlapping windows so cleanly that nearly every competing desktop—from GNOME Compiz to Windows Aero Flip—borrowed spatial window overviews over the next five years.",
    },
  },
  {
    id: "mac-os-x-10-4",
    versionNumber: "10.4",
    publicName: "Mac OS X 10.4 Tiger",
    shortName: "10.4 Tiger",
    internalCodename: "Tiger",
    specValue: "Darwin 8 · PPC & Intel",
    releaseDate: "2005-04-29",
    releaseDateDisplay: "29 Apr 2005",
    era: "big-cats",
    flagshipDevice: "iMac G5, MacBook Pro Core Duo & Mac Pro",
    summary:
      "Tiger revolutionized how people located files by embedding system-wide Spotlight metadata indexing straight into the top-right menu bar, paired with Automator workflows and Dashboard widgets. Behind the scenes, Apple secretly maintained an x86 port—launching the historic Intel processor transition via Rosetta.",
    headlineFeatures: [
      {
        title: "System-Wide Spotlight Live Search",
        detail:
          "Indexed file contents, email headers, contacts, and PDF text continuously in the background for sub-second instant search.",
      },
      {
        title: "Dashboard Widgets & Automator",
        detail:
          "Brought single-click HTML/JS mini-utilities into an instant overlay alongside visual drag-and-drop workflow scripting.",
      },
      {
        title: "Secret Universal Binary & Rosetta Emulation",
        detail:
          "Empowered 2006 Intel Core Duo Macs to run unmodified PowerPC Photoshop and Office binaries seamlessly via dynamic translation.",
      },
      {
        title: "VoiceOver Screen Reader & Core Image",
        detail:
          "Built native spoken accessibility navigation into macOS alongside GPU-accelerated Core Image and Core Video pipelines.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Added top-right Spotlight blue magnifying glass, Dashboard widget layer, Mail Smart Folders, and Safari RSS reader.",
      },
      {
        category: "SYSTEM",
        entry:
          "Introduced launchd unified init daemon, Spotlight mds/mdimport kernel filesystem hooks, and Intel/PowerPC Universal binaries.",
      },
      {
        category: "HARDWARE",
        entry:
          "Shipped dual-architecture Darwin 8 powering Apple's dramatic 2006 MacBook Pro, iMac, and Mac Pro Intel switch plus Boot Camp beta.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Unveiled Core Data object persistence, Core Image/Video GPU shaders, Xcode 2.1 Universal compilers, and Rosetta binary translation.",
      },
    ],
    culturalEvent: {
      headline: "Steve Jobs Reveals OS X Had a 'Secret Double Life' on Intel",
      year: "2005",
      story:
        "Just weeks after Tiger hit stores, Steve Jobs stunned WWDC 2005 by revealing every single release of Mac OS X had quietly compiled for x86 in parallel since day one—setting up one of the cleanest processor migrations in computing history.",
    },
  },
  {
    id: "mac-os-x-10-5",
    versionNumber: "10.5",
    publicName: "Mac OS X 10.5 Leopard",
    shortName: "10.5 Leopard",
    internalCodename: "Leopard",
    specValue: "Darwin 9 · PPC & Intel",
    releaseDate: "2007-10-26",
    releaseDateDisplay: "26 Oct 2007",
    era: "big-cats",
    flagshipDevice: "Aluminum iMac & MacBook Air",
    summary:
      "Delayed six months while engineers rushed to ship the original iPhone OS, Leopard unified Aqua's look around reflective 3D Docks, Cover Flow previews, and Quick Look spacebar file inspection. It also debuted automated Time Machine incremental backups and graduated Boot Camp Windows dual-booting.",
    headlineFeatures: [
      {
        title: "Time Machine Automated Version Backups",
        detail:
          "Backed up hourly system snapshots automatically onto external or network drives inside a star-field restoration timeline.",
      },
      {
        title: "Quick Look Spacebar Instant Previews",
        detail:
          "Let users inspect PDFs, spreadsheets, videos, and fonts instantaneously in Finder simply by pressing Space without launching heavy apps.",
      },
      {
        title: "Spaces Virtual Desktops & Stacks",
        detail:
          "Added native multi-workspace grids alongside springy fan/grid Dock Stacks and translucent unified Finder sidebars.",
      },
      {
        title: "UNIX 03 Certification & Boot Camp 2.0",
        detail:
          "Earned full Single UNIX Specification certification on Intel while enabling Macs to dual-boot Windows XP and Vista officially.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Replaced white pinstripe headers with unified grey chrome, 3D reflective Dock glass, Cover Flow Finder browsing, and Quick Look.",
      },
      {
        category: "SYSTEM",
        entry:
          "Integrated Time Machine directory hard-links inside HFS+, DTrace kernel profiling, and end-to-end 64-bit Cocoa support.",
      },
      {
        category: "SECURITY",
        entry:
          "Added Application-layer Firewall, Sandbox seatbelts, and digital code-signing enforcement across system binaries.",
      },
      {
        category: "HARDWARE",
        entry:
          "Marked the final macOS version supporting PowerPC Macs while optimizing for thin Intel MacBook Air laptops.",
      },
    ],
    culturalEvent: {
      headline: "Delaying Leopard to Finish iPhone OS Redefines Apple Forever",
      year: "2007",
      story:
        "Because Apple pulled senior macOS UI engineers off Leopard in early 2007 to finalize the original iPhone, Leopard shipped late—yet introduced Time Machine and Quick Look while passing UNIX core genes straight to mobile computing.",
    },
  },
  {
    id: "mac-os-x-10-6",
    versionNumber: "10.6",
    publicName: "Mac OS X 10.6 Snow Leopard",
    shortName: "10.6 Snow Leopard",
    internalCodename: "Snow Leopard",
    specValue: "Darwin 10 · Intel Only",
    releaseDate: "2009-08-28",
    releaseDateDisplay: "28 Aug 2009",
    era: "big-cats",
    flagshipDevice: "Unibody MacBook Pro",
    summary:
      "Famously promoted on stage as having 'zero new features', Snow Leopard gutted legacy PowerPC code to reclaim over 6 GB of drive space and migrate system apps onto pure 64-bit Intel architecture. Priced at just $29, it introduced Grand Central Dispatch and OpenCL alongside the original Mac App Store.",
    headlineFeatures: [
      {
        title: "Pure Intel Optimization & Reclaimed Storage",
        detail:
          "Stripped PowerPC universal binary fat chunks cleanly, speeding boot, wake, and Time Machine backups dramatically.",
      },
      {
        title: "64-Bit Rewrite of Core Apps",
        detail:
          "Rebuilt Finder, Mail, Safari, and iCal natively in 64-bit Cocoa while supporting 64-bit kernel extensions.",
      },
      {
        title: "Grand Central Dispatch & OpenCL",
        detail:
          "Automated multi-core CPU scheduling via libdispatch closures and tapped GPUs for general compute acceleration.",
      },
      {
        title: "The $29 Upgrade & Mac App Store (10.6.6)",
        detail:
          "Dropped box prices from $129 to $29 while establishing one-click curated Mac app distribution in January 2011.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Polished QuickTime X borderless video controls, Expose inside the Dock, faster stacks scrolling, and Chinese trackpad handwriting.",
      },
      {
        category: "SYSTEM",
        entry:
          "Introduced Grand Central Dispatch multicore thread pools, 64-bit kernel addressing, and HFS+ transparent zlib compression.",
      },
      {
        category: "SECURITY",
        entry:
          "Added XProtect built-in malware definition scanning into Safari and Mail downloads alongside Gatekeeper groundwork.",
      },
      {
        category: "HARDWARE",
        entry:
          "Dropped PowerPC completely (making Rosetta optional) and tuned multi-touch glass trackpads on Unibody MacBooks.",
      },
    ],
    culturalEvent: {
      headline: "Snow Leopard Becomes the Gold Standard for Stability-First Releases",
      year: "2009",
      story:
        "Even fifteen years later, Mac engineers invoke 'a Snow Leopard release' whenever users ask Apple to pause major visual redesigns, remove legacy bloat, and polish core performance from the ground up.",
    },
  },
  {
    id: "mac-os-x-10-7",
    versionNumber: "10.7",
    publicName: "Mac OS X 10.7 Lion",
    shortName: "10.7 Lion",
    internalCodename: "Lion",
    specValue: "Darwin 11 · Intel x86-64",
    releaseDate: "2011-07-20",
    releaseDateDisplay: "20 Jul 2011",
    era: "big-cats",
    flagshipDevice: "MacBook Air (Mid 2011) & Retina MBP",
    summary:
      "Billed as 'Back to the Mac', Lion imported multi-touch gestures, full-screen apps, iOS-style Launchpad grids, and Natural Scrolling from the booming iPad era back onto desktops. Becoming Apple's first purely digital Mac App Store download, it dropped optical install DVDs and PowerPC Rosetta emulation forever.",
    headlineFeatures: [
      {
        title: "Mission Control, Launchpad & Full-Screen Apps",
        detail:
          "Merged Exposé, Spaces, and Dashboard into one overview while bringing an iOS-inspired springboard grid to Mac desktops.",
      },
      {
        title: "Natural Scrolling & Auto Save / Versions",
        detail:
          "Reversed trackpad scrolling physics to mimic touch glass and saved document histories continuously without manual File > Save prompts.",
      },
      {
        title: "AirDrop Peer Wi-Fi Transfer & Resume",
        detail:
          "Transferred files wirelessly directly between nearby Macs without setup and reopened open windows automatically after restarts.",
      },
      {
        title: "First Digital-Only Mac App Store Release",
        detail:
          "Retired DVD retail boxes in favor of a 4 GB digital download alongside local Recovery Partition disk utilities.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Debuted Mission Control, auto-hiding scrollbars, Launchpad icon pages, rubber-band elastic scrolling, and pinch-to-zoom gestures.",
      },
      {
        category: "SYSTEM",
        entry:
          "Ended 32-bit Core Solo Intel processor and PowerPC Rosetta emulation support, enforcing full 64-bit Intel x86-64 operation.",
      },
      {
        category: "SECURITY",
        entry:
          "Upgraded FileVault 2 from home folders to full-volume XTS-AES-128 disk encryption and introduced ASLR + sandbox enforcement.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Required Mac App Store app sandboxing and launched Automatic Reference Counting (ARC) for Objective-C memory management.",
      },
    ],
    culturalEvent: {
      headline: "'Back to the Mac' Bridges iPad Simplicity Back Onto Desktops",
      year: "2011",
      story:
        "Triggered by iPad sales exploding past laptops, Lion flipped default Mac scrolling upside down overnight—sparking intense debate from longtime mouse users while ushering the era of online-only OS distribution and hidden scrollbars.",
    },
  },
  {
    id: "mac-os-10-8",
    versionNumber: "10.8",
    publicName: "OS X 10.8 Mountain Lion",
    shortName: "10.8 Mountain Lion",
    internalCodename: "Mountain Lion",
    specValue: "Darwin 12 · Intel",
    releaseDate: "2012-07-25",
    releaseDateDisplay: "25 Jul 2012",
    era: "california",
    flagshipDevice: "MacBook Pro with Retina Display",
    summary:
      "Shortening its product badge from 'Mac OS X' to simply 'OS X', Mountain Lion brought Notification Center, iMessage, Reminders, and Notes straight from iOS to the Mac desktop. It also introduced Gatekeeper cryptographic app verification and crystal-clear HiDPI scaling for the first Retina MacBook Pro.",
    headlineFeatures: [
      {
        title: "Notification Center & Swipe Gestures",
        detail:
          "Added a slide-out right sidebar consolidating banners, calendar alerts, and Do Not Disturb toggles across Mac apps.",
      },
      {
        title: "Messages, Notes & Reminders Convergence",
        detail:
          "Replaced iChat with full iMessage support while splitting Notes and Reminders cleanly out of Mail onto iCloud sync.",
      },
      {
        title: "Gatekeeper Signed-App Security",
        detail:
          "Verified developer cryptographic certificates before first launch to block unsigned trojans without locking out direct web downloads.",
      },
      {
        title: "Power Nap & AirPlay Mirroring",
        detail:
          "Updated Time Machine and iCloud mail silently while MacBooks slept alongside 1080p wireless AirPlay display mirroring.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Tuned ultra-sharp 2x Retina bitmap assets for the 2880x1800 15-inch Retina MacBook Pro alongside integrated system-wide Share Sheets.",
      },
      {
        category: "SYSTEM",
        entry:
          "Dropped 32-bit kernel boot paths completely, migrated strictly to 64-bit XNU kernels, and unified iCloud Document storage.",
      },
      {
        category: "SECURITY",
        entry:
          "Debuted Gatekeeper Developer ID verification with default blocking of unsigned internet binaries and kernel ASLR.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Integrated native XPC privilege separation APIs, Game Center desktop kits, and unified Dictation engines.",
      },
    ],
    culturalEvent: {
      headline: "The Last Big Cat Ends a Twelve-Year Feline Naming Era",
      year: "2012",
      story:
        "After jokes that Apple was running out of endangered wild cats, SVP Craig Federighi stood at WWDC 2013 mocking 'OS X Sea Lion' before unveiling a new decade of California landmarks starting with Mavericks.",
    },
  },
  {
    id: "mac-os-10-9",
    versionNumber: "10.9",
    publicName: "OS X 10.9 Mavericks",
    shortName: "10.9 Mavericks",
    internalCodename: "Mavericks",
    specValue: "Darwin 13 · Intel",
    releaseDate: "2013-10-22",
    releaseDateDisplay: "22 Oct 2013",
    era: "california",
    flagshipDevice: "Haswell MacBook Air & Cylinder Mac Pro",
    summary:
      "Abandoning paid upgrades forever by shipping completely free on the Mac App Store, Mavericks launched Apple's California landmark series alongside radical battery and memory engineering. Timer Coalescing, App Nap, and Compressed Memory stretched 2013 MacBook Air runtimes past twelve hours on a single charge.",
    headlineFeatures: [
      {
        title: "Free Annual Upgrade Forever",
        detail:
          "Dropped the $19.99 OS fee permanently so every compatible Mac could upgrade on launch day with zero friction.",
      },
      {
        title: "App Nap, Timer Coalescing & Compressed Memory",
        detail:
          "Suspended hidden windows cleanly, aligned CPU wake timers, and compressed inactive RAM pages rather than thrashing disks.",
      },
      {
        title: "Finder Tabs, Color Tags & Native Maps",
        detail:
          "Combined cluttered Finder windows into unified tabs with Spotlight metadata Tags alongside desktop Apple Maps and iBooks.",
      },
      {
        title: "Independent Multiple-Display Spaces",
        detail:
          "Gave every connected monitor its own top menu bar, Dock access, and full-screen Space without blacking out sibling displays.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Added tabbed Finder windows, multi-display menu bars, interactive reply banners, and stripped leather/linen skeuomorphic textures out of Calendar and Contacts.",
      },
      {
        category: "SYSTEM",
        entry:
          "Engineered App Nap background throttling, Timer Coalescing up to 72% CPU wake reduction, and real-time WKdm memory compression.",
      },
      {
        category: "SECURITY",
        entry:
          "Debuted iCloud Keychain end-to-end encrypted password syncing and automated Safari credential generators.",
      },
      {
        category: "HARDWARE",
        entry:
          "Tuned dual-GPU workstation OpenCL drivers for the cylindrical 2013 Mac Pro and Intel Haswell low-power C-states.",
      },
    ],
    culturalEvent: {
      headline: "Zero-Dollar OS Upgrades Reshape Software Economics Overnight",
      year: "2013",
      story:
        "Apple announced at the October 2013 keynote that 'the era of paying for an operating system is over'—pressuring Microsoft toward free Windows 10 upgrades and pushing OS adoption rates above 50 percent within months.",
    },
  },
  {
    id: "mac-os-10-10",
    versionNumber: "10.10",
    publicName: "OS X 10.10 Yosemite",
    shortName: "10.10 Yosemite",
    internalCodename: "Yosemite",
    specValue: "Darwin 14 · Intel",
    releaseDate: "2014-10-16",
    releaseDateDisplay: "16 Oct 2014",
    era: "california",
    flagshipDevice: "iMac with Retina 5K Display",
    summary:
      "Harmonizing the desktop directly with iOS 7 and iOS 8's flat design overhaul, Yosemite replaced Lucida Grande with Helvetica Neue and introduced frosted translucent sidebars. Paired with Continuity and Handoff, users could answer iPhone calls right on their Mac and pick up emails across devices mid-sentence.",
    headlineFeatures: [
      {
        title: "Translucent Flat Redesign & Dark Menu Option",
        detail:
          "Flattened toolbars, titlebars, and vibrant frosted sidebars alongside Helvetica Neue typography and an early Dark menu bar toggle.",
      },
      {
        title: "Continuity, Handoff & SMS Relay",
        detail:
          "Allowed Macs to answer incoming cellular iPhone calls, send green SMS bubbles, and tether Instant Hotspots seamlessly.",
      },
      {
        title: "Centered Spotlight Panel & iCloud Drive",
        detail:
          "Moved Spotlight to a floating mid-screen launcher with rich Wikipedia/Maps previews alongside Dropbox-style iCloud Drive folders.",
      },
      {
        title: "Unified Retina 5K Support & Swift",
        detail:
          "Debuted alongside the 14.7-million-pixel Retina 5K iMac and Apple's new Swift programming language runtime.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Overhauled traffic-light window controls, flattened vector app icons, unified Finder/Safari titlebars, and added Today notification widgets.",
      },
      {
        category: "SYSTEM",
        entry:
          "Built Bluetooth LE + Wi-Fi Direct peer handoff channels connecting Macs seamlessly with nearby iOS 8 devices and iCloud Drive.",
      },
      {
        category: "HARDWARE",
        entry:
          "Enabled single-cable Timing Controller (TCON) scaling for the 5120x2880 Retina 5K iMac and Force Touch trackpad preparation.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Shipped Xcode 6 with Swift 1.0 support, JavaScript for Automation (JXA), and Share/Today App Extensions.",
      },
    ],
    culturalEvent: {
      headline: "The First OS X Public Beta Program Invites One Million Everyday Users",
      year: "2014",
      story:
        "For the first time since the 2000 Mac OS X Public Beta, Apple opened Yosemite testing to one million non-developers in summer 2014—kicking off a permanent community feedback loop that runs ahead of every autumn Apple release today.",
    },
  },
  {
    id: "mac-os-10-11",
    versionNumber: "10.11",
    publicName: "OS X 10.11 El Capitan",
    shortName: "10.11 El Capitan",
    internalCodename: "El Capitan",
    specValue: "Darwin 15 · Intel",
    releaseDate: "2015-09-30",
    releaseDateDisplay: "30 Sep 2015",
    era: "california",
    flagshipDevice: "12-inch Retina MacBook & iMac 4K",
    summary:
      "Positioned as a focused polish release refining Yosemite's design, El Capitan debuted San Francisco system typography, Split View side-by-side app tiling, and faster app switching. Under the hood, Metal graphics APIs and System Integrity Protection locked down kernel stability and graphics headroom.",
    headlineFeatures: [
      {
        title: "Metal Graphics API on Mac",
        detail:
          "Replaced bloated OpenGL draw-call overhead with low-level Metal GPU pipelines, speeding system rendering and Adobe creative suites.",
      },
      {
        title: "Split View Window Snapping & San Francisco",
        detail:
          "Snapped two full-screen windows edge-to-edge cleanly while adopting Apple's sharp San Francisco sans-serif system font.",
      },
      {
        title: "System Integrity Protection (Rootless)",
        detail:
          "Blocked even root/sudo processes from altering protected `/System` directories without verified Apple signatures.",
      },
      {
        title: "Safari Pinned Tabs & Shake-to-Find Cursor",
        detail:
          "Pinned web apps cleanly to tabs, muted noisy browser tabs globally, and magnified cursors on rapid trackpad shakes.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Switched system UI font from Helvetica Neue to San Francisco, added Split View tiling, and allowed Spotlight windows to drag/resize.",
      },
      {
        category: "SYSTEM",
        entry:
          "Introduced Metal system UI compositing (reducing draw overhead up to 50%) alongside natural-language Spotlight queries.",
      },
      {
        category: "SECURITY",
        entry:
          "Implemented System Integrity Protection (SIP) locking kernel extension loading, `/System`, and NVRAM against root tampering.",
      },
      {
        category: "HARDWARE",
        entry:
          "Engineered Force Touch haptic gestures and fanless Skylake/Core M efficiency profiles for the razor-thin 12-inch MacBook.",
      },
    ],
    culturalEvent: {
      headline: "Rootless SIP Sparks Debate Before Securing a Decade of Mac Workstations",
      year: "2015",
      story:
        "Power users initially bristled when System Integrity Protection stopped shell scripts from tweaking `/usr` and Finder plugins—yet Rootless became the foundation making modern macOS resilient against persistent malware.",
    },
  },
  {
    id: "mac-os-10-12",
    versionNumber: "10.12",
    publicName: "macOS 10.12 Sierra",
    shortName: "10.12 Sierra",
    internalCodename: "Sierra",
    specValue: "Darwin 16 · Intel",
    releaseDate: "2016-09-20",
    releaseDateDisplay: "20 Sep 2016",
    era: "california",
    flagshipDevice: "MacBook Pro with Touch Bar",
    summary:
      "Dropping 'OS X' after fifteen years to rebrand cleanly as 'macOS' beside iOS, watchOS, and tvOS, Sierra brought Siri and Apple Pay onto Mac browsers. It also connected devices invisibly via Universal Clipboard and Apple Watch Auto Unlock while introducing Optimized iCloud Storage.",
    headlineFeatures: [
      {
        title: "macOS Rebrand & Siri on the Desktop",
        detail:
          "Aligned naming across Apple's ecosystem and pinned Siri to the menu bar for file searches, reminders, and hardware toggles.",
      },
      {
        title: "Universal Clipboard & Auto Unlock",
        detail:
          "Shared copied images and text effortlessly from iPhone to Mac while unlocking laptops instantly via an authenticated Apple Watch.",
      },
      {
        title: "Tabs Across Apps & Picture-in-Picture",
        detail:
          "Enabled tabbed document windows natively in Mail, Maps, TextEdit, and Pages alongside floating corner video playback.",
      },
      {
        title: "Touch Bar & Apple Pay on the Web",
        detail:
          "Added context-sensitive Touch Bar OLED controls and Touch ID biometric web checkouts starting with the late-2016 MacBook Pro.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Integrated system-wide document window tabs, floating Picture-in-Picture windows, Siri pinned results, and iCloud Desktop & Documents sync.",
      },
      {
        category: "SYSTEM",
        entry:
          "Introduced early Apple File System (APFS) developer preview, SMB3 optimizations, and Universal Clipboard background daemon syncing.",
      },
      {
        category: "SECURITY",
        entry:
          "Enabled Touch ID Apple T1 Secure Enclave authentication on Mac and peer-to-peer time-of-flight Apple Watch proximity unlock.",
      },
      {
        category: "HARDWARE",
        entry:
          "Shipped T1 Secure Enclave + Touch Bar drivers alongside USB-C Thunderbolt 3 MacBook Pro bandwidth management.",
      },
    ],
    culturalEvent: {
      headline: "Rebranding OS X to 'macOS' Closes the Loop Between Desktop and Mobile",
      year: "2016",
      story:
        "During WWDC 2016, Craig Federighi unveiled the name 'macOS'—harmonizing with iOS, watchOS, and tvOS—while launching Touch Bar MacBooks that sparked a five-year hardware controversy before physical function keys returned on Apple Silicon.",
    },
  },
  {
    id: "mac-os-10-13",
    versionNumber: "10.13",
    publicName: "macOS 10.13 High Sierra",
    shortName: "10.13 High Sierra",
    internalCodename: "High Sierra",
    specValue: "Darwin 17 · APFS",
    releaseDate: "2017-09-25",
    releaseDateDisplay: "25 Sep 2017",
    era: "california",
    flagshipDevice: "iMac Pro (Space Gray)",
    summary:
      "Focusing beneath the surface like Snow Leopard years earlier, High Sierra replaced thirty-year-old HFS+ on flash SSD Macs with the modern 64-bit Apple File System (APFS). Alongside Metal 2 external GPU acceleration and HEVC 4K video decoding, it powered Apple's Xeon-class iMac Pro workstation.",
    headlineFeatures: [
      {
        title: "Apple File System (APFS) Flash Migration",
        detail:
          "Converted boot SSDs automatically to native 64-bit APFS with instant copy-on-write file clones, nanosecond timestamps, and atomic snapshots.",
      },
      {
        title: "Metal 2, VR & External eGPU Support",
        detail:
          "Accelerated machine learning and SteamVR rendering while letting Thunderbolt 3 Macs plug into desktop workstation GPUs.",
      },
      {
        title: "HEVC (H.265) & HEIF Media Standards",
        detail:
          "Shrank 4K video and smartphone photo libraries up to 40 percent using hardware-decoded HEVC and HEIF codecs.",
      },
      {
        title: "Safari Autoplay Blocking & Privacy",
        detail:
          "Debuted Intelligent Tracking Prevention (ITP) and per-site silencing controls against noisy video autoplay ads.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Added Photos persistent editing sidebar, Spotlight flight tracking cards, and Siri natural neural voices.",
      },
      {
        category: "SYSTEM",
        entry:
          "Migrated flash boot partitions cleanly from 1998 HFS+ to native copy-on-write APFS alongside Time Machine local snapshots.",
      },
      {
        category: "SECURITY",
        entry:
          "Introduced Secure Kernel Extension Loading (SKEL) user approval prompts and Safari cross-site cookie isolation.",
      },
      {
        category: "HARDWARE",
        entry:
          "Enabled Thunderbolt 3 External Graphics (eGPU) enclosures and 18-core Xeon + Apple T2 bridge tuning for the iMac Pro.",
      },
    ],
    culturalEvent: {
      headline: "The Root Password Login Bug Prompts Apple's Fastest Security Audit",
      year: "2017",
      story:
        "Shortly after High Sierra's smooth APFS transition, researchers discovered an empty password let 'root' authenticate in unlock prompts—prompting Apple to push an emergency patch inside 24 hours and overhaul QA automation across macOS.",
    },
  },
  {
    id: "mac-os-10-14",
    versionNumber: "10.14",
    publicName: "macOS 10.14 Mojave",
    shortName: "10.14 Mojave",
    internalCodename: "Mojave",
    specValue: "Darwin 18 · Dark Mode",
    releaseDate: "2018-09-24",
    releaseDateDisplay: "24 Sep 2018",
    era: "california",
    flagshipDevice: "Retina MacBook Air & Space Gray Mac mini",
    summary:
      "Mojave introduced true system-wide Dark Mode across windows, Finder, Xcode, and third-party apps alongside Dynamic Desktop wallpapers shifting smoothly with the sun. It also tidied messy desktops with automated file Stacks, debuted Continuity Camera scanning, and ported the first Marzipan UIKit apps from iOS.",
    headlineFeatures: [
      {
        title: "System-Wide Dark Mode & Dynamic Desktop",
        detail:
          "Shifted every toolbar, menu, and Finder sidebar into calm dark graphite tones with time-of-day solar sand-dune wallpapers.",
      },
      {
        title: "Desktop Stacks & Finder Gallery View",
        detail:
          "Sorted sprawling screenshot and PDF icons automatically into tidy click-to-expand piles with full EXIF metadata sidebars.",
      },
      {
        title: "Redesigned Screenshot Utility & Quick Actions",
        detail:
          "Added Cmd+Shift+5 video/region HUD capture alongside one-click Finder PDF rotation and signature markup.",
      },
      {
        title: "Marzipan Ported Apps & Privacy Hardening",
        detail:
          "Brought News, Stocks, Voice Memos, and Home to Mac while gating camera, mic, and protected folders behind TCC permissions.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Launched AppKit NSAppearance Dark Mode, Dynamic solar wallpaper sets, Gallery View in Finder, and the rewritten Mac App Store.",
      },
      {
        category: "SYSTEM",
        entry:
          "Enabled early UIKit-on-macOS ('Marzipan' -> Catalyst) porting and Group FaceTime up to 32 simultaneous callers.",
      },
      {
        category: "SECURITY",
        entry:
          "Required explicit TCC consent for Camera, Microphone, Mail, Messages, and Time Machine folders alongside App Notarization groundwork.",
      },
      {
        category: "HARDWARE",
        entry:
          "Marked the final macOS version capable of running legacy 32-bit applications cleanly before Catalina cut them off.",
      },
    ],
    culturalEvent: {
      headline: "Mojave Dark Mode Becomes an Overnight Favorite for Pro Workstations",
      year: "2018",
      story:
        "Video editors, photographers, and developers embraced Mojave Dark Mode immediately—and because Mojave was also the last macOS supporting 32-bit plugins and Adobe CS6, audio and studio pros kept Mojave partitions running for years.",
    },
  },
  {
    id: "mac-os-10-15",
    versionNumber: "10.15",
    publicName: "macOS 10.15 Catalina",
    shortName: "10.15 Catalina",
    internalCodename: "Catalina",
    specValue: "Darwin 19 · 64-bit Only",
    releaseDate: "2019-10-07",
    releaseDateDisplay: "7 Oct 2019",
    era: "california",
    flagshipDevice: "16-inch MacBook Pro & Modular Mac Pro",
    summary:
      "Closing the eighteen-year iTunes era by splitting music, podcasts, and TV into dedicated native apps, Catalina dropped 32-bit execution permanently and moved macOS onto a read-only system volume. It also debuted Mac Catalyst iPad app porting and Sidecar wireless iPad second-display pen input.",
    headlineFeatures: [
      {
        title: "Split Music, Apple TV & Podcasts Apps",
        detail:
          "Retired bloated monolithic iTunes permanently in favor of focused native apps with Finder-based iPhone/iPad device backups.",
      },
      {
        title: "Sidecar Wireless iPad Second Display",
        detail:
          "Turned any compatible iPad into a low-latency wired or wireless secondary Mac monitor complete with Apple Pencil pressure support.",
      },
      {
        title: "Pure 64-Bit Architecture & Mac Catalyst",
        detail:
          "Terminated legacy 32-bit Carbon/Cocoa compatibility permanently while empowering developers to compile iPadOS apps directly for Mac.",
      },
      {
        title: "Read-Only System Volume & zsh Default Shell",
        detail:
          "Isolated macOS core binaries onto an immutable APFS volume alongside switching Terminal's default shell from bash to zsh.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Debuted Sidecar iPad display extension, Screen Time desktop parity, dark-mode Notes gallery, and Voice Control navigation.",
      },
      {
        category: "SYSTEM",
        entry:
          "Split boot drives into read-only Macintosh HD and writable Data volumes, retired 32-bit binaries, and made zsh the default Terminal shell.",
      },
      {
        category: "SECURITY",
        entry:
          "Mandated Developer ID App Notarization by default, expanded Gatekeeper/TCC file-access prompts, and introduced Activation Lock via T2 chips.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Launched Mac Catalyst shared iPad/Mac codebases, SwiftUI 1.0 macOS support, and DriverKit user-space drivers replacing unsafe kernel kexts.",
      },
    ],
    culturalEvent: {
      headline: "The End of iTunes and 32-Bit Apps Prepares the Ground for Apple Silicon",
      year: "2019",
      story:
        "Breaking compatibility with tens of thousands of un-updated 32-bit games and utilities drew immediate user complaints, yet purging legacy 32-bit baggage cleared the exact engineering path needed for the M1 ARM migration twelve months later.",
    },
  },
  {
    id: "mac-os-11",
    versionNumber: "11",
    publicName: "macOS 11 Big Sur",
    shortName: "macOS 11 Big Sur",
    internalCodename: "Big Sur",
    specValue: "Darwin 20 · Apple Silicon & Intel",
    releaseDate: "2020-11-12",
    releaseDateDisplay: "12 Nov 2020",
    era: "silicon-glass",
    flagshipDevice: "M1 MacBook Air, MacBook Pro & Mac mini",
    versionJumpNote:
      "Closed two decades of '10.x' versioning by jumping from macOS 10.15 directly to macOS 11 alongside Apple Silicon.",
    summary:
      "Ending twenty years of '10.x' numbering alongside the debut of custom M1 Apple Silicon processors, Big Sur delivered the biggest macOS visual overhaul since Aqua. With Control Center, translucent full-height sidebars, signed sealed system volumes, and Rosetta 2 translation, Intel x86 apps often ran faster on M1 than on Intel Macs.",
    headlineFeatures: [
      {
        title: "Native Apple Silicon M1 & Rosetta 2",
        detail:
          "Delivered native ARM64 macOS execution, instant wake-from-sleep, and ahead-of-time Rosetta 2 translation running x86 apps seamlessly.",
      },
      {
        title: "Refreshed Icons, Translucent Menu Bar & Control Center",
        detail:
          "Brought rounded squircle icons, floating translucent pop-up Control Center toggles, and spacious rounded window corners.",
      },
      {
        title: "Sealed Cryptographic System Volume (SSV)",
        detail:
          "Protected the immutable macOS root partition via SHA-256 Merkle-tree cryptographic hashing verified at every boot.",
      },
      {
        title: "iPhone & iPad Apps Directly on M-Series Macs",
        detail:
          "Allowed Apple Silicon Macs to download and run unmodified iOS/iPadOS App Store binaries natively right alongside desktop windows.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Redesigned system app icons as cohesive rounded squares, added menu-bar Control Center, full-height window sidebars, and redesigned alert chimes.",
      },
      {
        category: "SYSTEM",
        entry:
          "Migrated core OS onto Universal Apple Silicon ARM64 + x86-64 binaries alongside Rosetta 2 AOT translation and Apple Sparse Image snapshots.",
      },
      {
        category: "SECURITY",
        entry:
          "Implemented Cryptographic Signed System Volume (SSV) integrity verification alongside Safari Privacy Reports and WebExtensions.",
      },
      {
        category: "HARDWARE",
        entry:
          "Unlocked M1 unified memory architecture, neural engine acceleration, and whisper-quiet fanless MacBook Air laptop runtimes.",
      },
    ],
    culturalEvent: {
      headline: "The M1 Shock Turns Skeptical Developers Into Apple Silicon Converts",
      year: "2020",
      story:
        "After years of overheating thin Intel laptops, the M1 MacBook Air running Big Sur doubled battery life while emulating Intel Photoshop faster via Rosetta 2 than native Intel machines—making the Apple Silicon transition an instant triumph.",
    },
  },
  {
    id: "mac-os-12",
    versionNumber: "12",
    publicName: "macOS 12 Monterey",
    shortName: "macOS 12 Monterey",
    internalCodename: "Monterey",
    specValue: "Darwin 21 · Universal ARM/x86",
    releaseDate: "2021-10-25",
    releaseDateDisplay: "25 Oct 2021",
    era: "silicon-glass",
    flagshipDevice: "M1 Pro / M1 Max MacBook Pro & Mac Studio",
    summary:
      "Extending Big Sur's visual coherence into multi-device workflows, Monterey introduced Universal Control so one Mac cursor glided smoothly across neighboring Macs and iPads without pairing. Paired with Shortcuts automation, Focus modes, and AirPlay-to-Mac, it powered the notched ProMotion M1 Pro/Max MacBook Pros.",
    headlineFeatures: [
      {
        title: "Universal Control Single Cursor & Keyboard",
        detail:
          "Moved one mouse pointer seamlessly off a Mac edge onto nearby iPads and secondary Macs with drag-and-drop clipboard sharing.",
      },
      {
        title: "Shortcuts Automation & Focus Sync",
        detail:
          "Brought visual iOS Shortcuts automation natively to macOS alongside Automator migration and synced Do Not Disturb profiles.",
      },
      {
        title: "AirPlay to Mac & SharePlay",
        detail:
          "Turned desktop Mac displays and speakers into wireless AirPlay targets while adding synchronized FaceTime watch parties.",
      },
      {
        title: "Live Text OCR & iCloud+ Private Relay",
        detail:
          "Copied phone numbers and translated signs directly out of photos and Safari pages using on-device Apple Neural Engine models.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Supported 120Hz ProMotion displays and camera-housing notch safe areas on redesigned 14-inch and 16-inch MacBook Pros.",
      },
      {
        category: "SYSTEM",
        entry:
          "Added native Shortcuts runner daemon, Erase All Content and Settings via Apple Silicon Secure Enclave, and Low Power Mode.",
      },
      {
        category: "SECURITY",
        entry:
          "Introduced Mail Privacy Protection pixel blocking, Hide My Email aliases, and iCloud+ Private Relay double-hop routing.",
      },
      {
        category: "HARDWARE",
        entry:
          "Tuned unified bandwidth scaling up to 400 GB/s across M1 Max and M1 Ultra Mac Studio creative workstations.",
      },
    ],
    culturalEvent: {
      headline: "MacBook Pro Brings Back MagSafe, HDMI & Function Keys Alongside Monterey",
      year: "2021",
      story:
        "On the heels of Monterey's release, Apple scrapped the controversial Touch Bar and minimalist port design on 14-inch and 16-inch MacBook Pros—restoring physical function keys, SD card readers, and MagSafe beside M1 Pro and M1 Max silicon.",
    },
  },
  {
    id: "mac-os-13",
    versionNumber: "13",
    publicName: "macOS 13 Ventura",
    shortName: "macOS 13 Ventura",
    internalCodename: "Ventura",
    specValue: "Darwin 22 · Universal ARM/x86",
    releaseDate: "2022-10-24",
    releaseDateDisplay: "24 Oct 2022",
    era: "silicon-glass",
    flagshipDevice: "M2 MacBook Air & Mac Studio M2",
    summary:
      "Retiring the decades-old System Preferences grid in favor of a vertical iOS-style System Settings sidebar, Ventura reorganized macOS around Stage Manager window grouping. Combined with Continuity Camera snapping an iPhone onto Mac displays as a crisp Studio webcam, it doubled down on iPhone-Mac synergy.",
    headlineFeatures: [
      {
        title: "Stage Manager Grouped Window Multitasking",
        detail:
          "Kept your focused window centered while arranging background app groups cleanly along the left rail for single-click switching.",
      },
      {
        title: "Continuity Camera Wireless iPhone Webcam",
        detail:
          "Used an attached iPhone's Ultra Wide camera wirelessly for Center Stage framing, Portrait blur, and Desk View overhead document video.",
      },
      {
        title: "Redesigned System Settings & Clock App",
        detail:
          "Replaced icon-grid System Preferences with a searchable sidebar matching iPadOS alongside native Clock and Weather apps.",
      },
      {
        title: "Metal 3 Upscaling & Rapid Security Responses",
        detail:
          "Introduced MetalFX temporal game upscaling, Passkeys authentication, and reboot-light emergency security patches.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Transitioned System Preferences to SwiftUI-built System Settings, added Mail Undo Send/Scheduled Send, and launched Stage Manager.",
      },
      {
        category: "SYSTEM",
        entry:
          "Launched Background Task Management, Freeform collaborative canvas syncing, and Rapid Security Response out-of-band updates.",
      },
      {
        category: "SECURITY",
        entry:
          "Brought WebAuthn Passkeys, Lockdown Mode against targeted spyware, and DriverKit USB hardware accessory approval.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Introduced Metal 3 fast resource loading, MetalFX spatial/temporal upscaling, and Apple Silicon Linux VM Rosetta acceleration.",
      },
    ],
    culturalEvent: {
      headline: "Saying Goodbye to the Classic System Preferences Grid After 21 Years",
      year: "2022",
      story:
        "Switching the classic grid System Preferences window into a narrow vertically scrolling System Settings sidebar drew nostalgia from longtime Mac users, even as it unified navigation across macOS, iPadOS, and iOS.",
    },
  },
  {
    id: "mac-os-14",
    versionNumber: "14",
    publicName: "macOS 14 Sonoma",
    shortName: "macOS 14 Sonoma",
    internalCodename: "Sonoma",
    specValue: "Darwin 23 · Universal ARM/x86",
    releaseDate: "2023-09-26",
    releaseDateDisplay: "26 Sep 2023",
    era: "silicon-glass",
    flagshipDevice: "M3 MacBook Pro & 24-inch iMac M3",
    summary:
      "Opening the desktop itself into an interactive surface, Sonoma let users pin live clickable widgets directly onto the wallpaper and glided slow-motion aerial screensavers effortlessly into desktop backdrops. It also added Safari Web Apps in the Dock, Presenter Overlay video calling, and Game Mode GPU prioritization.",
    headlineFeatures: [
      {
        title: "Interactive Desktop Widgets & Aerial Motion",
        detail:
          "Pinned translucent weather, home, and calendar widgets straight onto the desktop that fade subtly into matching backdrop hues while working.",
      },
      {
        title: "Safari Web Apps & Multiple Profiles",
        detail:
          "Turned any website cleanly into a standalone Dock application while separating Work and Personal browser histories cleanly.",
      },
      {
        title: "Game Mode & Game Porting Toolkit",
        detail:
          "Dedicated full CPU/GPU clock headroom and low-latency AirPods/controller polling automatically whenever full-screen games launched.",
      },
      {
        title: "Presenter Overlay & High-Performance Screen Sharing",
        detail:
          "Superimposed speakers live atop shared keynote slides while running low-latency remote editing sessions over Apple Silicon media engines.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Unified Apple TV slow-motion drone screensavers onto Mac login screens, added desktop-pinned interactive widgets, and FaceTime Reactions.",
      },
      {
        category: "SYSTEM",
        entry:
          "Added Game Mode task scheduling prioritization and Safari isolated Profile containers for extensions, cookies, and favorites.",
      },
      {
        category: "HARDWARE",
        entry:
          "Unlocked M3 hardware-accelerated ray tracing, mesh shading, and AV1 video decoding alongside high-refresh multi-stream remote displays.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Released the Game Porting Toolkit enabling studios to test unmodified DirectX 12 Windows PC titles quickly on Apple Silicon.",
      },
    ],
    culturalEvent: {
      headline: "Apple Opens a Serious Bridge for DirectX 12 PC Games on Mac",
      year: "2023",
      story:
        "Even before native Metal ports shipped, developers used Sonoma's Game Porting Toolkit within hours of WWDC 2023 to run Cyberpunk 2077, Elden Ring, and Diablo IV smoothly on Apple Silicon—sparking renewed Mac gaming momentum.",
    },
  },
  {
    id: "mac-os-15",
    versionNumber: "15",
    publicName: "macOS 15 Sequoia",
    shortName: "macOS 15 Sequoia",
    internalCodename: "Sequoia",
    specValue: "Darwin 24 · Apple Intelligence",
    releaseDate: "2024-09-16",
    releaseDateDisplay: "16 Sep 2024",
    era: "silicon-glass",
    flagshipDevice: "M4 Mac mini, iMac & MacBook Pro",
    summary:
      "Closing a historic feature gap by adding native drag-and-hover window snapping tiles at last, Sequoia also debuted iPhone Mirroring so users controlled locked iPhones wirelessly right from the Mac desktop. Beginning with 15.1, it ushered Apple Intelligence writing, summarization, and Image Playground tools onto M-series Macs.",
    headlineFeatures: [
      {
        title: "iPhone Mirroring on the Mac Desktop",
        detail:
          "Interacted with every iOS app, received iPhone notifications, and dragged files directly onto a locked iPhone tucked away in your pocket.",
      },
      {
        title: "Built-In Window Tiling & Shortcuts",
        detail:
          "Snapped windows cleanly into halves, quarters, and grids by dragging near screen edges or pressing crisp keyboard shortcuts.",
      },
      {
        title: "Apple Intelligence Writing & Summaries (15.1)",
        detail:
          "Ran on-device Apple Silicon models for rewriting, proofreading, Notification summaries, and Clean Up object removal in Photos.",
      },
      {
        title: "Dedicated Passwords App & Distraction Control",
        detail:
          "Graduated iCloud Keychain into an independent cross-platform Passwords app alongside Safari webpage element hiding.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Added native edge/quarter window tiling previews, Video Presenter previews, and iPhone Mirroring bezel interaction.",
      },
      {
        category: "SYSTEM",
        entry:
          "Integrated Apple Intelligence foundation model inference (15.1+) with Private Cloud Compute handoff and randomized Wi-Fi MAC rotation.",
      },
      {
        category: "SECURITY",
        entry:
          "Shipped standalone Passwords manager (syncing Windows via iCloud) and stricter recurring screen-recording permission gates.",
      },
      {
        category: "HARDWARE",
        entry:
          "Co-launched with the ultra-compact redesigned M4 Mac mini, Thunderbolt 5 support, and nano-texture MacBook Pro displays.",
      },
    ],
    culturalEvent: {
      headline: "Mac Users Finally Get Native Edge Window Snapping After Fifteen Years",
      year: "2024",
      story:
        "Since Windows 7's Aero Snap arrived in 2009, millions of Mac users relied on third-party helpers like Magnet and Rectangle for clean halves and quarters—making Sequoia's native tiling one of the most cheered everyday updates at WWDC 2024.",
    },
  },
  {
    id: "mac-os-26",
    versionNumber: "26",
    publicName: "macOS 26 Tahoe",
    shortName: "macOS 26 Tahoe",
    internalCodename: "Tahoe",
    specValue: "Darwin 25 · Last Intel",
    releaseDate: "2025-09-15",
    releaseDateDisplay: "15 Sep 2025",
    era: "silicon-glass",
    flagshipDevice: "M4 / M5 Mac Lineup & Late Intel Macs",
    versionJumpNote:
      "Skipped versions 16 through 25 after macOS 15 Sequoia, aligning Apple OS numbers by calendar year at macOS 26.",
    supportStatus: {
      state: "extended-security",
      label: "Final Intel Support Branch",
      detail:
        "Stands as the final macOS major release compatible with select 2019–2020 Intel-based Macs alongside all M-series Macs.",
    },
    summary:
      "Aligning macOS directly with iOS 26, iPadOS 26, and watchOS 26 under calendar-year versioning, Tahoe unveiled Apple's biggest desktop visual refresh since Big Sur. Its translucent light-refracting Liquid Glass interface introduced a clear menu bar alongside action-driven Spotlight commands and the native Phone and Journal apps.",
    headlineFeatures: [
      {
        title: "Liquid Glass Design & Transparent Menu Bar",
        detail:
          "Replaced opaque sidebars and top chrome with dynamic light-refracting glass layers, folder color tinting, and customizable Control Center toggles.",
      },
      {
        title: "Spotlight Actions & Clipboard History",
        detail:
          "Executed app actions directly inside Spotlight search—creating notes, triggering shortcuts, and recalling multi-item clipboard history via hotkeys.",
      },
      {
        title: "Native Phone App, Live Activities & Games",
        detail:
          "Brought Call Screening and Hold Assist straight into a native Mac Phone app alongside menu-bar Live Activities and a unified Games hub.",
      },
      {
        title: "Final Release Supporting Intel x86-64 Macs",
        detail:
          "Closed twenty years of x86 compatibility by providing a final milestone release for late 2019–2020 Intel MacBook Pros, iMacs, and Mac Pros.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Launched Liquid Glass rounded toolbars, completely transparent top menu bar, custom folder color/symbol tags, and icon tinting.",
      },
      {
        category: "SYSTEM",
        entry:
          "Skipped 16–25 directly to macOS 26 (Darwin 25), added intelligent Shortcuts model triggers, and built native Spotlight clipboard recall.",
      },
      {
        category: "SECURITY",
        entry:
          "Expanded Call Screening privacy filters, Live Translation local audio processing, and Apple Intelligence Private Cloud attestations.",
      },
      {
        category: "HARDWARE",
        entry:
          "Ended Intel compatibility roadmap cleanly after final late-2019/2020 Intel workstation support alongside M-series neural engines.",
      },
    ],
    culturalEvent: {
      headline: "Liquid Glass Unifies Every Apple Screen Under One Calendar Number",
      year: "2025",
      story:
        "Jumping straight from Sequoia 15 to macOS 26 Tahoe synchronized every Apple platform onto a shared visionOS-inspired aesthetic—though translucent menu bars and contrast shifts drew intense accessibility feedback refined in follow-up updates.",
    },
  },
  {
    id: "mac-os-27",
    versionNumber: "27",
    publicName: "macOS 27 Golden Gate",
    shortName: "macOS 27 Golden Gate",
    internalCodename: "Golden Gate",
    specValue: "Darwin 27 · Apple Silicon Only",
    releaseDate: "2026-09-14",
    releaseDateDisplay: "14 Sep 2026",
    era: "silicon-glass",
    flagshipDevice: "M5 & Apple Silicon Mac Lineup",
    supportStatus: {
      state: "active",
      label: "Active Apple Silicon Flagship",
      detail:
        "Exclusively built for M-series Apple Silicon hardware, dropping all Intel x86 Macs permanently to streamline kernel and Neural Engine paths.",
    },
    summary:
      "Dropping Intel hardware completely to become the first purely Apple Silicon generation of desktop macOS, Golden Gate pairs Snow Leopard-style speed and polish with conversational Siri 2.0 intelligence. Alongside unified Search-or-Ask queries and cross-app automation, it adds user-adjustable Liquid Glass clarity sliders.",
    headlineFeatures: [
      {
        title: "First Apple Silicon-Only macOS",
        detail:
          "Completed Apple's historic x86 transition after 21 years by stripping legacy Intel code paths strictly for M-series efficiency.",
      },
      {
        title: "Conversational Siri 2.0 & Search or Ask",
        detail:
          "Delivered onscreen context understanding, personal semantic retrieval across Mail/Docs, and direct multi-app Actions inside Spotlight.",
      },
      {
        title: "Refined Liquid Glass Clarity Slider",
        detail:
          "Empowered users to tune Liquid Glass translucency smoothly from airy transparent layers to crisp, high-contrast frosted tinting.",
      },
      {
        title: "Snow Leopard-Caliber Efficiency & Touch Groundwork",
        detail:
          "Focused intensely on lower memory pressure, brisker app launches, ultra-wide display stability, and early touch-friendly spacing.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Added user-controllable Liquid Glass tinting/contrast sliders, ultra-wide display scaling refinements, and redesigned Siri conversational overlay.",
      },
      {
        category: "SYSTEM",
        entry:
          "Upgraded to Darwin 27 purely for ARM64 Apple Silicon, trimmed legacy x86 system libraries, and merged Spotlight Search with AI Ask.",
      },
      {
        category: "SECURITY",
        entry:
          "Enforced ARM64 hardware Pointer Authentication (PAC) universally and scoped personal context Siri index encryption inside Secure Enclave.",
      },
      {
        category: "HARDWARE",
        entry:
          "Retired every Intel x86-64 Mac permanently while preparing macOS control targets and gestures for future touch-capable Mac hardware.",
      },
    ],
    culturalEvent: {
      headline: "Completing the Transition Away From x86 Closes a 21-Year Chapter",
      year: "2026",
      story:
        "Twenty-one years after Steve Jobs surprised WWDC 2005 with Tiger on Intel, macOS 27 Golden Gate ships strictly for custom ARM64 silicon—remembered by developers as an era-defining efficiency release in the spirit of Snow Leopard.",
    },
  },
] as const;
