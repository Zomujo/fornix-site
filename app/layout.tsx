import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Inter, Plus_Jakarta_Sans, Source_Serif_4, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { FontSwitcher } from "@/components/FontSwitcher";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";
import { MotionProvider } from "@/components/motion";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-grotesk" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono" });
// Preview only: font options for comparison.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", preload: false });
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], variable: "--font-plex-sans", preload: false });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif4", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Fornix — Medical equipment, clinical engineering & digital health",
    template: "%s · Fornix",
  },
  description: site.description,
  openGraph: {
    title: "Fornix — Medical equipment that arrives, works and keeps working",
    description: site.description,
    siteName: "Fornix",
    type: "website",
    locale: "en_GH",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable} ${plexMono.variable} ${jakarta.variable} ${plexSans.variable} ${serif.variable}`} style={{ ["--font-logo" as string]: grotesk.style.fontFamily }}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <FontSwitcher />
        </MotionProvider>
      </body>
    </html>
  );
}
