import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Syne } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import CustomCursor from "@/components/ui/CustomCursor";
import MouseFollowGradient from "@/components/ui/MouseFollowGradient";
import { EDUCATION, PROFILE } from "@/lib/constants";
import { SITE_URL } from "@/lib/site";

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

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const TITLE = "Dinesh M — Full Stack Developer | ERP Engineer";
const DESCRIPTION =
  "Full Stack Developer at Finefix Info Tech building GST-compliant ERP platforms end to end: SQL Server, .NET 8 APIs, Next.js/React web clients and Expo mobile apps — with Claude Code as a daily development partner.";
const SOCIAL_DESCRIPTION =
  "End-to-end ERP software: SQL Server, .NET 8, Next.js and Expo. Live in production for real businesses.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Dinesh M — Portfolio",
  keywords: [
    "Dinesh M",
    "Full Stack Developer",
    "ERP Developer",
    ".NET 8",
    "ASP.NET Core",
    "SQL Server",
    "Next.js",
    "React",
    "TypeScript",
    "Expo",
    "React Native",
    "GST e-invoice",
    "TallyPrime",
    "Claude Code",
    "AI-assisted development",
    "Tiruppur",
  ],
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Dinesh M — Full Stack Developer",
    description: SOCIAL_DESCRIPTION,
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Dinesh M — Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dinesh M — Full Stack Developer",
    description: SOCIAL_DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#07070f",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

/* Structured data so search engines and AI assistants can read the profile */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: PROFILE.role,
  url: SITE_URL,
  image: `${SITE_URL}${PROFILE.photo}`,
  worksFor: { "@type": "Organization", name: PROFILE.company },
  alumniOf: { "@type": "CollegeOrUniversity", name: EDUCATION.school },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Avinashi, Tiruppur",
    addressRegion: "Tamil Nadu",
    postalCode: "641654",
    addressCountry: "IN",
  },
  sameAs: [PROFILE.github, PROFILE.linkedin],
  knowsAbout: [
    "ERP software",
    "SQL Server",
    "ASP.NET Core",
    ".NET 8",
    "Next.js",
    "React",
    "TypeScript",
    "React Native",
    "GST e-invoicing",
    "TallyPrime integration",
    "AI-assisted development with Claude Code",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#07070f] text-zinc-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <SmoothScroll>
          <MouseFollowGradient />
          <CustomCursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
