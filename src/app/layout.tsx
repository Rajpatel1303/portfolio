import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/shell/LenisProvider";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { Preloader } from "@/components/shell/Preloader";
import { CustomCursor } from "@/components/shell/CustomCursor";
import { siteProfile } from "@/data/profile";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio.rajgogari.workers.dev"),
  title: `${siteProfile.fullName} — ${siteProfile.role}`,
  description: siteProfile.metaDescription,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: `${siteProfile.fullName} — ${siteProfile.role}`,
    description: siteProfile.metaDescription,
    url: "https://portfolio.rajgogari.workers.dev",
    siteName: `${siteProfile.fullName} Portfolio`,
    images: [
      {
        url: "/images/raj-editorial.jpg",
        alt: siteProfile.fullName,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteProfile.fullName} — ${siteProfile.role}`,
    description: siteProfile.metaDescription,
    images: ["/images/raj-editorial.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#ece7db",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body id="top" className="grain min-h-screen bg-[#ece7db] text-[#121210]">
        <LenisProvider>
          <Preloader />
          <CustomCursor />
          <SiteHeader />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
