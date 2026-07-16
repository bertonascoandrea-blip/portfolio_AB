import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Single type family throughout (headings + body), Apple's own approach with
// SF Pro — Inter is the closest widely-available neutral grotesque.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = "https://andreabertonasco-portfolio.vercel.app";
const title = "Andrea Bertonasco — Digital Marketing Portfolio";
const description =
  "Junior Digital Marketing specializzato in performance marketing e data analysis. Portfolio di progetti, esperienze e competenze per recruiter e hiring manager.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s — Andrea Bertonasco",
  },
  description,
  keywords: [
    "Andrea Bertonasco",
    "Digital Marketing",
    "Performance Marketing",
    "Data Analysis",
    "Junior Marketer",
    "Torino",
    "Portfolio",
  ],
  authors: [{ name: "Andrea Bertonasco" }],
  creator: "Andrea Bertonasco",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: siteUrl,
    title,
    description,
    siteName: "Andrea Bertonasco — Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-navy-950 text-light">
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
