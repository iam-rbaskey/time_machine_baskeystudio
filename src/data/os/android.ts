import type { AndroidEra, OSEraDefinition, OSVersion } from "@/src/types/os";

export const ANDROID_ERAS: readonly OSEraDefinition[] = [
  {
    id: "genesis",
    code: "ERA 01",
    label: "Genesis",
    span: "2008 — 2010",
    description:
      "Initial open handset architecture, Dalvik VM execution, capacitive keyboards, and rapid iteration from 1.0 to 2.3.",
  },
  {
    id: "holo",
    code: "ERA 02",
    label: "Holo",
    span: "2011 — 2013",
    description:
      "Tablet expansion, unified Holo interface typography, Project Butter frame pacing, and memory footprint consolidation.",
  },
  {
    id: "material",
    code: "ERA 03",
    label: "Material",
    span: "2014 — 2018",
    description:
      "ART ahead-of-time compilation, tactile Material surfaces, runtime permissions, and Project Treble HAL separation.",
  },
  {
    id: "modern",
    code: "ERA 04",
    label: "Modern",
    span: "2019 — 2026",
    description:
      "Gesture navigation, Project Mainline modularity, dynamic Material You theming, adaptive large-screen layouts, and on-device intelligence.",
  },
] as const;

export const ANDROID_VERSIONS: readonly OSVersion<AndroidEra>[] = [
  {
    id: "android-1-0",
    versionNumber: "1.0",
    publicName: "Android 1.0",
    internalCodename: null,
    apiLevel: "API 1",
    releaseDate: "2008-09-23",
    releaseDateDisplay: "23 Sep 2008",
    era: "genesis",
    flagshipDevice: "HTC Dream (T-Mobile G1)",
    summary:
      "The inaugural commercial release of the Open Handset Alliance stack established Android's pull-down notification shade, intent-based application routing, and home screen widget canvas. Built atop Linux 2.6 and the Dalvik virtual machine, it prioritized deep integration with web-synced cloud accounts over desktop tethering.",
    headlineFeatures: [
      {
        title: "Pull-Down Notification Shade",
        detail:
          "Introduced a persistent status bar that expanded vertically to surface incoming messages, downloads, and system alerts without interrupting the active foreground app.",
      },
      {
        title: "Android Market & Over-the-Air Sync",
        detail:
          "Shipped with an on-device application storefront alongside background synchronization for Gmail, Google Contacts, Calendar, and Google Talk.",
      },
      {
        title: "Intent-Driven Component Model",
        detail:
          "Enabled applications to declare capabilities via Intents, letting users dispatch links, images, and dial actions across third-party handlers.",
      },
      {
        title: "HTML Browser & Street View Maps",
        detail:
          "Bundled a WebKit-based full-page HTML browser supporting zoom controls alongside Google Maps with compass-linked Street View.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Established Linux 2.6 kernel foundation with Binder IPC, Ashmem shared memory, and the Dalvik register-based bytecode VM.",
      },
      {
        category: "UI",
        entry:
          "Implemented multi-pane sliding home screen with draggable analog clock, search widget, and launcher tray.",
      },
      {
        category: "SECURITY",
        entry:
          "Enforced Unix UID sandboxing per installed APK package with install-time manifest permission approval.",
      },
      {
        category: "HARDWARE",
        entry:
          "Delivered native support for Wi-Fi, Bluetooth 2.0, GPS, accelerometer orientation, and physical QWERTY slider keyboards.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Published Android SDK 1.0 (API Level 1) featuring XML view hierarchies, ContentProviders, and SQLite persistence.",
      },
    ],
    culturalEvent: {
      headline: "T-Mobile G1 Unveiled in New York City",
      year: "2008",
      story:
        "On September 23, 2008, Google and T-Mobile introduced the HTC Dream as the T-Mobile G1 in New York, marking the first public alternative to iPhone OS and BlackBerry from an open-source coalition. Early hardware lacked an on-screen virtual keyboard and a standard 3.5mm headphone jack, relying on a chin-mounted trackball and slide-out QWERTY deck.",
    },
  },
  {
    id: "android-1-1",
    versionNumber: "1.1",
    publicName: "Android 1.1",
    internalCodename: "Petit Four",
    apiLevel: "API 2",
    releaseDate: "2009-02-09",
    releaseDateDisplay: "09 Feb 2009",
    era: "genesis",
    flagshipDevice: "HTC Dream (T-Mobile G1)",
    summary:
      "Distributed exclusively as an over-the-air maintenance update for the HTC Dream, Android 1.1 refined telephony ergonomics and introduced paid application support in Android Market. Internally tracked as Petit Four, it marked the first appearance of a confectionary engineering codename.",
    headlineFeatures: [
      {
        title: "Paid Applications in Android Market",
        detail:
          "Enabled US and UK developers to monetize Android Market listings through Google Checkout, establishing the platform's commercial app economy.",
      },
      {
        title: "Maps Details & Business Reviews",
        detail:
          "Added tappable place cards inside Google Maps displaying street addresses, phone numbers, and user-submitted reviews.",
      },
      {
        title: "In-Call Dialpad Visibility",
        detail:
          "Adjusted default screen timeout intervals during active voice calls and added direct controls to show or hide the numeric dialpad.",
      },
      {
        title: "MMS Attachment Saving",
        detail:
          "Allowed users to extract and store photos and media payloads directly from incoming multimedia messages onto the microSD card.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Introduced marquee scrolling for long launcher labels and refined in-call screen timeout behavior.",
      },
      {
        category: "SYSTEM",
        entry:
          "Delivered over-the-air firmware patching pipeline stability fixes for the initial T-Mobile G1 fleet.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Bumped platform contract to API Level 2 with updated Maps external library hooks and minor framework errata.",
      },
      {
        category: "HARDWARE",
        entry:
          "Improved radio interface layer reliability for 3G-to-EDGE cellular handoffs on Qualcomm MSM7201A chipsets.",
      },
    ],
    culturalEvent: {
      headline: "The First Confectionary Codename Emerges",
      year: "2009",
      story:
        "During Android 1.1 development, engineering leads informally labeled the release Petit Four, seeding Google's alphabetical dessert naming lineage before public branding began with Cupcake. That same month at Mobile World Congress in Barcelona, HTC announced the Dream's successor, signaling OEM momentum behind Android.",
    },
  },
  {
    id: "android-1-5",
    versionNumber: "1.5",
    publicName: "Android Cupcake",
    internalCodename: "Cupcake",
    apiLevel: "API 3",
    releaseDate: "2009-04-27",
    releaseDateDisplay: "27 Apr 2009",
    era: "genesis",
    flagshipDevice: "HTC Magic",
    summary:
      "Android 1.5 liberated the platform from physical slide-out keyboards by introducing an extensible soft-keyboard framework and automatic screen rotation. It also added video capture, third-party home screen widgets, and direct uploads to YouTube and Picasa.",
    headlineFeatures: [
      {
        title: "On-Screen Soft Keyboard Framework",
        detail:
          "Added an Input Method Framework supporting third-party virtual keyboards with predictive text dictionary suggestions and haptic feedback.",
      },
      {
        title: "AppWidget Home Screen Framework",
        detail:
          "Opened the home screen widget host API to external developers, allowing live weather, music, and feed panels directly on the desktop.",
      },
      {
        title: "MPEG-4 Video Recording & Playback",
        detail:
          "Expanded the camera stack beyond still frames to capture MPEG-4 and 3GP video alongside direct YouTube upload integration.",
      },
      {
        title: "Stereo Bluetooth A2DP & AVRCP",
        detail:
          "Enabled wireless stereo audio streaming and remote playback controls alongside auto-pairing support.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Added animated window transitions, accelerometer-driven screen rotation, and copy-paste support inside the WebKit browser.",
      },
      {
        category: "SYSTEM",
        entry:
          "Reworked AsyncTask concurrency primitives and upgraded Linux kernel base to 2.6.27.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added A2DP/AVRCP Bluetooth audio profiles and eliminated hardware dependency on physical QWERTY keyboards.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Introduced API Level 3 featuring android.inputmethodservice, AppWidgetProvider, and SpeechRecognizer intents.",
      },
    ],
    culturalEvent: {
      headline: "Cupcake Unlocks All-Touchscreen Android Form Factors",
      year: "2009",
      story:
        "Cupcake's virtual keyboard enabled the HTC Magic and Samsung Galaxy i7500 to ship without physical keys, proving Android could scale across sleek slab hardware. It was also the first release marketed publicly under its dessert title, turning internal engineering tradition into consumer identity.",
    },
  },
  {
    id: "android-1-6",
    versionNumber: "1.6",
    publicName: "Android Donut",
    internalCodename: "Donut",
    apiLevel: "API 4",
    releaseDate: "2009-09-15",
    releaseDateDisplay: "15 Sep 2009",
    era: "genesis",
    flagshipDevice: "HTC Tattoo",
    summary:
      "Android 1.6 architected density-independent UI scaling and CDMA radio support, preparing the OS to leave single-carrier GSM niches for global mass-market fragmentation. It also introduced Quick Search Box across local contacts, apps, and web results.",
    headlineFeatures: [
      {
        title: "Multi-Resolution & DPI Scaling",
        detail:
          "Introduced ldpi, mdpi, and hdpi resource qualifiers plus density-independent pixels (dp), enabling layouts to adapt from QVGA to WVGA panels.",
      },
      {
        title: "Quick Search Box",
        detail:
          "Unified local search across contacts, bookmarks, browser history, and installed apps with live Google web autocomplete.",
      },
      {
        title: "Text-to-Speech Synthesis Engine",
        detail:
          "Added a built-in multilingual speech synthesis framework permitting accessibility tools and navigation apps to speak aloud.",
      },
      {
        title: "CDMA & EVDO Network Support",
        detail:
          "Integrated CDMA2000 radio telephony stacks, unlocking Verizon Wireless, Sprint, and major Asian carrier deployments.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Redesigned Android Market with categorized top free/paid charts and application screenshots.",
      },
      {
        category: "SYSTEM",
        entry:
          "Added native battery usage diagnostics broken down by hardware subsystem and application.",
      },
      {
        category: "HARDWARE",
        entry:
          "Implemented WVGA/QVGA framebuffer scaling, CDMA telephony RIL support, and faster camera-to-gallery switching.",
      },
      {
        category: "SECURITY",
        entry:
          "Introduced built-in VPN client support supporting L2TP, IPsec, and PPTP enterprise tunnels.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Added API Level 4 with GestureOverlayView, multilingual TTS APIs, and explicit screen-size manifest declarations.",
      },
    ],
    culturalEvent: {
      headline: "The Density Independence Bet Enables Global Hardware Diversity",
      year: "2009",
      story:
        "Prior to Donut, Android assumed a uniform 320x480 HVGA display, locking OEMs into near-identical screens. By baking screen density abstraction directly into the framework in September 2009, Google enabled budget QVGA phones like the HTC Tattoo and high-resolution flagships like the Sony Ericsson Xperia X10 to run the same binaries.",
    },
  },
  {
    id: "android-2-0",
    versionNumber: "2.0–2.1",
    publicName: "Android Eclair",
    internalCodename: "Eclair",
    apiLevel: "API 5–7",
    releaseDate: "2009-10-26",
    releaseDateDisplay: "26 Oct 2009",
    era: "genesis",
    flagshipDevice: "Motorola Droid",
    summary:
      "Launching alongside Verizon's landmark Motorola Droid, Android Eclair introduced free turn-by-turn Google Maps Navigation, HTML5 support, and multi-account Exchange sync. Version 2.1 followed shortly with animated Live Wallpapers and voice-to-text input across text fields.",
    headlineFeatures: [
      {
        title: "Google Maps Turn-by-Turn Navigation",
        detail:
          "Disrupted dedicated GPS hardware vendors overnight by bundling free voice-guided, internet-connected driving directions with live traffic layers.",
      },
      {
        title: "Multi-Account Sync & Exchange",
        detail:
          "Allowed multiple Google and Microsoft Exchange ActiveSync accounts simultaneously inside a unified email inbox and contact card.",
      },
      {
        title: "Live Wallpapers & Pinch-to-Zoom",
        detail:
          "Added OpenGL ES accelerated interactive home screen wallpapers in 2.1 alongside multi-touch pinch zooming in the browser and gallery.",
      },
      {
        title: "Expanded Camera Controls",
        detail:
          "Introduced built-in flash support, digital zoom, scene modes, white balance tuning, and macro focus configuration.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Overhauled home screen workspace with 5 panels, Quick Contact badges, and hardware-accelerated Live Wallpapers in 2.1.",
      },
      {
        category: "SYSTEM",
        entry:
          "Upgraded WebKit engine with HTML5 video, geolocation APIs, and improved browser address bar integration.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added Bluetooth 2.1 OPP/PBAP file exchange profiles and multi-touch pointer event dispatching.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Spanning API Levels 5–7, added AccountManager, SyncAdapter, WallpaperService, and MotionEvent multi-pointer APIs.",
      },
    ],
    culturalEvent: {
      headline: "Verizon's 'iDon't' Campaign and the Death of Standalone GPS",
      year: "2009",
      story:
        "Verizon Wireless backed the Motorola Droid in November 2009 with an aggressive anti-iPhone campaign centered on multitasking, removable batteries, and physical keyboards. Within hours of Eclair's Maps Navigation reveal, shares of TomTom and Garmin plunged by double digits as free smartphone navigation became standard.",
    },
  },
  {
    id: "android-2-2",
    versionNumber: "2.2",
    publicName: "Android Froyo",
    internalCodename: "Froyo",
    apiLevel: "API 8",
    releaseDate: "2010-05-20",
    releaseDateDisplay: "20 May 2010",
    era: "genesis",
    flagshipDevice: "Google Nexus One",
    summary:
      "Unveiled at Google I/O 2010, Froyo transformed runtime execution speed via a Dalvik Just-In-Time compiler and brought the Chrome V8 JavaScript engine to the mobile browser. It also added native portable Wi-Fi hotspot tethering and Cloud-to-Device Messaging push services.",
    headlineFeatures: [
      {
        title: "Dalvik JIT Compiler",
        detail:
          "Added Just-In-Time bytecode compilation to Dalvik, yielding two-to-five-fold CPU performance gains on compute-heavy workloads.",
      },
      {
        title: "Portable Wi-Fi Hotspot & USB Tethering",
        detail:
          "Built native 802.11 access point sharing and USB tethering directly into system settings without third-party root workarounds.",
      },
      {
        title: "V8 JavaScript Engine & Flash 10.1",
        detail:
          "Replaced the legacy WebKit JS interpreter with Chrome's V8 engine and supported Adobe Flash Player 10.1 inside the browser.",
      },
      {
        title: "SD Card App Installation & Auto-Update",
        detail:
          "Permitted moving applications onto removable external storage and enabled batch automatic updates in Android Market.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Integrated Dalvik JIT compilation, Chrome V8 engine, and Cloud-to-Device Messaging (C2DM) push infrastructure.",
      },
      {
        category: "SECURITY",
        entry:
          "Added DevicePolicyManager APIs for numeric/alphanumeric lockscreen policies and enterprise remote wipe.",
      },
      {
        category: "UI",
        entry:
          "Introduced dedicated dock shortcuts for Phone, Browser, and App Launcher plus automatic SD media indexing.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Released API Level 8 featuring OpenGL ES 2.0 Java bindings, AudioFocus management, and BackupManager cloud sync.",
      },
    ],
    culturalEvent: {
      headline: "Android Surpasses iOS in US Market Share at Google I/O 2010",
      year: "2010",
      story:
        "During the May 2010 Google I/O keynote in San Francisco, Vic Gundotra demonstrated Froyo's SunSpider JavaScript benchmarks outpacing the iPad while touting full Flash support as a philosophical contrast to Apple's walled garden. That quarter, NPD reported Android overtaking iPhone OS in quarterly US smartphone unit sales for the first time.",
    },
  },
  {
    id: "android-2-3",
    versionNumber: "2.3",
    publicName: "Android Gingerbread",
    internalCodename: "Gingerbread",
    apiLevel: "API 9–10",
    releaseDate: "2010-12-06",
    releaseDateDisplay: "06 Dec 2010",
    era: "genesis",
    flagshipDevice: "Google Nexus S",
    summary:
      "Gingerbread refined Android's visual contrast with a dark slate status bar, introduced Near Field Communication (NFC), and opened native C/C++ game loop access through the NativeActivity API. It became the longest-lived workhorse of the early smartphone era across millions of budget handsets.",
    headlineFeatures: [
      {
        title: "Near Field Communication (NFC)",
        detail:
          "Added system-level NFC stack and NDEF tag reading alongside peer-to-peer tap capability on the Samsung-built Nexus S.",
      },
      {
        title: "Native Game & Multimedia Engine",
        detail:
          "Introduced NativeActivity, OpenSL ES audio, and Khronos EGL bindings so game studios could bypass Java allocations entirely.",
      },
      {
        title: "Multi-Camera & SIP VoIP Support",
        detail:
          "Standardized front-facing selfie camera APIs and integrated native Session Initiation Protocol internet calling into the dialer.",
      },
      {
        title: "Concurrent Garbage Collector",
        detail:
          "Replaced stop-the-world Dalvik garbage collection pauses with concurrent mark-and-sweep passes to curb frame hitches.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Restyled system bars in matte black and lime-green accents, improved one-touch word selection handles, and redesigned keyboard key spacing.",
      },
      {
        category: "SYSTEM",
        entry:
          "Upgraded to Linux kernel 2.6.35 with ext4 filesystem adoption replacing YAFFS2 on internal flash storage.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added native support for gyroscopes, barometers, front cameras, and NFC controller hardware.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Introduced API Levels 9–10 including StrictMode thread diagnostics, DownloadManager, and NDK NativeActivity.",
      },
    ],
    culturalEvent: {
      headline: "Gingerbread Powers Android's Global Market Breakout",
      year: "2010",
      story:
        "Shipping in December 2010 on the curved-glass Nexus S, Gingerbread arrived just as Samsung's Galaxy S line and global ODM handsets turned Android into the world's highest-volume mobile OS. Because low-cost emerging-market hardware stayed on 2.3 for years, Gingerbread remained an active developer compatibility baseline into the mid-2010s.",
    },
  },
  {
    id: "android-3-0",
    versionNumber: "3.0–3.2",
    publicName: "Android Honeycomb",
    internalCodename: "Honeycomb",
    apiLevel: "API 11–13",
    releaseDate: "2011-02-22",
    releaseDateDisplay: "22 Feb 2011",
    era: "holo",
    flagshipDevice: "Motorola Xoom",
    summary:
      "Built exclusively for large-screen tablets, Honeycomb abandoned legacy hardware navigation buttons and introduced the cyan-accented Holo design grammar. It fundamentally restructured Android application architecture around modular Fragments, the ActionBar, and hardware-accelerated 2D graphics.",
    headlineFeatures: [
      {
        title: "Holo Interface & Software Navigation Bar",
        detail:
          "Replaced physical Back/Menu/Home buttons with an integrated bottom System Bar containing Back, Home, and visual Recent Apps thumbnails.",
      },
      {
        title: "Fragments & ActionBar Architecture",
        detail:
          "Introduced composable UI Fragment panes and top ActionBar menus so apps could split master-detail columns cleanly on wide screens.",
      },
      {
        title: "Hardware-Accelerated 2D Canvas",
        detail:
          "Moved View hierarchy drawing operations onto OpenGL GPU pipelines alongside the new RenderScript compute engine.",
      },
      {
        title: "Full-Device Storage Encryption",
        detail:
          "Added built-in block-level filesystem encryption protecting user data at rest with device passcodes.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Introduced holographic blue palette, visual multi-tasking switcher, and Property Animation system (ObjectAnimator/ValueAnimator).",
      },
      {
        category: "SYSTEM",
        entry:
          "Added multi-core SMP scheduler support for dual-core ARM Cortex-A9 SoCs and Media Transfer Protocol (MTP) replacing USB mass storage.",
      },
      {
        category: "SECURITY",
        entry:
          "Shipped full-disk dm-crypt encryption options in Security settings.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added USB Host mode APIs supporting external keyboards, mice, gamepads, and digital cameras in version 3.1.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Spanning API Levels 11–13, delivered FragmentManager, LoaderManager, ClipboardManager, and Compatibility Screen Zoom modes.",
      },
    ],
    culturalEvent: {
      headline: "Google Temporarily Closes Source Code During Tablet Rush",
      year: "2011",
      story:
        "To ship the Motorola Xoom against Apple's iPad in February 2011, Google built Honeycomb rapidly by tailoring code strictly for tablet resolutions and temporarily withheld AOSP source drops. That unusual pause sparked fierce debate across the open-source community until Honeycomb's architecture was folded back into open Ice Cream Sandwich.",
    },
  },
  {
    id: "android-4-0",
    versionNumber: "4.0",
    publicName: "Android Ice Cream Sandwich",
    internalCodename: "Ice Cream Sandwich",
    apiLevel: "API 14–15",
    releaseDate: "2011-10-18",
    releaseDateDisplay: "18 Oct 2011",
    era: "holo",
    flagshipDevice: "Samsung Galaxy Nexus",
    summary:
      "Ice Cream Sandwich reconciled the smartphone and tablet forks into one unified codebase governed by the Roboto typeface and crisp Holo geometry. Under Matias Duarte's design direction, it stripped away skeuomorphic clutter in favor of direct gesture manipulation and coherent typographic hierarchy.",
    headlineFeatures: [
      {
        title: "Roboto Typeface & Unified Holo System",
        detail:
          "Introduced Google's custom sans-serif Roboto family alongside standardized Holo Dark and Holo Light themes across every screen size.",
      },
      {
        title: "Swipe-to-Dismiss Notifications & Recents",
        detail:
          "Popularized intuitive horizontal swipe gestures to clear individual notifications and close background tasks from visual previews.",
      },
      {
        title: "Android Beam & Face Unlock",
        detail:
          "Used NFC to push web URLs, contacts, and YouTube links between phones back-to-back while introducing front-camera Face Unlock.",
      },
      {
        title: "Built-In Cellular Data Profiler",
        detail:
          "Added visual per-app mobile data graphs with customizable warning thresholds and hard automatic cutoffs.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Deprecated hardware Menu keys in favor of overflow ActionBars, resizable home widgets, and native screenshot capture (Power + Volume Down).",
      },
      {
        category: "SYSTEM",
        entry:
          "Merged Honeycomb tablet code with Gingerbread phone branches onto Linux 3.0 kernel and enforced GPU-accelerated 2D rendering.",
      },
      {
        category: "SECURITY",
        entry:
          "Added unified KeyChain credential storage API, ASLR memory randomization hardening, and VPN VpnService framework.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added Wi-Fi Direct peer-to-peer networking and zero-shutter-lag camera capture hooks.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Established API Levels 14–15 with GridLayout, TextureView video composition, and mandatory Holo theme compliance.",
      },
    ],
    culturalEvent: {
      headline: "Matias Duarte Resets Android's Visual Identity in Hong Kong",
      year: "2011",
      story:
        "Revealed alongside the 720p curved-screen Galaxy Nexus in Hong Kong on October 18, 2011, Ice Cream Sandwich marked former webOS designer Matias Duarte's decisive aesthetic stamp on Android. By replacing mismatched OEM chrome with crisp blue hairlines, Roboto typography, and software nav keys, ICS proved Android could command cohesive industrial design.",
    },
  },
  {
    id: "android-4-1",
    versionNumber: "4.1–4.3",
    publicName: "Android Jelly Bean",
    internalCodename: "Jelly Bean",
    apiLevel: "API 16–18",
    releaseDate: "2012-07-09",
    releaseDateDisplay: "09 Jul 2012",
    era: "holo",
    flagshipDevice: "Google Nexus 7 (2012)",
    summary:
      "Jelly Bean targeted Android's longstanding touch latency deficit through Project Butter, locking rendering pipelines to 60 frames per second via VSYNC timing and triple buffering. Across 4.2 and 4.3, it added predictive Google Now cards, multi-user tablet profiles, OpenGL ES 3.0, and Bluetooth Low Energy.",
    headlineFeatures: [
      {
        title: "Project Butter (VSYNC & Triple Buffering)",
        detail:
          "Synchronized touch sampling, CPU wake-ups, and GPU composition to 16ms VSYNC intervals, dramatically smoothing scroll physics.",
      },
      {
        title: "Google Now & Expandable Notifications",
        detail:
          "Introduced context-aware card feeds surfacing transit times and flights alongside expandable rich notifications with inline action buttons.",
      },
      {
        title: "Multi-User Profiles & Quick Settings",
        detail:
          "Version 4.2 added isolated user spaces on shared tablets, Miracast wireless display streaming, and a two-finger Quick Settings shade.",
      },
      {
        title: "Bluetooth Low Energy & OpenGL ES 3.0",
        detail:
          "Version 4.3 introduced BLE peripheral connectivity for early fitness wearables alongside TRIM storage maintenance and OpenGL ES 3.0.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Added bi-directional RTL layout mirroring, lock screen widgets (4.2), and gesture-typing AOSP keyboard.",
      },
      {
        category: "SYSTEM",
        entry:
          "Implemented Choreographer frame pacing, fstrim background flash maintenance (4.3), and early SELinux permissive auditing.",
      },
      {
        category: "SECURITY",
        entry:
          "Introduced Google Play Verify Apps malware scanning, premium SMS confirmation dialogs, and SELinux enforcing groundwork.",
      },
      {
        category: "HARDWARE",
        entry:
          "Delivered OpenGL ES 3.0 graphics APIs, Bluetooth Smart (BLE) GATT stack, and hardware-accelerated VP8 encoding.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Spanning API Levels 16–18, introduced MediaCodec low-level pipelines, NotificationListenerService, and Android Studio preview alignment.",
      },
    ],
    culturalEvent: {
      headline: "The $199 Nexus 7 Proves Budget Android Hardware Can Feel Fluid",
      year: "2012",
      story:
        "Google debuted Jelly Bean alongside the Asus-built Nexus 7 at Google I/O 2012, pairing Project Butter's buttery 60fps UI with an aggressive $199 price tag. For the first time, reviewers widely noted that Android scrolling and touch tracking matched iOS smoothness without high-margin flagship silicon.",
    },
  },
  {
    id: "android-4-4",
    versionNumber: "4.4",
    publicName: "Android KitKat",
    internalCodename: "Key Lime Pie",
    apiLevel: "API 19–20",
    releaseDate: "2013-10-31",
    releaseDateDisplay: "31 Oct 2013",
    era: "holo",
    flagshipDevice: "Google Nexus 5",
    summary:
      "Engineered under Project Svelte, Android KitKat trimmed system memory overhead so the modern OS could run cleanly on 512MB RAM devices across emerging markets. It also introduced translucent system bars, an experimental ART runtime preview, and Android Wear's API 20 extension.",
    headlineFeatures: [
      {
        title: "Project Svelte 512MB Memory Footprint",
        detail:
          "Slimmed core system services, introduced zRAM swap tuning, and exposed ActivityManager.isLowRamDevice() so apps scaled smoothly on entry hardware.",
      },
      {
        title: "Translucent Bars & Immersive Mode",
        detail:
          "Allowed reading, gaming, and video applications to hide navigation and status bars completely behind edge-to-edge content.",
      },
      {
        title: "Chromium WebView & Storage Access Framework",
        detail:
          "Replaced the aging Android Browser engine with Blink/Chromium WebView and unified local and cloud file pickers via SAF.",
      },
      {
        title: "Host Card Emulation & Experimental ART",
        detail:
          "Enabled NFC tap-to-pay without carrier Secure Elements via HCE and bundled an opt-in ahead-of-time ART runtime toggle.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Shifted system icons from Holo Cyan to neutral white over translucent gradient-free bars and enabled Google Now launcher integration.",
      },
      {
        category: "SYSTEM",
        entry:
          "Shipped dual Dalvik/ART runtime option, low-power hardware audio tunneling, and consolidated procstats memory diagnostics.",
      },
      {
        category: "SECURITY",
        entry:
          "Moved SELinux from permissive to enforcing mode across core system daemons and tightened SMS provider exclusivity.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added sensor batching for always-on step counters, step detectors, and built-in IR blaster APIs.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Introduced API 19 (and API 20 for Android Wear 4.4W), adding Printing framework, TransitionsManager, and HCE payment APIs.",
      },
    ],
    culturalEvent: {
      headline: "Key Lime Pie Becomes Nestlé's KitKat in Surprise Brand Swap",
      year: "2013",
      story:
        "After building Android 4.4 internally as Key Lime Pie, Google concluded few users outside North America knew the dessert and brokered a zero-cash cross-promotion with Nestlé in September 2013. Millions of KitKat bars carried Android packaging globally while the $349 Nexus 5 became a developer cult classic.",
    },
  },
  {
    id: "android-5-0",
    versionNumber: "5.0–5.1",
    publicName: "Android Lollipop",
    internalCodename: "Lemon Meringue Pie",
    apiLevel: "API 21–22",
    releaseDate: "2014-11-04",
    releaseDateDisplay: "04 Nov 2014",
    era: "material",
    flagshipDevice: "Google Nexus 6 / Nexus 9",
    summary:
      "Lollipop ushered in Material Design's tactile paper-and-elevation language while permanently retiring Dalvik in favor of the ahead-of-time ART compiler. It also added 64-bit ARMv8 support, lock screen notifications, and Project Volta power profiling.",
    headlineFeatures: [
      {
        title: "Material Design Visual System",
        detail:
          "Unified phone, tablet, TV, and watch UI around Z-axis elevation shadows, bold typography, ripple touch feedback, and coherent shared-element transitions.",
      },
      {
        title: "ART Runtime & 64-Bit Architecture",
        detail:
          "Compiled APK bytecode to native machine binaries at installation time and introduced full 64-bit ARMv8, x86_64, and MIPS64 execution.",
      },
      {
        title: "Project Volta Battery Diagnostics",
        detail:
          "Introduced Battery Historian telemetry and the JobScheduler API to coalesce background network tasks into fewer radio wakeups.",
      },
      {
        title: "Lock Screen Notifications & Camera2",
        detail:
          "Brought interactive notification cards to the lock screen alongside manual shutter, ISO, and DNG RAW output in the Camera2 API.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Replaced Holo buttons with geometric Triangle/Circle/Square nav icons, card-stack Overview recents, and RecyclerView.",
      },
      {
        category: "SYSTEM",
        entry:
          "Removed Dalvik VM completely in favor of ART AOT compilation, WebView updates via Play Store, and multi-SIM support in 5.1.",
      },
      {
        category: "SECURITY",
        entry:
          "Enabled full-disk encryption by default on supported hardware, enforced SELinux strictly, and added Smart Lock & Factory Reset Protection (5.1).",
      },
      {
        category: "HARDWARE",
        entry:
          "Added USB Audio DAC support, OpenGL ES 3.1 + Android Extension Pack, and manual Camera2 RAW capture pipelines.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Released API Levels 21–22 with JobScheduler, VectorDrawable, Material Theme attributes, and multi-networking binding APIs.",
      },
    ],
    culturalEvent: {
      headline: "Material Design Rewrites Cross-Platform Software Aesthetics",
      year: "2014",
      story:
        "Previewed at Google I/O 2014 as the 'L Preview', Lollipop was the most ambitious design overhaul in Google's history, spanning Android, Chrome OS, and web properties under one physical metaphor. Though early 5.0 builds suffered memory leaks rectified in 5.1, Material Design set the visual standard for mobile apps throughout the late 2010s.",
    },
  },
  {
    id: "android-6-0",
    versionNumber: "6.0",
    publicName: "Android Marshmallow",
    internalCodename: "Macadamia Nut Cookie",
    apiLevel: "API 23",
    releaseDate: "2015-10-05",
    releaseDateDisplay: "05 Oct 2015",
    era: "material",
    flagshipDevice: "Google Nexus 6P / Nexus 5X",
    summary:
      "Marshmallow shifted focus from surface chrome to structural trust, overhauling Android's all-or-nothing install permissions into granular runtime prompts. It also introduced Doze deep-sleep standby power saving, native fingerprint authentication APIs, and USB Type-C support.",
    headlineFeatures: [
      {
        title: "Granular Runtime Permissions",
        detail:
          "Required applications targeting API 23 to request sensitive access (camera, location, microphone, contacts) dynamically in context rather than upfront.",
      },
      {
        title: "Doze Mode & App Standby",
        detail:
          "Deferred background network syncs, wake locks, and alarm polling when stationary devices sat idle, doubling standby battery longevity.",
      },
      {
        title: "Standardized Fingerprint API",
        detail:
          "Built native biometric hardware authentication into AOSP for device unlock, Google Play purchases, and third-party banking apps.",
      },
      {
        title: "Now on Tap & App Links",
        detail:
          "Parsed active screen text contextually on long-pressing Home and verified domain-owned App Links to skip disambiguation popups.",
      },
    ],
    changelog: [
      {
        category: "SECURITY",
        entry:
          "Implemented runtime permission dialogs, verified boot integrity warnings, hardware-backed Keystore gates, and Apache HTTP client deprecation.",
      },
      {
        category: "SYSTEM",
        entry:
          "Added automatic Google Drive app data backup, Adoptable microSD storage formatting, and Doze idle maintenance windows.",
      },
      {
        category: "UI",
        entry:
          "Introduced vertical alphabetical app drawer scrolling, System UI Tuner toggles, and granular volume sliders.",
      },
      {
        category: "HARDWARE",
        entry:
          "Standardized USB Type-C Power Delivery role selection, Nexus Imprint sensors, and native MIDI instrument support.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Delivered API Level 23 with FingerprintManager, Direct Share targets, Chrome Custom Tabs, and runtime permission hooks.",
      },
    ],
    culturalEvent: {
      headline: "Stagefright Disclosure Accelerates Monthly Android Security Bulletins",
      year: "2015",
      story:
        "Months before Marshmallow shipped, researcher Joshua Drake disclosed the critical 'Stagefright' MMS media-parsing vulnerabilities, exposing how slowly carriers patched Android phones. In response, Google and OEM partners committed to monthly Android Security Bulletins starting alongside Marshmallow's autumn 2015 launch.",
    },
  },
  {
    id: "android-7-0",
    versionNumber: "7.0–7.1",
    publicName: "Android Nougat",
    internalCodename: "New York Cheesecake",
    apiLevel: "API 24–25",
    releaseDate: "2016-08-22",
    releaseDateDisplay: "22 Aug 2016",
    era: "material",
    flagshipDevice: "LG V20 / Google Pixel",
    summary:
      "Nougat brought native split-screen multi-window multitasking, A/B seamless background OS updates, and the low-overhead Vulkan 3D graphics API. Launching alongside Google's inaugural self-branded Pixel phone, version 7.1 added launcher app shortcuts and Google Assistant exclusivity.",
    headlineFeatures: [
      {
        title: "Native Split-Screen Multi-Window",
        detail:
          "Allowed two applications to share screen space side-by-side or stacked vertically with drag-and-drop text and image transfer.",
      },
      {
        title: "Seamless A/B Partition Updates",
        detail:
          "Introduced dual system partitions so OTA updates streamed and verified silently in the background, activating on a single quick reboot.",
      },
      {
        title: "Vulkan 1.0 Graphics & Hybrid JIT/AOT",
        detail:
          "Reduced GPU driver overhead via Vulkan 3D rendering while pairing fast JIT startup with idle-time ART profile-guided compilation.",
      },
      {
        title: "Direct Reply & Bundled Notifications",
        detail:
          "Grouped notifications by application thread and allowed instant inline message replies straight from the notification shade.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Added double-tap Recents app switching, Quick Settings inline tile bar, circular icon masks (7.1), and Night Light color filtering.",
      },
      {
        category: "SYSTEM",
        entry:
          "Replaced lengthy 'Optimizing apps' boot screens with background profile-guided compilation and implemented File-Based Encryption.",
      },
      {
        category: "SECURITY",
        entry:
          "Blocked file:// URI exposure across apps via StrictMode FileUriExposedException and restricted user-installed CA trust by default.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added Vulkan 1.0 support, Daydream low-persistence VR rendering mode, and multi-locale display-density tuning.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Spanning API Levels 24–25, added Java 8 language features via Jack/javac, TileService Quick Settings, and Launcher App Shortcuts.",
      },
    ],
    culturalEvent: {
      headline: "Google Retires Nexus and Launches the First Made-by-Google Pixel",
      year: "2016",
      story:
        "Although LG's V20 became the first retail phone out of the box with Nougat in September 2016, Google used Android 7.1 to launch the original Google Pixel one month later. Ending the developer-centric Nexus program, the Pixel introduced computational HDR+ photography and marked Google's entry into vertical hardware-software integration.",
    },
  },
  {
    id: "android-8-0",
    versionNumber: "8.0–8.1",
    publicName: "Android Oreo",
    internalCodename: "Oatmeal Cookie",
    apiLevel: "API 26–27",
    releaseDate: "2017-08-21",
    releaseDateDisplay: "21 Aug 2017",
    era: "material",
    flagshipDevice: "Google Pixel 2",
    summary:
      "Oreo tackled Android's deepest structural bottleneck through Project Treble, cleanly separating vendor hardware drivers from the core OS framework so OEMs could ship upgrades faster. It also introduced Picture-in-Picture windows, Notification Channels, and strict background execution limits.",
    headlineFeatures: [
      {
        title: "Project Treble Vendor Separation",
        detail:
          "Introduced a versioned HIDL Vendor Interface decoupling chipset BSP blobs from AOSP, eliminating lengthy SoC vendor rewrites per OS update.",
      },
      {
        title: "Background Execution & Location Limits",
        detail:
          "Throttled implicit broadcasts, background services, and GPS polling frequency to protect battery life from unrestrained background apps.",
      },
      {
        title: "Notification Channels & Picture-in-Picture",
        detail:
          "Gave users per-category mute toggles inside every app's alerts alongside resizable floating Picture-in-Picture video windows.",
      },
      {
        title: "Autofill Framework & Adaptive Icons",
        detail:
          "Standardized password manager autofill integration across apps and separated icon foregrounds from OEM-specific shape masks.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Implemented Project Treble binderized HAL architecture, faster cold-boot optimizations, and Android Go low-RAM configuration in 8.1.",
      },
      {
        category: "UI",
        entry:
          "Replaced blob emojis with structured glyphs, added notification dots/snoozing, and introduced adaptive wallpaper-tinted Quick Settings in 8.1.",
      },
      {
        category: "SECURITY",
        entry:
          "Replaced global 'Unknown Sources' toggle with per-app install permissions, Project Treble SELinux hardening, and Google Play Protect.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added Sony LDAC/aptX HD high-bitrate Bluetooth codecs, Wide-Color Gamut display profiles, and Neural Networks API (NNAPI) in 8.1.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Spanning API Levels 26–27, added Downloadable Fonts, Autosizing TextView, AutofillService, and WebView Safe Browsing.",
      },
    ],
    culturalEvent: {
      headline: "Google Unveils Oreo During the 2017 North American Solar Eclipse",
      year: "2017",
      story:
        "Timed precisely with the total solar eclipse crossing the United States on August 21, 2017, Google unveiled Android 8.0 Oreo in New York via a livestreamed eclipse stunt and a second corporate licensing deal with Nabisco. More enduringly, Project Treble laid the foundation for multi-year OS update commitments across the industry.",
    },
  },
  {
    id: "android-9",
    versionNumber: "9",
    publicName: "Android Pie",
    internalCodename: "Pistachio Ice Cream",
    apiLevel: "API 28",
    releaseDate: "2018-08-06",
    releaseDateDisplay: "06 Aug 2018",
    era: "material",
    flagshipDevice: "Google Pixel 3",
    summary:
      "Android 9 Pie adapted the OS to edge-to-edge notched displays and debuted Google's first pill-based swipe navigation alongside Digital Wellbeing timers. Under the hood, DeepMind-informed Adaptive Battery models throttled dormant apps while HTTPS became mandatory for network traffic.",
    headlineFeatures: [
      {
        title: "Display Cutout & Pill Gesture Navigation",
        detail:
          "Added formal DisplayCutout safe-area APIs for screen notches and introduced an optional two-button swipe-up navigation bar.",
      },
      {
        title: "Adaptive Battery & Adaptive Brightness",
        detail:
          "Applied on-device machine learning to predict app launch likelihood, restricting wakeups for rarely opened applications via App Standby Buckets.",
      },
      {
        title: "Digital Wellbeing & App Timers",
        detail:
          "Shipped usage dashboards, Wind Down grayscale scheduling, and daily per-app timeouts aimed at curbing habitual phone checking.",
      },
      {
        title: "Default TLS & Private DNS (DoT)",
        detail:
          "Blocked unencrypted HTTP cleartext traffic by default for apps targeting API 28 and added system-wide DNS-over-TLS settings.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Moved clock to the left of the status bar for centered notches, switched Recents to horizontal cards, and placed volume slider vertically beside hardware buttons.",
      },
      {
        category: "SYSTEM",
        entry:
          "Introduced App Standby Buckets, Unified BiometricPrompt dialog, and ART profile-guided cloud pre-compilation.",
      },
      {
        category: "SECURITY",
        entry:
          "Restricted idle background apps from reading microphone, camera, and sensor streams; enforced TLS by default; added StrongBox Keymaster.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added Multi-Camera API simultaneous streams, IEEE 802.11mc Wi-Fi Round-Trip-Time indoor positioning, and HEIF/HDR VP9 codecs.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Introduced API Level 28, restricted hidden non-SDK internal reflection APIs, and added TextClassifier & Magnifier widgets.",
      },
    ],
    culturalEvent: {
      headline: "The Notch Controversy and the Rise of Digital Wellbeing",
      year: "2018",
      story:
        "Following the Essential PH-1 and iPhone X, 2018 saw Android manufacturers flood the market with display cutouts, forcing Pie to formally standardize notch geometry in AOSP. Simultaneously, growing public scrutiny of smartphone addiction led Google to co-locate screen-time telemetry inside the OS itself.",
    },
  },
  {
    id: "android-10",
    versionNumber: "10",
    publicName: "Android 10",
    internalCodename: "Quince Tart",
    apiLevel: "API 29",
    releaseDate: "2019-09-03",
    releaseDateDisplay: "03 Sep 2019",
    era: "modern",
    flagshipDevice: "Google Pixel 4",
    summary:
      "Ending a decade of public dessert names, Android 10 pivoted to clean numeric branding while introducing system-wide Dark Theme, full edge-swipe gesture navigation, and Project Mainline. Mainline converted critical OS components into updatable APEX modules delivered straight via Google Play.",
    headlineFeatures: [
      {
        title: "Project Mainline (APEX Modular Updates)",
        detail:
          "Packaged media codecs, DNS resolver, Conscrypt TLS, and permission controllers as signed APEX modules updatable without carrier OTAs.",
      },
      {
        title: "Full Edge-to-Edge Gesture Navigation",
        detail:
          "Replaced navigation buttons with universal bottom-bar app switching and left/right edge swipes for Back across all OEMs.",
      },
      {
        title: "System-Wide Dark Theme & Live Caption",
        detail:
          "Added an OLED-friendly dark palette toggle alongside completely on-device real-time audio transcription without network calls.",
      },
      {
        title: "Scoped Storage & Background Location Gates",
        detail:
          "Isolated per-app external storage access and introduced 'Only while using the app' location permission granularity.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Standardized edge-swipe navigation bar, introduced Native Dark Theme API, and added foldable screen continuity hooks.",
      },
      {
        category: "SYSTEM",
        entry:
          "Shipped Project Mainline APEX modular architecture, Dynamic System Updates (DSU), and 5G connectivity awareness APIs.",
      },
      {
        category: "SECURITY",
        entry:
          "Restricted clipboard reads to active foreground apps, randomized MAC addresses by default, and gated background activity starts.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added native support for foldable hinge postures, AV1 video decoding, Opus audio, and WPA3 Wi-Fi Enhanced Open.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Released API Level 29 featuring Scoped Storage enforcement groundwork, Force Dark hints, and BiometricManager.",
      },
    ],
    culturalEvent: {
      headline: "Google Retires Public Dessert Names Amid Huawei Trade Split",
      year: "2019",
      story:
        "In August 2019, Google dropped public dessert names after discovering treats like 'Q' weren't universally recognizable globally, keeping Quince Tart strictly internal. Earlier that May, U.S. Entity List sanctions cut Huawei off from Google Mobile Services, fracturing the Android ecosystem into GMS and HMS branches.",
    },
  },
  {
    id: "android-11",
    versionNumber: "11",
    publicName: "Android 11",
    internalCodename: "Red Velvet Cake",
    apiLevel: "API 30",
    releaseDate: "2020-09-08",
    releaseDateDisplay: "08 Sep 2020",
    era: "modern",
    flagshipDevice: "Google Pixel 5",
    summary:
      "Shipped during the height of remote-work isolation, Android 11 reorganized messaging into a dedicated Conversations shade section alongside floating chat Bubbles and native screen recording. It also tightened privacy via one-time permissions and automatic permission revocation for dormant apps.",
    headlineFeatures: [
      {
        title: "Conversations Shade & Chat Bubbles",
        detail:
          "Elevated messaging threads into a dedicated top notification section and let any chat app float above active tasks as a Bubble.",
      },
      {
        title: "One-Time Permissions & Auto-Reset",
        detail:
          "Added 'Only this time' single-session grants for camera, mic, and location, plus automatic revocation if apps went unused for months.",
      },
      {
        title: "Power Menu Device Controls & Media Dock",
        detail:
          "Consolidated smart-home switches and contactless Wallet cards behind long-pressing Power while pinning active media players inside Quick Settings.",
      },
      {
        title: "Native Screen Recording & Wireless Debugging",
        detail:
          "Integrated built-in screen capture with internal system audio and enabled QR/pairing-code ADB debugging over local Wi-Fi.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Synchronized IME soft-keyboard animations frame-by-frame with gesture drags and added notification history logs.",
      },
      {
        category: "SYSTEM",
        entry:
          "Expanded Project Mainline to 21 updatable modules including Permissions and Scoped Storage MediaProvider; added GWP-ASan heap debugging.",
      },
      {
        category: "SECURITY",
        entry:
          "Enforced Scoped Storage strictly for API 30 apps, added package visibility filtering, and added one-time sensitive permission grants.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added 5G NR unmetered bandwidth APIs, hinge-angle sensor support, variable refresh rate hints, and Ethernet/USB tethering upgrades.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Delivered API Level 30 with WindowInsetsController, ApplicationExitInfo diagnostics, and Wireless ADB over mDNS.",
      },
    ],
    culturalEvent: {
      headline: "An Entirely Virtual Launch During the 2020 Pandemic",
      year: "2020",
      story:
        "With Google I/O 2020 canceled due to COVID-19, Android 11 rolled out through distributed livestreams and developer video briefs instead of an auditorium keynote. Its Conversation prioritization and built-in smart-home controls directly reflected a year when phones functioned as primary offices and household hubs.",
    },
  },
  {
    id: "android-12",
    versionNumber: "12 / 12L",
    publicName: "Android 12",
    internalCodename: "Snow Cone",
    apiLevel: "API 31–32",
    releaseDate: "2021-10-04",
    releaseDateDisplay: "04 Oct 2021",
    era: "modern",
    flagshipDevice: "Google Pixel 6",
    summary:
      "Android 12 unveiled Material You, dynamically extracting tonal palettes from user wallpaper via the Monet engine and reworking Quick Settings into bold tactile tiles. Months later, 12L (API 32) delivered a dual-pane system UI, persistent taskbar, and compatibility letterboxing for tablets and foldables.",
    headlineFeatures: [
      {
        title: "Material You & Monet Dynamic Color",
        detail:
          "Computed harmonized accent and surface color schemes directly from the active home screen wallpaper across system chrome and participating apps.",
      },
      {
        title: "Privacy Dashboard & Mic/Camera Indicators",
        detail:
          "Added live status-bar green indicator dots, hardware-level quick toggles to cut mic/camera access, and a 24-hour sensor audit timeline.",
      },
      {
        title: "Approximate Location & Clipboard Alerts",
        detail:
          "Allowed users to downgrade apps to coarse city-block coordinates and displayed toast warnings whenever an app read the system clipboard.",
      },
      {
        title: "12L Tablet & Foldable Taskbar",
        detail:
          "API 32 introduced a two-column notification shade, drag-to-split bottom taskbar, and improved letterboxing for non-resizable apps.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Added overscroll stretch physics, unified SplashScreen API, oversized lock-screen clock typography, and 12L dual-column system layout.",
      },
      {
        category: "SYSTEM",
        entry:
          "Replaced Android Runtime (ART) updates into an updatable Mainline module and restricted foreground service starts from background.",
      },
      {
        category: "SECURITY",
        entry:
          "Shipped Private Compute Core isolated AI sandbox, Bluetooth runtime permissions, and Approximate Location overrides.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added Ultra-Wideband (UWB) ranging APIs, haptic-coupled audio vibration, and automatic HEVC-to-AVC media transcoding.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Spanning API Levels 31–32, added RenderEffect blur shaders, AppSearch local indexing, and WindowManager Jetpack Embedding.",
      },
    ],
    culturalEvent: {
      headline: "Pixel 6 and Custom Google Tensor Silicon Debut Material You",
      year: "2021",
      story:
        "Android 12 reached stable AOSP on October 4, 2021, fifteen days before Google unveiled the Pixel 6 and its first custom-designed Tensor SoC. Pairing expressive dynamic theming with custom TPU silicon signaled Google's shift toward tightly coupled on-device AI and distinctive industrial identity.",
    },
  },
  {
    id: "android-13",
    versionNumber: "13",
    publicName: "Android 13",
    internalCodename: "Tiramisu",
    apiLevel: "API 33",
    releaseDate: "2022-08-15",
    releaseDateDisplay: "15 Aug 2022",
    era: "modern",
    flagshipDevice: "Google Pixel 7",
    summary:
      "Arriving just ten months after Android 12, Android 13 refined Material You with themed monochrome app icons, per-app language preferences, and a system Photo Picker that shields personal libraries. Under the surface, it required explicit runtime notification permission and introduced Bluetooth LE Audio.",
    headlineFeatures: [
      {
        title: "Runtime Notification Permission",
        detail:
          "Ended automatic alert spam by requiring newly installed applications targeting API 33 to request POST_NOTIFICATIONS permission explicitly.",
      },
      {
        title: "Privacy-Preserving Photo Picker",
        detail:
          "Let users share specific selected photos or videos with apps without granting full READ_EXTERNAL_STORAGE library access.",
      },
      {
        title: "Per-App Language Overrides",
        detail:
          "Allowed multilingual users to assign distinct UI languages per application independently of the global system locale.",
      },
      {
        title: "Bluetooth LE Audio & Spatial Audio",
        detail:
          "Integrated the LC3 low-complexity codec for multi-stream Auracast audio alongside head-tracked Spatial Audio.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Added opt-in Material You themed app icon grids, redesigned squiggly media scrubber, and an editable floating clipboard preview.",
      },
      {
        category: "SYSTEM",
        entry:
          "Cleared system clipboard history automatically after an hour and added Predictive Back gesture opt-in developer previews.",
      },
      {
        category: "SECURITY",
        entry:
          "Replaced broad storage permissions with granular media types, protected exported receivers, and introduced hardware-protected pKVM virtualization.",
      },
      {
        category: "HARDWARE",
        entry:
          "Shipped Bluetooth LE Audio (LC3), MIDI 2.0 over USB, and 10-bit HDR video recording standardization.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Introduced API Level 33 featuring Programmable RuntimeShader (AGSL), Quick Settings Tile placement prompt, and Foreground Service Task Manager.",
      },
    ],
    culturalEvent: {
      headline: "Google Ships Earliest Annual Stable Release in August",
      year: "2022",
      story:
        "Releasing AOSP in mid-August 2022 gave OEMs an extra two months to validate Android 13 before holiday launches, markedly reducing rollout lag for Samsung and partner flagships. Around the same time, Apple's RCS messaging reluctance drew public pressure from Google around cross-platform messaging standards.",
    },
  },
  {
    id: "android-14",
    versionNumber: "14",
    publicName: "Android 14",
    internalCodename: "Upside Down Cake",
    apiLevel: "API 34",
    releaseDate: "2023-10-04",
    releaseDateDisplay: "04 Oct 2023",
    era: "modern",
    flagshipDevice: "Google Pixel 8",
    summary:
      "Android 14 strengthened platform longevity and security by blocking sideloaded legacy SDKs, introducing Ultra HDR 10-bit photography, and integrating Credential Manager for passkeys. It also debuted alongside Google's landmark seven-year software support guarantee on Pixel 8.",
    headlineFeatures: [
      {
        title: "Credential Manager & Passkey Unification",
        detail:
          "Built native passkey, password, and federated sign-in orchestration into the OS so biometric authentication replaces legacy passwords seamlessly.",
      },
      {
        title: "Ultra HDR Image Format",
        detail:
          "Stored backward-compatible JPEG files carrying HDR gain maps, rendering luminous highlights on high-nit OLED displays without breaking older viewers.",
      },
      {
        title: "Selected Photos Access & Data Safety Alerts",
        detail:
          "Added 'Allow limited access' for specific images and alerted users when installed apps changed location-sharing terms.",
      },
      {
        title: "Lock Screen Customization & 200% Font Scaling",
        detail:
          "Introduced customizable clock typography and corner shortcuts alongside non-linear font scaling up to 200% for low-vision accessibility.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Added customizable monochrome lock screen themes, flash-based notification alerts, and Predictive Back animation previews.",
      },
      {
        category: "SYSTEM",
        entry:
          "Froze cached background processes aggressively to slash CPU wakeups and enabled dynamic 16KB page-size readiness.",
      },
      {
        category: "SECURITY",
        entry:
          "Blocked installation of apps targeting below Android 6.0 (API 23), prevented cellular 2G fallback exploits, and deprecated unencrypted GSM.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added lossless USB audio playback, Ultra HDR camera gain maps, and standardized satellite connectivity hooks.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Delivered API Level 34 requiring explicit Foreground Service types, Health Connect platform integration, and Grammatical Inflection API.",
      },
    ],
    culturalEvent: {
      headline: "Seven-Year Update Pledges Redefine Smartphone Lifespans",
      year: "2023",
      story:
        "At Made by Google in October 2023, Android 14 launched on the Pixel 8 paired with an unprecedented promise of seven years of OS upgrades and security patches—through 2030. Samsung and major partners swiftly matched multi-year timelines, turning Project Treble and Mainline into tangible hardware longevity.",
    },
  },
  {
    id: "android-15",
    versionNumber: "15",
    publicName: "Android 15",
    internalCodename: "Vanilla Ice Cream",
    apiLevel: "API 35",
    releaseDate: "2024-09-03",
    releaseDateDisplay: "03 Sep 2024",
    era: "modern",
    flagshipDevice: "Google Pixel 9",
    summary:
      "Android 15 focused on privacy isolation, large-screen ergonomics, and modern display physics, enforcing edge-to-edge app rendering and adding an authenticated Private Space vault. It also introduced Theft Detection Lock, Partial Screen Sharing, and 16KB ELF memory page support.",
    headlineFeatures: [
      {
        title: "Private Space Vault",
        detail:
          "Created a separately locked, hidden profile inside the app launcher for banking, health, and sensitive apps with isolated notifications.",
      },
      {
        title: "Theft Detection & Offline Device Lock",
        detail:
          "Used on-device motion and context signals to detect snatch-and-run thefts and automatically lock the screen when offline for extended periods.",
      },
      {
        title: "Mandatory Edge-to-Edge Enforcement",
        detail:
          "Rendered apps targeting API 35 behind transparent status and gesture bars by default, ending black/opaque system bar boxing.",
      },
      {
        title: "Single-App Screen Sharing & App Archiving",
        detail:
          "Allowed recording or casting one specific application window without exposing alerts and introduced OS-level APK archiving to reclaim storage.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Enabled Predictive Back animations by default for opted-in apps and added split-screen app pair pinning on foldables and tablets.",
      },
      {
        category: "SYSTEM",
        entry:
          "Added 16KB memory page size support for high-RAM devices, dynamic performance thermal headroom hints, and faster cold starts.",
      },
      {
        category: "SECURITY",
        entry:
          "Protected one-time OTP SMS notifications from screen readers and untrusted apps; blocked sideloaded app permission abuse via Restricted Settings.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added platform satellite messaging hooks, low-light camera boost extensions, and Virtual MIDI 2.0 device support.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Introduced API Level 35 with mandatory edge-to-edge insets, OpenJDK 17 API additions, and screen-recording detection callbacks.",
      },
    ],
    culturalEvent: {
      headline: "Google Decouples AOSP Drop from Pixel Hardware Launch",
      year: "2024",
      story:
        "In August 2024, the Pixel 9 series launched early running Android 14 while Android 15 shipped first to AOSP on September 3 and reached Pixels in October. That split underscored Google's shift toward decoupled quarterly releases and rapid Gemini AI integration independent of annual OS milestones.",
    },
  },
  {
    id: "android-16",
    versionNumber: "16",
    publicName: "Android 16",
    internalCodename: "Baklava",
    apiLevel: "API 36",
    releaseDate: "2025-06-10",
    releaseDateDisplay: "10 Jun 2025",
    era: "modern",
    flagshipDevice: "Google Pixel 10",
    summary:
      "Reshaping Google's release calendar, Android 16 shipped in June 2025 under a new trunk-stable cadence while resetting internal codename sequencing to Baklava. It introduced Live Updates progress notifications, Material 3 Expressive refinements, and desktop windowing groundwork.",
    headlineFeatures: [
      {
        title: "Live Updates Progress Notifications",
        detail:
          "Added dedicated ongoing progress-centric notifications for rideshare, navigation, and food delivery across the status bar and lock screen.",
      },
      {
        title: "Desktop Windowing & Adaptive Resizing",
        detail:
          "Brought freeform resizable desktop windows and external-display task workflows to tablets and large-screen Android devices.",
      },
      {
        title: "Material 3 Expressive Motion & Forced Dark",
        detail:
          "Refreshed tactile spring physics, quick-settings density, and system-level dark-theme adaptation for legacy apps.",
      },
      {
        title: "Advanced Protection & Scam Call Defense",
        detail:
          "Consolidated device hardening under a single Advanced Protection mode blocking sideloading exploits, USB attacks, and fraudulent call patterns.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Enabled Predictive Back for classic 3-button navigation alongside notification cooldown grouping to reduce alert bursts.",
      },
      {
        category: "SYSTEM",
        entry:
          "Transitioned to biannual SDK release cadence (major Q2 SDK + minor Q4 API updates) under Google's trunk-based development branch.",
      },
      {
        category: "SECURITY",
        entry:
          "Introduced unified Advanced Protection toggles, enhanced Privacy Sandbox controls, and cellular network security alerts.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added APV (Advanced Professional Video) codec support, UltraHDR HEIC images, and enhanced Auracast/hearing-aid microphone routing.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Released API Level 36 phasing out orientation/aspect-ratio locks on screens >= 600dp and adding richer Health Connect medical record APIs.",
      },
    ],
    culturalEvent: {
      headline: "Trunk-Stable Engineering Moves Major Android Releases to June",
      year: "2025",
      story:
        "Breaking over a decade of autumn launches, Google shipped Android 16 on June 10, 2025—just before the TSMC 3nm Tensor G5 Pixel 10 lineup debuted in August. The internal codename leap from 'V' (Vanilla Ice Cream) to 'B' (Baklava) reflected Google's switch to a unified trunk-stable build architecture.",
    },
  },
  {
    id: "android-17",
    versionNumber: "17",
    publicName: "Android 17",
    internalCodename: "Cinnamon Bun",
    apiLevel: "API 37",
    releaseDate: "2026-06-16",
    releaseDateDisplay: "16 Jun 2026",
    era: "modern",
    flagshipDevice: "Google Pixel 11",
    summary:
      "Continuing the Q2 release rhythm in June 2026, Android 17 closes the era of phone-locked mobile UI by enforcing mandatory resizability across large screens >= 600dp. It also opens direct NPU hardware acceleration, AppFunctions agent orchestration, and strict Certificate Transparency enforcement.",
    headlineFeatures: [
      {
        title: "Mandatory Large-Screen Adaptability",
        detail:
          "Permanently ignores orientation locks and fixed aspect-ratio overrides for apps targeting API 37 on displays >= 600dp, requiring responsive multi-window layouts.",
      },
      {
        title: "AppFunctions & Agentic Orchestration",
        detail:
          "Expanded structured AppFunctions APIs so apps expose verifiable local actions to on-device Gemini intelligence and MCP-compatible assistants.",
      },
      {
        title: "Direct NPU Hardware Feature Control",
        detail:
          "Formalized native Neural Processing Unit manifest declarations and runtime scheduling for local Gemini Nano v3 and custom ML inference.",
      },
      {
        title: "Default Certificate Transparency",
        detail:
          "Enabled Certificate Transparency verification by default for API 37 targets to detect misissued TLS certificates and prevent interception.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Deepened Material 3 Expressive adaptive chrome across tablets, foldables, and external desktop displays with unified WindowSizeClass metrics.",
      },
      {
        category: "SYSTEM",
        entry:
          "Introduced a lock-free MessageQueue implementation to eliminate main-thread contention alongside stricter RAM-proportional background memory bounds.",
      },
      {
        category: "SECURITY",
        entry:
          "Enforced Certificate Transparency, blocked reflective mutation of static final fields, tightened per-app Keystore quotas, and hardened background audio.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added android.hardware.neural_processing_unit feature flags and optimized local NPU tensor memory handoffs.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Introduced API Level 37 featuring ProfilingManager system trace triggers, JobDebugInfo APIs, and self-broadcast priority neutralization.",
      },
    ],
    culturalEvent: {
      headline: "Mobile Operating Systems Pivot Toward Agentic Intelligence",
      year: "2026",
      story:
        "Launched on June 16, 2026, two months before the Pixel 11 series, Android 17 (Cinnamon Bun) marked Android's transition from an app launcher into a structured multi-window intelligence layer. By requiring apps to declare adaptive layouts and machine-callable AppFunctions, API 37 bridged foldables, desktop windowing, and local AI agents.",
    },
  },
];
