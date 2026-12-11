import type { Metadata } from "next";
import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_NAME, SITE_URL, STUDIO_NAME, STUDIO_URL } from "@/src/lib/seo";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} · Operating Systems & Software History`,
    template: `%s · ${SITE_NAME}`,
  },
  description:
    "A curated digital museum tracking operating systems, software, and computing history from 1984 to 2026 across Android, iOS, Windows, macOS, and Linux.",
  applicationName: SITE_NAME,
  authors: [{ name: STUDIO_NAME, url: STUDIO_URL }],
  creator: STUDIO_NAME,
  publisher: STUDIO_NAME,
  keywords: [
    "Time Machine",
    "Operating System History",
    "Android version history",
    "iOS version history",
    "Windows version history",
    "macOS version history",
    "Linux kernel and distribution history",
    "Software museum",
    "BASKEYS STUDIO",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: `${SITE_NAME} · A Unit of ${STUDIO_NAME}`,
    title: `${SITE_NAME} · Operating Systems & Software History`,
    description:
      "Explore the visual evolution, technical breakthroughs, and cultural moments of Android, iOS, Windows, macOS, Linux, and future computing histories.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} · Operating Systems & Software History`,
    description:
      "Explore the visual evolution, technical breakthroughs, and cultural moments of Android, iOS, Windows, macOS, Linux, and future computing histories.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem("tm-theme");var t=(s==="dark"||s==="light")?s:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");var r=document.documentElement;r.dataset.theme=t;r.classList.toggle("dark",t==="dark");r.style.colorScheme=t;}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-canvas text-ink-primary font-sans transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
