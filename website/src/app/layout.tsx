import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import { ClickSound } from "@/components/ClickSound";
import { SITE } from "@/lib/site";
import "./globals.css";

// Fraunces for headings, Geist and Geist Mono for text
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
});

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "StreakSync: never break your coding streak",
    template: "%s · StreakSync",
  },
  description: SITE.description,
  openGraph: {
    title: "StreakSync: never break your coding streak",
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    images: [{ url: "/android-chrome-512x512.png", width: 512, height: 512 }],
    type: "website",
  },
  icons: {
    // favicon.svg switches its bars with the browser theme: black in light mode, white in dark mode.
    // The PNGs are black-bar fallbacks for browsers without SVG favicons (the site itself is light).
    icon: [
      { url: "/favicon-32x32-dark.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48-dark.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#1F5FD6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${geist.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ClickSound />
        {children}
        <script
          defer
          type="module"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "f427759049c34c18adb59d3b1427e71a"}'
        />
      </body>
    </html>
  );
}
