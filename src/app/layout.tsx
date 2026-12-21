import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Manrope, Instrument_Serif, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import ApolloProviders from "../apollo/ApolloProvider";
import { CookieConsentBanner } from "@/components/shared/CookieConsentBanner";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
  TWITTER_HANDLE,
} from "@/lib/seo";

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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "PulsePlay Digital",
    "AI engineering",
    "digital transformation",
    "product design",
    "web development",
    "AI agents",
    "performance marketing",
    "growth partner",
  ],
  verification: {
    google: "Z1KS_P8gc76Efi5-5Lcr5DOwchOCVfbOeT_sbT8KdWY",
  },
  icons: {
    icon: [{ url: "/images/favicon.png", type: "image/png" }],
    shortcut: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    type: "website",
    siteName: SITE_NAME,
    url: SITE_URL,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: DEFAULT_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: TWITTER_HANDLE,
    creator: TWITTER_HANDLE,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  robots: { index: true, follow: true },
};

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "PulsePlay Digital",
  url: "https://pulseplaydigital.com/",
  logo: "https://pulseplaydigital.sgp1.cdn.digitaloceanspaces.com/PULSEPLAY_DIGITAL_LOGO.png",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+919175100108",
    contactType: "customer service",
    contactOption: "TollFree",
    areaServed: "IN",
    availableLanguage: ["en", "Hindi"],
  },
  sameAs: [
    "https://www.facebook.com/pulseplaydigital",
    "https://www.linkedin.com/company/pulseplaydigital/",
    "https://twitter.com/PulsePlayD",
    "https://in.pinterest.com/pulseplaydigital/",
    "https://www.instagram.com/pulseplaydigital/",
    "https://www.pulseplaydigital.com/",
    "https://www.youtube.com/channel/UC-Zqx8qL5Er9GMXWj0KXKqA",
  ],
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
        {/* Google Analytics (GA4) with Consent Mode v2 */}
        <Script id="google-consent-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            var ppdAnalytics = 'denied';
            var ppdMarketing = 'denied';
            try {
              var m = document.cookie.match(/(?:^|; )ppd_cookie_consent=([^;]*)/);
              if (m && m[1]) {
                var parsed = JSON.parse(decodeURIComponent(m[1]));
                if (parsed && parsed.analytics) ppdAnalytics = 'granted';
                if (parsed && parsed.marketing) ppdMarketing = 'granted';
              }
            } catch (e) {}
            gtag('consent', 'default', {
              analytics_storage: ppdAnalytics,
              ad_storage: ppdMarketing,
              ad_user_data: ppdMarketing,
              ad_personalization: ppdMarketing,
              functionality_storage: 'granted',
              security_storage: 'granted'
            });
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-JQ7NC9CDHE"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-JQ7NC9CDHE');
          `}
        </Script>

        {/* Microsoft Clarity */}
        <Script id="clarity-analytics" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "jykfkkxlz4");
          `}
        </Script>

        {/* Organization Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_JSON_LD),
          }}
        />

        <ApolloProviders>
          {children}
          <CookieConsentBanner />
        </ApolloProviders>
      </body>
    </html>
  );
}
