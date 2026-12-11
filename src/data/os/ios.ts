import type {
  IOSEra,
  OSEraDefinition,
  OSNamingShift,
  OSVersion,
} from "@/src/types/os";

export const IOS_NAMING_SHIFTS: readonly OSNamingShift[] = [
  {
    span: "2007 – 2009",
    label: "iPhone OS 1 – 3",
    detail:
      "Launched internally under Project Purple without an independent OS brand beyond 'iPhone runs OS X', then branded iPhone OS upon the 2008 SDK release.",
  },
  {
    span: "2010 – 2024",
    label: "iOS 4 – 18 & iPadOS Split",
    detail:
      "Rebranded to iOS in 2010 to span iPhone, iPod touch, and iPad before splitting tablets onto iPadOS 13 in 2019.",
  },
  {
    span: "2025 – Present",
    label: "iOS 26 – 27 Calendar Jump",
    detail:
      "Skipped versions 19 through 25 after iOS 18, jumping straight to iOS 26 in September 2025 to unify Apple OS versions around the upcoming calendar year.",
  },
] as const;

export const IOS_ERAS: readonly OSEraDefinition[] = [
  {
    id: "skeuomorphic",
    code: "ERA 01",
    label: "Skeuomorphism",
    span: "2007 – 2012",
    description:
      "Project Purple's multi-touch breakthrough, tactile leather-and-glass interfaces, the App Store launch, and iCloud independence.",
  },
  {
    id: "flat",
    code: "ERA 02",
    label: "Flat Design",
    span: "2013 – 2018",
    description:
      "Jony Ive's iOS 7 translucent reset, 64-bit ARM transition, Touch ID and Face ID biometrics, and gesture navigation.",
  },
  {
    id: "custom",
    code: "ERA 03",
    label: "Customization",
    span: "2019 – 2024",
    description:
      "System Dark Mode, Home Screen widgets, App Tracking Transparency, Dynamic Island, RCS adoption, and Apple Intelligence.",
  },
  {
    id: "intelligence",
    code: "ERA 04",
    label: "Liquid Glass & AI",
    span: "2025 – 2026",
    description:
      "Unified calendar-year numbering (18 to 26), light-refracting Liquid Glass surfaces, and conversational Siri intelligence.",
  },
] as const;

