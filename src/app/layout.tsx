import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dinesh M — Full Stack Developer | Enterprise ERP Engineer",
  description:
    "Full Stack Developer specializing in enterprise ERP systems, .NET 8, React, Next.js, TypeScript, and SQL Server. Building scalable business applications for Indian businesses.",
  keywords: [
    "Full Stack Developer",
    "ERP Developer",
    ".NET Developer",
    "React Developer",
    "Next.js",
    "TypeScript",
    "SQL Server",
    "Enterprise Software",
    "Dinesh M",
  ],
  authors: [{ name: "Dinesh M" }],
  openGraph: {
    title: "Dinesh M — Full Stack Developer",
    description:
      "Building scalable enterprise ERP systems with modern technologies.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dinesh M — Full Stack Developer",
    description:
      "Building scalable enterprise ERP systems with modern technologies.",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050508] text-zinc-100">
        {children}
      </body>
    </html>
  );
}
