import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ChainMind - AI-Powered DeFi Intelligence Platform",
    template: "%s | ChainMind",
  },
  description:
    "Democratize DeFi intelligence with AI. Analyze protocol risks, track whale movements, and get answers in plain English.",
  keywords: [
    "DeFi",
    "AI",
    "cryptocurrency",
    "blockchain",
    "risk analysis",
    "whale tracking",
    "smart contracts",
  ],
  authors: [{ name: "Surya Midde", url: "https://github.com/middesurya" }],
  creator: "Surya Midde",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://chainmind.ai",
    siteName: "ChainMind",
    title: "ChainMind - AI-Powered DeFi Intelligence Platform",
    description:
      "Democratize DeFi intelligence with AI. Analyze protocol risks, track whale movements, and get answers in plain English.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ChainMind",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChainMind - AI-Powered DeFi Intelligence Platform",
    description:
      "Democratize DeFi intelligence with AI. Analyze protocol risks, track whale movements, and get answers in plain English.",
    images: ["/og-image.png"],
    creator: "@chainmind",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