export const IOS_VERSIONS: readonly OSVersion<IOSEra>[] = [
  {
    id: "ios-1",
    versionNumber: "1",
    publicName: "iPhone OS 1",
    shortName: "iPhone OS 1",
    internalCodename: "Alpine (Project Purple)",
    specValue: "Darwin / XNU · 32-bit",
    releaseDate: "2007-06-29",
    releaseDateDisplay: "29 Jun 2007",
    era: "skeuomorphic",
    flagshipDevice: "iPhone (1st generation)",
    summary:
      "Born under Project Purple as a touch-first derivative of Mac OS X, the inaugural iPhone release replaced physical smartphone keyboards with capacitive multi-touch gestures. Unveiled by Steve Jobs in January 2007 without a formal OS name beyond 'iPhone runs OS X', it prioritized desktop-grade Mobile Safari and Visual Voicemail over third-party apps.",
    headlineFeatures: [
      {
        title: "Capacitive Multi-Touch & Inertial Scrolling",
        detail:
          "Introduced pinch-to-zoom, rubber-band list physics, and direct finger manipulation driven by an on-screen virtual keyboard.",
      },
      {
        title: "Mobile Safari & Full Web Rendering",
        detail:
          "Delivered a desktop-caliber WebKit browser capable of rendering full web pages rather than stripped-down WAP mobile portals.",
      },
      {
        title: "Visual Voicemail & Cover Flow iPod",
        detail:
          "Replaced linear phone-tree voicemail playback with tappable message lists alongside Cover Flow album browsing.",
      },
      {
        title: "Built-In Google Maps & YouTube Apps",
        detail:
          "Shipped with native Google Maps pinch-pan navigation and an integrated YouTube player without third-party store downloads.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Adapted Mac OS X's Darwin and XNU Mach/BSD hybrid kernel onto low-power ARM11 hardware under Project Purple.",
      },
      {
        category: "UI",
        entry:
          "Launched springboard app grid with slide-to-unlock gesture and CoreAnimation-driven inertial scrolling.",
      },
      {
        category: "HARDWARE",
        entry:
          "Integrated capacitive multi-touch digitizer, ambient light sensor, proximity cutoff, and accelerometer orientation.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Restricted external software to Safari AJAX web applications with no native SDK, copy/paste, or MMS.",
      },
    ],
    culturalEvent: {
      headline: "Steve Jobs Initially Resists Native Third-Party Apps",
      year: "2007",
      story:
        "When iPhone OS 1 shipped on June 29, 2007, Apple directed outside programmers to write AJAX web apps inside Safari rather than native binaries. Enthusiast jailbreaks and developer demand quickly proved web apps insufficient, prompting Apple to reverse course within twelve months.",
    },
  },
  {
    id: "ios-2",
    versionNumber: "2",
    publicName: "iPhone OS 2",
    shortName: "iPhone OS 2",
    internalCodename: "Big Bear",
    specValue: "iPhone SDK 2.0",
    releaseDate: "2008-07-11",
    releaseDateDisplay: "11 Jul 2008",
    era: "skeuomorphic",
    flagshipDevice: "iPhone 3G",
    summary:
      "Formally adopting the iPhone OS name alongside the official developer SDK, version 2 opened the platform to independent native software through the App Store. Launching with 500 curated applications and enterprise Exchange ActiveSync support, it transformed the iPhone from a closed media device into a programmable ecosystem.",
    headlineFeatures: [
      {
        title: "App Store & 500 Launch Apps",
        detail:
          "Introduced centralized digital distribution for native third-party apps with curated review and one-tap on-device updates.",
      },
      {
        title: "Official iPhone SDK (UIKit)",
        detail:
          "Gave external developers native Objective-C APIs for touch gestures, CoreLocation, OpenGL ES graphics, and accelerometer access.",
      },
      {
        title: "Microsoft Exchange ActiveSync",
        detail:
          "Added corporate push email, calendar invites, contact directory lookup, and remote wipe policies for enterprise IT.",
      },
      {
        title: "GPS Tracking & Contact Search",
        detail:
          "Combined assisted GPS hardware in iPhone 3G with live blue-dot Maps positioning and fast inline Contacts search.",
      },
    ],
    changelog: [
      {
        category: "DEVELOPER",
        entry:
          "Published iPhone SDK 2.0 with Cocoa Touch UIKit, Foundation, CoreGraphics, and Xcode simulator tooling.",
      },
      {
        category: "SECURITY",
        entry:
          "Established strict code-signing requirements, App Store review gates, and sandboxed container storage per app.",
      },
      {
        category: "SYSTEM",
        entry:
          "Added push email and Cisco IPsec VPN enterprise authentication alongside MobileMe synchronization.",
      },
      {
        category: "UI",
        entry:
          "Added Genius playlists in iPod, parental controls, and multi-language Japanese and Chinese input keyboards.",
      },
    ],
    culturalEvent: {
      headline: "Ten Million App Downloads Ignite the Mobile Economy",
      year: "2008",
      story:
        "Arriving alongside lines outside Apple Stores for the iPhone 3G on July 11, 2008, the App Store logged over 10 million downloads in its opening weekend. Overnight, mobile software distribution shifted away from carrier portals toward direct developer-to-consumer storefronts.",
    },
  },
  {
    id: "ios-3",
    versionNumber: "3",
    publicName: "iPhone OS 3",
    shortName: "iPhone OS 3",
    internalCodename: "Kirkwood",
    specValue: "iPhone SDK 3.0",
    releaseDate: "2009-06-17",
    releaseDateDisplay: "17 Jun 2009",
    era: "skeuomorphic",
    flagshipDevice: "iPhone 3GS",
    summary:
      "iPhone OS 3 addressed foundational productivity gaps by introducing system-wide Cut, Copy, and Paste, global Spotlight search, and MMS messaging. With the Apple Push Notification Service and the iPad-focused 3.2 update in 2010, the OS grew into a multi-form-factor platform.",
    headlineFeatures: [
      {
        title: "System-Wide Cut, Copy & Paste",
        detail:
          "Delivered precision magnifying-loupe text selection handles across Mail, Safari, Messages, and third-party apps with Shake to Undo.",
      },
      {
        title: "Global Spotlight Search",
        detail:
          "Indexed contacts, emails, calendar events, notes, and installed apps on a dedicated left-swipe home page.",
      },
      {
        title: "Push Notifications (APNs) & Find My iPhone",
        detail:
          "Allowed dormant third-party apps to receive server-routed badges, sounds, and alerts while introducing remote device location.",
      },
      {
        title: "MMS, Voice Memos & USB/Bluetooth Tethering",
        detail:
          "Added multimedia photo messaging, built-in voice recording, landscape keyboards across apps, and laptop internet sharing.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Launched Apple Push Notification Service persistent TCP daemon to preserve battery without background polling.",
      },
      {
        category: "UI",
        entry:
          "Added system-wide clipboard loupe, landscape Mail and Notes typing, and Voice Memos recording utility.",
      },
      {
        category: "HARDWARE",
        entry:
          "Enabled hardware video recording on iPhone 3GS, digital compass magnetometer support, and Bluetooth stereo A2DP.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Added In-App Purchase StoreKit APIs, MapKit embedding, Push Notification hooks, and external accessory frameworks.",
      },
    ],
    culturalEvent: {
      headline: "Version 3.2 Expands Touch OS Beyond Pockets to the First iPad",
      year: "2010",
      story:
        "While iPhone OS 3.0 anchored the iPhone 3GS in June 2009, Apple branched iPhone OS 3.2 in April 2010 specifically to launch the first-generation iPad. That 9.7-inch release tested split-pane tablet interfaces before phones and tablets converged onto iOS 4.",
    },
  },
  {
    id: "ios-4",
    versionNumber: "4",
    publicName: "iOS 4",
    shortName: "iOS 4",
    internalCodename: "Apex",
    specValue: "iOS 4 SDK · Retina",
    releaseDate: "2010-06-21",
    releaseDateDisplay: "21 Jun 2010",
    era: "skeuomorphic",
    flagshipDevice: "iPhone 4",
    summary:
      "Dropping the 'iPhone OS' title for 'iOS' to span iPhone, iPod touch, and iPad, version 4 added Home Screen folders, custom wallpapers, and fast app switching. Paired with the iPhone 4, it also introduced Retina Display pixel scaling and FaceTime video calling.",
    headlineFeatures: [
      {
        title: "Fast App Switching & Background APIs",
        detail:
          "Added a double-click bottom dock switcher and structured background execution for audio, VoIP, navigation, and task completion.",
      },
      {
        title: "Home Screen Folders & Wallpapers",
        detail:
          "Replaced the flat 11-page icon limit with drag-and-drop folders supporting over two thousand apps alongside customizable backgrounds.",
      },
      {
        title: "FaceTime & Retina Display Scaling",
        detail:
          "Debuted Wi-Fi video calls between iPhone 4 units alongside automatic 2x HiDPI rendering for crisp 326-ppi typography.",
      },
      {
        title: "Unified Mail Inbox, iBooks & Game Center",
        detail:
          "Consolidated multiple email accounts into threaded conversations while introducing the iBooks reader and social Game Center.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Added 2x Retina bitmap asset scaling, Home Screen folder drawers, and custom lock/home wallpaper selection.",
      },
      {
        category: "SYSTEM",
        entry:
          "Implemented seven sanctioned background task APIs preserving battery while keeping music, VoIP, and location alive.",
      },
      {
        category: "SECURITY",
        entry:
          "Added Hardware Data Protection file-level encryption tied to the device passcode.",
      },
      {
        category: "HARDWARE",
        entry:
          "Integrated 3-axis gyroscope motion APIs and front-facing camera pipelines for FaceTime and AirPlay (4.2).",
      },
    ],
    culturalEvent: {
      headline: "Rebranded as iOS Amid the iPhone 4 'Antennagate' Controversy",
      year: "2010",
      story:
        "Apple licensed the 'iOS' trademark from Cisco just in time for the June 2010 launch alongside the stainless-steel-framed iPhone 4. Within days, reports that holding the bottom-left antenna seam attenuated cellular signal sparked 'Antennagate', prompting a press conference and free bumper cases.",
    },
  },
  {
    id: "ios-5",
    versionNumber: "5",
    publicName: "iOS 5",
    shortName: "iOS 5",
    internalCodename: "Telluride",
    specValue: "iOS 5 SDK · PC-Free",
    releaseDate: "2011-10-12",
    releaseDateDisplay: "12 Oct 2011",
    era: "skeuomorphic",
    flagshipDevice: "iPhone 4s",
    summary:
      "iOS 5 severed the iPhone's mandatory physical tether to iTunes by introducing PC-Free activation, wireless Over-the-Air updates, and iCloud synchronization. It also debuted the Siri voice assistant on iPhone 4s, iMessage encrypted messaging, and a pull-down Notification Center.",
    headlineFeatures: [
      {
        title: "Siri Voice Assistant",
        detail:
          "Introduced conversational natural-language dictation, reminders, weather queries, and calendar scheduling exclusively on iPhone 4s.",
      },
      {
        title: "iMessage & Notification Center",
        detail:
          "Bypassed carrier SMS fees with Wi-Fi and cellular encrypted messaging alongside a unified pull-down notification shade.",
      },
      {
        title: "PC-Free Setup, OTA Updates & iCloud",
        detail:
          "Eliminated desktop USB activation requirements, delivering delta wireless OS updates and automatic cloud backups.",
      },
      {
        title: "Reminders, Newsstand & Deep Twitter Integration",
        detail:
          "Added geofenced location reminders, digital magazine racks, and system-wide single sign-on sharing to Twitter.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Built differential delta Over-the-Air update patching, Wi-Fi iTunes sync, and automatic background iCloud backup.",
      },
      {
        category: "UI",
        entry:
          "Replaced intrusive modal alert popups with top banner notifications, Lock Screen camera shortcut, and split iPad keyboard.",
      },
      {
        category: "SECURITY",
        entry:
          "Introduced end-to-end device-keyed encryption for iMessage chats between Apple hardware.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Added Automatic Reference Counting (ARC), Storyboards in Xcode, iCloud document storage APIs, and CoreImage filters.",
      },
    ],
    culturalEvent: {
      headline: "Released One Week After Steve Jobs's Passing",
      year: "2011",
      story:
        "iOS 5 shipped on October 12, 2011, just seven days after Apple co-founder Steve Jobs died at age 56. Fulfilling his long-standing vision of the post-PC era, PC-Free setup meant buyers could unbox and activate an iPhone without ever owning a desktop computer.",
    },
  },
  {
    id: "ios-6",
    versionNumber: "6",
    publicName: "iOS 6",
    shortName: "iOS 6",
    internalCodename: "Sundance",
    specValue: "iOS 6 SDK · Apple Maps",
    releaseDate: "2012-09-19",
    releaseDateDisplay: "19 Sep 2012",
    era: "skeuomorphic",
    flagshipDevice: "iPhone 5",
    summary:
      "Marking the final chapter of Apple's skeuomorphic visual era, iOS 6 replaced Google Maps and YouTube with Apple's in-house vector Maps app featuring turn-by-turn voice directions and 3D Flyover. It also introduced Passbook ticket storage, Do Not Disturb, and FaceTime over cellular networks.",
    headlineFeatures: [
      {
        title: "Apple Maps with Turn-by-Turn & Flyover",
        detail:
          "Switched mapping from raster Google tiles to crisp vector rendering with free Siri-voiced driving directions and photorealistic 3D cities.",
      },
      {
        title: "Passbook (Apple Wallet Precursor)",
        detail:
          "Centralized airline boarding passes, movie tickets, and retail loyalty cards on the Lock Screen with time and location triggers.",
      },
      {
        title: "Do Not Disturb & VIP Mail",
        detail:
          "Added scheduled quiet hours silencing overnight notifications alongside prioritized VIP sender filtering and FaceTime over cellular.",
      },
      {
        title: "Dedicated Podcasts App & Shared Photo Streams",
        detail:
          "Split podcasts out of the Music app while introducing selective iCloud Photo Stream sharing and native Facebook integration.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Adapted system chrome for the taller 4-inch 16:9 iPhone 5 display and debuted color-shifting status bars in core apps.",
      },
      {
        category: "SYSTEM",
        entry:
          "Removed preinstalled Google Maps and YouTube binaries, shifting mapping and Siri POI lookups to Apple services.",
      },
      {
        category: "SECURITY",
        entry:
          "Added explicit privacy permission prompts for Contacts, Calendars, Reminders, and Photos alongside Advertising Identifier controls.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Introduced Auto Layout constraint-based UI design, PassKit APIs, and CollectionView grid layouts.",
      },
    ],
    culturalEvent: {
      headline: "Apple Maps Missteps Trigger Rare Apology and Leadership Shakeup",
      year: "2012",
      story:
        "At launch in September 2012, Apple Maps drew mockery over warped 3D bridges, missing landmarks, and inaccurate routing in Australia and Europe. CEO Tim Cook published a rare public apology recommending rival map apps, and weeks later iOS chief Scott Forstall departed—clearing the path for Jony Ive to redesign iOS.",
    },
  },
  {
    id: "ios-7",
    versionNumber: "7",
    publicName: "iOS 7",
    shortName: "iOS 7",
    internalCodename: "Innsbruck",
    specValue: "iOS 7 SDK · 64-bit",
    releaseDate: "2013-09-18",
    releaseDateDisplay: "18 Sep 2013",
    era: "flat",
    flagshipDevice: "iPhone 5s & iPhone 5c",
    summary:
      "Under Jony Ive's unified hardware-and-software design leadership, iOS 7 swept away six years of stitched leather, felt, and glossy buttons in favor of translucent frosted layers, physics-driven animations, and light Helvetica Neue typography. It also inaugurated 64-bit ARMv8 computing and Touch ID fingerprint security.",
    headlineFeatures: [
      {
        title: "Complete Flat & Translucent Visual Reset",
        detail:
          "Rebuilt every icon, icon grid, physics spring, and frosted background layer around spatial depth and parallax motion.",
      },
      {
        title: "Control Center & AirDrop",
        detail:
          "Added a bottom swipe-up drawer for Wi-Fi, brightness, and flashlight toggles alongside peer-to-peer Wi-Fi/Bluetooth file sharing.",
      },
      {
        title: "Touch ID & Activation Lock",
        detail:
          "Integrated capacitive sapphire-ring fingerprint authentication in the iPhone 5s Home button and tied stolen devices to Apple ID.",
      },
      {
        title: "64-Bit ARMv8 Runtime Transition",
        detail:
          "Moved the kernel, system libraries, and App Store targets to 64-bit ARM64 architecture ahead of mobile competitors.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Replaced beveled skeuomorphic controls with hairline vector glyphs, edge-swipe back navigation, and card-style app switching.",
      },
      {
        category: "SYSTEM",
        entry:
          "Added Background App Refresh scheduling, iTunes Radio streaming, and unified 64-bit kernel and userspace execution.",
      },
      {
        category: "SECURITY",
        entry:
          "Introduced Secure Enclave storage for Touch ID templates and Find My iPhone Activation Lock theft deterrence.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Shipped SpriteKit 2D game engine, UIKit Dynamics physics, TextKit typography, and Multipeer Connectivity APIs.",
      },
    ],
    culturalEvent: {
      headline: "The Most Polarizing Interface Redesign of the Mobile Decade",
      year: "2013",
      story:
        "Unveiled at WWDC 2013, iOS 7 shocked longtime users by stripping away recognizable textures in favor of neon-lit flat geometry and ultra-thin typefaces. While critics debated legibility and motion sickness—prompting Reduce Motion and Bold Text updates—iOS 7 defined flat mobile UI aesthetics industry-wide.",
    },
  },
  {
    id: "ios-8",
    versionNumber: "8",
    publicName: "iOS 8",
    shortName: "iOS 8",
    internalCodename: "Okemo",
    specValue: "iOS 8 SDK · Metal",
    releaseDate: "2014-09-17",
    releaseDateDisplay: "17 Sep 2014",
    era: "flat",
    flagshipDevice: "iPhone 6 & iPhone 6 Plus",
    summary:
      "iOS 8 paired visual continuity from iOS 7 with sweeping architectural openness, introducing third-party app extensions, custom keyboards, Notification Center widgets, and HealthKit. It also debuted Apple Pay contactless NFC transactions and the low-overhead Metal graphics API.",
    headlineFeatures: [
      {
        title: "App Extensions, Widgets & Custom Keyboards",
        detail:
          "Broke down inter-app silos by letting third-party software plug into Share Sheets, Today widgets, photo filters, and system keyboards.",
      },
      {
        title: "Apple Pay Contactless NFC",
        detail:
          "Turned Touch ID and the Secure Element into tokenized tap-to-pay checkout across physical retail terminals and apps.",
      },
      {
        title: "Continuity, Handoff & SMS Relay",
        detail:
          "Bridged iPhone, iPad, and Mac seamlessly so users could answer phone calls, send SMS texts, and resume drafts across devices.",
      },
      {
        title: "Health App, Family Sharing & iCloud Drive",
        detail:
          "Aggregated biometric wellness telemetry into HealthKit while launching 6-person Family Sharing and file-level iCloud Drive.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Introduced ExtensionKit sandboxing for cross-app data sharing alongside Continuity Handoff over Bluetooth LE and Wi-Fi.",
      },
      {
        category: "HARDWARE",
        entry:
          "Enabled NFC Secure Element payments and debuted Apple's Metal low-overhead GPU API replacing OpenGL ES bottlenecks.",
      },
      {
        category: "UI",
        entry:
          "Added interactive banner notification replies, Reachability double-tap for large screens, and predictive QuickType word suggestions.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Launched Swift 1.0 compatibility, CloudKit backend APIs, HomeKit smart-home groundwork, and Touch ID LocalAuthentication.",
      },
    ],
    culturalEvent: {
      headline: "Apple Extends Openness While U2's Free Album Sparks Backlash",
      year: "2014",
      story:
        "During the September 2014 iPhone 6 keynote introducing iOS 8 and Apple Pay, Apple automatically deposited U2's album Songs of Innocence into every iTunes user's library without asking. Backlash over unrequested music pushed Apple to publish a dedicated one-click removal tool days later.",
    },
  },
  {
    id: "ios-9",
    versionNumber: "9",
    publicName: "iOS 9",
    shortName: "iOS 9",
    internalCodename: "Monarch",
    specValue: "iOS 9 SDK · Split View",
    releaseDate: "2015-09-16",
    releaseDateDisplay: "16 Sep 2015",
    era: "flat",
    flagshipDevice: "iPhone 6s & iPhone 6s Plus",
    summary:
      "After iOS 8's steep storage footprint frustrated 16GB phone owners, iOS 9 shifted priority toward refinement, shrinking OTA update sizes and adding Low Power Mode. It also introduced 3D Touch pressure gestures, Live Photos, iPad Split View multitasking, and Night Shift.",
    headlineFeatures: [
      {
        title: "Low Power Mode & Shrunk Update Footprint",
        detail:
          "Squeezed OTA installer space requirements down to 1.3GB and added a one-tap battery saver throttling background tasks.",
      },
      {
        title: "3D Touch (Peek and Pop) & Live Photos",
        detail:
          "Used iPhone 6s pressure sensors and the Taptic Engine for quick preview gestures alongside motion-and-audio still captures.",
      },
      {
        title: "iPad Split View & Slide Over",
        detail:
          "Brought true side-by-side two-app multitasking and Picture-in-Picture video overlays to supported iPad hardware.",
      },
      {
        title: "Apple News, Transit Maps & Night Shift",
        detail:
          "Added curated Apple News feeds, public transit routes in Maps, Safari Content Blockers, and warm evening display shifting in 9.3.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Implemented App Thinning and Slicing so devices only download GPU assets and binaries matching their exact screen and SoC.",
      },
      {
        category: "SECURITY",
        entry:
          "Upgraded default unlock passcodes from 4 digits to 6 digits, added mandatory App Transport Security HTTPS, and expanded two-factor auth.",
      },
      {
        category: "UI",
        entry:
          "Switched system font from Helvetica Neue to Apple's custom San Francisco typeface and added Back-to-App status bar breadcrumbs.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Added Safari Content Blocking extensions, ReplayKit screen capture, GameplayKit, and CoreSpotlight app search indexing.",
      },
    ],
    culturalEvent: {
      headline: "San Francisco Typeface and 'Stability Year' Win Back 16GB Users",
      year: "2015",
      story:
        "Because iOS 8 previously required nearly 5GB of free storage to update over the air, millions of 16GB iPhone owners skipped upgrading in 2014. iOS 9's App Thinning and compact installer solved the bottleneck, while quietly replacing Helvetica Neue with Apple's custom-designed San Francisco font.",
    },
  },
  {
    id: "ios-10",
    versionNumber: "10",
    publicName: "iOS 10",
    shortName: "iOS 10",
    internalCodename: "Whitetail",
    specValue: "iOS 10 SDK · SiriKit",
    releaseDate: "2016-09-13",
    releaseDateDisplay: "13 Sep 2016",
    era: "flat",
    flagshipDevice: "iPhone 7 & iPhone 7 Plus",
    summary:
      "iOS 10 reinvented Apple's most-used interfaces, transforming iMessage into an extensible rich platform while replacing 'Slide to Unlock' with Raise to Wake and 'Press Home to Unlock'. It also launched a dedicated Home app for smart accessories and opened SiriKit to third-party developers.",
    headlineFeatures: [
      {
        title: "Rich iMessage Platform & App Store",
        detail:
          "Added bubble animations, full-screen celebration effects, Tapback reactions, Invisible Ink, stickers, and embedded message apps.",
      },
      {
        title: "Raise to Wake & Redesigned Lock Screen",
        detail:
          "Retired the nine-year-old 'Slide to Unlock' prompt in favor of Touch ID home-button presses, rich widgets, and interactive 3D Touch alerts.",
      },
      {
        title: "Home App & SiriKit Integration",
        detail:
          "Unified HomeKit smart bulbs, locks, and thermostats into one control surface while allowing rideshare and chat apps to use Siri.",
      },
      {
        title: "Removable Stock Apps & CallKit",
        detail:
          "Allowed users to hide unused built-in Apple apps and gave VoIP apps like WhatsApp native full-screen incoming call UI.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Replaced Slide to Unlock with horizontal Lock Screen widget/camera swipes and card-styled Control Center pages.",
      },
      {
        category: "SYSTEM",
        entry:
          "Introduced differential privacy telemetry and on-device facial/object clustering inside Photos Memories.",
      },
      {
        category: "HARDWARE",
        entry:
          "Paired Taptic Engine UI feedback across system controls and added W1 wireless pairing sheets for AirPods alongside iPhone 7.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Opened SiriKit intents, CallKit VoIP integration, UserNotifications framework, and iMessage extension APIs.",
      },
    ],
    culturalEvent: {
      headline: "Shipping Alongside the Removal of the 3.5mm Headphone Jack",
      year: "2016",
      story:
        "iOS 10 landed alongside the iPhone 7 in September 2016, when Apple famously removed the analog 3.5mm headphone jack in favor of Lightning audio and AirPods. Its pop-up pairing cards turned wireless Bluetooth setup into a defining hardware-software moment.",
    },
  },
  {
    id: "ios-11",
    versionNumber: "11",
    publicName: "iOS 11",
    shortName: "iOS 11",
    internalCodename: "Tigris",
    specValue: "iOS 11 SDK · 64-bit Only",
    releaseDate: "2017-09-19",
    releaseDateDisplay: "19 Sep 2017",
    era: "flat",
    flagshipDevice: "iPhone 8, 8 Plus & iPhone X",
    summary:
      "iOS 11 rewrote iPhone navigation around fluid edge gestures and Face ID for the all-screen iPhone X, permanently retiring the physical Home button on flagship hardware. It also introduced the Files app, native screen recording, ARKit augmented reality, and dropped all 32-bit app execution.",
    headlineFeatures: [
      {
        title: "Bezel-Less Gesture Navigation & Face ID",
        detail:
          "Replaced the Home button on iPhone X with a bottom swipe bar for Home, multitasking arcs, and TrueDepth 3D facial unlock.",
      },
      {
        title: "Files App & Customizable Control Center",
        detail:
          "Delivered unified local and cloud file browsing on iPhone and iPad alongside a modular single-page Control Center.",
      },
      {
        title: "ARKit, HEIF & HEVC Media",
        detail:
          "Turned hundreds of millions of iPhones into calibrated augmented-reality surfaces while halving photo and video storage sizes.",
      },
      {
        title: "Native Screen Recording & iPad Dock",
        detail:
          "Built one-tap video capture into Control Center alongside drag-and-drop file transfer and a persistent Mac-like iPad Dock.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Dropped 32-bit ARMv7 support completely, making iOS 11 exclusively 64-bit across kernel and every App Store binary.",
      },
      {
        category: "UI",
        entry:
          "Added bold-header navigation bars, Drag and Drop across iPad split apps, and fluid iPhone X swipe-home physics.",
      },
      {
        category: "SECURITY",
        entry:
          "Introduced Face ID attention detection, SOS 5-press emergency lock disabling biometrics, and USB Restricted Mode (11.4.1).",
      },
      {
        category: "DEVELOPER",
        entry:
          "Launched ARKit visual-inertial odometry, Core ML on-device neural inference, and drag-and-drop UIDragInteraction.",
      },
    ],
    culturalEvent: {
      headline: "The iPhone X Gesture Paradigm and the 'Batterygate' Controversy",
      year: "2017",
      story:
        "While iOS 11's fluid swipe gestures on the iPhone X set the template for modern smartphones, buggy early point releases and revelations of unannounced CPU throttling on aging batteries sparked the 'Batterygate' uproar. Apple responded with $29 battery replacements and transparent Battery Health diagnostics in iOS 11.3.",
    },
  },
  {
    id: "ios-12",
    versionNumber: "12",
    publicName: "iOS 12",
    shortName: "iOS 12",
    internalCodename: "Peace",
    specValue: "iOS 12 SDK · Long-Tail LTS",
    releaseDate: "2018-09-17",
    releaseDateDisplay: "17 Sep 2018",
    era: "flat",
    flagshipDevice: "iPhone XS, XS Max & XR",
    supportStatus: {
      state: "extended-security",
      label: "Extended Security Branch",
      detail:
        "Received iOS 12.5.8 certificate and security maintenance in January 2026, more than 12 years after the iPhone 5s launched.",
    },
    summary:
      "After iOS 11's reliability stumbles, Apple dedicated iOS 12 to raw responsiveness across legacy hardware, doubling app launch speed and keyboard responsiveness on phones as old as 2013's iPhone 5s. It also introduced Screen Time analytics, Grouped Notifications, Siri Shortcuts, and 32-person Group FaceTime.",
    headlineFeatures: [
      {
        title: "Legacy Performance & CPU Ramp Tuning",
        detail:
          "Accelerated CPU frequency ramp-up under load so older A7 through A11 iPhones launched cameras and apps dramatically faster.",
      },
      {
        title: "Screen Time & Grouped Notifications",
        detail:
          "Added detailed daily app usage charts, Downtime limits, and automatic thread-stacked notifications to tame alert clutter.",
      },
      {
        title: "Siri Shortcuts & Memoji",
        detail:
          "Transformed acquired Workflow automation into customizable multi-step voice Shortcuts alongside personalized Memoji avatars.",
      },
      {
        title: "Group FaceTime & AR Measure App",
        detail:
          "Expanded video calls up to 32 simultaneous participants and shipped a built-in augmented-reality tape measure.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Reworked CPU clock scaling and memory animation pipelines, supporting every device from iPhone 5s onward without dropping a single model.",
      },
      {
        category: "UI",
        entry:
          "Grouped notifications by app and thread with inline notification tuning directly from the Lock Screen.",
      },
      {
        category: "SECURITY",
        entry:
          "Added automatic SMS one-time passcode autofill, strong password suggestions, and Safari anti-fingerprinting protections.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Shipped ARKit 2 shared multi-user experiences, SiriKit Shortcuts intents, Create ML, and CarPlay third-party navigation apps.",
      },
    ],
    culturalEvent: {
      headline: "Twelve Years of Updates: iOS 12 Receives Maintenance in 2026",
      year: "2026",
      story:
        "Supporting the exact same device roster as iOS 11 made iOS 12 an instant benchmark for mobile optimization. Remarkably, Apple continued issuing targeted updates for the branch years later—shipping iOS 12.5.8 in January 2026 to extend critical certificates on iPhone 5s and iPhone 6 hardware over twelve years post-launch.",
    },
  },
  {
    id: "ios-13",
    versionNumber: "13",
    publicName: "iOS 13",
    shortName: "iOS 13",
    internalCodename: "Yukon",
    specValue: "iOS 13 SDK · iPadOS Split",
    releaseDate: "2019-09-19",
    releaseDateDisplay: "19 Sep 2019",
    era: "custom",
    flagshipDevice: "iPhone 11, 11 Pro & 11 Pro Max",
    summary:
      "iOS 13 delivered system-wide Dark Mode tuned for OLED screens, QuickPath swipe typing, and Sign in with Apple privacy authentication. It also marked an architectural fork as Apple formally spun tablet features out into iPadOS 13.",
    headlineFeatures: [
      {
        title: "System-Wide Dark Mode",
        detail:
          "Introduced dynamic semantic color palettes turning system apps, widgets, and third-party UIs into true-black OLED dark surfaces.",
      },
      {
        title: "Sign in with Apple",
        detail:
          "Provided one-tap biometric account creation paired with single-use private relay email addresses blocking cross-app tracking.",
      },
      {
        title: "QuickPath Swipe Keyboard & Redesigned Photos",
        detail:
          "Added native continuous glide typing alongside a curated chronological Photos library and non-destructive video rotation.",
      },
      {
        title: "Look Around, External Drives & Game Controllers",
        detail:
          "Brought street-level Look Around imagery to Maps, USB drive mounting in Files, and native Xbox/PlayStation controller pairing.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Branched tablet software into dedicated iPadOS 13 while slashing iOS app download sizes by up to 50% via packaging compression.",
      },
      {
        category: "UI",
        entry:
          "Replaced the bulky center volume HUD with a slim edge indicator and added long-press Haptic Touch across all devices.",
      },
      {
        category: "SECURITY",
        entry:
          "Restricted background Bluetooth/Wi-Fi location sniffing and added 'Allow Once' single-session location prompts.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Unveiled SwiftUI declarative framework, Combine reactive streams, Dark Mode semantic colors, and UIScene multi-window APIs.",
      },
    ],
    culturalEvent: {
      headline: "Apple Splits iPadOS Into Its Own Platform Branch",
      year: "2019",
      story:
        "Announced at WWDC 2019, iOS 13 marked the end of iPhone and iPad sharing a single OS label as Apple launched iPadOS 13 for desktop-class Safari browsing and multi-window multitasking. On iPhone, Dark Mode and SwiftUI began a new era of customization and modern declarative engineering.",
    },
  },
  {
    id: "ios-14",
    versionNumber: "14",
    publicName: "iOS 14",
    shortName: "iOS 14",
    internalCodename: "Azul",
    specValue: "iOS 14 SDK · Widgets & ATT",
    releaseDate: "2020-09-16",
    releaseDateDisplay: "16 Sep 2020",
    era: "custom",
    flagshipDevice: "iPhone 12 series",
    summary:
      "iOS 14 broke the Home Screen's rigid grid of icons for the first time since 2007, introducing interactive multi-size widgets, App Library organization, and Picture-in-Picture video. It also allowed changing default browser and email apps while introducing App Tracking Transparency.",
    headlineFeatures: [
      {
        title: "Home Screen Widgets & App Library",
        detail:
          "Allowed customizable small, medium, and large live widgets anywhere on Home pages alongside an auto-categorized App Library drawer.",
      },
      {
        title: "Compact Incoming Calls, Siri & Picture-in-Picture",
        detail:
          "Shrank incoming calls and Siri into non-blocking banners and enabled floating resizable video overlays across iPhone apps.",
      },
      {
        title: "Default Browser/Email Choice & App Clips",
        detail:
          "Permitted third-party browsers and mail clients as system defaults while introducing sub-10MB instant App Clips.",
      },
      {
        title: "App Tracking Transparency (ATT) & Privacy Dots",
        detail:
          "Added live green/orange camera and microphone indicators and required explicit opt-in consent before cross-app IDFA tracking (14.5).",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Added Home Screen page hiding, App Library alphabetical search, Back Tap accessibility gestures, and pinned Messages conversations.",
      },
      {
        category: "SECURITY",
        entry:
          "Shipped App Tracking Transparency in 14.5, Approximate Location sharing, and 'Select Photos' limited library access.",
      },
      {
        category: "HARDWARE",
        entry:
          "Added 5G Smart Data mode, MagSafe accessory recognition, and U1 Ultra-Wideband spatial handoff with HomePod mini.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Introduced WidgetKit SwiftUI extensions, App Clips, Local Network privacy prompts, and Xcode StoreKit testing.",
      },
    ],
    culturalEvent: {
      headline: "App Tracking Transparency Reshapes Digital Advertising",
      year: "2021",
      story:
        "When App Tracking Transparency activated in iOS 14.5 in April 2021, the vast majority of users declined ad tracking when prompted by a plain OS dialog. The shift upended mobile ad targeting across the industry, wiping billions in projected ad revenue from Meta and ad-supported platforms.",
    },
  },
  {
    id: "ios-15",
    versionNumber: "15",
    publicName: "iOS 15",
    shortName: "iOS 15",
    internalCodename: "Sky",
    specValue: "iOS 15 SDK · Extended Security",
    releaseDate: "2021-09-20",
    releaseDateDisplay: "20 Sep 2021",
    era: "custom",
    flagshipDevice: "iPhone 13 series",
    supportStatus: {
      state: "extended-security",
      label: "Extended Security Branch",
      detail:
        "Maintained on a parallel long-tail security branch receiving patches into 2026 for A9/A10 devices capped at iOS 15.",
    },
    summary:
      "Built for hybrid work and calmer notification control, iOS 15 introduced customizable Focus profiles, Notification Summary digests, SharePlay co-watching, and Live Text OCR inside photos. It also opened FaceTime links to Android and Windows browsers and added split-branch security maintenance.",
    headlineFeatures: [
      {
        title: "Focus Modes & Notification Summary",
        detail:
          "Filtered app alerts and custom Home Screen pages automatically for Work, Sleep, or Personal contexts alongside scheduled alert digests.",
      },
      {
        title: "Live Text (On-Device OCR)",
        detail:
          "Enabled instant text selection, copy, translation, and phone dialing directly from camera viewfinders and saved photos.",
      },
      {
        title: "SharePlay & Cross-Platform FaceTime",
        detail:
          "Synchronized Apple TV+, music, and screen sharing inside FaceTime while letting Windows and Android users join via web links.",
      },
      {
        title: "Safari Bottom Tab Bar & iCloud Private Relay",
        detail:
          "Moved Safari's address bar within thumb reach, added tab groups, and launched encrypted dual-hop web browsing with iCloud+.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Allowed users on older or cautious fleets to decline major version jumps while continuing to receive critical security patches.",
      },
      {
        category: "UI",
        entry:
          "Redesigned Safari with swipeable bottom address pill and grouped notifications with contact avatars and urgency tiers.",
      },
      {
        category: "SECURITY",
        entry:
          "Added Mail Privacy Protection pixel blocking, App Privacy Report logs, iCloud Private Relay, and Hide My Email.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Introduced Swift structured async/await concurrency support, SharePlay GroupActivities, and ShazamKit audio matching.",
      },
    ],
    culturalEvent: {
      headline: "Dual-Branch Security Lets Users Stay Put Without Losing Patches",
      year: "2021",
      story:
        "Launching during the remote-work era, iOS 15 let iPhone owners skip the next major OS upgrade while remaining protected by security updates—creating a long-tail branch still patched in 2026 for older hardware like the iPhone 6s and iPhone 7.",
    },
  },
  {
    id: "ios-16",
    versionNumber: "16",
    publicName: "iOS 16",
    shortName: "iOS 16",
    internalCodename: "Sydney",
    specValue: "iOS 16 SDK · Lock Screen",
    releaseDate: "2022-09-12",
    releaseDateDisplay: "12 Sep 2022",
    era: "custom",
    flagshipDevice: "iPhone 14 series",
    summary:
      "iOS 16 turned the Lock Screen into a layered personal canvas with depth-effect wallpapers, custom clock typography, glanceable widgets, and live-updating notifications. Launching with the iPhone 14 Pro, it also introduced Dynamic Island animations, Passkeys, message editing, and Satellite Emergency SOS.",
    headlineFeatures: [
      {
        title: "Deep Lock Screen Customization",
        detail:
          "Allowed switchable Lock Screen themes pairing custom typography, subject-masked depth photos, Focus links, and glanceable widgets.",
      },
      {
        title: "Dynamic Island & Live Activities",
        detail:
          "Converted the iPhone 14 Pro pill cutout into an elastic live status surface for timers, rideshares, sports scores, and music.",
      },
      {
        title: "Edit/Unsend iMessages & iCloud Shared Library",
        detail:
          "Added a 15-minute window to revise sent texts, 2-minute unsend recovery, and seamless multi-person family photo libraries.",
      },
      {
        title: "Passkeys, Lockdown Mode & Satellite SOS",
        detail:
          "Replaced passwords with FIDO cryptographic passkeys while adding extreme spyware hardening and off-grid emergency messaging.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Moved incoming alerts to stack cleanly at the bottom of the Lock Screen and added long-press subject cutout stickers in Photos.",
      },
      {
        category: "SECURITY",
        entry:
          "Introduced Lockdown Mode high-security profile, Rapid Security Response background patches, and Safety Check relationship resets.",
      },
      {
        category: "HARDWARE",
        entry:
          "Integrated Emergency SOS via Satellite modem communication, Always-On Display dimming (14 Pro), and Crash Detection.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Shipped ActivityKit for Dynamic Island and Lock Screen Live Activities, Swift Charts, and WeatherKit APIs.",
      },
    ],
    culturalEvent: {
      headline: "Dynamic Island Turns a Hardware Cutout Into Interactive Software",
      year: "2022",
      story:
        "Rather than hiding the iPhone 14 Pro's pill-shaped Face ID and camera cutout, iOS 16 wrapped black-pixel physics around it so timers, AirPods alerts, and navigation expanded straight out of the hardware bezel. Reviewers praised Dynamic Island as one of Apple's sharpest hardware-software illusions.",
    },
  },
  {
    id: "ios-17",
    versionNumber: "17",
    publicName: "iOS 17",
    shortName: "iOS 17",
    internalCodename: "Dawn",
    specValue: "iOS 17 SDK · EU DMA",
    releaseDate: "2023-09-18",
    releaseDateDisplay: "18 Sep 2023",
    era: "custom",
    flagshipDevice: "iPhone 15 series",
    summary:
      "iOS 17 refined everyday communication and ambient utility through personalized Contact Posters, NameDrop proximity sharing, interactive Home Screen widgets, and StandBy charging clocks. Later in its cycle, iOS 17.4 enacted sweeping European Digital Markets Act changes enabling third-party app marketplaces and browser engines.",
    headlineFeatures: [
      {
        title: "StandBy Mode & Interactive Widgets",
        detail:
          "Transformed charging iPhones placed sideways into full-screen bedside clocks and calendars while making Home widgets directly tappable.",
      },
      {
        title: "NameDrop & Contact Posters",
        detail:
          "Exchanged phone numbers and custom full-bleed caller posters by holding two iPhones edge-to-edge.",
      },
      {
        title: "Live Voicemail, Check In & Journal",
        detail:
          "Transcribed incoming voicemails live on the Lock Screen alongside automated arrival safety alerts and a reflective Journal app.",
      },
      {
        title: "Transformer Autocorrect & Offline Maps",
        detail:
          "Upgraded keyboard predictions using on-device transformer language models and added downloadable offline regions in Apple Maps.",
      },
    ],
    changelog: [
      {
        category: "SYSTEM",
        entry:
          "Implemented EU-only Digital Markets Act (DMA) architecture in 17.4 supporting alternative app stores, browser engines, and NFC wallet access.",
      },
      {
        category: "UI",
        entry:
          "Added StandBy night-red ambient view, interactive widget actions without opening apps, and shortened 'Siri' wake phrase.",
      },
      {
        category: "SECURITY",
        entry:
          "Added Stolen Device Protection biometric delays (17.3), Check In safety sharing, and Safari link-tracking parameter stripping.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Introduced SwiftData persistence, TipKit contextual hints, interactive WidgetKit AppIntents, and StoreKit views.",
      },
    ],
    culturalEvent: {
      headline: "The Digital Markets Act Breaks the App Store Monopoly in Europe",
      year: "2024",
      story:
        "In March 2024, iOS 17.4 delivered the largest structural change to iOS distribution since 2008 to comply with the European Union's Digital Markets Act. For EU residents, Apple enabled third-party app marketplaces, alternative web browser engines outside WebKit, and open NFC tap-to-pay.",
    },
  },
  {
    id: "ios-18",
    versionNumber: "18",
    publicName: "iOS 18",
    shortName: "iOS 18",
    internalCodename: "Crystal",
    specValue: "iOS 18 SDK · Apple Intelligence",
    releaseDate: "2024-09-16",
    releaseDateDisplay: "16 Sep 2024",
    era: "custom",
    flagshipDevice: "iPhone 16 series",
    supportStatus: {
      state: "extended-security",
      label: "Security Supported",
      detail:
        "Final release of Apple's sequential numbering scheme before the jump to iOS 26.",
    },
    summary:
      "Closing the sequential numbering era, iOS 18 finally freed Home Screen icons from top-left snapping, added custom icon tinting, rebuilt Control Center into multi-page groups, and adopted RCS messaging. Across 18.1 and later point releases, it initiated Apple's staged Apple Intelligence rollout.",
    headlineFeatures: [
      {
        title: "Free-Form Home Screen & Control Center",
        detail:
          "Allowed placing icons anywhere around wallpapers, tinting icons uniformly, and adding third-party widgets across swipeable Control Center pages.",
      },
      {
        title: "RCS Messaging & Satellite Texts",
        detail:
          "Added cross-platform RCS read receipts, typing indicators, and high-res media sharing with Android alongside off-grid satellite SMS.",
      },
      {
        title: "Passwords App, App Locking & Photos Overhaul",
        detail:
          "Spun Keychain credentials into a standalone Passwords app, enabled Face ID app locking/hiding, and unified Photos into one scrollable view.",
      },
      {
        title: "Apple Intelligence Rollout & Game Mode",
        detail:
          "Began phased on-device and Private Cloud Compute AI Writing Tools, Genmoji, and Notification Summaries starting in iOS 18.1.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Added dark/tinted icon modes, customizable Lock Screen corner controls, and scheduled Send Later iMessages.",
      },
      {
        category: "SYSTEM",
        entry:
          "Integrated Private Cloud Compute cryptographic AI verification, Game Mode frame pacing, and RCS Universal Profile carrier stack.",
      },
      {
        category: "SECURITY",
        entry:
          "Enabled per-app Face ID locking, Hidden App folder authentication, and standalone cross-platform Passwords app.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Introduced ControlWidget APIs, Swift 6 concurrency safety, Apple Intelligence WritingTools/AppIntents hooks, and Translation API.",
      },
    ],
    culturalEvent: {
      headline: "RCS Bridges Green Bubbles and Closes Sequential Numbering",
      year: "2024",
      story:
        "After years of regulatory pressure and industry campaigning over blurry SMS videos between iPhone and Android, iOS 18 finally shipped RCS messaging in September 2024. It also marked the final single-digit-increment release before Apple reset version numbers to match calendar years.",
    },
  },
  {
    id: "ios-26",
    versionNumber: "26",
    publicName: "iOS 26",
    shortName: "iOS 26",
    internalCodename: "Luck",
    specValue: "iOS 26 SDK · Liquid Glass",
    releaseDate: "2025-09-15",
    releaseDateDisplay: "15 Sep 2025",
    era: "intelligence",
    flagshipDevice: "iPhone 17 & iPhone Air series",
    versionJumpNote:
      "Apple skipped versions 19 through 25 after iOS 18, jumping straight to iOS 26 to align every Apple OS around the upcoming calendar year.",
    supportStatus: {
      state: "active",
      label: "Supported Release",
      detail:
        "Unified year-based release line; dropped A12 Bionic devices (iPhone XS, XS Max, and XR).",
    },
    summary:
      "Skipping versions 19 through 25 to align all Apple operating systems around the upcoming calendar year, iOS 26 introduced Liquid Glass—a translucent, light-refracting interface overhaul rivaling iOS 7 in scale. It also brought real-time Live Translation across calls and texts, Call Screening, and Visual Intelligence.",
    headlineFeatures: [
      {
        title: "Liquid Glass Design System",
        detail:
          "Rebuilt system toolbars, Lock Screen clocks, app icons, and controls with specular, light-refracting translucent glass optics.",
      },
      {
        title: "Live Translation & Call Screening",
        detail:
          "Translated spoken and typed conversations live inside Phone, FaceTime, and Messages while screening unknown callers automatically.",
      },
      {
        title: "Visual Intelligence & Expanded Apple Intelligence",
        detail:
          "Extended on-screen camera and screenshot recognition alongside Writing Tools, Genmoji mixing, and Image Playground creation.",
      },
      {
        title: "Unified Year-Based Apple Naming",
        detail:
          "Synchronized iOS 26 alongside macOS 26, iPadOS 26, watchOS 26, and visionOS 26 under one cross-platform numbering scheme.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Replaced flat opaque bars with morphing Liquid Glass floating pills, dynamic refraction shading, and adaptive Clear icon themes.",
      },
      {
        category: "SYSTEM",
        entry:
          "Advanced version number from 18 to 26 under unified Apple calendar-year versioning and retired A12 Bionic device support.",
      },
      {
        category: "HARDWARE",
        entry:
          "Tuned neural engine pipelines and ultra-thin thermal envelopes for the iPhone 17 and iPhone Air lineup.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Shipped Liquid Glass SwiftUI materials, FoundationModels on-device LLM framework, and Live Translation intents.",
      },
    ],
    culturalEvent: {
      headline: "The Jump to iOS 26 and Polarized Liquid Glass Reception",
      year: "2025",
      story:
        "Skipping straight from iOS 18 to iOS 26 in September 2025 simplified Apple's fragmented cross-device naming overnight. Meanwhile, Liquid Glass's glistening transparency triggered fierce debate over contrast and motion sensitivity—prompting Apple to refine readability controls in subsequent updates.",
    },
  },
  {
    id: "ios-27",
    versionNumber: "27",
    publicName: "iOS 27",
    shortName: "iOS 27",
    internalCodename: "Buttercup",
    specValue: "iOS 27 SDK · Siri AI",
    releaseDate: "2026-09-14",
    releaseDateDisplay: "14 Sep 2026",
    era: "intelligence",
    flagshipDevice: "2026 iPhone lineup",
    supportStatus: {
      state: "active",
      label: "Current Release",
      detail:
        "Maintains compatibility back to iPhone 11 and later, matching iOS 26 hardware support.",
    },
    summary:
      "iOS 27 delivered Apple's long-awaited conversational Siri AI with deep personal context, cross-app actions, a dedicated conversation workspace, and visual Camera integration. It simultaneously refined Liquid Glass with uniform refraction and customizable tint sliders alongside major launch-speed and AirDrop gains.",
    headlineFeatures: [
      {
        title: "Conversational Siri AI & Cross-App Actions",
        detail:
          "Introduced natural multi-turn Siri reasoning over personal context, cross-app task execution, a dedicated conversation app, and Siri mode in Camera.",
      },
      {
        title: "Refined Liquid Glass with Tinting Slider",
        detail:
          "Addressed legibility critiques with improved contrast, uniform glass refraction, and a user slider from ultra clear to fully tinted.",
      },
      {
        title: "AI Photo Editing & Smarter Safari",
        detail:
          "Added Spatial Reframing, Extend canvas generation, enhanced Clean Up, auto-grouped Safari topic tabs, and Notify Me page-change alerts.",
      },
      {
        title: "Call Context, Natural Shortcuts & Speed Gains",
        detail:
          "Introduced Call Context summaries, plain-English 'Describe a Shortcut', Ask to Browse child safety, 30% faster launches, and 80% faster AirDrop.",
      },
    ],
    changelog: [
      {
        category: "UI",
        entry:
          "Standardized Liquid Glass contrast curves, added a continuous opacity/tinting slider, and refined Safari auto-grouped topic tab chrome.",
      },
      {
        category: "SYSTEM",
        entry:
          "Accelerated cold app launches by up to 30% and boosted AirDrop throughput by 80% while keeping full iPhone 11+ support.",
      },
      {
        category: "SECURITY",
        entry:
          "Expanded Child Safety controls with 'Ask to Browse' approvals and kept personal Siri context strictly bound to Private Cloud Compute.",
      },
      {
        category: "DEVELOPER",
        entry:
          "Expanded AppIntents cross-app orchestration for conversational Siri actions, Call Context hooks, and natural-language Shortcuts generation.",
      },
    ],
    culturalEvent: {
      headline: "Conversational Siri Arrives While Tinting Tames Liquid Glass",
      year: "2026",
      story:
        "After high-profile delays during the early Apple Intelligence rollout, iOS 27 shipped in September 2026 with the full conversational Siri overhaul and cross-app execution. Just as importantly for everyday users, Apple answered a year of Liquid Glass legibility complaints by putting a direct clarity-to-tint slider in Settings.",
    },
  },
];
