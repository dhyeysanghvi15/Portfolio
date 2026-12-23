import "./globals.css";
import { SiteAnalytics } from "@/components/SiteAnalytics";
import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { SkipLink } from "@/components/SkipLink";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display"
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono"
});

const title = "Dhyey Sanghvi | Cloud security and backend engineering";
const description = "Explore Dhyey Sanghvi’s work in cloud security, AI agent permissions, detection engineering and reliable backend systems.";

export const metadata: Metadata = {
  metadataBase: new URL("https://dhyeysanghvi.com"),
  title,
  description,
  authors: [{ name: "Dhyey Sanghvi" }],
  alternates: { types: { "application/rss+xml": "/blog/feed.xml" } },
  openGraph: { title, description, siteName: "Dhyey Sanghvi", type: "website", images: ["/share/portfolio"] },
  twitter: { title, description, card: "summary_large_image", images: ["/share/portfolio"] }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrains.variable}`}>
      <body className="font-body">
        <SkipLink />
        <Nav />
        {children}
        <Footer />
        <SiteAnalytics />
      </body>
    </html>
  );
}
