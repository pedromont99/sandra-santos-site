import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import GoogleAnalyticsLoader from "@/components/GoogleAnalyticsLoader";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { BASE_URL, ORGANIZATION } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sandra Santos | Estratégia & Autoridade Digital",
  description: "Consultora digital especializada em branding, redes sociais, desenvolvimento web e tráfego pago. Transformo a sua presença digital em posicionamento e autoridade.",
  keywords: ["consultora digital", "branding", "redes sociais", "marketing digital", "Portugal"],
  authors: [{ name: "Sandra Santos" }],
  creator: "Sandra Santos",
  metadataBase: new URL(BASE_URL),
  alternates: { canonical: BASE_URL },
  openGraph: {
    title: "Sandra Santos | Estratégia & Autoridade Digital",
    description: "Transformo a sua presença digital em posicionamento, autoridade e crescimento.",
    url: BASE_URL,
    siteName: "Sandra Santos",
    images: [
      {
        url: "/sandra-santos-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Sandra Santos - Consultora Digital",
      },
    ],
    locale: "pt_PT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sandra Santos | Estratégia & Autoridade Digital",
    description: "Transformo a sua presença digital em posicionamento, autoridade e crescimento.",
    images: ["/sandra-santos-hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: ORGANIZATION.name,
  url: ORGANIZATION.url,
  logo: ORGANIZATION.logoImage,
  image: ORGANIZATION.logo,
  email: ORGANIZATION.email,
  sameAs: ORGANIZATION.sameAs,
};

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt" suppressHydrationWarning>
      <body className="antialiased bg-[#1C1C1E] text-[#F2EDE4] flex flex-col min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Navbar />
        <main className="flex-grow w-full">
          {children}
        </main>
        <Footer />
        <CookieBanner />
        {gaId && <GoogleAnalyticsLoader gaId={gaId} />}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}