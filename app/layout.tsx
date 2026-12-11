import type { Metadata, Viewport } from "next";
import { Barlow_Semi_Condensed, DM_Sans, Space_Grotesk, Instrument_Serif, DM_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import { Toaster } from "@/components/ui";
import { Providers } from "@/components/providers";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-proto",
  subsets: ["latin"],
  display: "swap",
});

const barlow = Barlow_Semi_Condensed({
  variable: "--font-proto-card",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const PPHTGD_ANALYTICS_ID = "b9428f8c-b99a-48af-a958-09c54a19ea7e";

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#950001',
};

export const metadata: Metadata = {
  title: "LevelUP — The Jeremiah Generation",
  description: "Gerakan anak muda LevelUP: komunitas kota, We Worship, pemuridan, dan panggilan melayani",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "LevelUP",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${dmSans.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable} ${dmMono.variable} ${jakarta.variable} ${barlow.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-bg text-fg font-sans">
        <Providers>
          {children}
          <Toaster />
        </Providers>
        <Analytics />
        <Script
          src="https://analytics.pphtgd.org/script.js"
          data-website-id={PPHTGD_ANALYTICS_ID}
          strategy="afterInteractive"
        />
        <Script
          src="https://analytics.pphtgd.org/recorder.js"
          data-website-id={PPHTGD_ANALYTICS_ID}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
