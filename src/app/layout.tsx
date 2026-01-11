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
  metadataBase: new URL('https://www.pacelinklogistics.com'), // Update with your actual domain
  title: {
    default: "PACE LINK LOGISTICS - Your Virtual Driving Assistant | Expert Dispatch Services",
    template: "%s | PACE LINK LOGISTICS"
  },
  description: "PACE LINK LOGISTICS specializes in best communication and comprehensive dispatching services designed to maximize fleet uptime. No contract needed, 3-day free trial. Premium pay per mile, quality communication, and after-hours support. Time is money, we save you both.",
  keywords: [
    "Logistics Company",
    "Dispatch Services",
    "Fleet Management",
    "Trucking Dispatch",
    "Load Dispatching",
    "Fleet Uptime",
    "TMS Systems",
    "ELD Services",
    "Carrier Communication",
    "Broker Communication",
    "Transportation Dispatch",
    "Freight Dispatch",
    "Truck Dispatch Services",
    "No Contract Dispatch",
    "Premium Pay Per Mile",
    "After Hours Support",
    "Virtual Driving Assistant",
    "Fleet Operations"
  ],
  authors: [{ name: "PACE LINK LOGISTICS" }],
  creator: "PACE LINK LOGISTICS",
  publisher: "PACE LINK LOGISTICS",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.pacelinklogistics.com",
    siteName: "PACE LINK LOGISTICS",
    title: "PACE LINK LOGISTICS - Your Virtual Driving Assistant | Expert Dispatch Services",
    description: "Not just another dispatch company. We specialize in best communication and comprehensive dispatching services to maximize fleet uptime. No contract needed, 3-day free trial, premium pay per mile. Time is money, we save you both.",
    images: [
      {
        url: "/og-image.jpg", // Add your OG image
        width: 1200,
        height: 630,
        alt: "PACE LINK LOGISTICS - Your Virtual Driving Assistant",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PACE LINK LOGISTICS - Your Virtual Driving Assistant",
    description: "Expert dispatch services with no contract needed. 3-day free trial, premium pay per mile, quality communication, and after-hours support. We move faster than fast - better loads matched within 1 minute.",
    images: ["/twitter-image.jpg"], // Add your Twitter image
    creator: "@pacelinklogistics", // Update with your Twitter handle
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
    google: "your-google-verification-code", // Add your Google verification code
    // yandex: "your-yandex-verification-code",
    // bing: "your-bing-verification-code",
  },
  alternates: {
    canonical: "https://www.pacelinklogistics.com",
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
    name: "PACE LINK LOGISTICS",
    alternateName: "Pace Link",
    description: "Your Virtual Driving Assistant. We specialize in best communication and comprehensive dispatching services designed to maximize fleet uptime, ensuring your vehicles remain operational and deliver efficient, reliable service.",
    url: "https://www.pacelinklogistics.com",
    logo: "https://www.pacelinklogistics.com/logo.png",
    slogan: "Time is money, we save you both",
    areaServed: {
      "@type": "Country",
      name: "United States"
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+1-XXX-XXX-XXXX", // Update with actual phone number
        contactType: "Customer Service",
        email: "info@pacelinklogistics.com", // Update with actual email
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
        name: "3-Day Free Trial",
        description: "No contract needed. Try our dispatch services for 3 days free.",
        price: "0",
        priceCurrency: "USD"
      }
    ],
    sameAs: [
      "https://www.facebook.com/pacelinklogistics",
      "https://www.twitter.com/pacelinklogistics",
      "https://www.linkedin.com/company/pacelinklogistics",
      "https://www.youtube.com/@pacelinklogistics"
    ]
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Fleet Dispatch and Logistics Services",
    provider: {
      "@type": "Organization",
      name: "PACE LINK LOGISTICS"
    },
    description: "Comprehensive dispatching services including load matching, fleet management, TMS integration, ELD services, carrier-broker communication, and legal support. Premium pay per mile, quality communication, paperwork handling, and 24/7 after-hours support.",
    areaServed: "United States",
    offers: {
      "@type": "Offer",
      name: "Dispatch Services",
      description: "Expert dispatch services with no contract needed, 3-day free trial, and premium pay per mile rates.",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock"
    }
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "PACE LINK LOGISTICS",
    url: "https://www.pacelinklogistics.com",
    description: "Your Virtual Driving Assistant - Expert dispatch services for fleet management",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://www.pacelinklogistics.com/search?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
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
        {children}
      </body>
    </html>
  );
}
