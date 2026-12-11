import type {
  LinuxEra,
  OSEraDefinition,
  OSNamingShift,
  OSVersion,
} from "@/src/types/os";

export const LINUX_ROOT_LINEAGE_TRACKS = [
  {
    id: "kernel",
    label: "Linux Kernel",
    span: "1991 – 2026",
    description:
      "Mainline kernels maintained by Linus Torvalds and thousands of contributors on a 9–10 week cadence from 0.01 (1991) to stable 7.3.8 (2026).",
  },
  {
    id: "debian-family",
    label: "Debian Family (.deb)",
    span: "Founded 1993",
    description:
      "Fixed and rolling Debian derivatives powered by dpkg/apt—spanning Debian, Ubuntu (26.04 LTS & 26.10), Linux Mint, Kali Linux, Pop!_OS, and Raspberry Pi OS.",
  },
  {
    id: "redhat-family",
    label: "Red Hat Family (.rpm)",
    span: "Founded 1994",
    description:
      "Upstream-to-enterprise RPM ecosystems managed via dnf—connecting Fedora Linux 45 upstream, RHEL 10-year commercial releases, CentOS Stream, Rocky, and AlmaLinux.",
  },
  {
    id: "arch-family",
    label: "Arch Family (pacman)",
    span: "Founded 2002",
    description:
      "Rolling-release pacman distributions without discrete versions—anchored by Arch Linux, the AUR, immutable SteamOS 3.x gaming decks, Manjaro, and EndeavourOS.",
  },
  {
    id: "suse-slackware",
    label: "SUSE & Slackware",
    span: "Founded 1993 – 1994",
    description:
      "The oldest surviving UNIX-like distribution (Slackware .txz, avoiding systemd) alongside Germany's openSUSE Tumbleweed rolling QA and fixed Leap.",
  },
  {
    id: "independent",
    label: "Independent & Source",
    span: "2000 – Present",
    description:
      "Specialized non-derivative architectures including Portage source-based Gentoo (ChromeOS base), declarative NixOS, lightweight musl Alpine Linux, and Void.",
  },
] as const;

export const LINUX_STRUCTURAL_SHIFTS: readonly OSNamingShift[] = [
  {
    span: "9 – 10 Weeks",
    label: "Kernel vs. Distribution",
    detail:
      "The Linux kernel manages CPU, memory, and drivers only. Complete OS distributions pair a kernel with GNU/Rust userland tools, package managers, init systems, and desktops.",
  },
  {
    span: "3.0 · 4.0 · 5.0 · 6.0 · 7.0",
    label: "Major Kernel Bump Rule",
    detail:
      "Major Linux kernel bumps carry no breaking API changes—Linus Torvalds increments the leading digit purely when minor numbers (like 2.6.39 or 6.19) grow unwieldy.",
  },
  {
    span: "Fixed · LTS · Rolling",
    label: "Release Model Spectrum",
    detail:
      "Unlike mobile OS releases, Linux spans versionless rolling systems (Arch, Tumbleweed, Kali, Gentoo), immutable images (SteamOS, NixOS), 6-month sprints (Fedora), and 10-year enterprise tracks (RHEL).",
  },
] as const;

export const LINUX_ERAS: readonly OSEraDefinition[] = [
  {
    id: "kernel-genesis",
    code: "ERA 01",
    label: "Kernel Genesis",
    span: "1991 – 1999",
    description:
      "From Torvalds's 10,239-line comp.os.minix announcement and GPLv2 shift to SMP multiprocessing, Tux the penguin, and IPv6.",
  },
  {
    id: "distro-roots",
    code: "ERA 02",
    label: "Root Families",
    span: "1993 – 2003",
    description:
      "The founding distributions that established .txz, .deb, .rpm, pacman, Portage, and functional Nix package ecosystems.",
  },
  {
    id: "kernel-enterprise",
    code: "ERA 03",
    label: "Enterprise & Cloud",
    span: "2001 – 2015",
    description:
      "Kernel 2.6's 7.5-year span birthed Git, KVM virtualization, ext4, and cgroups/namespaces—powering Docker, Kubernetes, and global clouds.",
  },
  {
    id: "distro-modern",
    code: "ERA 04",
    label: "Modern Distros",
    span: "2004 – 2026",
    description:
      "Mainstream desktop, security, container, and handheld variants from Ubuntu 26.10 Rust uutils and Fedora 45 to SteamOS and Alpine.",
  },
  {
    id: "kernel-modern",
    code: "ERA 05",
    label: "Modern & Rust Kernel",
    span: "2019 – 2026",
    description:
      "Retirement of all 5.x LTS branches (Dec 1, 2026), mainline Rust support (6.1+), real-time PREEMPT_RT (6.12), and the 7.0–7.3.8 series.",
  },
] as const;

