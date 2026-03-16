import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: {
    default: "Mozisha Taste Engine",
    template: "%s | Mozisha Taste Engine",
  },
  description:
    "The missing infrastructure for human-led AI orchestration. Capture AI output rejections, encode reusable constraints, and build auditable judgment portfolios.",
  keywords: [
    "AI orchestration",
    "human-in-the-loop",
    "constraint library",
    "AI judgment",
    "Mozisha",
    "taste engine",
    "African talent",
    "AI governance",
    "prompt engineering",
    "AI quality control",
  ],
  authors: [{ name: "Mozisha" }],
  creator: "Mozisha",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://taste.mozisha.com"),
  icons: {
    icon: "/mozishaweb.svg",
    apple: "/mozishaweb.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    siteName: "Mozisha Taste Engine",
    title: "Mozisha Taste Engine – Human-Led AI Orchestration",
    description:
      "Turn every AI rejection into a reusable constraint. Build auditable judgment portfolios and scale human expertise across teams.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mozisha Taste Engine",
    description:
      "Turn every AI rejection into a reusable constraint. The missing infrastructure for human-led AI orchestration.",
    creator: "@mozisha",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
