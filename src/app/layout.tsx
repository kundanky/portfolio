import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { CommandPalette } from "@/components/command-palette";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://kundanky.vercel.app";
const SITE_TITLE = "Kundan Kumar Yadav — Legal Engineering & Python/AI";
const SITE_DESCRIPTION =
  "B.A. LL.B. student at Yashwantrao Chavan Law College, Pune focused on Corporate Law, Legal Engineering, and Python/AI backend development.";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kundan Kumar Yadav",
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  jobTitle: "B.A. LL.B. Student | Legal Engineering & Corporate Law",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "A.B.M.S.P.'s Yashwantrao Chavan Law College, Pune",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "A.B.M.S.P.'s Yashwantrao Chavan Law College, Pune",
  },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: "Level 1 Legal Engineer",
    recognizedBy: {
      "@type": "Organization",
      name: "Harvey",
    },
    url: "https://www.credly.com/badges/cc99120f-c835-4bb9-ac69-c9635f82d2fd",
  },
  sameAs: [
    "https://github.com/kundanky",
    "https://www.linkedin.com/in/kundanky",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_URL },
  authors: [{ name: "Kundan Kumar Yadav", url: SITE_URL }],
  creator: "Kundan Kumar Yadav",
  keywords: [
    "Kundan Kumar Yadav",
    "legal engineering",
    "corporate law",
    "commercial law",
    "contract drafting",
    "legal-tech",
    "legal operations",
    "IRAC legal research",
    "Python",
    "Harvey Level 1 Legal Engineer",
    "Yashwantrao Chavan Law College",
    "Pune",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Kundan Kumar Yadav",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem={true}
          disableTransitionOnChange={false}
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:border focus:border-border focus:bg-background focus:px-4 focus:py-2 focus:text-sm"
          >
            Skip to content
          </a>
          <Navbar />
          <CommandPalette />
          <Toaster />
          <div id="main-content" className="flex-1">{children}</div>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
