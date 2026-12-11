import type { Metadata } from "next";
import { Manrope, Instrument_Serif, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import ApolloProviders from "../apollo/ApolloProvider";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PulsePlay Digital | Your Growth Partner in the Age of AI",
  description:
    "PulsePlay Digital is a global digital transformation, AI engineering, product design, and growth agency helping ambitious brands build digital products, AI capabilities, and measurable outcomes.",
  keywords: [
    "PulsePlay Digital",
    "AI engineering",
    "digital transformation",
    "product design",
    "web development",
    "AI agents",
    "growth partner",
  ],
  openGraph: {
    title: "PulsePlay Digital | Your Growth Partner in the Age of AI",
    description:
      "Strategy, creativity, technology, and AI brought together to turn ambitious ideas into measurable digital growth.",
    type: "website",
    siteName: "PulsePlay Digital",
  },
  twitter: {
    card: "summary_large_image",
    title: "PulsePlay Digital | Your Growth Partner in the Age of AI",
    description:
      "Strategy, creativity, technology, and AI brought together to turn ambitious ideas into measurable digital growth.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${instrumentSerif.variable} ${inter.variable} ${ibmPlexMono.variable} min-h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-white text-[#111111] font-sans"
      >
        <ApolloProviders>{children}</ApolloProviders>
      </body>
    </html>
  );
}
