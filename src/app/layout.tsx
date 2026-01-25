import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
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
  metadataBase: new URL('https://www.pacelinkdispatch.com'),
  title: {
    default: "PACE LINK DISPATCH - Professional Truck Dispatch Services USA | Affordable Dispatch Solutions",
    template: "%s | PACE LINK DISPATCH"
  },
  description: "PACE LINK DISPATCH provides professional truck dispatch services for all types of major trucks across the USA. Affordable pricing, premium rates, expert negotiations, and comprehensive IT services. Fast load matching, 24/7 support, and flexible terms with no long-term contracts.",
  keywords: [
    "truck dispatch services",
    "Top 5 best dispatch companies",
    "best dispatch company",
    "US based dispatch",
    "Best hotshot dispatch" ,
    "best flatbed dispatch",
    "best box truck dispatch companies",
    "best dry van dispatch services",
    "best reefer dispatch services",

    "dispatch company USA",
    "professional truck dispatcher",
    "freight dispatch services",
    "load matching services",
    "trucking dispatch",
    "carrier dispatch",
    "fleet dispatch",
    "semi truck dispatch",
    "OTR dispatch",
    "expedited dispatch",
    "local dispatch services",
    "affordable dispatch",
    "premium dispatch rates",
    "independent dispatch",
    "dispatch broker",
    "freight broker dispatch",
    "truck load dispatch",
    "quick load matching",
    "dispatch negotiations",
    "TMS dispatch",
    "ELD dispatch support",
    "paperless dispatch",
    "24/7 dispatch support",
    "dispatch company near me",
    "USA truck dispatch",
    "interstate dispatch",
    "regional dispatch",
    "team dispatch",
    "solo driver dispatch",
    "owner operator dispatch",
    "dispatch services cheap",
    "low cost dispatch",
    "best dispatch company",
    "reliable dispatch",
    "experienced dispatcher",
    "quick load assignments",
    "dispatch communication",
    "carrier support services",
    "dispatch IT services",
    "logistics dispatch",
    "transportation dispatch",
    "flatbed dispatch",
    "reefer dispatch",
    "tanker dispatch",
    "specialized truck dispatch",
    "cross country dispatch",
    "dispatch rate negotiation",
    "dispatch customer service"
  ],
  authors: [{ name: "PACE LINK DISPATCH" }],
  creator: "PACE LINK DISPATCH",
  publisher: "PACE LINK DISPATCH",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.pacelinkdispatch.com",
    siteName: "PACE LINK DISPATCH",
    title: "PACE LINK DISPATCH - Professional Truck Dispatch Services USA",
    description: "Expert truck dispatch services for all types of major trucks. Affordable pricing, premium rates, competitive negotiations, and comprehensive IT services included. No long-term contracts required.",
    images: [
      {
        url: "https://www.pacelinkdispatch.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "PACE LINK DISPATCH - Professional Truck Dispatch Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PACE LINK DISPATCH - Truck Dispatch Services USA",
    description: "Professional truck dispatch with affordable rates and premium service. Fast load matching, expert negotiations, 24/7 support, and IT services included.",
    images: ["https://www.pacelinkdispatch.com/twitter-image.jpg"],
    creator: "@pacelinkdispatch",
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
  verification: {
    google: "your-google-verification-code",
  },
  alternates: {
    canonical: "https://www.pacelinkdispatch.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "PACE LINK DISPATCH",
    alternateName: "Pace Link Dispatch",
    description: "Professional truck dispatch services for all types of major trucks across the USA. Offering affordable pricing, premium rates, expert negotiation services, and comprehensive IT support.",
    url: "https://www.pacelinkdispatch.com",
    logo: "https://www.pacelinkdispatch.com/logo.png",
    slogan: "Expert Dispatch Services with Affordable Rates & Premium Service",
    areaServed: {
      "@type": "Country",
      name: "United States"
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+1-XXX-XXX-XXXX",
        contactType: "Customer Service",
        email: "info@pacelinkdispatch.com",
        availableLanguage: ["English"],
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday"
          ],
          opens: "00:00",
          closes: "23:59"
        }
      }
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      reviewCount: "100"
    },
    offers: [
      {
        "@type": "Offer",
        name: "Professional Truck Dispatch Services",
        description: "Affordable truck dispatch services for all types of major trucks. Fast load matching, premium rates, expert negotiations, and 24/7 support included.",
        price: "Contact for rates",
        priceCurrency: "USD"
      },
      {
        "@type": "Offer",
        name: "IT Support Services",
        description: "Comprehensive IT services for dispatch operations including TMS, ELD support, and logistics technology.",
        price: "Contact for rates",
        priceCurrency: "USD"
      }
    ],
    sameAs: [
      "https://www.facebook.com/pacelinkdispatch",
      "https://www.twitter.com/pacelinkdispatch",
      "https://www.linkedin.com/company/pacelinkdispatch",
      "https://www.youtube.com/@pacelinkdispatch"
    ]
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Truck Dispatch and Logistics Services",
    provider: {
      "@type": "Organization",
      name: "PACE LINK DISPATCH"
    },
    description: "Comprehensive truck dispatch services for all types of major trucks including semi trucks, flatbed, reefer, tanker, and specialized vehicles. Services include load matching, carrier communication, rate negotiation, TMS integration, ELD support, paperwork handling, and 24/7 customer service.",
    areaServed: "United States",
    offers: {
      "@type": "Offer",
      name: "Professional Truck Dispatch Services",
      description: "Expert dispatch services with affordable pricing, premium rates, expert negotiations, flexible terms, and no long-term contracts required.",
      price: "Contact for pricing",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock"
    }
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "PACE LINK DISPATCH",
    url: "https://www.pacelinkdispatch.com",
    description: "Professional truck dispatch services for all types of major trucks across the USA with affordable rates, premium service, and comprehensive IT support",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://www.pacelinkdispatch.com/search?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "PACE LINK DISPATCH",
    image: "https://www.pacelinkdispatch.com/logo.png",
    description: "Professional truck dispatch services for all major trucks across the USA with affordable rates and premium service.",
    telephone: "+1-XXX-XXX-XXXX",
    email: "info@pacelinkdispatch.com",
    url: "https://www.pacelinkdispatch.com",
    areaServed: {
      "@type": "Country",
      name: "United States"
    },
    priceRange: "$$",
    sameAs: [
      "https://www.facebook.com/pacelinkdispatch",
      "https://www.twitter.com/pacelinkdispatch",
      "https://www.linkedin.com/company/pacelinkdispatch"
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.pacelinkdispatch.com"
      }
    ]
  };

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Script
          id="service-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
        <Script
          id="website-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <Script
          id="local-business-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <Script
          id="breadcrumb-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