export const LINUX_VERSIONS: readonly OSVersion<LinuxEra>[] = [
  {
    id: "linux-0-01",
    versionNumber: "0.01 / 0.11",
    versionBadgeLabel: "k0.01",
    releaseModel: "kernel",
    publicName: "Linux Kernel 0.01 & 0.11",
    shortName: "Kernel 0.01",
    internalCodename: "comp.os.minix Prototype",
    specValue: "10,239 LOC · GNU GPLv2 (0.12)",
    releaseDate: "1991-09-17",
    releaseDateDisplay: "17 Sep 1991",
    endOfSupport: "Historic Prototype",
    era: "kernel-genesis",
    lineageTrack: { id: "kernel", label: "Linux Kernel" },
    flagshipDevice: "Intel 386 AT Compatible PC",
    summary:
      "Released in Helsinki by 21-year-old student Linus Torvalds with 10,239 lines of C and assembly code, Linux 0.01 proved a free UNIX-like kernel could boot on commodity Intel 386 hardware. Months later, version 0.11 became self-hosting—and version 0.12 adopted the GNU GPLv2 license that unlocked worldwide collaboration.",
    headlineFeatures: [
      {
        title: "Intel 80386 Task Switching Core",
        detail:
          "Targeted the 32-bit x86 hardware MMU and protected mode directly rather than sacrificing portability in v0.01.",
      },
      {
        title: "Self-Hosting Milestone in Version 0.11",
        detail:
          "Capable of compiling the Linux kernel natively inside Linux itself using GCC without cross-compiling from MINIX.",
      },
      {
        title: "POSIX Terminal & Bash Shell Boot",
        detail:
          "Ran the GNU Bourne-Again Shell (bash) and GCC compiler immediately atop a minimal system call interface.",
      },
      {
        title: "GNU GPLv2 License Shift (v0.12, 1992)",
        detail:
          "Replaced restrictive non-commercial terms with GPLv2, letting hackers, universities, and corporations ship commercial Linux systems.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Implemented basic process scheduling, MINIX filesystem read support, and POSIX fork/exec primitives across ~10,239 lines of code.",
      },
      {
        category: "HARDWARE",
        entry:
          "Supported AT hard disk controllers, VGA text terminals, and standard PS/2 or AT keyboards on Intel 386SX/DX CPUs.",
      },
      {
        category: "SECURITY",
        entry:
          "Established UNIX multi-user UID/GID privilege boundaries in kernel space from initial prototype versions.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Published open source tarballs via FTP (nic.funet.fi), inviting early kernel patches that formed Linux's distributed bazaar.",
      },
    ],
    culturalEvent: {
      headline: "'Just a Hobby, Won't Be Big and Professional Like GNU'",
      year: "1991",
      story:
        "On August 25, 1991, Linus Torvalds posted an unassuming note to the comp.os.minix newsgroup calling his 386 kernel 'just a hobby.' Three weeks later he uploaded Linux 0.01—unknowingly firing the starting gun for modern cloud infrastructure.",
    },
  },
  {
    id: "distro-slackware",
    versionNumber: "1993+",
    versionBadgeLabel: ".txz Base",
    releaseModel: "fixed",
    packageFormat: ".txz (pkgtools)",
    foundedSpan: "Founded Jul 1993 · Conservative Fixed",
    publicName: "Slackware Linux",
    shortName: "Slackware",
    internalCodename: "Patrick Volkerding Lineage",
    specValue: "Root Family · .txz (No systemd)",
    releaseDate: "1993-07-17",
    releaseDateDisplay: "17 Jul 1993",
    endOfSupport: "Active Root Lineage (Salix / Slax)",
    era: "distro-roots",
    lineageTrack: { id: "suse-slackware", label: "SUSE & Slackware" },
    flagshipDevice: "x86 Workstations & Early Servers",
    summary:
      "Founded by Patrick Volkerding in July 1993, Slackware is the oldest continuously maintained Linux distribution still operating today. Famous for the KISS principle—'Keep It Simple, Stupid'—it preserves BSD-style init scripts, rejects systemd, and ships unpatched upstream packages with minimalist .txz archives.",
    headlineFeatures: [
      {
        title: "Oldest Surviving Linux Distribution",
        detail:
          "Defined the template for installable Linux distributions alongside Softlanding (SLS) in 1993 and directly seeded early SUSE builds.",
      },
      {
        title: "No systemd — BSD-Style rc Init",
        detail:
          "Retained clean, readable rc shell boot scripts instead of migrating to systemd service supervision.",
      },
      {
        title: "Unmodified Vanilla Upstream Packages",
        detail:
          "Packaged KDE Plasma, Xfce, and toolchain packages cleanly without heavy distro-specific patches or dependency magic.",
      },
      {
        title: "Active Derivative Lineage",
        detail:
          "Directly underpins Salix OS desktop builds and Slax live USB utilities while preserving SlackBuilds community compilation scripts.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Created simple tar/xz (.txz) pkgtools archives prioritizing zero hidden automation and predictable manual configuration.",
      },
      {
        category: "UI",
        entry:
          "Delivered classic ncurses setup dialogs alongside vanilla X11, KDE Plasma, and lightweight Xfce window environments.",
      },
      {
        category: "SECURITY",
        entry:
          "Minimized attack surface by keeping daemon footprints transparent and leaving root administrative control strictly explicit.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Established the SlackBuilds.org recipe repository allowing administrators to inspect and build third-party software cleanly from source.",
      },
    ],
    culturalEvent: {
      headline: "'If You Know Slackware, You Know Linux'",
      year: "1993",
      story:
        "During the 1990s dial-up era, Slackware arrived on dozens of floppy disks—earning a lasting reputation among UNIX purists: learn Slackware's text configs once and you understand how every Linux box works under the hood.",
    },
  },
  {
    id: "distro-debian",
    versionNumber: "13",
    versionBadgeLabel: "v13 Trixie",
    releaseModel: "lts",
    packageFormat: ".deb (apt)",
    foundedSpan: "Founded Aug 1993 · ~2-Year Fixed Stable",
    publicName: "Debian",
    shortName: "Debian",
    internalCodename: "Trixie (13) & Forky (14)",
    specValue: "Root Family · .deb (apt)",
    releaseDate: "1993-08-16",
    releaseDateDisplay: "16 Aug 1993",
    endOfSupport: "Debian 13.8 Active (Linux 6.12 LTS)",
    era: "distro-roots",
    lineageTrack: { id: "debian-family", label: "Debian Family (.deb)" },
    flagshipDevice: "Servers, Cloud VMs, Desktops & RISC-V Boards",
    subVersions: [
      {
        version: "Debian 13 'Trixie' (Point Release 13.8)",
        span: "Aug 9, 2025 · 13.8 on Nov 21, 2026",
        detail:
          "Current Stable flagship shipping Linux 6.12 LTS, hardened apt tooling, and official first-class 64-bit RISC-V (riscv64) support.",
      },
      {
        version: "Debian 14 'Forky' (Testing Branch)",
        span: "Active Development (2026)",
        detail:
          "Continuous Testing branch staging next-generation compiler toolchains, desktop environments, and future stable freeze packages.",
      },
    ],
    summary:
      "Founded by Ian Murdock in 1993 and named after Ian and his then-girlfriend Debra, Debian is the community-governed 'Universal Operating System.' Anchoring Ubuntu, Linux Mint, Kali, Pop!_OS, and Raspberry Pi OS via its iconic `.deb` and `apt` format, current stable Debian 13 'Trixie' (point release 13.8 on Nov 21, 2026) runs Linux 6.12 LTS with full 64-bit RISC-V support.",
    headlineFeatures: [
      {
        title: "The .deb & APT Package Foundation",
        detail:
          "Solved 'dependency hell' in the late 1990s via Advanced Package Tool (apt), becoming the largest software ecosystem in Linux.",
      },
      {
        title: "Debian 13 'Trixie' & 13.8 (Nov 2026)",
        detail:
          "Released August 9, 2025 with Linux 6.12 LTS kernel stability and promoted 64-bit RISC-V hardware to an officially supported architecture.",
      },
      {
        title: "Toy Story Codename & Social Contract Tradition",
        detail:
          "Every release since Buzz (1.1) carries a Toy Story character name (through Trixie 13 and Testing 'Forky' 14) governed by an elected Project Leader.",
      },
      {
        title: "Backbone of Downstream Computing",
        detail:
          "Forms the direct package base for Ubuntu, Linux Mint, Kali Linux, Pop!_OS, Tails, Proxmox, and tens of millions of Raspberry Pi devices.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Unified Stable, Testing ('Forky'), and Unstable ('Sid') branches over systemd, glibc/Rust readiness, and reproducible package builds.",
      },
      {
        category: "HARDWARE",
        entry:
          "Elevated 64-bit RISC-V (riscv64) alongside x86-64, ARM64, and ppc64el architectures on top of the 6.12 LTS kernel.",
      },
      {
        category: "SECURITY",
        entry:
          "Enforced Debian Social Contract DFSG free-software audits, cryptographic apt signing, and multi-year Security Team point updates through 13.8.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Maintains over 64,000 curated binary packages built by volunteer Debian Developers strictly adhering to Debian Policy.",
      },
    ],
    culturalEvent: {
      headline: "Why Every Debian Version Carries a Toy Story Character Name",
      year: "1996",
      story:
        "Because Bruce Perens led early Debian right after working at Pixar, he named releases Buzz, Rex, Bo, Hamm, Slink, and Woody—keeping Sid perpetually as the 'Unstable' kid who breaks toys, right up through 2026's Trixie and Forky.",
    },
  },
  {
    id: "linux-1-0",
    versionNumber: "1.0.0",
    versionBadgeLabel: "k1.0.0",
    releaseModel: "kernel",
    publicName: "Linux Kernel 1.0.0",
    shortName: "Kernel 1.0",
    internalCodename: "First Production Kernel",
    specValue: "~176,250 LOC · x86 & TCP/IP",
    releaseDate: "1994-03-14",
    releaseDateDisplay: "14 Mar 1994",
    endOfSupport: "Historic",
    era: "kernel-genesis",
    lineageTrack: { id: "kernel", label: "Linux Kernel" },
    flagshipDevice: "Intel 386 / 486 Workstations",
    summary:
      "Shipping at the University of Helsinki with roughly 176,250 lines of code, Linux 1.0.0 marked the kernel's first official production-ready milestone. Featuring a native TCP/IP networking stack, X Window System support, and the ext2 filesystem, it let universities and early ISPs run serious UNIX workloads on affordable PCs.",
    headlineFeatures: [
      {
        title: "Production-Ready 176K-Line Codebase",
        detail:
          "Stabilized core virtual memory, task scheduling, and device interfaces suitable for continuous university server uptime.",
      },
      {
        title: "Integrated TCP/IP Networking Stack",
        detail:
          "Enabled SLIP/PPP dial-up and Ethernet LAN routing just as the World Wide Web began spreading beyond research labs.",
      },
      {
        title: "ext2 (Second Extended) Filesystem",
        detail:
          "Replaced restrictive MINIX disk limits with 2 TB maximum files, long 255-character names, and reliable inode structures.",
      },
      {
        title: "XFree86 Graphical Window Readiness",
        detail:
          "Supported MIT's X Window System natively so academic workstations could run multi-window desktops alongside terminals.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Established virtual filesystem (VFS) abstraction with production ext2 storage, mmap memory-mapped I/O, and shared ELF/a.out binaries.",
      },
      {
        category: "HARDWARE",
        entry:
          "Focused on Intel x86 (386/486/early Pentium), NE2000 Ethernet cards, Sound Blaster audio, and SCSI storage controllers.",
      },
      {
        category: "SECURITY",
        entry:
          "Stabilized multi-user TTY isolation, socket permissions, and stable sysctl networking parameters.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Codified Linux's odd/even versioning split (1.0 stable vs. 1.1 development) alongside loadable module groundwork.",
      },
    ],
    culturalEvent: {
      headline: "Helsinki Seminar Celebrates Linux Crossing 1.0 Under Public Cameras",
      year: "1994",
      story:
        "Finnish television covered Torvalds releasing Linux 1.0 in a university lecture hall in March 1994—symbolizing the moment an undergraduate project became a genuine open-source rival to expensive commercial UNIX workstations.",
    },
  },
  {
    id: "distro-opensuse",
    versionNumber: "Rolling & 15",
    versionBadgeLabel: "Rolling / Leap",
    releaseModel: "rolling",
    packageFormat: ".rpm (zypper)",
    foundedSpan: "Founded Mar 1994 · Rolling & Fixed",
    publicName: "SUSE & openSUSE (Tumbleweed / Leap)",
    shortName: "openSUSE",
    internalCodename: "Tumbleweed / Leap / SLES",
    specValue: "Root Family · .rpm (zypper & YaST)",
    releaseDate: "1994-03-29",
    releaseDateDisplay: "29 Mar 1994",
    endOfSupport: "Active Dual Track (Rolling & SLES)",
    era: "distro-roots",
    lineageTrack: { id: "suse-slackware", label: "SUSE & Slackware" },
    flagshipDevice: "European Enterprise Servers & Developer PCs",
    subVersions: [
      {
        version: "openSUSE Tumbleweed (Rolling)",
        span: "Continuous · openQA Automated",
        detail:
          "One of the industry's most thoroughly tested rolling releases—every snapshot must pass openQA boot, UI, and regression tests alongside Btrfs snapshots.",
      },
      {
        version: "openSUSE Leap & SLES",
        span: "Fixed Enterprise Track",
        detail:
          "Predictable, binary-aligned sibling to commercial SUSE Linux Enterprise Server (SLES) using zypper and Btrfs/Snapper rollback.",
      },
    ],
    summary:
      "Founded in Nuremberg, Germany in 1994 (initially translated from Slackware before building its own RPM tooling), SUSE pioneered user-friendly YaST configuration and Btrfs atomic rollbacks. Today openSUSE spans both openQA-validated rolling Tumbleweed and enterprise-aligned fixed Leap.",
    headlineFeatures: [
      {
        title: "Tumbleweed openQA-Tested Rolling Track",
        detail:
          "Automatically boots, clicks, and verifies full desktop images in virtual test labs before any rolling package update ships to users.",
      },
      {
        title: "Btrfs Root Snapshots & Snapper Rollback",
        detail:
          "Creates automatic pre/post filesystem snapshots around zypper upgrades so broken updates revert cleanly directly from the bootloader.",
      },
      {
        title: "openSUSE Leap & Commercial SLES Alignment",
        detail:
          "Gives enterprise teams identical core packages between community Leap desktops and paid SUSE Linux Enterprise servers.",
      },
      {
        title: "Open Build Service (OBS) & zypper",
        detail:
          "Contributed an industrial multi-distro package compiler pipeline alongside the fast SAT-solver `zypper` CLI manager.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Maintained dual Zypper RPM delivery—streaming latest mainline kernels to Tumbleweed while locking enterprise ABIs in SLES/Leap.",
      },
      {
        category: "UI",
        entry:
          "Popularized YaST centralized graphical setup and refined KDE Plasma desktop integration across European workstations.",
      },
      {
        category: "SECURITY",
        entry:
          "Bundled AppArmor mandatory access profiles alongside full-disk encryption and cryptographically signed Btrfs Snapper states.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Built openQA visual computer-vision automated testing—letting a fast rolling distro achieve workstation-grade reliability.",
      },
    ],
    culturalEvent: {
      headline: "OpenQA Proves Rolling Linux Can Be Both Bleeding-Edge and Dependable",
      year: "2014",
      story:
        "Historically, 'rolling release' meant bracing for surprise breakages—until openSUSE engineered openQA virtual screen-testing robots to gate Tumbleweed snapshots, proving fast-moving kernels could ship daily without fear.",
    },
  },
  {
    id: "linux-1-2",
    versionNumber: "1.2",
    versionBadgeLabel: "k1.2",
    releaseModel: "kernel",
    publicName: "Linux Kernel 1.2",
    shortName: "Kernel 1.2",
    internalCodename: "Multi-Architecture Breakaway",
    specValue: "x86 · Alpha · SPARC · MIPS",
    releaseDate: "1995-03-07",
    releaseDateDisplay: "7 Mar 1995",
    endOfSupport: "Historic",
    era: "kernel-genesis",
    lineageTrack: { id: "kernel", label: "Linux Kernel" },
    flagshipDevice: "DEC Alpha, Sun SPARC & x86 PCI PCs",
    summary:
      "Breaking permanently out of its x86-only origin just one year after 1.0, Linux 1.2 added clean architectural ports to 64-bit DEC Alpha, Sun SPARC, and MIPS workstations. It also introduced PCI bus enumeration and early loadable kernel modules (`insmod`), establishing Linux as a truly portable UNIX.",
    headlineFeatures: [
      {
        title: "Multi-Architecture Portability (Alpha, SPARC, MIPS)",
        detail:
          "Refactored `arch/` hardware layers cleanly, running 64-bit on DEC Alpha long before mainstream consumer PCs left 32-bit x86.",
      },
      {
        title: "PCI Bus Hardware Discovery",
        detail:
          "Adopted Plug-and-Play PCI peripheral probing alongside EISA and ISA cards on mid-1990s Pentium systems.",
      },
      {
        title: "Loadable Kernel Modules (LKM)",
        detail:
          "Let drivers and filesystems insert and unload cleanly at runtime instead of compiling monolithic single-file kernels.",
      },
      {
        title: "IP Firewalling Foundations",
        detail:
          "Shipped `ipfwadm` early packet filtering turning inexpensive Linux machines into university and office internet routers.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Decoupled architecture-specific memory headers to run cleanly on 64-bit Alpha, SPARC, and MIPS alongside 32-bit x86.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added PCI bus support, Enhanced IDE (EIDE) drives, and modular network/SCSI driver loading.",
      },
      {
        category: "SECURITY",
        entry:
          "Introduced early packet firewall rules (`ipfwadm`) and improved IP masquerading NAT foundations.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Moved cleanly toward ELF dynamic binary execution (`binfmt_elf`), phasing out rigid a.out executables.",
      },
    ],
    culturalEvent: {
      headline: "Porting Linux to 64-Bit DEC Alpha Silences Critics About Portability",
      year: "1995",
      story:
        "Critics initially dismissed Linux as 'x86 assembly glued to a toy PC.' When Digital Equipment engineers helped Torvalds boot Linux natively on 64-bit Alpha AXP servers in 1995, portability became Linux's defining superpower.",
    },
  },
  {
    id: "linux-2-0",
    versionNumber: "2.0",
    versionBadgeLabel: "k2.0",
    releaseModel: "kernel",
    publicName: "Linux Kernel 2.0",
    shortName: "Kernel 2.0",
    internalCodename: "SMP & Tux the Penguin",
    specValue: "SMP Dual-CPU · Tux Debut",
    releaseDate: "1996-06-09",
    releaseDateDisplay: "9 Jun 1996",
    endOfSupport: "Historic",
    era: "kernel-genesis",
    lineageTrack: { id: "kernel", label: "Linux Kernel" },
    flagshipDevice: "Dual-Pentium SMP Servers",
    summary:
      "Introducing Symmetric Multiprocessing (SMP) so Linux could schedule tasks concurrently across multiple CPUs for the first time, Kernel 2.0 turned dual-processor PCs into affordable Beowulf supercomputers. It also debuted Larry Ewing's smiling penguin mascot Tux and full Java executable recognition.",
    headlineFeatures: [
      {
        title: "Symmetric Multiprocessing (SMP)",
        detail:
          "Unlocked multi-CPU scalability across Dual-Pentium workstations and enterprise compute clusters.",
      },
      {
        title: "Tux the Penguin Official Mascot",
        detail:
          "Immortalized Torvalds's playful anecdote about getting nipped by a little fairy penguin in Canberra via Larry Ewing's iconic emblem.",
      },
      {
        title: "Unified Buffer & Page Cache",
        detail:
          "Accelerated file server I/O performance noticeably and integrated internal kernel threads (`kswapd`).",
      },
      {
        title: "Native ELF & Java Binary Hooks",
        detail:
          "Recognized Java `.class` executables natively via `binfmt_java` while cementing ELF across all distributions.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Added big-kernel-lock SMP multi-CPU support, dynamic kerneld module auto-loading, and unified filesystem/page caching.",
      },
      {
        category: "HARDWARE",
        entry:
          "Expanded to Motorola 68k (Amiga/Atari), PowerPC ports, ISDN telephony adapters, and early hardware RAID arrays.",
      },
      {
        category: "SECURITY",
        entry:
          "Added SYN flood cookie protections and stronger TCP/IP stack hardening as public web traffic scaled rapidly.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Enabled kernel-level binary format handlers (`binfmt`) and expanded POSIX shared memory support.",
      },
    ],
    culturalEvent: {
      headline: "Why the Kernel Uses a Plump Seated Penguin Instead of a Shark",
      year: "1996",
      story:
        "During the 1996 Linux-kernel mailing list mascot debate, Torvalds vetoed fierce eagles and sharks, asking simply for a contented fat penguin ('Tux') drawn in GIMP—creating one of technology's most recognizable symbols.",
    },
  },
  {
    id: "linux-2-2",
    versionNumber: "2.2",
    versionBadgeLabel: "k2.2",
    releaseModel: "kernel",
    publicName: "Linux Kernel 2.2",
    shortName: "Kernel 2.2",
    internalCodename: "Fine-Grained SMP & IPv6",
    specValue: "Initial IPv6 · Framebuffer",
    releaseDate: "1999-01-26",
    releaseDateDisplay: "26 Jan 1999",
    endOfSupport: "Historic",
    era: "kernel-genesis",
    lineageTrack: { id: "kernel", label: "Linux Kernel" },
    flagshipDevice: "Enterprise Pentium II/III Rack Servers",
    summary:
      "Breaking away from 2.0's coarse single Big Kernel Lock, Linux 2.2 delivered true multi-processor scaling alongside initial IPv6 networking and `ipchains` firewalling. With hardware framebuffer consoles and early PowerPC G3 Mac support, Linux captured dot-com server racks around the world.",
    headlineFeatures: [
      {
        title: "Fine-Grained SMP Concurrency",
        detail:
          "Reduced lock contention across 4-way and 8-way enterprise servers so multi-core workloads scaled smoothly.",
      },
      {
        title: "Next-Gen IPv6 & ipchains Firewalling",
        detail:
          "Added early 128-bit IPv6 stack support and flexible chained packet filtering rules for commercial routers.",
      },
      {
        title: "POSIX Capabilities & Reworked VFS Dcache",
        detail:
          "Introduced fine-grained `CAP_*` security capabilities replacing all-or-nothing root alongside fast directory entry caching.",
      },
      {
        title: "Framebuffer Console & PowerPC Macintosh",
        detail:
          "Rendered clean graphical boot logos (`fbcon`) directly onto monitors and ran natively on early iMac and Power Mac hardware.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Replaced rigid directory lookups with the dentry cache (dcache) and upgraded virtual memory writeback stability.",
      },
      {
        category: "HARDWARE",
        entry:
          "Integrated UltraDMA-33/66 IDE storage, Video4Linux TV capture cards, and improved PowerPC G3/Alpha workstation drivers.",
      },
      {
        category: "SECURITY",
        entry:
          "Added POSIX granular capability privileges (`CAP_NET_ADMIN`, `CAP_SYS_ADMIN`) and `ipchains` firewall chains.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Standardized glibc 2 (`libc6`) alignment and Read-Only/NTFS disk interoperability paths.",
      },
    ],
    culturalEvent: {
      headline: "Dot-Com Boom Turns 'LAMP' Stack Into Web Infrastructure Default",
      year: "1999",
      story:
        "Combined with Apache, MySQL, and PHP/Perl on Kernel 2.2 servers from Red Hat, Debian, and VA Linux, the low-cost 'LAMP' stack powered the 1999 dot-com startup surge while Red Hat staged a blockbuster Wall Street IPO.",
    },
  },
  {
    id: "distro-gentoo",
    versionNumber: "Source Rolling",
    versionBadgeLabel: "Rolling Source",
    releaseModel: "source",
    packageFormat: "Portage (emerge)",
    foundedSpan: "Founded Jul 2000 · Portage Source",
    publicName: "Gentoo Linux & ChromeOS Base",
    shortName: "Gentoo",
    internalCodename: "Portage / USE Flags",
    specValue: "Independent · Portage Source Compile",
    releaseDate: "2000-07-26",
    releaseDateDisplay: "26 Jul 2000",
    endOfSupport: "Active Source Rolling & ChromeOS Foundation",
    era: "distro-roots",
    lineageTrack: { id: "independent", label: "Independent & Source" },
    flagshipDevice: "Developer Build Rigs & Chromebooks (ChromeOS)",
    summary:
      "Conceived by Daniel Robbins in 2000 around the Python-powered Portage `emerge` tree, Gentoo treats compilation itself as configuration—tuning C flags and USE options locally for each CPU. Years later, Google chose Gentoo's deterministic Portage tooling as the clean cross-compilation engine powering every ChromeOS Chromebook.",
    headlineFeatures: [
      {
        title: "Portage Source Compilation & USE Flags",
        detail:
          "Inspired by FreeBSD Ports, let admins toggle codecs, X11/Wayland toolkits, and systemd/OpenRC choices per package before compiling.",
      },
      {
        title: "Underlying Build Base for Google ChromeOS",
        detail:
          "Google built ChromiumOS and ChromeOS on Gentoo Portage overlays to compile minimal verified images across x86-64 and ARM Chromebooks.",
      },
      {
        title: "CPU-Specific Optimization & Binary Caching",
        detail:
          "Compiled binaries tightly for exact `march=` silicon instructions while supporting official binary host caches on slower devices.",
      },
      {
        title: "Choice of Init & C Libraries",
        detail:
          "Supported OpenRC cleanly alongside systemd, musl libc profiles, and hardened SELinux enterprise environments.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Built the Portage ebuild dependency resolver and OpenRC dependency-based init manager adopted by Alpine and other non-systemd projects.",
      },
      {
        category: "HARDWARE",
        entry:
          "Enabled per-board cross-compilation pipelines powering millions of student and enterprise ChromeOS laptops globally.",
      },
      {
        category: "SECURITY",
        entry:
          "Provided hardened compiler flags (PIE, SSP, RELRO) and Portage signature verification for custom source-built deployments.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Allowed seamless mixing of live Git ebuilds alongside stable slotted GCC, Clang, Rust, and Python compiler installations.",
      },
    ],
    culturalEvent: {
      headline: "Why Google Chose Gentoo Over Ubuntu or Debian to Build ChromeOS",
      year: "2010",
      story:
        "While many joked about watching Gentoo compile LibreOffice overnight in 2003, Google engineers picked Portage in 2010 because USE flags let ChromeOS strip unnecessary server daemons cleanly down to an ultra-fast browser OS.",
    },
  },
  {
    id: "linux-2-4",
    versionNumber: "2.4",
    versionBadgeLabel: "k2.4",
    releaseModel: "kernel",
    publicName: "Linux Kernel 2.4",
    shortName: "Kernel 2.4",
    internalCodename: "USB, LVM & Netfilter",
    specValue: "USB · Bluetooth · ext3 · Netfilter",
    releaseDate: "2001-01-04",
    releaseDateDisplay: "4 Jan 2001",
    endOfSupport: "Historic",
    era: "kernel-enterprise",
    lineageTrack: { id: "kernel", label: "Linux Kernel" },
    flagshipDevice: "Pentium 4 Servers & ThinkPad Laptops",
    summary:
      "Ring-fenced by IBM's billion-dollar 2001 Linux push, Kernel 2.4 integrated plug-and-play USB peripherals, Bluetooth wireless stacks, and crash-safe journaling via ext3 and ReiserFS. With Logical Volume Manager (LVM) and the flexible `Netfilter/iptables` stateful firewall, Linux officially conquered corporate data centers.",
    headlineFeatures: [
      {
        title: "Native USB & Bluetooth Peripherals",
        detail:
          "Supported USB webcams, mice, printers, mass storage drives, and Bluetooth radios out of the box across laptops and desktops.",
      },
      {
        title: "ext3 Journaling & Logical Volume Manager",
        detail:
          "Eliminated hour-long `fsck` checks after power losses via backward-compatible ext3 journals and online LVM partition resizing.",
      },
      {
        title: "Netfilter & Stateful iptables Firewall",
        detail:
          "Replaced static stateless rules with connection-tracking NAT, packet mangling, and enterprise stateful filtering.",
      },
      {
        title: "64 GB HighMem & Hotplug CardBus",
        detail:
          "Supported up to 64 GB of PAE server RAM on 32-bit x86 systems alongside hot-pluggable PCMCIA and CardBus adapters.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Integrated LVM1 block abstractions, ReiserFS and ext3 journaling filesystems, and improved I/O elevator scheduling.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added universal USB host controllers (UHCI/OHCI/EHCI USB 2.0), Bluetooth (`BlueZ`), ISA Plug-and-Play, and FireWire drivers.",
      },
      {
        category: "SECURITY",
        entry:
          "Shipped `Netfilter/iptables` stateful inspection alongside LSM (Linux Security Modules) framework preparation.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Scaled clean C99 struct initializers and USB Gadget/host frameworks across millions of embedded routers and TiVo/Linksys boxes.",
      },
    ],
    culturalEvent: {
      headline: "Linksys WRT54G Router Shows GPLv2 Teeth Across Consumer Hardware",
      year: "2003",
      story:
        "Because Linksys built its best-selling WRT54G Wi-Fi router atop Linux 2.4, community pressure under GPLv2 forced Cisco/Linksys to publish the source code—spawning OpenWrt, DD-WRT, and the modern customizable home router movement.",
    },
  },
  {
    id: "distro-arch",
    versionNumber: "Rolling",
    versionBadgeLabel: "Rolling",
    releaseModel: "rolling",
    packageFormat: "pacman",
    foundedSpan: "Founded Mar 2002 · Versionless Rolling",
    publicName: "Arch Linux",
    shortName: "Arch Linux",
    internalCodename: "Versionless Rolling Base",
    specValue: "Arch Root · pacman & AUR",
    releaseDate: "2002-03-11",
    releaseDateDisplay: "11 Mar 2002",
    endOfSupport: "Continuous Versionless Rolling",
    era: "distro-roots",
    lineageTrack: { id: "arch-family", label: "Arch Family (pacman)" },
    flagshipDevice: "Custom x86-64 PCs & Power-User Laptops",
    summary:
      "Created by Judd Vinet in 2002 with simplicity, modernity, and user centrality in mind, Arch Linux rejects discrete numbered versions entirely in favor of one continuous rolling stream. Powered by the ultra-fast `pacman` manager, community Arch User Repository (AUR), and the encyclopedic Arch Wiki, it serves as the root for SteamOS 3.x, Manjaro, and EndeavourOS.",
    headlineFeatures: [
      {
        title: "True Versionless Rolling-Release Model",
        detail:
          "Delivers monthly install ISOs strictly as current snapshots—once installed, one `pacman -Syu` keeps the OS current forever.",
      },
      {
        title: "The Fast pacman Manager & AUR Ecosystem",
        detail:
          "Pairs crisp uncompressed-to-zstd binary packages in core repos with over 90,000 community `PKGBUILD` recipes in the AUR.",
      },
      {
        title: "The Encyclopedic Arch Wiki",
        detail:
          "Curated the single most respected technical documentation manual in desktop Linux, relied upon across Ubuntu, Fedora, and Gentoo alike.",
      },
      {
        title: "Powerhouse Ancestor for Gaming Linux",
        detail:
          "Became Valve's upstream base for immutable SteamOS 3.0 on the Steam Deck, plus performance builds like CachyOS and EndeavourOS.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Maintained rolling mainline kernels, vanilla systemd service layouts, and bare-metal command-line base assembly with zero bloat.",
      },
      {
        category: "UI",
        entry:
          "Ships no default GUI—empowering users cleanly to choose KDE Plasma, GNOME, Sway, Hyprland, or pure TTY terminals.",
      },
      {
        category: "SECURITY",
        entry:
          "Deployed signed pacman Master Key web-of-trust validation, AppArmor readiness, and reproducible package verification.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Made `PKGBUILD` bash packaging remarkably simple—allowing any developer to compile and package custom Git software cleanly in minutes.",
      },
    ],
    culturalEvent: {
      headline: "'I Use Arch, BTW' Evolves From Forum Flex Into Gaming Foundation",
      year: "2022",
      story:
        "Once stereotyped purely as a tinkering badge for terminal purists, Arch Linux stepped squarely into living rooms when Valve picked Arch over Debian to power every single Steam Deck handheld in 2022.",
    },
  },
  {
    id: "distro-rhel",
    versionNumber: "Enterprise",
    versionBadgeLabel: "v9 / v10 RHEL",
    releaseModel: "lts",
    packageFormat: ".rpm (dnf)",
    foundedSpan: "Founded Mar 2002 · 10-Year Enterprise Lifecycle",
    publicName: "Red Hat Enterprise Linux (RHEL)",
    shortName: "RHEL",
    internalCodename: "Commercial Enterprise Core",
    specValue: "Red Hat Root · 10-Year SLA",
    releaseDate: "2002-03-26",
    releaseDateDisplay: "26 Mar 2002",
    endOfSupport: "Active 10-Year Enterprise Cycles",
    era: "distro-roots",
    lineageTrack: { id: "redhat-family", label: "Red Hat Family (.rpm)" },
    flagshipDevice: "Fortune 500 Servers, Banks & Hybrid Cloud",
    summary:
      "Growing out of Bob Young and Marc Ewing's 1994 Red Hat Linux before splitting into Fedora (community upstream) and commercial Red Hat Enterprise Linux in 2002, RHEL became the Fortune 500 corporate standard. Guaranteeing 10-year binary ABI stability, certified SELinux hardening, and backported security patches, it anchors hybrid clouds worldwide.",
    headlineFeatures: [
      {
        title: "10-Year Enterprise Support Guarantee",
        detail:
          "Pins kernel ABIs and library interfaces across full decade-long lifecycles while backporting CVEs cleanly without breaking banking software.",
      },
      {
        title: "Strict SELinux Mandatory Access Control",
        detail:
          "Pioneered NSA-derived Security-Enhanced Linux confinement policies enabled and enforcing out of the box across every enterprise node.",
      },
      {
        title: "Fedora -> CentOS Stream -> RHEL Pipeline",
        detail:
          "Draws rapid innovation from Fedora upstream, integrates publicly in CentOS Stream, and hardens into mission-critical minor RHEL releases.",
      },
      {
        title: "OpenShift, Podman & Image Mode Blueprint",
        detail:
          "Replaced legacy Docker daemon privileges with rootless Podman OCI containers, bootc immutable OS images, and Kubernetes orchestration.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Built predictable minor point releases (.0 to .10), immutable Image Mode (`bootc`), and automated kpatch live kernel security updates.",
      },
      {
        category: "HARDWARE",
        entry:
          "Certified across x86-64, ARM64 Neoverse cloud silicon, IBM Power, and IBM zSystems mainframes in global financial exchanges.",
      },
      {
        category: "SECURITY",
        entry:
          "Enforces FIPS 140-3 crypto validation, SCAP compliance profiles, SELinux mandatory confinement, and RPM GPG verification.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Introduced Application Streams letting apps run newer Python, Node.js, GCC, or Rust toolsets safely atop an unchanging enterprise core.",
      },
    ],
    culturalEvent: {
      headline: "IBM Acquires Red Hat for $34 Billion in Open Source History's Biggest Deal",
      year: "2019",
      story:
        "Red Hat proved pure GPL open-source subscriptions could build a billion-dollar enterprise titan—culminating in IBM's landmark $34 billion acquisition in 2019 and a fiercely contested CentOS clone realignment two years later.",
    },
  },
  {
    id: "distro-nixos",
    versionNumber: "Declarative",
    versionBadgeLabel: "26.05 / Flakes",
    releaseModel: "immutable",
    packageFormat: "Nix Store",
    foundedSpan: "Founded Jul 2003 · Reproducible Config",
    publicName: "NixOS",
    shortName: "NixOS",
    internalCodename: "Purely Functional Declarative OS",
    specValue: "Independent · Nix Store & Atomic Rollbacks",
    releaseDate: "2003-07-01",
    releaseDateDisplay: "1 Jul 2003",
    endOfSupport: "Active Declarative & Bi-Annual / Unstable",
    era: "distro-roots",
    lineageTrack: { id: "independent", label: "Independent & Source" },
    flagshipDevice: "Developer Workstations & Cloud Fleet Builders",
    summary:
      "Born out of Eelco Dolstra's functional deployment research in 2003, NixOS turns an entire Linux operating system—kernel, drivers, firewalls, user accounts, and desktop apps—into a pure Nix expression. Every system change compiles into cryptographic `/nix/store` hashes, guaranteeing identical reproducible builds and instant bootloader rollbacks.",
    headlineFeatures: [
      {
        title: "Single-File Declarative OS Specification",
        detail:
          "Define installed apps, systemd services, SSH keys, and graphics drivers cleanly inside version-controlled `configuration.nix` or Flakes.",
      },
      {
        title: "Cryptographic /nix/store Isolation",
        detail:
          "Eliminates shared `/usr/lib` dependency conflicts entirely by hashing every library version into immutable isolated paths.",
      },
      {
        title: "Atomic Upgrades & Bootloader Time Travel",
        detail:
          "Every `nixos-rebuild switch` adds a clean GRUB/systemd-boot generation entry—making failed upgrades trivially reversible in seconds.",
      },
      {
        title: "Ephemeral `nix shell` Environments",
        detail:
          "Spins up isolated compilers, SDKs, or legacy Python environments temporarily without ever polluting the host OS.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Abandoned FHS mutable `/lib` hierarchies in favor of purely functional Nix builds and content-addressed generation symlinks.",
      },
      {
        category: "SECURITY",
        entry:
          "Provides cryptographic hash pinning for entire production servers and trivial reproduction of audit-verified CI artifacts.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Houses over 100,000 derivations in `nixpkgs`—today the single largest curated package repository in the Linux ecosystem.",
      },
      {
        category: "UI",
        entry:
          "Supports seamless declarative GNOME, KDE Plasma, and tiling Wayland setups synced directly across laptops via Git dotfiles.",
      },
    ],
    culturalEvent: {
      headline: "Nixpkgs Surpasses Traditional Repositories as Reproducibility Goes Mainstream",
      year: "2024",
      story:
        "Twenty years after Dolstra's Utrecht PhD project looked purely academic, Nix and NixOS surged in developer adoption as teams tired of 'it works on my machine' dependency drift across cloud fleets.",
    },
  },
  {
    id: "distro-fedora",
    versionNumber: "45",
    versionBadgeLabel: "v45",
    releaseModel: "fixed",
    packageFormat: ".rpm (dnf5)",
    foundedSpan: "Nov 2003 -> Fedora 45 (Nov 3, 2026)",
    publicName: "Fedora Linux",
    shortName: "Fedora",
    internalCodename: "Fedora 45 (6-Month Upstream)",
    specValue: "Red Hat Root · GNOME 51 / Plasma 6.8",
    releaseDate: "2003-11-06",
    releaseDateDisplay: "6 Nov 2003",
    endOfSupport: "Fedora Linux 45 Active (Rel. Nov 3, 2026)",
    era: "distro-roots",
    lineageTrack: { id: "redhat-family", label: "Red Hat Family (.rpm)" },
    flagshipDevice: "Framework, Lenovo ThinkPad & Developer PCs",
    summary:
      "Sponsored by Red Hat as the community-driven, cutting-edge testing ground upstream of RHEL since November 2003, Fedora ships modern Linux technologies first without sacrificing workstation polish. Current release Fedora Linux 45 (Nov 3, 2026) bundles GNOME 51, KDE Plasma 6.8, Linux kernels 7.2/7.3, strict RPM 6.1 package signing, and `kmscon` as its default text console.",
    headlineFeatures: [
      {
        title: "Fedora Linux 45 (Nov 3, 2026)",
        detail:
          "Ships GNOME 51, KDE Plasma 6.8, rapid Linux 7.2/7.3 mainline kernels, and modern Rust/Wayland workstation stacks.",
      },
      {
        title: "Strict RPM 6.1 Signing & kmscon Console",
        detail:
          "Enforces modernized RPM 6.1 cryptographic package signing and promotes user-space Unicode `kmscon` as the default virtual console.",
      },
      {
        title: "First-Class Upstream Incubator",
        detail:
          "Pioneered systemd, PulseAudio, PipeWire, Wayland defaults, Btrfs desktop compression, and Atomic Silverblue immutable desktops.",
      },
      {
        title: "Torvalds's Daily Driver Workstation",
        detail:
          "Trusted for years by Linus Torvalds himself as a clean, reliable upstream development desktop with fast DNF5 updates.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Adopted pure Wayland GNOME 51 and KDE Plasma 6.8 editions cleanly alongside crisp `kmscon` high-DPI terminal rendering in Fedora 45.",
      },
      {
        category: "SYSTEM",
        entry:
          "Upgraded to fast C++ DNF5 package management, zram swap defaults, PipeWire low-latency audio/video, and immutable Atomic ostree spins.",
      },
      {
        category: "SECURITY",
        entry:
          "Enforced strict RPM 6.1 OpenPGP package signature standards alongside SELinux enforcing policies out of the box.",
      },
      {
        category: "HARDWARE",
        entry:
          "Partners directly with Lenovo ThinkPad and Framework Laptop engineers for out-of-the-box firmware LVFS and Linux 7.3 support.",
      },
    ],
    culturalEvent: {
      headline: "Every Major Modern Linux Desktop Standard Launched in Fedora First",
      year: "2016",
      story:
        "Whether systemd, PulseAudio, PipeWire audio routing, or Wayland display compositing, Fedora repeatedly absorbed the growing pains on its 6-month cycle—graduating polished standards later adopted across Ubuntu, Debian, and RHEL.",
    },
  },
  {
    id: "linux-2-6",
    versionNumber: "2.6",
    versionBadgeLabel: "k2.6",
    releaseModel: "kernel",
    publicName: "Linux Kernel 2.6",
    shortName: "Kernel 2.6",
    internalCodename: "Git, KVM, cgroups & ext4 Era",
    specValue: "2003–2011 · Git · KVM · cgroups · ext4",
    releaseDate: "2003-12-17",
    releaseDateDisplay: "17 Dec 2003",
    endOfSupport: "Historic (7.5-Year Branch)",
    era: "kernel-enterprise",
    lineageTrack: { id: "kernel", label: "Linux Kernel" },
    flagshipDevice: "Hyperscale Cloud Servers & Early Android",
    summary:
      "Spanning a marathon seven and a half years through 2.6.39 in 2011, Kernel 2.6 abandoned the traditional odd/even branching model to deliver continuous innovation. Across its 39 minor releases, Linux birthed Git version control (2005), KVM kernel virtualization, ext4 filesystems, `cgroups`/namespaces for containers, and the first Android phones.",
    headlineFeatures: [
      {
        title: "Birth of Git Version Control (2005)",
        detail:
          "After losing access to BitKeeper in April 2005, Linus Torvalds wrote Git in two weeks—rebuilding global software engineering forever.",
      },
      {
        title: "cgroups & Namespaces Container Engine",
        detail:
          "Added isolated process namespaces (vserver/LXC roots) and Google-contributed control groups that later powered Docker and Kubernetes.",
      },
      {
        title: "KVM Hypervisor & Completely Fair Scheduler",
        detail:
          "Built hardware virtualization directly into mainline Linux alongside Ingo Molnar's CFS task scheduler (2.6.23) and ext4 storage (2.6.28).",
      },
      {
        title: "Android Mobile Foundation",
        detail:
          "Hosted early Linux-on-ARM smartphone stacks leading directly to Android 1.0 on the HTC Dream in 2008.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Delivered the O(1) -> CFS scheduler, `epoll` high-scale event polling, KVM virtualization, `cgroups`, namespaces, and ext4 extents.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added ACPI modern power states, `udev` hotplug userspace device naming, Intel x86-64/AMD64 maturity, and Android ARM SoC support.",
      },
      {
        category: "SECURITY",
        entry:
          "Merged SELinux NSA security hooks cleanly in mainline 2.6.0 alongside ASLR and `seccomp` sandbox filters.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Switched all kernel source development onto Git in April 2005 and standardized rapid time-based minor releases.",
      },
    ],
    culturalEvent: {
      headline: "BitKeeper Spat Prompts Torvalds to Create Git in Two Weeks",
      year: "2005",
      story:
        "When BitMover revoked free BitKeeper licenses for kernel maintainers in April 2005, Torvalds went offline for ten days and emerged with Git—transforming not just Linux 2.6 development, but every software repository on Earth.",
    },
  },
  {
    id: "distro-ubuntu",
    versionNumber: "26.04 / 26.10",
    versionBadgeLabel: "v26.04 / 26.10",
    releaseModel: "lts",
    packageFormat: ".deb (apt / snap)",
    foundedSpan: "Oct 2004 (4.10) -> 26.04 LTS & 26.10",
    publicName: "Ubuntu",
    shortName: "Ubuntu",
    internalCodename: "Resolute Raccoon (26.04 LTS) & Stonking Stingray (26.10)",
    specValue: "Debian Family · Rust uutils & 5-Yr LTS",
    releaseDate: "2004-10-20",
    releaseDateDisplay: "20 Oct 2004",
    endOfSupport: "26.04 LTS to 2031 · 26.10 Current",
    era: "distro-modern",
    lineageTrack: { id: "debian-family", label: "Debian Family (.deb)" },
    flagshipDevice: "Developer Laptops, Cloud Instances & AI Rigs",
    subVersions: [
      {
        version: "Ubuntu 4.10 'Warty Warthog' (Debut)",
        span: "October 20, 2004",
        detail:
          "Launched Mark Shuttleworth's Debian derivative with free mailed CDs, clean GNOME installation, 6-month sprints, and predictable LTS promises.",
      },
      {
        version: "Ubuntu 26.04 LTS 'Resolute Raccoon'",
        span: "April 2026 (Supported to 2031)",
        detail:
          "Current 5-year standard Long Term Support flagship (extendable to 10+ years via Ubuntu Pro) anchoring global cloud servers and enterprise fleets.",
      },
      {
        version: "Ubuntu 26.10 'Stonking Stingray'",
        span: "October 15, 2026 (Current Interim)",
        detail:
          "Completed Canonical's transition from C GNU coreutils to memory-safe Rust `uutils` (cp, mv, rm), introduced Myna local voice dictation, and added dropzone tiling.",
      },
    ],
    summary:
      "Launched by Canonical in October 2004 with 4.10 'Warty Warthog,' Ubuntu made desktop Linux welcoming with 6-month releases, mailed ShipIt CDs, and 5-year LTS stability. Today's 26.04 LTS 'Resolute Raccoon' (supported to 2031) and 26.10 'Stonking Stingray' (Oct 15, 2026) completed Canonical's bold transition from GNU coreutils to memory-safe Rust `uutils` alongside local Myna dictation.",
    headlineFeatures: [
      {
        title: "Ubuntu 26.10 'Stonking Stingray' Rust uutils Shift",
        detail:
          "Completed Canonical's milestone transition replacing foundational C GNU coreutils (`cp`, `mv`, `rm`) with memory-safe Rust `uutils`.",
      },
      {
        title: "Myna Local Voice Dictation & Dropzone Tiling",
        detail:
          "Added private on-device Myna dictation directly in Ubuntu 26.10 alongside responsive drag-to-snap dropzone window tiling.",
      },
      {
        title: "Ubuntu 26.04 LTS 'Resolute Raccoon' (to 2031)",
        detail:
          "Pairs five years of guaranteed enterprise server and desktop stability with modernized GNOME and Kubernetes/cloud readiness.",
      },
      {
        title: "ShipIt Legacy & Multi-Cloud Ubiquity",
        detail:
          "Popularized Debian desktop usability in 2004 via free mailed discs before becoming the default Linux guest OS across AWS, Azure, and GCP.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Swapped default `cp`, `mv`, `rm`, and CLI userland utilities to Rust-based `uutils-coreutils` in 26.10 atop Debian `.deb` and Snap confinement.",
      },
      {
        category: "UI",
        entry:
          "Added desktop dropzone tiling in 26.10 alongside Myna local speech-to-text dictation and polished Yaru GNOME styling.",
      },
      {
        category: "SECURITY",
        entry:
          "Eliminated classic memory-safety bugs across everyday shell coreutils via Rust while maintaining AppArmor profiles and TPM-backed FDE.",
      },
      {
        category: "HARDWARE",
        entry:
          "Ships tuned kernels and NVIDIA/Snapdragon support across enterprise workstations, IoT boards, and hyperscale cloud VMs.",
      },
    ],
    culturalEvent: {
      headline: "Ubuntu Replaces Classic GNU Coreutils With Rust in October 2026",
      year: "2026",
      story:
        "After 35 years where 'GNU/Linux' meant GNU's C coreutils ran on nearly every mainstream distro, Ubuntu 26.10 'Stonking Stingray' shipped Rust `uutils` by default—marking the biggest userland rewrite in modern desktop Linux.",
    },
  },
  {
    id: "distro-alpine",
    versionNumber: "3.x",
    versionBadgeLabel: "v3.x musl",
    releaseModel: "fixed",
    packageFormat: "apk (apk-tools)",
    foundedSpan: "Founded Aug 2005 · Minimalist Fixed",
    publicName: "Alpine Linux",
    shortName: "Alpine Linux",
    internalCodename: "musl libc & BusyBox",
    specValue: "Independent · ~8 MB Container Base",
    releaseDate: "2005-08-01",
    releaseDateDisplay: "1 Aug 2005",
    endOfSupport: "Active Bi-Annual 3.x Security Releases",
    era: "distro-modern",
    lineageTrack: { id: "independent", label: "Independent & Source" },
    flagshipDevice: "Docker Containers, Firecracker VMs & Edge Gateways",
    summary:
      "Originally forked from LEAF embedded firewall routers in 2005, Alpine Linux replaces heavyweight glibc and GNU tools with security-hardened `musl libc`, `BusyBox`, OpenRC, and its blazing-fast `apk` package manager. Weighing barely 8 MB on disk, Alpine quietly became the default minimal base image running across Docker Hub and Kubernetes clusters.",
    headlineFeatures: [
      {
        title: "Ultra-Compact ~8 MB Docker Base Standard",
        detail:
          "Shrank container base sizes from 120+ MB down to ~8 MB cleanly, slashing CI pull latency and registry storage across the cloud.",
      },
      {
        title: "musl libc & BusyBox Userland",
        detail:
          "Replaces GNU glibc and coreutils with audit-friendly static-linking `musl libc` and single-binary BusyBox utilities.",
      },
      {
        title: "Hardened PIE/SSP Compiler Defaults",
        detail:
          "Compiled every user-space `apk` binary as Position Independent Executables with stack-smashing protection from inception.",
      },
      {
        title: "OpenRC & apk-tools Speed",
        detail:
          "Boots RAM-based diskless hosts and CI containers in milliseconds using lightweight OpenRC and fast C-based `apk`.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Maintains strict BusyBox/OpenRC/musl compactness without systemd, powering diskless edge firewalls and container microVMs.",
      },
      {
        category: "SECURITY",
        entry:
          "Reduces container CVE surface dramatically by omitting unused shared libraries and enforcing PAX/grsecurity-inspired compile hardening.",
      },
      {
        category: "HARDWARE",
        entry:
          "Runs comfortably inside 64 MB RAM gateways, Raspberry Pi appliances, s390x mainframes, and serverless Firecracker runtimes.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Anchored official lightweight `node:alpine`, `python:alpine`, and `golang:alpine` container images globally.",
      },
    ],
    culturalEvent: {
      headline: "An Obscure Router Distro Quietly Takes Over Every Dockerfile",
      year: "2016",
      story:
        "In 2016, Docker officially switched flagship base templates from Ubuntu to ~5 MB Alpine Linux—catapulting a tiny embedded firewall distribution into one of the most pulled operating system images in cloud history.",
    },
  },
  {
    id: "distro-mint",
    versionNumber: "22.x / LMDE",
    versionBadgeLabel: "Cinnamon",
    releaseModel: "lts",
    packageFormat: ".deb (apt / Flatpak)",
    foundedSpan: "Founded Aug 2006 · LTS Desktop",
    publicName: "Linux Mint",
    shortName: "Linux Mint",
    internalCodename: "Cinnamon & Debian Edition (LMDE)",
    specValue: "Debian / Ubuntu Base · Cinnamon DE",
    releaseDate: "2006-08-27",
    releaseDateDisplay: "27 Aug 2006",
    endOfSupport: "Active LTS Track (Ubuntu + LMDE)",
    era: "distro-modern",
    lineageTrack: { id: "debian-family", label: "Debian Family (.deb)" },
    flagshipDevice: "Home Desktops & Refurbished Windows PCs",
    summary:
      "Created by Clement Lefebvre in 2006 to deliver a complete, pragmatic desktop directly out of the box, Linux Mint pioneered the Cinnamon desktop environment tailored for former Windows users. Pairing LTS stability with native Flatpak apps, Update Manager policies, and its Debian-direct LMDE fallback, Mint remains a top desktop Linux gateway.",
    headlineFeatures: [
      {
        title: "Cinnamon Traditional Taskbar Desktop",
        detail:
          "Built a responsive panel, searchable Start-style app menu, and multi-monitor compositor offering instant familiarity for Windows migrants.",
      },
      {
        title: "Snap-Free .deb + Flatpak Software Manager",
        detail:
          "Rejected Canonical's forced Snap browser packages in favor of standard `.deb` binaries paired with Flathub Flatpaks.",
      },
      {
        title: "Debian-Based LMDE Insurance Track",
        detail:
          "Maintains Linux Mint Debian Edition (LMDE) directly atop pure Debian Stable so Cinnamon stays viable independent of Ubuntu shifts.",
      },
      {
        title: "Timeshift Snapshots & MintTools",
        detail:
          "Bundles graphical Driver Manager, Timeshift system restore points, and WebApp Manager cleanly into initial setup.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Continues advancing Cinnamon desktop refinements, Wayland session previews, Nemo file manager tweaks, and crisp Mint-Y matte themes.",
      },
      {
        category: "SYSTEM",
        entry:
          "Tracks Ubuntu LTS bases cleanly while mirroring full Cinnamon/XApps parity onto direct Debian Stable via LMDE.",
      },
      {
        category: "SECURITY",
        entry:
          "Automates cautious Update Manager policies paired with Timeshift Btrfs/rsync snapshot safeguards before major upgrades.",
      },
      {
        category: "HARDWARE",
        entry:
          "Rescues aging Windows 10 laptops cleanly with lightweight Xfce and MATE editions alongside modern Wayland laptop hardware.",
      },
    ],
    culturalEvent: {
      headline: "Mint Becomes the First Stop for Millions Leaving Windows Behind",
      year: "2011",
      story:
        "When GNOME 3 and Windows 8 both baffled traditional taskbar users in 2011–2012, Linux Mint forked GNOME Shell to build Cinnamon—turning overnight disillusionment into the desktop Linux community's longest-running comfort haven.",
    },
  },
  {
    id: "distro-manjaro-endeavour",
    versionNumber: "Rolling Arch",
    versionBadgeLabel: "Rolling UI",
    releaseModel: "rolling",
    packageFormat: "pacman / AUR",
    foundedSpan: "Founded 2011 · Accessible Arch Derivatives",
    publicName: "Manjaro & EndeavourOS",
    shortName: "Manjaro / Endeavour",
    internalCodename: "Graphical Arch Family",
    specValue: "Arch Family · Calamares & GUI Installers",
    releaseDate: "2011-07-10",
    releaseDateDisplay: "10 Jul 2011",
    endOfSupport: "Active Rolling Releases",
    era: "distro-modern",
    lineageTrack: { id: "arch-family", label: "Arch Family (pacman)" },
    flagshipDevice: "Custom Gaming & Laptop Workstations",
    subVersions: [
      {
        version: "Manjaro Linux (Founded 2011)",
        span: "Staged Rolling Repos",
        detail:
          "Adds a 2-week testing buffer ahead of stable desktop releases alongside mhwd automatic GPU driver detection and pamac GUI.",
      },
      {
        version: "EndeavourOS (2019–Present)",
        span: "Terminal-Centric Arch + Calamares",
        detail:
          "Rose after Antergos closed in 2019, offering clean vanilla Arch repositories paired with a smooth graphical Calamares offline/online installer.",
      },
    ],
    summary:
      "Making Arch Linux's rolling power, AUR ecosystem, and speed accessible without manual chroot partitioning, Manjaro (2011) and EndeavourOS (2019) broadened Arch far beyond CLI purists. While Manjaro stages curated snapshot buffers and GUI hardware tools, EndeavourOS stays inches away from pure upstream Arch.",
    headlineFeatures: [
      {
        title: "Accessible Calamares & GUI Installers",
        detail:
          "Replaced manual `pacstrap` command-line formatting with guided graphical Calamares wizards supporting KDE, GNOME, Xfce, and i3/Sway.",
      },
      {
        title: "Curated Staging vs. Near-Vanilla Arch",
        detail:
          "Manjaro holds updates briefly in Unstable/Testing rings, whereas EndeavourOS ships pure Arch repos with lightweight `eos` helper tools.",
      },
      {
        title: "Automatic Proprietary GPU Configuration",
        detail:
          "Bundled `mhwd` (Manjaro) and `nvidia-inst` (EndeavourOS) helpers eliminating painful manual hybrid laptop graphics setup.",
      },
      {
        title: "Zero-Friction AUR Access",
        detail:
          "Ships seamless helper utilities (`yay` / `pamac`) putting tens of thousands of community packages one search away.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Preserves rolling kernel flexibility (including custom Zen/LTS kernel switchers) atop pacman package management.",
      },
      {
        category: "UI",
        entry:
          "Delivers flagship curated KDE Plasma, GNOME, and Xfce desktops plus custom theme profiles out of the live ISO.",
      },
      {
        category: "HARDWARE",
        entry:
          "Partnered directly on Pine64 ARM phones/laptops, Slimbook, and Orange Pi gaming rigs.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Empowered creators via clean PipeWire audio stacks and instant latest compiler/Node/Rust versions from Arch rolling trees.",
      },
    ],
    culturalEvent: {
      headline: "Opening the Door to Arch Speed Without Command-Line Gatekeeping",
      year: "2019",
      story:
        "When popular friendly installer Antergos shut down in 2019, its community moderators rallied inside weeks to launch EndeavourOS—proving friendly graphical onboarding and 'Arch simplicity' never needed to be opposites.",
    },
  },
  {
    id: "linux-3-0",
    versionNumber: "3.0",
    versionBadgeLabel: "k3.0",
    releaseModel: "kernel",
    publicName: "Linux Kernel 3.0",
    shortName: "Kernel 3.0",
    internalCodename: "20th Anniversary Version Reset",
    specValue: "Numbering Reset (After 2.6.39)",
    releaseDate: "2011-07-22",
    releaseDateDisplay: "22 Jul 2011",
    endOfSupport: "Historic",
    era: "kernel-enterprise",
    lineageTrack: { id: "kernel", label: "Linux Kernel" },
    flagshipDevice: "x86-64 Servers & Smartphones",
    summary:
      "Celebrating Linux's 20th birthday simply because 2.6.39 was 'getting too big,' Torvalds bumped the kernel straight from 2.6.39 to 3.0 in July 2011. Carrying zero breaking ABI changes, it established the modern rapid 2-to-3-month cadence and began integrating Android `binder`/staging drivers back toward mainline.",
    headlineFeatures: [
      {
        title: "20th Anniversary Version Reset",
        detail:
          "Established the rule that Linux major numbers roll forward strictly for human readability rather than breaking rewrites.",
      },
      {
        title: "XEN Dom0 Virtualization & Btrfs Defrag",
        detail:
          "Integrated out-of-the-box Xen virtualization host support alongside Btrfs automatic background defragmentation and scrubbing.",
      },
      {
        title: "Cleancache & Berkley Packet Filter JIT",
        detail:
          "Added transcendent memory cleancache hooks and JIT compilation accelerating classic packet filtering.",
      },
      {
        title: "Wakealarm & `setns` Container Syscall",
        detail:
          "Enabled processes to enter existing Linux namespaces (`setns`), unlocking modern container exec/debugging tools.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Reset kernel release numbering directly after `2.6.39` and solidified clean namespace manipulation (`setns`).",
      },
      {
        category: "HARDWARE",
        entry:
          "Improved Intel Sandy Bridge, AMD Fusion graphics, and unified Microsoft Kinect camera drivers directly in mainline.",
      },
      {
        category: "SECURITY",
        entry:
          "Added unprivileged `dmesg` restriction groundwork and tighter seccomp-BPF sandbox filtering in subsequent 3.x updates.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Started unifying fragmented ARM board-support files under modern Device Tree descriptions (`3.0–3.7`).",
      },
    ],
    culturalEvent: {
      headline: "The Day Linux Ended the 8-Year 2.6 Streak With Pure Humour",
      year: "2011",
      story:
        "In the 3.0-rc1 release notes, Torvalds joked that nothing magical changed at all—they simply bumped from 2.6.39 to 3.0 so his fingers wouldn't run out counting minor numbers on Linux's 20th anniversary.",
    },
  },
  {
    id: "distro-kali",
    versionNumber: "Rolling",
    versionBadgeLabel: "Rolling Sec",
    releaseModel: "rolling",
    packageFormat: ".deb (apt)",
    foundedSpan: "Founded Mar 2013 · Rolling Security",
    publicName: "Kali Linux",
    shortName: "Kali Linux",
    internalCodename: "Offensive Security Rolling Suite",
    specValue: "Debian Testing · Pentest & Forensics",
    releaseDate: "2013-03-13",
    releaseDateDisplay: "13 Mar 2013",
    endOfSupport: "Active Rolling (Quarterly ISOs)",
    era: "distro-modern",
    lineageTrack: { id: "debian-family", label: "Debian Family (.deb)" },
    flagshipDevice: "Auditing Laptops, Live USBs & ARM NetHunter",
    summary:
      "Born out of BackTrack Linux in 2013 and maintained by Offensive Security atop Debian Testing, Kali Linux is a rolling distribution built purposefully for penetration testing, red-teaming, and digital forensics. Pre-loaded with 600+ security auditing utilities, patched wireless injection kernels, and Kali NetHunter smartphone images, it defines ethical hacking environments.",
    headlineFeatures: [
      {
        title: "Debian Testing Rolling Security Feed",
        detail:
          "Continuously pulls refreshed exploit frameworks, Wireshark dissectors, and patched networking stacks via `.deb` rolling repos.",
      },
      {
        title: "Patched Wi-Fi Frame Injection Kernels",
        detail:
          "Ships custom wireless patches out of the box enabling packet capture, monitor mode, and RF security auditing on laptops.",
      },
      {
        title: "600+ Curated Forensics & Pentest Tools",
        detail:
          "Integrates Metasploit, Nmap, Burp Suite, Aircrack-ng, and Autopsy alongside isolated Non-Root / Kali-Undercover Windows disguise mode.",
      },
      {
        title: "Kali NetHunter & Win-KeX WSL Support",
        detail:
          "Runs natively on rooted Android devices via NetHunter alongside integrated desktop windows on Windows Subsystem for Linux.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Migrated away from legacy default-root logins (`2020+`) to standard `kali` sudo accounts and continuous rolling snapshots.",
      },
      {
        category: "UI",
        entry:
          "Adopted lightweight Xfce by default plus 'Kali Undercover' instant Windows look-alike skin for discreet field audits.",
      },
      {
        category: "SECURITY",
        entry:
          "Disables network listening daemons (`SSH`/`HTTP`) automatically out of the box and embeds cryptographic ISO reproducibility.",
      },
      {
        category: "HARDWARE",
        entry:
          "Supports USB live persistence, LUKS self-destruct encryption nukes, Raspberry Pi drop boxes, and Snapdragon NetHunter kernels.",
      },
    ],
    culturalEvent: {
      headline: "Mr. Robot Puts Authentic Kali Linux Terminals on Primetime TV",
      year: "2015",
      story:
        "When cybersecurity drama *Mr. Robot* used real Kali Linux GNOME/terminal tools rather than fake Hollywood UI, Kali stepped from specialist auditor laptops into global pop culture.",
    },
  },
  {
    id: "distro-steamos",
    versionNumber: "3.x Immutable",
    versionBadgeLabel: "Immutable 3.x",
    releaseModel: "immutable",
    packageFormat: "pacman (Flatpak + Immutable)",
    foundedSpan: "Dec 2013 (Debian) -> 2022 Rebase to Arch",
    publicName: "SteamOS",
    shortName: "SteamOS",
    internalCodename: "Steam Deck / Arch + Proton",
    specValue: "Arch Family · Immutable + Gamescope",
    releaseDate: "2013-12-13",
    releaseDateDisplay: "13 Dec 2013",
    endOfSupport: "Active SteamOS 3.x Handheld & Living Room",
    era: "distro-modern",
    lineageTrack: { id: "arch-family", label: "Arch Family (pacman)" },
    flagshipDevice: "Valve Steam Deck & Handheld Gaming PCs",
    subVersions: [
      {
        version: "SteamOS 1.0 – 2.0 (2013 – 2019)",
        span: "Debian Base · Steam Machines",
        detail:
          "Early Debian-derived Big Picture living-room build hampered by small native Linux game catalogs.",
      },
      {
        version: "SteamOS 3.0+ (2022 – Present)",
        span: "Arch Linux Immutable Base + Proton",
        detail:
          "Rebuilt atop Arch Linux with A/B read-only atomic root partitions, Wayland `gamescope`, and Proton compatibility layers—sparking Bazzite and CachyOS.",
      },
    ],
    summary:
      "Initially launched as a Debian-based Steam Machine OS in December 2013, Valve transformed gaming history by rebasing SteamOS 3.0 onto an immutable Arch Linux foundation for the Steam Deck in 2022. Paired with Proton DirectX-to-Vulkan translation and `gamescope`, SteamOS turned Linux into a mainstream handheld gaming platform and inspired Bazzite and CachyOS.",
    headlineFeatures: [
      {
        title: "Immutable Arch Linux 3.0 + A/B Partitions",
        detail:
          "Combines rapid Arch Mesa GPU drivers with dual read-only root partitions (`A/B`) so console-style OS updates never brick decks.",
      },
      {
        title: "Proton DirectX-to-Vulkan Compatibility",
        detail:
          "Translated tens of thousands of Windows DirectX 9/11/12 titles effortlessly via DXVK and VKD3D without developer ports.",
      },
      {
        title: "Gamescope Micro-Compositor & Resume",
        detail:
          "Brought console-grade quick suspend/resume, per-game TDP/refresh-rate sliders, and FSR upscaling via Wayland.",
      },
      {
        title: "Sparked Bazzite & Gaming Distro Wave",
        detail:
          "Directly inspired immutable gaming spin-offs like Bazzite (Fedora Atomic) and ultra-tuned Arch gaming builds like CachyOS.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Replaced Debian apt bases with A/B atomic Arch snapshots, Flatpak Discover desktop app Sandboxes, and KDE Plasma Desktop Mode.",
      },
      {
        category: "HARDWARE",
        entry:
          "Tuned custom AMD RDNA2/RDNA3 APU shader caches (`Fossilize`), variable refresh handsets, and controller firmware directly in-OS.",
      },
      {
        category: "UI",
        entry:
          "Unified Gamepad-first Big Picture UI alongside full multi-window KDE Plasma desktop access via one switch.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Contributed massive open-source improvements upstream to Mesa RADV Vulkan, Wine, DXVK, and Linux kernel `ntsync` synchronization.",
      },
    ],
    culturalEvent: {
      headline: "Proton + Steam Deck Do What Decades of 'Year of the Linux Desktop' Never Did",
      year: "2022",
      story:
        "By proving Windows games ran reliably—often smoother via pre-compiled Vulkan shader caches—on a tiny Arch Linux handheld, Valve solved Linux gaming's chicken-and-egg problem practically overnight.",
    },
  },
  {
    id: "linux-4-0",
    versionNumber: "4.0",
    versionBadgeLabel: "k4.0",
    releaseModel: "kernel",
    publicName: "Linux Kernel 4.0",
    shortName: "Kernel 4.0",
    internalCodename: "Rebootless Live Patching",
    specValue: "kpatch / kGraft · Live Kernel Patching",
    releaseDate: "2015-04-12",
    releaseDateDisplay: "12 Apr 2015",
    endOfSupport: "Historic",
    era: "kernel-enterprise",
    lineageTrack: { id: "kernel", label: "Linux Kernel" },
    flagshipDevice: "Zero-Downtime Enterprise Cloud Nodes",
    summary:
      "Created when minor version 3.19 became 'too big' for comfortable counting—via an informal Google+ poll Torvalds held—Linux 4.0 delivered rebootless live kernel patching infrastructure (`kpatch` and `kGraft` unification). It empowered financial exchanges and hyperscalers to patch critical kernel CVEs safely without terminating running containers.",
    headlineFeatures: [
      {
        title: "Mainline Live Kernel Patching",
        detail:
          "Merged Red Hat `kpatch` and SUSE `kGraft` infrastructure directly into `kernel/livepatch` so security fixes apply hot in memory.",
      },
      {
        title: "Zero-Downtime Enterprise Uptime",
        detail:
          "Let cloud hypervisors stay continuously live across zero-day security cycles without migrating virtual machines.",
      },
      {
        title: "PlayStation 3 / Wii & Intel Skylake Early Tuning",
        detail:
          "Brought broad consumer ARM/DisplayPort MST audio, HID device refinements, and pNFS parallel network storage improvements.",
      },
      {
        title: "The Community Version Poll",
        detail:
          "Continuing Torvalds's non-breaking numbering philosophy cleanly after 3.19 without claiming revolutionary rewrites.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Added `CONFIG_LIVEPATCH` ftrace-based function redirection alongside improved DAX persistent NVDIMM storage mapping.",
      },
      {
        category: "HARDWARE",
        entry:
          "Expanded Intel Skylake graphics, Quark IoT chips, DisplayPort Multi-Stream audio, and Toshiba/Logitech driver support.",
      },
      {
        category: "SECURITY",
        entry:
          "Enabled enterprise zero-reboot CVE patching directly over live production kernels with verified kernel signing.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Cleanly organized `overlayfs` container filesystem layering merged in late 3.x into widespread Docker production workloads.",
      },
    ],
    culturalEvent: {
      headline: "Choosing '4.0' Over '3.20' in a Tongue-in-Cheek Social Poll",
      year: "2015",
      story:
        "Linus Torvalds famously joked before 4.0: 'I'm running out of fingers and toes again'—asking followers whether 3.19 should become 3.20 or 4.0 purely based on aesthetic preference.",
    },
  },
  {
    id: "distro-popos",
    versionNumber: "24.04 / COSMIC",
    versionBadgeLabel: "COSMIC",
    releaseModel: "lts",
    packageFormat: ".deb (apt / Flatpak)",
    foundedSpan: "Founded Oct 2017 · Rust COSMIC Era",
    publicName: "Pop!_OS (System76)",
    shortName: "Pop!_OS",
    internalCodename: "COSMIC Rust Desktop Environment",
    specValue: "Debian / Ubuntu Base · Rust COSMIC DE",
    releaseDate: "2017-10-27",
    releaseDateDisplay: "27 Oct 2017",
    endOfSupport: "Active LTS Track (Ubuntu-Derived)",
    era: "distro-modern",
    lineageTrack: { id: "debian-family", label: "Debian Family (.deb)" },
    flagshipDevice: "System76 Thelio, Oryx Pro & Creator PCs",
    summary:
      "Built by Linux hardware maker System76 atop Ubuntu in October 2017, Pop!_OS earned fierce loyalty among AI engineers and creators for one-click NVIDIA ISOs, auto-tiling workspaces, and recovery partitions. Rather than staying tied to GNOME extensions forever, System76 pioneered **COSMIC**—a groundbreaking new desktop environment written cleanly from scratch in Rust and Iced.",
    headlineFeatures: [
      {
        title: "Pioneering Rust-Based COSMIC Desktop",
        detail:
          "Rebuilt an entire modern Wayland desktop, compositor (`cosmic-comp`), panel, settings, and file manager cleanly in memory-safe Rust.",
      },
      {
        title: "Native Auto-Tiling & Stacking Windows",
        detail:
          "Integrated smooth keyboard-driven window tiling directly alongside traditional floating tabs and multi-monitor workspaces.",
      },
      {
        title: "Seamless NVIDIA & Creator Workstation Setup",
        detail:
          "Delivered separate turnkey NVIDIA GPU install ISOs, TensorFlow/PyTorch workstation polish, and hybrid graphics battery switches.",
      },
      {
        title: "Independent Flatpak-Friendly Pop!_Shop",
        detail:
          "Maintains clean `.deb` and Flatpak COSMIC Store workflows with zero mandatory Snap packaging plus local disk encryption.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Engineered COSMIC (`iced` Rust GUI toolkit) featuring unified theming accents, tabbed window stacking, and modular dock/panel applets.",
      },
      {
        category: "SYSTEM",
        entry:
          "Uses fast `systemd-boot` + local NVMe Recovery Partition alongside Ubuntu LTS kernel/hardware backports.",
      },
      {
        category: "HARDWARE",
        entry:
          "Ships tuned thermally for System76 Oryx, Lemur, and Thelio desktops alongside open-source Coreboot firmware integration.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Opened COSMIC components upstream as a standalone cross-distro desktop ecosystem installable on Fedora, Arch, NixOS, and Ubuntu.",
      },
    ],
    culturalEvent: {
      headline: "When a Hardware Vendor Built a Brand-New Desktop Environment in Rust",
      year: "2024",
      story:
        "Instead of arguing endlessly over GNOME extension breakages across releases, System76 funded a dedicated Rust UI team from scratch—creating COSMIC, the biggest independent Linux desktop launch since Cinnamon and Budgie.",
    },
  },
  {
    id: "linux-5-0",
    versionNumber: "5.0",
    versionBadgeLabel: "k5.0",
    releaseModel: "kernel",
    publicName: "Linux Kernel 5.0",
    shortName: "Kernel 5.0",
    internalCodename: "Adiantum, FreeSync & Energy Aware",
    specValue: "FreeSync · Adiantum · EAS",
    releaseDate: "2019-03-03",
    releaseDateDisplay: "3 Mar 2019",
    endOfSupport: "Historic",
    era: "kernel-modern",
    lineageTrack: { id: "kernel", label: "Linux Kernel" },
    flagshipDevice: "AMDGPU Displays & ARM big.LITTLE Phones",
    summary:
      "Advancing past 4.20 with another non-breaking minor-digit rollover in March 2019, Linux 5.0 brought AMD FreeSync variable refresh rates, low-overhead Adiantum storage encryption for budget ARM hardware without AES silicon, and Energy Aware Scheduling for asymmetric multi-core processors.",
    headlineFeatures: [
      {
        title: "AMD FreeSync Variable Refresh Display",
        detail:
          "Synchronized monitor refresh timings dynamically via `AMDGPU` DisplayPort/HDMI drivers to kill screen tearing in desktop gaming.",
      },
      {
        title: "Google Adiantum Storage Encryption",
        detail:
          "Delivered fast full-disk encryption up to 5x faster than AES on entry-level ARM phones and smartwatches lacking hardware crypto blocks.",
      },
      {
        title: "Energy Aware Scheduling (EAS)",
        detail:
          "Routed small background tasks intelligently onto efficient ARM little cores while sparing battery-hungry performance cores.",
      },
      {
        title: "Btrfs Swap Files & BinderFS",
        detail:
          "Enabled swap files natively inside Copy-on-Write Btrfs partitions alongside isolated Android binder IPC namespaces.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Merged Energy Aware asymmetric CPU scheduling, Btrfs swap files, and early `io_uring` asynchronous I/O roots (`5.1`).",
      },
      {
        category: "HARDWARE",
        entry:
          "Added AMDGPU FreeSync adaptive sync, Raspberry Pi Touchscreen/Allwinner tuning, and Logitech high-resolution scroll wheels.",
      },
      {
        category: "SECURITY",
        entry:
          "Introduced ChaCha20/Poly1305 Adiantum cipher suite and UDP segmentation offload hardening.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Cleaned up legacy `32-bit` time overflow (`time_t` Year-2038) paths and expanded eBPF verifier sophistication.",
      },
    ],
    culturalEvent: {
      headline: "Adiantum Brings Encryption Without Slowdowns to Low-Cost Hardware",
      year: "2019",
      story:
        "Before Linux 5.0, budget devices skipped encryption because software AES crushed storage speeds; Google's Adiantum algorithm solved that bottleneck so every entry-level phone and smartwatch could encrypt user data cleanly.",
    },
  },
  {
    id: "linux-5-10",
    versionNumber: "5.10 / 5.15 LTS",
    versionBadgeLabel: "k5.10/15 LTS",
    releaseModel: "kernel",
    publicName: "Linux Kernel 5.10 & 5.15 LTS",
    shortName: "Kernel 5.10 / 5.15",
    internalCodename: "Final 5.x Long-Term Branches",
    specValue: "LTS Retired Dec 1, 2026",
    releaseDate: "2020-12-13",
    releaseDateDisplay: "13 Dec 2020",
    endOfSupport: "EOL Reached Dec 1, 2026",
    era: "kernel-modern",
    lineageTrack: { id: "kernel", label: "Linux Kernel" },
    flagshipDevice: "Debian 11/12, Enterprise Cloud & Embedded",
    subVersions: [
      {
        version: "Linux Kernel 5.10 LTS",
        span: "Released Dec 13, 2020 -> EOL Dec 1, 2026",
        detail:
          "Anchored Debian 11, Android 12/13 GKI cores, and millions of industrial routers through its 6-year support window.",
      },
      {
        version: "Linux Kernel 5.15 LTS",
        span: "Released Oct 31, 2021 -> EOL Dec 1, 2026",
        detail:
          "Debuted Paragon's in-kernel NTFS3 driver and SMB3 `ksmbd` server, serving Ubuntu 22.04 LTS and Android before closing the 5.x series.",
      },
    ],
    supportStatus: {
      state: "legacy",
      label: "5.x Chapter Closed (Dec 1, 2026)",
      detail:
        "Both 5.10 LTS (2020) and 5.15 LTS (2021) officially reached end-of-life on December 1, 2026—formally retiring the entire Linux 5.x branch.",
    },
    summary:
      "Closing a six-year bedrock of cloud servers, Ubuntu 22.04 LTS desktops, and embedded Android devices, Linux 5.10 LTS (2020) and 5.15 LTS (2021) defined the pandemic-era infrastructure baseline. Delivering kernel NTFS3, SMB3 `ksmbd`, and early Apple M1 bring-up before both branches officially retired on December 1, 2026, they closed the entire 5.x chapter.",
    headlineFeatures: [
      {
        title: "Six-Year Cloud & Embedded Bedrock",
        detail:
          "Powered AWS Graviton servers, Debian 11/12 fleets, Android GKI kernels, and Ubuntu 22.04 Jammy Jellyfish workstations.",
      },
      {
        title: "In-Kernel NTFS3 & SMB3 File Sharing (5.15)",
        detail:
          "Merged high-performance native NTFS read/write support alongside an in-kernel `ksmbd` SMB server.",
      },
      {
        title: "Apple M1 Bring-Up & Year-2038 Hardening",
        detail:
          "Extended XFS disk timestamps safely past year 2486 in 5.10 and welcomed initial Asahi Linux Apple Silicon M1 patches in 5.13+.",
      },
      {
        title: "Coordinated December 1, 2026 Retirement",
        detail:
          "Maintainer Greg Kroah-Hartman formally closed both final 5.x LTS trees together on December 1, 2026.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Matured `io_uring` async networking, `DAMON` proactive memory access monitoring (`5.15`), and Ext4 fast-commit speedups (`5.10`).",
      },
      {
        category: "HARDWARE",
        entry:
          "Integrated Intel Alder Lake initial tuning, AMD Zen 3 support, and early mainline Apple M1 silicon bring-up.",
      },
      {
        category: "SECURITY",
        entry:
          "Added Landlock unprivileged sandboxing (`5.13`) and hardware-backed confidential computing (AMD SEV-ES) protection.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Standardized Android Generic Kernel Image (GKI) unification directly onto upstream LTS branches starting around 5.10.",
      },
    ],
    culturalEvent: {
      headline: "Retiring 5.10 and 5.15 Simultaneously Closes the Linux 5.x Era",
      year: "2026",
      story:
        "Having extended both 5.10 and 5.15 with extra enterprise maintenance windows for years, upstream LTS maintainers retired both branches on December 1, 2026—signaling workloads worldwide to complete migrations onto 6.x LTS.",
    },
  },
  {
    id: "distro-rocky-alma",
    versionNumber: "Enterprise Clones",
    versionBadgeLabel: "1:1 RHEL",
    releaseModel: "lts",
    packageFormat: ".rpm (dnf)",
    foundedSpan: "Founded Mar 2021 · Community Enterprise Clones",
    publicName: "Rocky Linux & AlmaLinux",
    shortName: "Rocky & AlmaLinux",
    internalCodename: "Post-CentOS Enterprise Rebuild",
    specValue: "Red Hat Family · ABI-Compatible Enterprise",
    releaseDate: "2021-03-30",
    releaseDateDisplay: "30 Mar 2021",
    endOfSupport: "Active 10-Year Enterprise Cycles",
    era: "distro-modern",
    lineageTrack: { id: "redhat-family", label: "Red Hat Family (.rpm)" },
    flagshipDevice: "Research Clusters, Web Hosts & VFX Studios",
    subVersions: [
      {
        version: "AlmaLinux OS (Mar 30, 2021)",
        span: "AlmaLinux OS Foundation",
        detail:
          "Rapidly delivered binary compatibility after CentOS 8 ended, later shifting to clean ABI compatibility via open ELevate tooling.",
      },
      {
        version: "Rocky Linux (Jun 21, 2021)",
        span: "Founded by Gregory Kurtzer",
        detail:
          "Launched by original CentOS co-founder Gregory Kurtzer under the Rocky Enterprise Software Foundation with Peridot reproducible builds.",
      },
    ],
    summary:
      "Created rapidly in 2021 after Red Hat shifted classic downstream CentOS into the rolling upstream CentOS Stream, Rocky Linux and AlmaLinux stepped forward to preserve free, enterprise-grade 10-year server predictability. Backed by independent foundations and modern reproducible build pipelines, they anchor VFX render farms, HPC clusters, and hosting fleets worldwide.",
    headlineFeatures: [
      {
        title: "Restored 10-Year Free Enterprise Compatibility",
        detail:
          "Picked up CentOS's community mission immediately so studios and universities avoided costly cloud OS re-migrations.",
      },
      {
        title: "Community Foundations & Open Build Infrastructure",
        detail:
          "Governed transparently via AlmaLinux OS Foundation and RESF using reproducible Peridot and Alma build systems.",
      },
      {
        title: "Binary & ABI Parity With Commercial RHEL",
        detail:
          "Maintains strict application binary interfaces so certified EDA, database, and proprietary Maya/Houdini Linux suites install untouched.",
      },
      {
        title: "Clean CentOS Migration Bridges (ELevate)",
        detail:
          "Shipped turnkey in-place upgrade paths allowing stranded CentOS 7/8/Stream boxes to migrate seamlessly onto AlmaLinux or Rocky.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Adapted to Red Hat's 2023 Git access shifts using CentOS Stream sources, upstream packages, and clean open enterprise security patches.",
      },
      {
        category: "SECURITY",
        entry:
          "Delivers verified Errata advisories, SELinux enforcing presets, and fast OpenSSL/SSH enterprise patching.",
      },
      {
        category: "HARDWARE",
        entry:
          "Certified across x86-64, ARM64 servers, ppc64le, and GPU-accelerated AI HPC supercomputers.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Preserved universal EPEL (Extra Packages for Enterprise Linux) compatibility across container registries and DevOps Ansible playbooks.",
      },
    ],
    culturalEvent: {
      headline: "The Great CentOS Fork Split Shows Open-Source Governance Resilience",
      year: "2021",
      story:
        "When Red Hat unexpectedly cut CentOS 8's ten-year support short in late 2020, original CentOS co-founder Gregory Kurtzer and CloudLinux rallied within months to build Rocky and AlmaLinux—proving enterprise communities can fork and thrive.",
    },
  },
  {
    id: "linux-6-1",
    versionNumber: "6.1 LTS",
    versionBadgeLabel: "k6.1 LTS",
    releaseModel: "kernel",
    publicName: "Linux Kernel 6.1 LTS",
    shortName: "Kernel 6.1 LTS",
    internalCodename: "Initial Rust Language Integration",
    specValue: "Rust in Kernel · MGLRU · To Dec 2027",
    releaseDate: "2022-12-11",
    releaseDateDisplay: "11 Dec 2022",
    endOfSupport: "Active LTS (Through Dec 2027)",
    era: "kernel-modern",
    lineageTrack: { id: "kernel", label: "Linux Kernel" },
    flagshipDevice: "Debian 12 Bookworm & Cloud Servers",
    supportStatus: {
      state: "extended-security",
      label: "Active LTS (to Dec 2027)",
      detail:
        "Actively maintained long-term kernel branch supported through December 2027—carrying Debian 12 and initial mainline Rust scaffolding.",
    },
    summary:
      "Marking one of the most consequential shifts in systems programming since 1991, Linux 6.1 LTS merged initial Rust-for-Linux compiler support alongside C—the kernel's first second programming language in 31 years. Also introducing Multi-Gen LRU (MGLRU) memory management and Maple Tree structures, it remains actively supported through December 2027.",
    headlineFeatures: [
      {
        title: "First Second Language: Rust Merged Mainline",
        detail:
          "Introduced `CONFIG_RUST` scaffolding so new device drivers can leverage compile-time memory safety against buffer overflows.",
      },
      {
        title: "Multi-Gen LRU (MGLRU) Page Reclamation",
        detail:
          "Cut CPU time wasted hunting stale RAM pages by up to 40%, reducing out-of-memory browser and ChromeOS stutters drastically.",
      },
      {
        title: "Maple Tree Lockless Virtual Memory",
        detail:
          "Replaced aging red-black VMA trees with a cache-friendly RCU-safe data structure accelerating heavy multi-thread workloads.",
      },
      {
        title: "6-Year LTS Spine for Debian 12",
        detail:
          "Became Debian 12 'Bookworm' and embedded Android 14's long-term kernel backbone with security updates lasting to Dec 2027.",
      },
    ],
    changelog: [
      {
        category: "DEVELOPER",
        entry:
          "Integrated foundational Rust language toolchain targets (`rust/core`, `alloc`, printk macros) alongside Linux's C codebase.",
      },
      {
        category: "SYSTEM",
        entry:
          "Enabled Google-contributed Multi-Gen LRU page management and lock-scalable Maple Tree memory tracking.",
      },
      {
        category: "HARDWARE",
        entry:
          "Brought initial Intel Meteor Lake, AMD Zen 4 RDNA3 tuning, and Apple Silicon platform clock/SMC upstream patches.",
      },
      {
        category: "SECURITY",
        entry:
          "Added Kernel Control Flow Integrity (KCFI) defense against indirect-call ROP exploits alongside stricter BPF protections.",
      },
    ],
    culturalEvent: {
      headline: "After Three Decades of Pure C, Rust Enters the Linux Kernel",
      year: "2022",
      story:
        "Convincing famously conservative C maintainers to accept Rust abstractions took years of persistence—until Miguel Ojeda and Torvalds merged Rust 1.62 scaffolding into 6.1, opening the door to memory-safe drivers and binder rewrites.",
    },
  },
  {
    id: "linux-6-6",
    versionNumber: "6.6 LTS",
    versionBadgeLabel: "k6.6 LTS",
    releaseModel: "kernel",
    publicName: "Linux Kernel 6.6 LTS",
    shortName: "Kernel 6.6 LTS",
    internalCodename: "EEVDF Task Scheduler",
    specValue: "EEVDF Scheduler · Shadow Stack · To Dec 2027",
    releaseDate: "2023-10-29",
    releaseDateDisplay: "29 Oct 2023",
    endOfSupport: "Active LTS (Through Dec 2027)",
    era: "kernel-modern",
    lineageTrack: { id: "kernel", label: "Linux Kernel" },
    flagshipDevice: "Enterprise Workstations & Cloud Hosts",
    supportStatus: {
      state: "extended-security",
      label: "Active LTS (to Dec 2027)",
      detail:
        "Actively maintained LTS branch through December 2027 featuring the modern EEVDF latency scheduler and Intel/AMD hardware shadow stacks.",
    },
    summary:
      "Retiring the storied Completely Fair Scheduler (CFS) after sixteen years of service, Linux 6.6 LTS debuted Earliest Eligible Virtual Deadline First (EEVDF) CPU scheduling for smoother latency-sensitive audio and desktop responsiveness. Backed through December 2027, it also enabled Intel CET User-Space Shadow Stacks and `io_uring` performance tuning.",
    headlineFeatures: [
      {
        title: "EEVDF Scheduler Replaces CFS After 16+ Years",
        detail:
          "Prioritized latency-bound interactive tasks via virtual deadlines, eliminating dozens of messy CFS latency-nice heuristics.",
      },
      {
        title: "Intel CET Hardware Shadow Stack",
        detail:
          "Used hardware return-address protection on modern Intel and AMD CPUs to defeat return-oriented programming exploits.",
      },
      {
        title: "Rust Versioned Toolchain & EventFS",
        detail:
          "Upgraded in-tree Rust compatibility to 1.71+ while cutting `tracefs` RAM footprints significantly across large multi-socket servers.",
      },
      {
        title: "USB4 / DisplayPort & KSMBD Polish",
        detail:
          "Added USB4 peer-to-peer networking enhancements, Intel Lunar Lake groundwork, and stronger in-kernel SMB server security.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Swapped CFS scheduling over cleanly to Peter Zijlstra's EEVDF deadline engine across general-purpose Linux servers and desktops.",
      },
      {
        category: "SECURITY",
        entry:
          "Merged user-space Intel/AMD Shadow Stack (`CONFIG_X86_USER_SHADOW_STACK`) plus `chmod`/capability tightening across `/dev` and tracing.",
      },
      {
        category: "HARDWARE",
        entry:
          "Enhanced AMD Zen 4/Zen 5 core power scaling, HP/Lenovo WMI laptop controls, and RISC-V vector acceleration.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Expanded Rust allocator macros alongside `fchmodat2` and `epoll` multi-shot improvements.",
      },
    ],
    culturalEvent: {
      headline: "The Quiet Passing of the Completely Fair Scheduler Torch",
      year: "2023",
      story:
        "Born during Kernel 2.6.23 back in 2007, CFS kept billions of servers humming smoothly—yet EEVDF's elegant mathematical deadline model in 6.6 quietly gave real-time audio and gaming frames faster responsiveness automatically.",
    },
  },
  {
    id: "linux-6-12",
    versionNumber: "6.12 LTS",
    versionBadgeLabel: "k6.12 LTS",
    releaseModel: "kernel",
    publicName: "Linux Kernel 6.12 LTS",
    shortName: "Kernel 6.12 LTS",
    internalCodename: "Real-Time PREEMPT_RT & sched_ext",
    specValue: "PREEMPT_RT · sched_ext · To Dec 2028",
    releaseDate: "2024-11-17",
    releaseDateDisplay: "17 Nov 2024",
    endOfSupport: "Active LTS (Through Dec 2028)",
    era: "kernel-modern",
    lineageTrack: { id: "kernel", label: "Linux Kernel" },
    flagshipDevice: "Debian 13 Trixie, Industrial Robotics & Audio",
    supportStatus: {
      state: "extended-security",
      label: "Active LTS (to Dec 2028)",
      detail:
        "Powers Debian 13 'Trixie' with long-term security support through December 2028 alongside mainline real-time PREEMPT_RT.",
    },
    summary:
      "Concluding a twenty-year engineering marathon at long last, Linux 6.12 LTS merged real-time `PREEMPT_RT` patches straight into the official mainline tree with zero external patchsets required. Also introducing Meta's `sched_ext` BPF pluggable CPU scheduler framework and QR-code kernel panic screens, 6.12 LTS powers Debian 13 'Trixie' through December 2028.",
    headlineFeatures: [
      {
        title: "20 Years Complete: Mainline PREEMPT_RT",
        detail:
          "Turned deterministic microsecond real-time robotics, industrial automation, and pro audio latency into a clean built-in Kconfig switch.",
      },
      {
        title: "sched_ext eBPF Pluggable Schedulers",
        detail:
          "Allowed SteamOS, gaming desktops, and Meta clusters to load custom, crash-safe CPU schedulers via BPF without recompiling kernels.",
      },
      {
        title: "QR-Code Kernel Panic Diagnostics",
        detail:
          "Rendered clean scannable DRM Panic QR crash traces containing compressed backtraces directly onto crashed laptop screens.",
      },
      {
        title: "Powers Debian 13 'Trixie' to 2028+",
        detail:
          "Selected as Debian 13's rock-solid LTS kernel supporting x86-64, ARM64, and first-class 64-bit RISC-V hardware.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Activated `PREEMPT_RT` across x86-64, ARM64, and RISC-V cleanly and introduced `sched_ext` (`SCX`) custom scheduler hot-swapping.",
      },
      {
        category: "UI",
        entry:
          "Integrated graphical `drm_panic` crash QR codes and smooth console logos replacing abrupt raw terminal panics.",
      },
      {
        category: "HARDWARE",
        entry:
          "Expanded Intel Battlemage/Xe2 GPU drivers, Snapdragon X Elite ARM laptop device trees, and Raspberry Pi 5 peripherals.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Stabilized `io_uring` zero-copy registered buffers and expanded Rust kernel abstractions for PHY network drivers.",
      },
    ],
    culturalEvent: {
      headline: "Twenty Years of Real-Time Patches Finally Reach Mainline",
      year: "2024",
      story:
        "Started in 2004 by Thomas Gleixner and Ingo Molnar for telecom switches and aerospace simulators, `PREEMPT_RT` required out-of-tree rebasing for two full decades before finally landing complete in Linux 6.12.",
    },
  },
  {
    id: "linux-6-18",
    versionNumber: "6.18 LTS",
    versionBadgeLabel: "k6.18 LTS",
    releaseModel: "kernel",
    publicName: "Linux Kernel 6.18 LTS",
    shortName: "Kernel 6.18 LTS",
    internalCodename: "SLUB Sheaves & TCP PSP Encryption",
    specValue: "SLUB Sheaves · TCP PSP · To Dec 2028",
    releaseDate: "2025-11-30",
    releaseDateDisplay: "30 Nov 2025",
    endOfSupport: "Active LTS (Through Dec 2028)",
    era: "kernel-modern",
    lineageTrack: { id: "kernel", label: "Linux Kernel" },
    flagshipDevice: "2026 Enterprise Clouds & Ubuntu 26.04 LTS",
    supportStatus: {
      state: "extended-security",
      label: "Active LTS (to Dec 2028)",
      detail:
        "Current flagship 2025–2028 Long-Term Support kernel shipping SLUB per-CPU allocation sheaves and hardware-offloaded TCP PSP security.",
    },
    summary:
      "Closing the 6.x LTS series in November 2025 as the final kernel before version 6.19 triggered the jump to 7.0, Linux 6.18 LTS delivered per-CPU 'SLUB sheaves' memory allocation caching and Google-open-sourced TCP PSP hardware encryption. Supported cleanly through December 2028, it anchors modern hyperscale fleets and LTS distributions.",
    headlineFeatures: [
      {
        title: "SLUB Per-CPU Sheaves Allocator",
        detail:
          "Added fast batch per-CPU object caching in the kernel slab allocator to cut global lock contention across high-core-count CPUs.",
      },
      {
        title: "Hardware-Offloaded TCP PSP Encryption",
        detail:
          "Integrated Google's PSP Security Protocol directly in the networking stack, encrypting cloud rack traffic at multi-hundred-gigabit wire speed.",
      },
      {
        title: "Rust Binder IPC & Tyr GPU Driver Progress",
        detail:
          "Welcomed production-grade Rust `binder` Android IPC implementations and ARM Mali GPU drivers written in Rust.",
      },
      {
        title: "Final 6.x LTS Spine Before Kernel 7.0",
        detail:
          "Selected alongside 6.12 LTS as the stable production foundation backed with updates through December 2028.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Introduced SLUB allocator sheaves alongside `dm-pcache` persistent cache targets and `swap` scalability boosts.",
      },
      {
        category: "SECURITY",
        entry:
          "Deployed native TCP PSP NIC encryption offload alongside expanded Landlock socket and signal restriction policies.",
      },
      {
        category: "HARDWARE",
        entry:
          "Supported next-gen PCIe 6.0 data center links, Intel Panther Lake early graphics, and RISC-V high-speed vector workloads.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Graduated key Rust kernel subsystems (Android Binder and driver bindings) from experimental toys to real merge targets.",
      },
    ],
    culturalEvent: {
      headline: "Google's Open-Sourced TCP PSP Standardizes Cloud Wire-Speed Security",
      year: "2025",
      story:
        "Whereas traditional TLS struggled to saturate 400 Gbps datacenter NICs without eating CPU cores, merging Google's TCP PSP straight into Linux 6.18 LTS enabled turnkey zero-copy encryption inside smart NIC silicon.",
    },
  },
  {
    id: "linux-7-0",
    versionNumber: "7.0",
    versionBadgeLabel: "k7.0",
    releaseModel: "kernel",
    publicName: "Linux Kernel 7.0",
    shortName: "Kernel 7.0",
    internalCodename: "Version Bump After 6.19",
    specValue: "Version 7.x Start · fsnotify I/O · XFS Live Health",
    releaseDate: "2026-04-12",
    releaseDateDisplay: "12 Apr 2026",
    endOfSupport: "EOL (Jun 27, 2026)",
    era: "kernel-modern",
    lineageTrack: { id: "kernel", label: "Linux Kernel" },
    flagshipDevice: "Rolling Upstream Workstations & Storage Servers",
    versionJumpNote:
      "Bumped cleanly from 6.19 directly to 7.0 in April 2026 under Torvalds's classic 'minor digit got too big' convention.",
    summary:
      "Following right after Linux 6.19 in April 2026 as Torvalds stepped the leading digit cleanly to 7, Kernel 7.0 added async `fsnotify` storage I/O error reporting and XFS online filesystem health visibility. Advancing rapid storage and observability tooling, it transitioned to 7.1 cleanly in June.",
    headlineFeatures: [
      {
        title: "Non-Breaking Leap After Kernel 6.19",
        detail:
          "Continued Linux's hallmark version philosophy—shifting from 6.19 straight to 7.0 without disrupting userland ABIs.",
      },
      {
        title: "fsnotify Asynchronous Storage Error Events",
        detail:
          "Empowered storage daemons and telemetry monitors to trap low-level filesystem I/O failures immediately via `fsnotify`.",
      },
      {
        title: "XFS Live Filesystem Health & Self-Healing",
        detail:
          "Exposed real-time online XFS volume inspection and proactive metadata healing on mounted terabyte RAID arrays.",
      },
      {
        title: "Expanded Rust Kernel Infrastructure",
        detail:
          "Moved Rust compiler minimums forward across network, PCI, and block helpers powering modern driver rewrites.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Added `FAN_FS_ERROR` / `fsnotify` file error alerts, XFS online health interfaces, and faster `exFAT` / `F2FS` storage paths.",
      },
      {
        category: "HARDWARE",
        entry:
          "Integrated early support for late-2026 Intel Nova Lake, AMD RDNA4 refinements, and high-throughput NVMe multi-queue drives.",
      },
      {
        category: "SECURITY",
        entry:
          "Strengthened namespace isolation, BPF verifier safety rules, and stricter DMA device isolation.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Streamlined Rust build integration cleanly alongside GCC/LLVM C targets in the core `Makefile` pipeline.",
      },
    ],
    culturalEvent: {
      headline: "Kernel 7.0 Launches Without Fanfare—Proving Boring Transitions Are Best",
      year: "2026",
      story:
        "Unlike software vendors attaching marketing summits to whole-number bumps, Linus Torvalds tagged Linux 7.0 casually on a Sunday afternoon in April 2026 simply because 6.19 had grown past nineteen minor cycles.",
    },
  },
  {
    id: "linux-7-1",
    versionNumber: "7.1",
    versionBadgeLabel: "k7.1",
    releaseModel: "kernel",
    publicName: "Linux Kernel 7.1",
    shortName: "Kernel 7.1",
    internalCodename: "i486 Removal & NTFSPLUS Driver",
    specValue: "Dropped i486 · NTFSPLUS Driver",
    releaseDate: "2026-06-14",
    releaseDateDisplay: "14 Jun 2026",
    endOfSupport: "EOL (Sep 2, 2026)",
    era: "kernel-modern",
    lineageTrack: { id: "kernel", label: "Linux Kernel" },
    flagshipDevice: "Modern x86-64 / ARM64 Desktops & Dual-Boot PCs",
    summary:
      "Delivered in June 2026, Linux 7.1 finally bid farewell to legacy 1989 Intel 80486 CPU support after 35 years, letting x86-32 kernel code assume Pentium `CMPXCHG8B` atomic instructions unconditionally. It also debuted the new `NTFSPLUS` high-performance driver alongside modern hardware enablement.",
    headlineFeatures: [
      {
        title: "Removed Legacy Intel i486 Support",
        detail:
          "Raised the floor from 1989's 486 silicon cleanly up to Pentium-class (`i586`/`CMOV`) processors after 35 years of backward compatibility.",
      },
      {
        title: "New In-Kernel NTFSPLUS Driver",
        detail:
          "Launched a modernized high-throughput NTFS read/write driver streamlining dual-boot Windows disk performance and reliability.",
      },
      {
        title: "Cleaner x86 Locking Primitives",
        detail:
          "Deleting fragile 486 emulations simplified spinlocks, atomic 64-bit instructions, and kernel entry glue across x86.",
      },
      {
        title: "Display, Audio & Gaming Controller Polish",
        detail:
          "Expanded PipeWire/ALSA USB audio quirks, SteamOS/Wayland DRM HDR pipelines, and laptop power-profile switches.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Retired `CONFIG_M486` and pre-Pentium CPU workarounds cleanly alongside introducing the new `NTFSPLUS` filesystem driver.",
      },
      {
        category: "HARDWARE",
        entry:
          "Removed 1989-era 80486 support forever while expanding AMDGPU HDR tone mapping and Qualcomm Snapdragon X workstation audio.",
      },
      {
        category: "SECURITY",
        entry:
          "Tightened speculative execution mitigations and cleaned out unmaintained vintage architecture syscalls.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Accelerated x86-32 continuous integration testing and streamlined Rust PCI/DRM abstractions.",
      },
    ],
    culturalEvent: {
      headline: "Goodbye Intel 486: Linux Closes Its Oldest CPU Chapter After 35 Years",
      year: "2026",
      story:
        "Linus Torvalds first announced Linux for 386/486 machines in 1991—dropping 486 support cleanly in 2026's Kernel 7.1 meant maintaining the same silicon baseline far longer than nearly any commercial OS on Earth.",
    },
  },
  {
    id: "linux-7-2",
    versionNumber: "7.2",
    versionBadgeLabel: "k7.2",
    releaseModel: "kernel",
    publicName: "Linux Kernel 7.2",
    shortName: "Kernel 7.2",
    internalCodename: "Cache Aware Scheduling & strcpy Ban",
    specValue: "Cache Scheduling · Apple M3 · No strcpy",
    releaseDate: "2026-08-16",
    releaseDateDisplay: "16 Aug 2026",
    endOfSupport: "EOL (Nov 1, 2026)",
    era: "kernel-modern",
    lineageTrack: { id: "kernel", label: "Linux Kernel" },
    flagshipDevice: "Multi-CCD Servers, Apple M3 Macs & Fedora 45",
    summary:
      "Released in August 2026 ahead of Fedora Linux 45, Kernel 7.2 introduced Cache Aware Scheduling to keep related threads tightly grouped inside shared L3 last-level CPU caches. It also deleted the unsafe `strcpy()` helper from the kernel tree forever and merged partial Apple Silicon M3 bring-up.",
    headlineFeatures: [
      {
        title: "Cache Aware CPU Scheduling",
        detail:
          "Steered communicating threads onto shared L3 cache chiplets intelligently, cutting cross-die memory traffic across high-core CPUs.",
      },
      {
        title: "Unsafe strcpy() Removed From Kernel Tree",
        detail:
          "Completed the multi-year hardening campaign replacing classic bounds-blind `strcpy` calls globally with size-checked `strscpy`.",
      },
      {
        title: "Partial Mainline Apple M3 Support",
        detail:
          "Upgraded Asahi-contributed Apple Silicon drivers with core M3 chiplet device-tree and interrupt support.",
      },
      {
        title: "Fedora Linux 45 Launch Foundation",
        detail:
          "Shipped across fast rolling distros and powered Fedora Linux 45's late-2026 stabilization wave before yielding to 7.3.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Landed Cache Aware Scheduling alongside further SLUB memory allocator speedups and `io_uring` zero-copy fixes.",
      },
      {
        category: "SECURITY",
        entry:
          "Eliminated legacy `strcpy` completely across kernel modules to stamp out classic string-overflow risk.",
      },
      {
        category: "HARDWARE",
        entry:
          "Merged partial Apple M3 SoC bring-up alongside AMD multi-CCD cache-topology awareness and Intel Wi-Fi 7 tuning.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Enforced stricter compiler warnings on legacy string APIs and matured Rust DRM GPU abstractions.",
      },
    ],
    culturalEvent: {
      headline: "Banning 'strcpy' From Linux Ends a Fifty-Year C Vulnerability Vector",
      year: "2026",
      story:
        "Ever since Dennis Ritchie's early 1970s C standard library, unbounded `strcpy` caused thousands of buffer overflows; finishing its total eradication across tens of millions of lines in Linux 7.2 drew applause across security teams.",
    },
  },
  {
    id: "linux-7-3",
    versionNumber: "7.3",
    versionBadgeLabel: "k7.3.8",
    releaseModel: "kernel",
    publicName: "Linux Kernel 7.3 (Stable 7.3.8)",
    shortName: "Kernel 7.3",
    internalCodename: "95% Faster Btrfs & Ext4 Parallel I/O",
    specValue: "Current Stable (7.3.8) · Btrfs & Ext4 Surge",
    releaseDate: "2026-10-18",
    releaseDateDisplay: "18 Oct 2026",
    endOfSupport: "Active Stable (7.3.8 · 7.4-rc Testing)",
    era: "kernel-modern",
    lineageTrack: { id: "kernel", label: "Linux Kernel" },
    flagshipDevice: "2026 Workstations, NVMe Servers & Rolling Distros",
    supportStatus: {
      state: "active",
      label: "Current Active Stable Kernel (7.3.8)",
      detail:
        "As of December 2026, 7.3.8 is the active stable mainline branch while 7.4 progresses through release-candidate testing.",
    },
    summary:
      "Standing in December 2026 as the current active stable branch (point release `7.3.8`, while `7.4` runs release-candidate testing), Linux 7.3 delivered monumental filesystem acceleration. Benchmarking up to 95% faster across Btrfs workloads alongside true Ext4 parallel direct I/O writes, it rewards NVMe storage and Fedora 45 / Arch workstations immediately.",
    headlineFeatures: [
      {
        title: "Up to 95% Faster Btrfs Workloads",
        detail:
          "Overhauled Btrfs metadata locking, extent flushing, and compression pipelines for dramatic snapshot and container throughput gains.",
      },
      {
        title: "Ext4 Parallel Direct I/O Writes",
        detail:
          "Removed longstanding single-inode write serialization bottlenecks so multi-threaded databases saturate Gen5 NVMe drives concurrently.",
      },
      {
        title: "Current Active Stable Series (7.3.8)",
        detail:
          "Powers rolling distributions and Fedora Linux 45 desktops cleanly in December 2026 while kernel `7.4-rc` bakes upstream.",
      },
      {
        title: "Continued Rust, sched_ext & Gaming Polish",
        detail:
          "Refined `sched_ext` latency fairness alongside Mesa/AMDGPU 2026 ray-tracing stability and low-power laptop idle states.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Delivered up to 95% Btrfs lock/throughput speedups and concurrent Ext4 parallel buffered/direct I/O writes.",
      },
      {
        category: "HARDWARE",
        entry:
          "Tuned PCIe Gen5 NVMe parallel queues, Copilot-era x86 NPU drivers, and 2026 Wi-Fi 7 adapters.",
      },
      {
        category: "SECURITY",
        entry:
          "Hardened AppArmor/SELinux filesystem hooks across parallel Ext4 paths and refined hardened slab protections.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Advanced Rust kernel APIs alongside `7.4-rc` stabilization leading into 2027's next kernel cycle.",
      },
    ],
    culturalEvent: {
      headline: "Ext4 and Btrfs Prove Classic Linux Filesystems Still Have Huge Headroom",
      year: "2026",
      story:
        "More than fifteen years after Ext4 and Btrfs first shipped, Linux 7.3 delivered nearly double the Btrfs speed on modern NVMe SSDs—showing why rapid 9-week upstream refinement remains Linux's biggest competitive edge.",
    },
  },
] as const;
