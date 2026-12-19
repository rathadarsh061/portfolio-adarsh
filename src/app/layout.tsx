import type { Metadata, Viewport } from "next";
import { Bebas_Neue, JetBrains_Mono, Outfit } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { DEFAULT_THEME, THEME_STORAGE_KEY } from "@/themes";
import { SITE_URL } from "@/lib/seo";
import { profile } from "@/data/profile";
import { ThemeInitializer } from "@/components/layout/ThemeInitializer";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#150d07",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s | ${profile.name}`,
  },
  description: profile.tagline,
  keywords: [
    "Adarsh Rath",
    "Creative Developer",
    "AI Filmmaker",
    "Next.js Portfolio",
    "AI Influencer Reels",
    "Full Stack Developer",
  ],
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: `${profile.name} — ${profile.role}`,
    description: profile.tagline,
    siteName: `${profile.name} Portfolio`,
    images: [
      {
        url: "/hero-frames/poster.webp",
        width: 1280,
        height: 720,
        alt: "Adarsh Rath night stadium portfolio showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description: profile.tagline,
    images: ["/hero-frames/poster.webp"],
  },
};

const themeBootScript = `
(function() {
  try {
    var saved = localStorage.getItem('${THEME_STORAGE_KEY}');
    var theme = saved === 'arena' ? saved : '${DEFAULT_THEME}';
    document.documentElement.setAttribute('data-theme', theme);
    if (saved && saved !== 'arena') {
      localStorage.setItem('${THEME_STORAGE_KEY}', '${DEFAULT_THEME}');
    }
  } catch (e) {
    document.documentElement.setAttribute('data-theme', '${DEFAULT_THEME}');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontClasses = [
    bebas.variable,
    outfit.variable,
    jetbrains.variable,
  ].join(" ");

  return (
    <html
      lang="en"
      data-theme={DEFAULT_THEME}
      suppressHydrationWarning
      className={fontClasses}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className="flex min-h-dvh flex-col antialiased selection:bg-accent-primary selection:text-accent-primary-fg">
        <a href="#portfolio-content" className="skip-link">
          Skip to main content
        </a>

        <ThemeInitializer>
          <LoadingScreen />

          <div id="top" className="relative z-10 flex min-h-dvh flex-col">
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeInitializer>

        <Analytics />
      </body>
    </html>
  );
}
