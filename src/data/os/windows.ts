import type {
  OSEraDefinition,
  OSNamingShift,
  OSVersion,
  WindowsEra,
} from "@/src/types/os";

export const WINDOWS_PARALLEL_TRACKS = [
  {
    id: "dos-shell",
    label: "DOS Shell (16-bit)",
    span: "1985 – 1994",
    description:
      "Windows 1.0 through 3.11 operated as graphical 16-bit environments layered directly atop MS-DOS rather than standalone kernels.",
  },
  {
    id: "win9x",
    label: "Windows 9x (Consumer)",
    span: "1995 – 2000",
    description:
      "Windows 95, 98, and Me mixed 32-bit applications with an underlying MS-DOS core to preserve compatibility with home software and games.",
  },
  {
    id: "nt-parallel",
    label: "Windows NT (Enterprise)",
    span: "1993 – 2000",
    description:
      "Built from scratch under Dave Cutler with zero MS-DOS dependency, preemptive multitasking, and NTFS security (NT 3.1, 4.0, Windows 2000).",
  },
  {
    id: "nt-unified",
    label: "Unified NT",
    span: "2001 – Present",
    description:
      "Windows XP permanently merged consumer and enterprise lines onto the NT kernel, evolving into Windows as a Service in 10 and 11.",
  },
] as const;

export const WINDOWS_LINEAGE_SHIFTS: readonly OSNamingShift[] = [
  {
    span: "1985 – 1994",
    label: "The DOS Shell Era",
    detail:
      "Windows 1.0 through Workgroups 3.11 ran as cooperative 16-bit graphical shells over MS-DOS before independent NT kernels matured.",
  },
  {
    span: "1993 – 2001",
    label: "The Dual-Track Split",
    detail:
      "Consumer Windows 95, 98, and Me ran concurrently alongside Dave Cutler's pure 32-bit Windows NT 3.1, NT 4.0, and Windows 2000.",
  },
  {
    span: "2001 – Present",
    label: "Unified NT & WaaS",
    detail:
      "Windows XP united home and business desktops onto NT permanently, later transitioning to continuous feature drops in Windows 10 and 11.",
  },
] as const;

export const WINDOWS_ERAS: readonly OSEraDefinition[] = [
  {
    id: "dos-shell",
    code: "ERA 01",
    label: "DOS Shell",
    span: "1985 – 1994",
    description:
      "16-bit graphical operating environments layered over MS-DOS, from tiled Windows 1.0 to multimedia-ready 3.11.",
  },
  {
    id: "dual-track",
    code: "ERA 02",
    label: "Dual-Track",
    span: "1993 – 2000",
    description:
      "Consumer Windows 9x (95, 98, Me) running parallel to pure 32-bit Windows NT workstations (NT 3.1–3.51, NT 4.0, 2000).",
  },
  {
    id: "unified-nt",
    code: "ERA 03",
    label: "Unified NT",
    span: "2001 – 2013",
    description:
      "Home and enterprise unification on NT—spanning XP's longevity, Vista's Aero reset, Windows 7 polish, and Windows 8 touch.",
  },
  {
    id: "waas-ai",
    code: "ERA 04",
    label: "WaaS & AI PCs",
    span: "2015 – 2026",
    description:
      "Windows as a Service continuous feature updates (10: 1507–22H2) through Windows 11's Copilot+ NPUs and ARM64 era (21H2–26H2).",
  },
] as const;

