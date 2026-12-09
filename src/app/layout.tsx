import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { SanjayNavigator } from "@/components/ai/SanjayNavigator";
import { MotionProvider } from "@/components/animations/MotionProvider";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { CommandPalette } from "@/components/interactions/CommandPalette";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { assets, profile } from "@/content";
import { buildStructuredData, getSiteUrl, isIndexingAllowed } from "@/lib/seo";
import { SITE_META } from "@/lib/tokens";
import "@/styles/globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('sanjay-portfolio-theme');if(t==='dark'){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}}catch(e){}})();`;

export function generateMetadata(): Metadata {
  const siteUrl = getSiteUrl();
  const indexable = isIndexingAllowed();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${profile.name.toUpperCase()} — ${profile.tagline}`,
      template: SITE_META.titleTemplate,
    },
    description: profile.professionalSummary,
    alternates: {
      canonical: "/",
    },
    robots: indexable
      ? { index: true, follow: true }
      : { index: false, follow: false },
    icons: {
      icon: assets.brandEmblem,
      shortcut: assets.brandEmblem,
      apple: assets.brandEmblem,
    },
    openGraph: {
      type: "website",
      url: siteUrl,
      title: `${profile.name.toUpperCase()} — ${profile.tagline}`,
      description: profile.professionalSummary,
      siteName: profile.name.toUpperCase(),
      images: [
        {
          url: assets.heroOrbitFallback,
          width: 960,
          height: 960,
          alt: `${profile.name} — ${profile.tagline} personal avatar and four orbital rings`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${profile.name.toUpperCase()} — ${profile.tagline}`,
      description: profile.professionalSummary,
      images: [assets.heroOrbitFallback],
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F5F7" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1120" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = buildStructuredData();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col bg-background text-primary antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ThemeProvider>
          <MotionProvider>
            <ScrollProgress />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-on-primary"
            >
              Skip to main content
            </a>
            <SiteHeader />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <SiteFooter />
            <CommandPalette />
            <SanjayNavigator />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