export const WINDOWS_VERSIONS: readonly OSVersion<WindowsEra>[] = [
  {
    id: "win-1-0",
    versionNumber: "1.0",
    publicName: "Windows 1.0",
    shortName: "Windows 1.0",
    internalCodename: "Interface Manager",
    specValue: "MS-DOS / 1.01",
    releaseDate: "1985-11-20",
    releaseDateDisplay: "20 Nov 1985",
    endOfSupport: "Dec 31, 2001",
    era: "dos-shell",
    lineageTrack: { id: "dos-shell", label: "DOS Shell (16-bit)" },
    flagshipDevice: "IBM PC / MS-DOS Compatibles",
    summary:
      "Microsoft's inaugural graphical environment transformed command-line MS-DOS into a mouse-driven workspace of tiled, non-overlapping application panes. Bundling Paint, Write, Notepad, and Reversi, it introduced foundational PC multitasking idioms long before mice became standard hardware.",
    headlineFeatures: [
      {
        title: "Tiled Non-Overlapping Windows",
        detail:
          "Arranged open program panes side-by-side in a grid layout rather than overlapping windows to keep system menus unobstructed.",
      },
      {
        title: "MS-DOS Executive Shell",
        detail:
          "Replaced typed DOS directory listings with a visual file browser launching executables via mouse double-clicks.",
      },
      {
        title: "Bundled Productivity Suite",
        detail:
          "Shipped with Windows Paint, Write word processor, Notepad, Calculator, Clock, Calendar, Cardfile, and Reversi.",
      },
      {
        title: "Device-Independent Display & Print Drivers",
        detail:
          "Abstracted CGA, EGA, and Hercules graphics cards plus dot-matrix printers away from individual DOS programs.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Implemented 16-bit cooperative multitasking scheduler layered over MS-DOS 2.0 and higher.",
      },
      {
        category: "UI",
        entry:
          "Introduced drop-down menu bars, scrollbars, dialog boxes, and icons within strictly tiled window panes.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added standardized mouse pointer driver abstraction alongside CGA/EGA/Hercules video support.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Launched Windows 1.01 SDK featuring message-loop event handling, GDI drawing primitives, and dynamic-link libraries.",
      },
    ],
    culturalEvent: {
      headline: "Delayed Two Years After Its 'Interface Manager' Announcement",
      year: "1985",
      story:
        "Initially previewed by Microsoft in 1983 under the working name Interface Manager, Windows 1.0 finally arrived in November 1985 to modest sales. Because most mid-1980s IBM PCs lacked pointing devices and adequate RAM, adoption waited until hardware caught up.",
    },
  },
  {
    id: "win-2-0",
    versionNumber: "2.0 / 2.1",
    publicName: "Windows 2.0 & 2.1",
    shortName: "Windows 2.0",
    internalCodename: null,
    specValue: "MS-DOS / 2.01–2.11",
    releaseDate: "1987-12-09",
    releaseDateDisplay: "09 Dec 1987",
    endOfSupport: "Dec 31, 2001",
    era: "dos-shell",
    lineageTrack: { id: "dos-shell", label: "DOS Shell (16-bit)" },
    flagshipDevice: "Intel 286 / 386 PCs",
    summary:
      "Windows 2.0 abandoned rigid tiled frames for freely overlapping windows, introduced Minimize and Maximize controls, and debuted Microsoft Word and Excel on Windows. Follow-up 2.1 variants unlocked Intel 286 and 386 expanded memory capabilities.",
    headlineFeatures: [
      {
        title: "Overlapping Windows & Minimize/Maximize",
        detail:
          "Replaced tiled panes with stacked overlapping windows controlled by standardized Minimize, Maximize, and Control Panel applets.",
      },
      {
        title: "Microsoft Word & Excel Debut",
        detail:
          "Marked the arrival of graphical Word and Excel for Windows, giving office suites a compelling reason to leave character-mode DOS.",
      },
      {
        title: "286/386 Extended Memory & Keyboard Shortcuts",
        detail:
          "Added Alt-key keyboard navigation, VGA support, and 80386 protected-mode virtual DOS multitasking in Windows/386 2.1.",
      },
      {
        title: "Dynamic Data Exchange (DDE)",
        detail:
          "Enabled live copy-linked updates between spreadsheet cells in Excel and documents in Word.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Introduced overlapping desktop windows, Control Panel system settings, and desktop icon shortcuts.",
      },
      {
        category: "SYSTEM",
        entry:
          "Added LIM Expanded Memory Specification support and Windows/386 virtual 8086 multitasking sessions in 2.1.",
      },
      {
        category: "HARDWARE",
        entry:
          "Supported 16-color VGA graphics and Intel 80286/80386 memory address extensions.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Standardized Dynamic Data Exchange IPC and expanded GDI font and printer driver hooks.",
      },
    ],
    culturalEvent: {
      headline: "Apple Sues Microsoft Over the Macintosh 'Look and Feel'",
      year: "1988",
      story:
        "Windows 2.0's adoption of overlapping windows and desktop icons prompted Apple to file a sweeping 1988 copyright lawsuit alleging Windows infringed the Macintosh interface. After years of litigation, courts largely ruled in Microsoft's favor, cementing overlapping GUI conventions across the PC industry.",
    },
  },
  {
    id: "win-3-0",
    versionNumber: "3.0",
    publicName: "Windows 3.0",
    shortName: "Windows 3.0",
    internalCodename: null,
    specValue: "MS-DOS / 3.00",
    releaseDate: "1990-05-22",
    releaseDateDisplay: "22 May 1990",
    endOfSupport: "Dec 31, 2001",
    era: "dos-shell",
    lineageTrack: { id: "dos-shell", label: "DOS Shell (16-bit)" },
    flagshipDevice: "Intel 386SX / 386DX PCs",
    summary:
      "Windows 3.0 transformed Windows into a runaway commercial hit by introducing 386 Enhanced Mode virtual memory that broke past MS-DOS's 640 KB ceiling. Replacing MS-DOS Executive with Program Manager, File Manager, and 16-color VGA icons, it also introduced Solitaire to teach mouse drag-and-drop.",
    headlineFeatures: [
      {
        title: "Program Manager & File Manager",
        detail:
          "Grouped apps into visual icon folders and introduced a split-pane directory tree browser.",
      },
      {
        title: "386 Enhanced Mode & Protected Memory",
        detail:
          "Let Windows applications address up to 16 MB of RAM in protected mode, shattering the 640 KB DOS limit.",
      },
      {
        title: "16-Color VGA Proportional Interface",
        detail:
          "Replaced flat monochrome borders with 3D chiseled buttons, proportional system fonts, and colorful VGA icons.",
      },
      {
        title: "Solitaire Mouse Training",
        detail:
          "Bundled Klondike Solitaire to teach millions of keyboard-habituated office workers click-and-drag precision.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Implemented 386 Enhanced Mode virtual memory paging and windowed preemptive DOS command prompts.",
      },
      {
        category: "UI",
        entry:
          "Launched Program Manager, Task List switcher, 3D beveled dialog controls, and VGA palette management.",
      },
      {
        category: "HARDWARE",
        entry:
          "Expanded support for Sound Blaster-era multimedia extensions (3.0a) and 256-color SVGA adapters.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Enabled protected-mode 16-bit Win16 memory allocation and early Object Linking and Embedding (OLE) previews.",
      },
    ],
    culturalEvent: {
      headline: "Windows Becomes Microsoft's First Blockbuster Graphical Hit",
      year: "1990",
      story:
        "Backed by strong OEM bundling on 386 PCs, Windows 3.0 sold 10 million copies within two years, turning IBM-compatible PCs into serious graphical rivals to the Apple Macintosh for the first time.",
    },
  },
  {
    id: "win-3-1",
    versionNumber: "3.1 / 3.11",
    publicName: "Windows 3.1 & Workgroups 3.11",
    shortName: "Windows 3.1",
    internalCodename: "Janus / Snowball",
    specValue: "MS-DOS / 3.10–3.11",
    releaseDate: "1992-04-06",
    releaseDateDisplay: "06 Apr 1992",
    endOfSupport: "Dec 31, 2001",
    era: "dos-shell",
    lineageTrack: { id: "dos-shell", label: "DOS Shell (16-bit)" },
    flagshipDevice: "486 Multimedia PCs",
    summary:
      "Windows 3.1 polished the 16-bit desktop with razor-sharp TrueType scalable typography, native multimedia sound card and CD-ROM drivers, and Minesweeper. Windows for Workgroups 3.11 followed in November 1993 with built-in peer-to-peer LAN networking and 32-bit file access.",
    headlineFeatures: [
      {
        title: "TrueType Scalable Fonts",
        detail:
          "Replaced jagged bitmap fonts with crisp outline typography (Arial, Times New Roman, Courier New) matching screen to printer.",
      },
      {
        title: "Built-In Multimedia & Sound Support",
        detail:
          "Integrated WAV audio, MIDI playback, Media Player, and CD-ROM standards natively without third-party patches.",
      },
      {
        title: "Workgroups Peer-to-Peer Networking",
        detail:
          "Version 3.11 added native NetBEUI/TCP-IP file and printer sharing alongside Microsoft Mail and Schedule+.",
      },
      {
        title: "Registry Foundation & Drag-and-Drop",
        detail:
          "Introduced the Windows Registry (REG.DAT), OLE 1.0 compound documents, and Minesweeper.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Added TrueType rasterizer, OLE 1.0 object embedding, File Manager drag-to-print, and Startup program group.",
      },
      {
        category: "SYSTEM",
        entry:
          "Dropped 8086 Real Mode to improve stability; Workgroups 3.11 added 32-bit disk and VFAT file access.",
      },
      {
        category: "HARDWARE",
        entry:
          "Standardized 16-bit audio cards, CD-ROM drives, and Ethernet NIC sharing stacks in Workgroups 3.11.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Introduced Common Dialog boxes (Open/Save/Font), TrueType APIs, and Multimedia Control Interface (MCI).",
      },
    ],
    culturalEvent: {
      headline: "Three Million Copies in Two Months Cement the Corporate PC",
      year: "1992",
      story:
        "Windows 3.1 sold three million licenses in its first sixty days, and Windows for Workgroups 3.11 made Ethernet office sharing effortless. By 1994, Windows had become the default office desktop across enterprise workplaces.",
    },
  },
  {
    id: "win-nt-3-1",
    versionNumber: "NT 3.1–3.51",
    publicName: "Windows NT 3.1 – 3.51",
    shortName: "Windows NT 3.x",
    internalCodename: "Razzle / Daytona",
    specValue: "NT 3.1–3.51",
    releaseDate: "1993-07-27",
    releaseDateDisplay: "27 Jul 1993",
    endOfSupport: "Dec 31, 2000",
    era: "dual-track",
    lineageTrack: { id: "nt-parallel", label: "Windows NT (Enterprise)" },
    flagshipDevice: "x86 / Alpha / MIPS Workstations",
    summary:
      "Architected from scratch under DEC VMS veteran Dave Cutler, Windows NT severed all ties to MS-DOS to deliver a pure 32-bit preemptive multitasking kernel. Introducing the NTFS journaling file system and multi-CPU portability, it quietly laid the exact kernel foundation that powers Windows 11 today.",
    headlineFeatures: [
      {
        title: "Pure 32-Bit Kernel (Zero MS-DOS)",
        detail:
          "Eliminated 16-bit cooperative stalls with true preemptive multitasking, per-process memory isolation, and crash protection.",
      },
      {
        title: "NTFS File System & C2 Security",
        detail:
          "Delivered transaction-logged NTFS storage with access control lists (ACLs), file permissions, and disk fault tolerance.",
      },
      {
        title: "Multi-Architecture Hardware Abstraction",
        detail:
          "Compiled cleanly across Intel x86, DEC Alpha, MIPS, and PowerPC workstations via a modular Hardware Abstraction Layer.",
      },
      {
        title: "OpenGL 3D & Symmetric Multiprocessing",
        detail:
          "Scaled across multi-CPU enterprise servers and introduced native OpenGL workstation rendering in NT 3.5.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Debuted the hybrid NT microkernel architecture, Hardware Abstraction Layer (HAL), and NTFS 1.0/1.2 volumes.",
      },
      {
        category: "SECURITY",
        entry:
          "Built domain-based user logon security (Ctrl+Alt+Del secure attention sequence) and per-object ACL auditing.",
      },
      {
        category: "HARDWARE",
        entry:
          "Supported SMP multi-processor motherboards, SCSI arrays, and RISC processors alongside x86.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Established the 32-bit Win32 API specification, structured exception handling, and Unicode string internals.",
      },
    ],
    culturalEvent: {
      headline: "Dave Cutler's Kernel Quietly Seeds Three Decades of Windows",
      year: "1993",
      story:
        "While consumers stuck with MS-DOS and Windows 3.1 in 1993 due to NT's steep 12–16 MB RAM requirements, NT 3.1 through 3.51 proved Microsoft could outlast OS/2 and UNIX servers. More than thirty years later, Windows 11 still runs directly on Dave Cutler's NT lineage.",
    },
  },
  {
    id: "win-95",
    versionNumber: "95",
    publicName: "Windows 95",
    shortName: "Windows 95",
    internalCodename: "Chicago",
    specValue: "9x / 4.00 (Build 950)",
    releaseDate: "1995-08-24",
    releaseDateDisplay: "24 Aug 1995",
    endOfSupport: "Dec 31, 2001",
    era: "dual-track",
    lineageTrack: { id: "win9x", label: "Windows 9x (Consumer)" },
    flagshipDevice: "Pentium Consumer PCs",
    summary:
      "Windows 95 defined modern desktop computing overnight by unveiling the Start button, Start Menu, Taskbar, and desktop Recycle Bin. Blending 32-bit protected-mode apps and 255-character filenames atop an MS-DOS core, it brought Plug and Play and web connectivity to millions of homes.",
    headlineFeatures: [
      {
        title: "Start Button, Start Menu & Taskbar",
        detail:
          "Replaced Program Manager with a persistent bottom Taskbar, hierarchical Start launcher, and Minimize/Maximize/Close titlebar buttons.",
      },
      {
        title: "32-Bit Apps & 255-Character Long Filenames",
        detail:
          "Adopted VFAT extensions ending cryptic 8.3 DOS filenames while running Win32 software smoothly alongside legacy 16-bit titles.",
      },
      {
        title: "Plug and Play Hardware Configuration",
        detail:
          "Automated IRQ, DMA, and sound/modem driver setup, turning PC upgrades from manual jumper headaches into automatic detection.",
      },
      {
        title: "Desktop Explorer, Recycle Bin & Internet Explorer",
        detail:
          "Integrated Windows Explorer, recoverable Recycle Bin deletion, and dial-up TCP/IP networking with Internet Explorer (via Plus!/OSR2).",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Introduced Start Menu, Taskbar system tray, Windows Explorer shell, Recycle Bin, and My Computer.",
      },
      {
        category: "SYSTEM",
        entry:
          "Integrated MS-DOS 7.0 boot loader with 32-bit VMM virtual device drivers and VFAT 255-character file names.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added Plug and Play PCI/ISA enumeration, CD-ROM AutoPlay, and DirectX 1.0–3.0 gaming APIs in later OSR updates.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Aligned consumer PCs onto the 32-bit Win32 API and unified hierarchical Windows Registry configuration.",
      },
    ],
    culturalEvent: {
      headline: "The $300 Million 'Start Me Up' Launch and Midnight Retail Lines",
      year: "1995",
      story:
        "On August 24, 1995, Microsoft spent $300 million launching Windows 95—licensing The Rolling Stones' 'Start Me Up', illuminating New York's Empire State Building in Windows colors, and drawing midnight queues at CompUSA and Best Buy.",
    },
  },
  {
    id: "win-nt-4-0",
    versionNumber: "NT 4.0",
    publicName: "Windows NT 4.0",
    shortName: "Windows NT 4.0",
    internalCodename: "Shell Update Release",
    specValue: "NT 4.0 (Build 1381)",
    releaseDate: "1996-08-24",
    releaseDateDisplay: "24 Aug 1996",
    endOfSupport: "Jun 30, 2004",
    era: "dual-track",
    lineageTrack: { id: "nt-parallel", label: "Windows NT (Enterprise)" },
    flagshipDevice: "Pentium Pro Corporate Workstations",
    summary:
      "Windows NT 4.0 married the approachable Windows 95 Start Menu and Taskbar shell to the rock-solid 32-bit NT kernel. By moving GDI graphics into kernel space for dramatic speed gains and adding DirectX 2.0/3.0, it became the unchallenged corporate workstation standard of the late 1990s.",
    headlineFeatures: [
      {
        title: "Windows 95 Shell on the NT Kernel",
        detail:
          "Combined the Start Menu, Taskbar, and Explorer interface with protected-memory NT stability and NTFS security.",
      },
      {
        title: "Kernel-Mode Graphics Acceleration",
        detail:
          "Relocated GDI and window manager subsystems into Ring 0 kernel mode, doubling desktop graphics responsiveness over NT 3.51.",
      },
      {
        title: "DirectX 2.0/3.0 & Task Manager",
        detail:
          "Debuted the modern tabbed Windows Task Manager (Performance & Processes) alongside early DirectX multimedia support.",
      },
      {
        title: "Internet Information Server (IIS) & Domain Scale",
        detail:
          "Bundled enterprise web hosting and robust file/print domain services across corporate networks.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Adopted the Windows 95 Start Menu, Windows Explorer shell, and interactive Windows Task Manager.",
      },
      {
        category: "SYSTEM",
        entry:
          "Moved USER and GDI graphics engines into kernel mode (win32k.sys) to eliminate IPC overhead.",
      },
      {
        category: "SECURITY",
        entry:
          "Expanded NTFS permissions, cryptographic APIs (CryptoAPI), and Kerberos/NTLM enterprise domain policies.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Added DirectX 2.0/3.0 multimedia APIs, DCOM distributed objects, and Microsoft Management Console (MMC) snap-ins.",
      },
    ],
    culturalEvent: {
      headline: "The Default Corporate Workstation of the Late 1990s",
      year: "1996",
      story:
        "While Windows 95 dominated living rooms, businesses prized NT 4.0 because errant spreadsheets couldn't crash the entire machine. Throughout the dot-com boom, beige Pentium Pro desks running NT 4.0 powered Wall Street, engineering labs, and corporate offices globally.",
    },
  },
  {
    id: "win-98",
    versionNumber: "98 / 98 SE",
    publicName: "Windows 98 & 98 SE",
    shortName: "Windows 98",
    internalCodename: "Memphis",
    specValue: "9x / 4.10 (Build 1998)",
    releaseDate: "1998-06-25",
    releaseDateDisplay: "25 Jun 1998",
    endOfSupport: "Jul 11, 2006",
    era: "dual-track",
    lineageTrack: { id: "win9x", label: "Windows 9x (Consumer)" },
    flagshipDevice: "Pentium II USB PCs",
    summary:
      "Windows 98 matured the consumer 9x platform with native USB plug-and-play drivers, FAT32 large-partition disk efficiency, multi-monitor output, and online Windows Update. Windows 98 Second Edition followed in 1999 with Internet Connection Sharing and rock-solid stability that carried PC gaming into the 2000s.",
    headlineFeatures: [
      {
        title: "Native USB & Multi-Monitor Support",
        detail:
          "Brought true Universal Serial Bus peripheral support and extended dual-display desktop spanning to mainstream consumers.",
      },
      {
        title: "FAT32 File System & Windows Update",
        detail:
          "Eliminated wasteful cluster sizes on multi-gigabyte hard drives and introduced automated web-based OS patching.",
      },
      {
        title: "Active Desktop & Quick Launch Bar",
        detail:
          "Merged Internet Explorer 4.0/5.0 HTML navigation directly into Explorer windows alongside the single-click Quick Launch toolbar.",
      },
      {
        title: "Internet Connection Sharing (98 SE)",
        detail:
          "Let a single dial-up or broadband PC share internet connectivity across an entire home LAN.",
      },
    ],
    changelog: [
      {
        category: "HARDWARE",
        entry:
          "Shipped WDM (Windows Driver Model) unifying USB, FireWire, DVD-ROM, and AGP graphics drivers with NT.",
      },
      {
        category: "SYSTEM",
        entry:
          "Added built-in FAT32 converter, ACPI standby power states, Disk Cleanup, and System File Checker.",
      },
      {
        category: "UI",
        entry:
          "Integrated Back/Forward browser buttons in File Explorer, Quick Launch taskbar icons, and customizable Active Desktop.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Bundled DirectX 5/6.1a, Windows Scripting Host (WSH), and tightly coupled Internet Explorer MSHTML controls.",
      },
    ],
    culturalEvent: {
      headline: "COMDEX Live BSOD and the U.S. v. Microsoft Antitrust Trial",
      year: "1998",
      story:
        "During a televised COMDEX 1998 keynote, plugging in a USB scanner crashed Windows 98 with a Blue Screen of Death right beside Bill Gates. Months later, Windows 98's deep bundling of Internet Explorer sat at the heart of the landmark United States v. Microsoft antitrust trial.",
    },
  },
  {
    id: "win-2000",
    versionNumber: "2000",
    publicName: "Windows 2000",
    shortName: "Windows 2000",
    internalCodename: "NT 5.0",
    specValue: "NT 5.0 (Build 2195)",
    releaseDate: "2000-02-17",
    releaseDateDisplay: "17 Feb 2000",
    endOfSupport: "Jul 13, 2010",
    era: "dual-track",
    lineageTrack: { id: "nt-parallel", label: "Windows NT (Enterprise)" },
    flagshipDevice: "Pentium III Business PCs & Servers",
    summary:
      "Originally developed as NT 5.0, Windows 2000 combined Dave Cutler's enterprise kernel with consumer-grade Plug and Play, USB peripherals, and laptop Hibernate sleep states. Launching alongside Active Directory and NTFS 3.0 encryption, it remains revered by administrators as one of Microsoft's cleanest releases.",
    headlineFeatures: [
      {
        title: "Active Directory Enterprise Identity",
        detail:
          "Introduced LDAP and Kerberos directory services managing thousands of corporate users, policies, and workstations centrally.",
      },
      {
        title: "NTFS 3.0 & Encrypting File System (EFS)",
        detail:
          "Added transparent per-file cryptographic protection, disk quotas, dynamic volumes, and reparse points.",
      },
      {
        title: "Plug and Play & USB on NT",
        detail:
          "Brought modern USB, IEEE 1394, ACPI laptop power management, and safe hardware ejection into the crash-resistant NT line.",
      },
      {
        title: "Windows Installer (MSI) & Multi-Language UI",
        detail:
          "Standardized reliable transactional software installations and Unicode multilingual enterprise deployments.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Upgraded NT kernel to 5.0 with WDM Plug and Play, Hibernate/Standby ACPI states, and Windows File Protection.",
      },
      {
        category: "SECURITY",
        entry:
          "Introduced Encrypting File System (EFS), IPSec VPN support, Kerberos 5 authentication, and smart card logon.",
      },
      {
        category: "UI",
        entry:
          "Refined classic desktop chrome with personalized Start menus, drop shadows, and alpha-blended tooltips.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Shipped DirectX 7, COM+ component services, Windows Installer MSI packages, and WMI instrumentation.",
      },
    ],
    culturalEvent: {
      headline: "Revered by Sysadmins as Microsoft's Cleanest Enterprise OS",
      year: "2000",
      story:
        "Arriving six weeks into the new millennium after Y2K preparations, Windows 2000 skipped heavy visual bloat while delivering rock-solid uptime and Active Directory. Many engineers continued preferring Windows 2000's clean grey workspace even after XP arrived.",
    },
  },
  {
    id: "win-me",
    versionNumber: "Me",
    publicName: "Windows Me",
    shortName: "Windows Me",
    internalCodename: "Millennium",
    specValue: "9x / 4.90 (Build 3000)",
    releaseDate: "2000-09-14",
    releaseDateDisplay: "14 Sep 2000",
    endOfSupport: "Jul 11, 2006",
    era: "dual-track",
    lineageTrack: { id: "win9x", label: "Windows 9x (Consumer)" },
    flagshipDevice: "Consumer Home Desktops (2000)",
    summary:
      "Serving as a bridge while consumer NT integration slipped into 2001, Windows Millennium Edition became the final operating system built on the 9x MS-DOS lineage. It introduced enduring features like System Restore, Windows Movie Maker, and Automatic Updates, though rushed drivers marred its reputation.",
    headlineFeatures: [
      {
        title: "System Restore Time-Machine Rollback",
        detail:
          "Created automated system file and Registry snapshots so users could roll back broken driver or software installs.",
      },
      {
        title: "Windows Movie Maker & Media Player 7",
        detail:
          "Introduced beginner digital video capture and timeline editing alongside skinnable Media Player 7 and Image Acquisition.",
      },
      {
        title: "Hidden Real-Mode MS-DOS Fast Boot",
        detail:
          "Removed the option to exit straight into real-mode DOS, shaving seconds off consumer startup times.",
      },
      {
        title: "Automatic Updates & System File Protection",
        detail:
          "Added background Windows Update downloads and safeguards preventing apps from overwriting core DLLs.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Restricted 16-bit real-mode DOS access at boot and introduced background System Restore checkpointing.",
      },
      {
        category: "UI",
        entry:
          "Adopted Windows 2000 visual styling with compressed folder zip views, Control Panel wizards, and Help and Support Center.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added Universal Plug and Play (UPnP), Windows Image Acquisition for digital cameras, and native FireWire DV support.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Bundled DirectX 7.1, Internet Explorer 5.5, and updated WDM audio/video capture pipelines.",
      },
    ],
    culturalEvent: {
      headline: "The Infamous Swan Song of the 9x Consumer Branch",
      year: "2000",
      story:
        "Rushed into retail in September 2000 when the unified consumer NT project ('Neptune') slipped, Windows Me gained notoriety for frequent freezes, buggy driver compatibility, and System Restore bugs. Its rocky reception made the shift to XP's NT kernel urgent.",
    },
  },
  {
    id: "win-xp",
    versionNumber: "XP",
    publicName: "Windows XP",
    shortName: "Windows XP",
    internalCodename: "Whistler",
    specValue: "NT 5.1 (Build 2600)",
    releaseDate: "2001-10-25",
    releaseDateDisplay: "25 Oct 2001",
    endOfSupport: "Apr 8, 2014",
    era: "unified-nt",
    lineageTrack: { id: "nt-unified", label: "Unified NT" },
    flagshipDevice: "Pentium 4 / Athlon XP Desktops",
    supportStatus: {
      state: "legacy",
      label: "12.5-Year Record Support",
      detail:
        "Supported from October 2001 until April 8, 2014—becoming the longest-lived desktop Windows standard.",
    },
    summary:
      "Windows XP permanently unified home and enterprise computing onto Dave Cutler's NT 5.1 kernel, ending the fragile MS-DOS 9x era forever. Clad in the vibrant blue-and-green Luna theme over Chuck O'Rear's 'Bliss' photograph, it combined ClearType typography, Fast User Switching, and Remote Desktop.",
    headlineFeatures: [
      {
        title: "Unified Home & Business NT 5.1 Kernel",
        detail:
          "Brought NT crash protection and NTFS storage to every household PC without sacrificing DirectX gaming.",
      },
      {
        title: "Luna Visual Theme & ClearType Fonts",
        detail:
          "Replaced clinical grey bars with rounded royal-blue taskbars, a two-column Start Menu, and LCD subpixel ClearType text smoothing.",
      },
      {
        title: "Fast User Switching & Remote Desktop",
        detail:
          "Let multiple family members stay logged in simultaneously alongside built-in RDP remote access and native CD burning.",
      },
      {
        title: "Service Pack 2 Security Overhaul",
        detail:
          "Enabled Windows Firewall by default, introduced Security Center, and added hardware Data Execution Prevention (DEP) against worms.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Introduced Luna visual styles, two-column Start Menu, taskbar button grouping, and 'Bliss' default wallpaper.",
      },
      {
        category: "SYSTEM",
        entry:
          "Merged consumer and workstation SKUs onto NT 5.1 with faster boot prefetching and automatic wireless Wi-Fi zero configuration.",
      },
      {
        category: "SECURITY",
        entry:
          "Added Internet Connection Firewall (overhauled in SP2), Product Activation DRM, and Data Execution Prevention.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Added DirectX 8.1/9.0c support, GDI+ vector graphics, Side-by-Side WinSxS assemblies, and 64-bit x64 editions (2005).",
      },
    ],
    culturalEvent: {
      headline: "Twelve Years of Longevity Create a Global Migration Challenge",
      year: "2014",
      story:
        "Because Windows XP ran fast, felt familiar, and outlasted Vista's bumpy rollout, businesses, ATMs, hospitals, and governments stayed locked onto it for over twelve years. When Microsoft finally ended support on April 8, 2014, institutions paid millions for custom extended patches.",
    },
  },
  {
    id: "win-vista",
    versionNumber: "Vista",
    publicName: "Windows Vista",
    shortName: "Windows Vista",
    internalCodename: "Longhorn",
    specValue: "NT 6.0 (Build 6002)",
    releaseDate: "2007-01-30",
    releaseDateDisplay: "30 Jan 2007",
    endOfSupport: "Apr 11, 2017",
    era: "unified-nt",
    lineageTrack: { id: "nt-unified", label: "Unified NT" },
    flagshipDevice: "Core 2 Duo / DirectX 10 PCs",
    summary:
      "After five turbulent years of 'Longhorn' resets, Windows Vista arrived with the GPU-composited Windows Aero glass desktop, instant Start Menu search, and deep architectural security rewrites. Though steep hardware demands and relentless User Account Control prompts hurt its reception, its NT 6.x core became the blueprint for Windows 7 through 11.",
    headlineFeatures: [
      {
        title: "Windows Aero & Desktop Window Manager",
        detail:
          "Moved desktop compositing onto the GPU with translucent blurred glass borders, Flip 3D switching, and live taskbar thumbnails.",
      },
      {
        title: "User Account Control (UAC) & BitLocker",
        detail:
          "Ended unrestricted administrator-by-default sessions while adding full-volume TPM BitLocker encryption and Windows Defender.",
      },
      {
        title: "Instant Start Menu Search & Breadcrumbs",
        detail:
          "Replaced static program trees with instant indexed search straight from the Start orb and clickable Explorer path breadcrumbs.",
      },
      {
        title: "Rewritten WDDM Driver & Audio Architecture",
        detail:
          "Moved graphics and audio drivers into resilient restartable models so GPU hangs recovered cleanly instead of crashing the PC.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Debuted Windows Aero glass composition, Segoe UI system typography, Start Menu search box, and Desktop Sidebar gadgets.",
      },
      {
        category: "SECURITY",
        entry:
          "Implemented UAC privilege elevation, ASLR memory randomization, Mandatory Integrity Control, and BitLocker Drive Encryption.",
      },
      {
        category: "HARDWARE",
        entry:
          "Introduced WDDM 1.0 video driver model, DirectX 10, ReadyBoost USB flash caching, and user-mode audio engine.",
      },
      {
        category: "SYSTEM",
        entry:
          "Adopted image-based WIM installation, SuperFetch predictive RAM preloading, and IPv6-first dual networking.",
      },
    ],
    culturalEvent: {
      headline: "The Longhorn Reset and 'Vista Capable' Hardware Backlash",
      year: "2007",
      story:
        "After resetting the sprawling Longhorn project in 2004, Microsoft shipped Vista onto millions of underpowered 512 MB 'Vista Capable' PCs that choked on Aero and driver transitions. Paired with Apple's 'Get a Mac' ads mocking UAC prompts, Vista's rocky launch masked how much modern security it introduced.",
    },
  },
  {
    id: "win-7",
    versionNumber: "7",
    publicName: "Windows 7",
    shortName: "Windows 7",
    internalCodename: "Windows 7",
    specValue: "NT 6.1 (Build 7601)",
    releaseDate: "2009-10-22",
    releaseDateDisplay: "22 Oct 2009",
    endOfSupport: "Jan 14, 2020",
    era: "unified-nt",
    lineageTrack: { id: "nt-unified", label: "Unified NT" },
    flagshipDevice: "Core i-Series / SSD Ultrabooks",
    summary:
      "Refining Vista's NT 6.x architecture into a lean, responsive desktop, Windows 7 debuted the Superbar pinned taskbar, Jump Lists, and effortless Aero Snap window tiling. Dialing down UAC interruptions while trimming memory usage on netbooks and SSDs, it immediately restored confidence in Windows.",
    headlineFeatures: [
      {
        title: "Superbar Taskbar & Jump Lists",
        detail:
          "Replaced narrow window labels with bold pin-anywhere application icons featuring hover previews and right-click Jump Lists.",
      },
      {
        title: "Aero Snap, Peek & Shake",
        detail:
          "Turned screen edges into instant half-screen docking zones and added corner hover Aero Peek to glance at desktop gadgets.",
      },
      {
        title: "Libraries & HomeGroup Networking",
        detail:
          "Aggregated scattered folders into virtual Documents/Pictures Libraries while simplifying home media and printer sharing.",
      },
      {
        title: "Lighter Footprint & Quieter UAC",
        detail:
          "Optimized DWM per-window memory consumption and added granular UAC notification sliders.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Launched the 40-pixel Superbar, Aero Snap edge tiling, Jump Lists, Action Center, and Windows 7 Themes.",
      },
      {
        category: "SYSTEM",
        entry:
          "Reduced desktop composition memory overhead by 50%, added SSD TRIM support, and introduced native VHD boot.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added native multi-touch screen gestures, DirectX 11 hardware tessellation, and USB 3.0 driver readiness.",
      },
      {
        category: "SECURITY",
        entry:
          "Introduced BitLocker To Go for removable USB drives, AppLocker whitelisting, and quieter configurable UAC.",
      },
    ],
    culturalEvent: {
      headline: "Restoring Desktop Trust Overnight Alongside XP",
      year: "2009",
      story:
        "Selling 240 million licenses in its first year, Windows 7 became the fastest-selling operating system of its time by running crisply even on inexpensive netbooks. Alongside Windows XP, it remains one of the most fondly remembered desktop interfaces ever released.",
    },
  },
  {
    id: "win-8",
    versionNumber: "8",
    publicName: "Windows 8",
    shortName: "Windows 8",
    internalCodename: "Windows 8",
    specValue: "NT 6.2 (Build 9200)",
    releaseDate: "2012-10-26",
    releaseDateDisplay: "26 Oct 2012",
    endOfSupport: "Jan 12, 2016",
    era: "unified-nt",
    lineageTrack: { id: "nt-unified", label: "Unified NT" },
    flagshipDevice: "Microsoft Surface RT / Pro",
    summary:
      "Betting aggressively on tablet convergence, Windows 8 removed the classic Start button and dropped desktop users straight onto a full-screen 'Metro' Start Screen of horizontally scrolling Live Tiles. Beneath the polarizing interface overhaul, it introduced rapid hybrid boot, native USB 3.0, and the Windows Store.",
    headlineFeatures: [
      {
        title: "Full-Screen Metro Start Screen & Live Tiles",
        detail:
          "Replaced the desktop Start Menu with touch-first square tiles updating live weather, mail, and calendar previews.",
      },
      {
        title: "Charms Bar & Split Touch Apps",
        detail:
          "Added edge-swipe Charms panels for Search and Settings alongside sandboxed full-screen WinRT apps.",
      },
      {
        title: "Hybrid Fast Boot & Task Manager Overhaul",
        detail:
          "Combined kernel hibernation with modern shutdowns for single-digit boot times alongside a clean new Task Manager.",
      },
      {
        title: "Windows Store, USB 3.0 & Refresh/Reset",
        detail:
          "Bundled an app storefront, native USB 3.0, ISO mounting, and factory OS reset tools without recovery discs.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Removed the Start button, flattened Aero glass transparency completely, and introduced Ribbon File Explorer.",
      },
      {
        category: "SYSTEM",
        entry:
          "Introduced Windows To Go, hybrid Fast Startup hibernation, Storage Spaces pooling, and Windows RT ARM support.",
      },
      {
        category: "SECURITY",
        entry:
          "Integrated UEFI Secure Boot, Picture Password gestures, and built-in antivirus inside Windows Defender.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Launched the WinRT (Windows Runtime) app model supporting C#, C++, and HTML5/JS Store packages.",
      },
    ],
    culturalEvent: {
      headline: "Removing the Start Button Triggers Immediate Desktop Backlash",
      year: "2012",
      story:
        "Forcing mouse-and-keyboard office workers into hidden screen corners and full-screen tile grids triggered swift rejection across consumers and IT departments. Windows 8 became the only modern release Microsoft effectively pushed users off after just a single year.",
    },
  },
  {
    id: "win-8-1",
    versionNumber: "8.1",
    publicName: "Windows 8.1",
    shortName: "Windows 8.1",
    internalCodename: "Blue",
    specValue: "NT 6.3 (Build 9600)",
    releaseDate: "2013-10-17",
    releaseDateDisplay: "17 Oct 2013",
    endOfSupport: "Jan 10, 2023",
    era: "unified-nt",
    lineageTrack: { id: "nt-unified", label: "Unified NT" },
    flagshipDevice: "Surface Pro 2 / Haswell Laptops",
    summary:
      "Delivered as a free corrective release twelve months after Windows 8, Windows 8.1 restored the visible Start button, enabled booting directly onto the familiar desktop, and refined multi-monitor window snapping. It also integrated OneDrive cloud syncing and high-DPI display scaling.",
    headlineFeatures: [
      {
        title: "Restored Start Button & Boot-to-Desktop",
        detail:
          "Returned a permanent Start button and right-click power menu (Win+X) while letting PCs bypass the Start Screen on login.",
      },
      {
        title: "Flexible Multi-Monitor App Snapping",
        detail:
          "Allowed running Modern apps and desktop windows side-by-side in arbitrary split widths across multiple screens.",
      },
      {
        title: "Deep OneDrive Integration & High-DPI Scaling",
        detail:
          "Integrated SkyDrive/OneDrive smart placeholder files into Explorer and added independent per-display DPI scaling.",
      },
      {
        title: "Unified Bing Search & 3D Printing APIs",
        detail:
          "Merged local files, settings, and web results into one overlay search alongside native 3D printer spooling.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Restored the Start icon, added shared desktop wallpaper behind Start Screen, and added Metro titlebar Close buttons in Update 1.",
      },
      {
        category: "SYSTEM",
        entry:
          "Added OneDrive smart files, native Miracast wireless display projection, and tighter disk compression (WIMBoot).",
      },
      {
        category: "HARDWARE",
        entry:
          "Added native fingerprint reader APIs, NFC tap-to-pair printing, and high-DPI per-monitor scaling.",
      },
      {
        category: "SECURITY",
        entry:
          "Added Workplace Join BYOD device management, automatic device encryption on Connected Standby PCs, and NFC/VPN auto-trigger.",
      },
    ],
    culturalEvent: {
      headline: "A Free Corrective Update to Pacify Desktop Users",
      year: "2013",
      story:
        "Codenamed 'Blue' under Microsoft's shift toward annual platform cadences, Windows 8.1 stabilized enterprise perceptions by adding boot-to-desktop and a Start button—buying Microsoft breathing room while rebuilding a true hybrid Start Menu for Windows 10.",
    },
  },
  {
    id: "win-10",
    versionNumber: "10",
    publicName: "Windows 10",
    shortName: "Windows 10",
    internalCodename: "Threshold / Redstone",
    specValue: "NT 10.0 (1507–22H2)",
    releaseDate: "2015-07-29",
    releaseDateDisplay: "29 Jul 2015",
    endOfSupport: "Oct 14, 2025 (ESU to Oct 2027)",
    era: "waas-ai",
    lineageTrack: { id: "nt-unified", label: "Unified NT" },
    supportStatus: {
      state: "extended-security",
      label: "Paid ESU to Oct 2027",
      detail:
        "Mainstream/general support ended October 14, 2025, with Extended Security Updates (ESU) bridging stragglers through October 2027.",
    },
    subVersions: [
      {
        version: "1507 – 1607",
        span: "2015 – 2016",
        detail:
          "Threshold & Anniversary Update: Returned hybrid Start Menu, Edge browser, Virtual Desktops, DirectX 12, and Windows Subsystem for Linux (WSL 1).",
      },
      {
        version: "1703 – 1909",
        span: "2017 – 2019",
        detail:
          "Creators & Redstone waves: Introduced Fluent Design acrylic surfaces, Night Light, Timeline, Windows Sandbox, and Cloud Clipboard.",
      },
      {
        version: "2004 – 22H2",
        span: "2020 – 2022",
        detail:
          "Final feature branch: Shipped full Linux kernel WSL 2, Windows Terminal integration, Edge Chromium rollout, and long-term maintenance through Oct 2025.",
      },
    ],
    flagshipDevice: "Surface Book / Modern x64 PCs",
    summary:
      "Skipping Windows 9 entirely, Windows 10 reunited desktop ergonomics with modern software via a hybrid Start Menu combining pinned Live Tiles with classic app lists. Pioneering 'Windows as a Service', it delivered 14 major semi-annual feature updates (1507–22H2), DirectX 12, Windows Hello, and the Windows Subsystem for Linux.",
    headlineFeatures: [
      {
        title: "Hybrid Start Menu & Virtual Desktops",
        detail:
          "Restored the classic desktop Start Menu enhanced with resizable Live Tiles alongside native multi-desktop Task View workspaces.",
      },
      {
        title: "Windows Subsystem for Linux (WSL)",
        detail:
          "Allowed developers to run native Ubuntu and Linux ELF binaries, Docker containers, and POSIX toolchains directly on Windows.",
      },
      {
        title: "DirectX 12, Windows Hello & Edge",
        detail:
          "Lowered GPU draw-call overhead for games, added infrared face and fingerprint biometrics, and replaced Internet Explorer with Edge.",
      },
      {
        title: "Windows as a Service (1507–22H2)",
        detail:
          "Shifted from multi-year boxed upgrades to 14 continuous feature drops culminating in 22H2 and free upgrades for Windows 7/8.1 users.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Introduced hybrid Start Menu, Action Center notification drawer, Continuum tablet mode, and Fluent Design evolutions.",
      },
      {
        category: "SYSTEM",
        entry:
          "Bumped NT kernel major version to 10.0, added WSL 1 and hypervisor-backed WSL 2, and rolled out continuous feature servicing.",
      },
      {
        category: "SECURITY",
        entry:
          "Shipped Windows Hello FIDO biometrics, Credential Guard virtualization-based security, Ransomware Controlled Folder Access, and Sandbox.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Delivered DirectX 12, Universal Windows Platform (UWP), Winget CLI package manager, and modern Windows Terminal compatibility.",
      },
    ],
    culturalEvent: {
      headline: "Pitched as 'The Last Version of Windows' Before Ending in 2025",
      year: "2025",
      story:
        "Before launch in 2015, a Microsoft evangelist famously called Windows 10 'the last version of Windows', framing WaaS as perpetual updates forever. Six years later Microsoft introduced Windows 11 anyway, and Windows 10 reached official end of support on October 14, 2025 with paid ESU patches extending to October 2027.",
    },
  },
  {
    id: "win-11",
    versionNumber: "11",
    publicName: "Windows 11",
    shortName: "Windows 11",
    internalCodename: "Sun Valley",
    specValue: "NT 10.0 (22000–26300)",
    releaseDate: "2021-10-05",
    releaseDateDisplay: "05 Oct 2021",
    endOfSupport: "Active (26H2: Oct 10, 2028)",
    era: "waas-ai",
    lineageTrack: { id: "nt-unified", label: "Unified NT" },
    supportStatus: {
      state: "active",
      label: "Active Release (26H2)",
      detail:
        "Windows 11 26H2 (Build 26300, released September 29, 2026) began gradual rollout in November 2026 with Home/Pro support through October 10, 2028.",
    },
    subVersions: [
      {
        version: "21H2 – 23H2 (Core)",
        span: "2021 – 2023",
        detail:
          "Builds 22000–22631: Centered Start Menu and Taskbar, Mica rounded Fluent Design, Snap Layouts, tabbed File Explorer, DirectStorage, and TPM 2.0 mandate.",
      },
      {
        version: "24H2 – 26H2 (AI & ARM)",
        span: "2024 – 2026",
        detail:
          "Builds 26100–26300: Deep Copilot+ PC NPU features, Prism x86-to-ARM64 emulation, Wi-Fi 7, Sudo for Windows, and 26H2 (Build 26300, Sep 29, 2026).",
      },
    ],
    flagshipDevice: "Copilot+ PCs / Surface & Modern x64/ARM64",
    summary:
      "Windows 11 modernized the desktop with centered Taskbar geometry, rounded Mica Fluent Design surfaces, Snap Layouts, and tabbed File Explorer alongside strict TPM 2.0 security hardware baselines. Across six annual updates culminating in 26H2 (Build 26300 in 2026), it ushered in Copilot+ NPUs and high-speed Prism ARM64 emulation.",
    headlineFeatures: [
      {
        title: "Centered Taskbar, Mica Material & Snap Layouts",
        detail:
          "Replaced sharp tiles with centered icons, soft rounded corners, tabbed File Explorer, and multi-zone window Snap Layouts.",
      },
      {
        title: "Strict TPM 2.0 & Hardware Security Baseline",
        detail:
          "Mandated TPM 2.0, UEFI Secure Boot, and modern CPU virtualization isolation to raise hardware-rooted defense across PCs.",
      },
      {
        title: "Copilot+ PC NPUs & Prism ARM64 Emulation",
        detail:
          "From 24H2 through 26H2 (Build 26300), unlocked dedicated NPU AI workloads alongside fast Prism x86-to-ARM64 translation on Snapdragon laptops.",
      },
      {
        title: "DirectStorage, Wi-Fi 7 & Sudo for Windows",
        detail:
          "Streamed NVMe game assets directly to GPUs, added multi-gigabit Wi-Fi 7 networking, and introduced native Sudo privilege elevation.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Centered Start and Taskbar, applied Mica and Acrylic WinUI 3 surfaces, added Snap Groups, and unified modern dark-mode dialogs.",
      },
      {
        category: "SYSTEM",
        entry:
          "Advanced through six annual releases from 21H2 (Build 22000) to 26H2 (Build 26300, Sep 29, 2026), adding Prism ARM64 and ReFS Dev Drives.",
      },
      {
        category: "SECURITY",
        entry:
          "Required TPM 2.0 and Secure Boot, enabled HVCI memory integrity by default, and integrated Passkeys and Administrator Protection.",
      },
      {
        category: "HARDWARE",
        entry:
          "Integrated 40+ TOPS NPU Copilot+ scheduling, DirectStorage GPU decompression, USB4, and Wi-Fi 7 standard support.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Introduced Windows App SDK (WinUI 3), Sudo for Windows, Dev Home / Dev Drive tuning, and Windows AI Foundry NPU APIs.",
      },
    ],
    culturalEvent: {
      headline: "TPM 2.0 Requirements Spark the Biggest PC Upgrade Debate in Years",
      year: "2021",
      story:
        "When Windows 11 required TPM 2.0 and 8th-gen Intel or Ryzen 2000+ CPUs, hundreds of millions of fast, working Windows 10 machines were locked out of official upgrades. As Windows 10 ended free support in 2025 and Windows 11 26H2 rolled out in late 2026, hardware lifecycles and e-waste became central industry debates.",
    },
  },
];
