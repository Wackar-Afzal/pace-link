'use client';

export function BreadcrumbSchema() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.pacelinkdispatch.com"
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
    />
  );
}

export function FAQSchema() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What truck types do you dispatch?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We dispatch all types of major trucks including semi trucks, flatbed, reefer, tanker, and specialized vehicles across the United States."
        }
      },
      {
        "@type": "Question",
        "name": "What are your pricing and rates?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We offer affordable pricing with premium rates. Our strong negotiation skills allow us to secure the best rates for our clients. Contact us for a customized quote."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer 24/7 support?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we provide comprehensive 24/7 customer support to ensure your dispatch needs are always met."
        }
      },
      {
        "@type": "Question",
        "name": "What IT services do you offer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We provide comprehensive IT services including TMS integration, ELD support, and other logistics technology solutions."
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
  );
}

export function LocalBusinessSchema() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "PACE LINK DISPATCH",
    "image": "https://www.pacelinkdispatch.com/logo.png",
    "description": "Professional truck dispatch services for all major trucks across the USA with affordable rates and premium service.",
    "telephone": "+1-XXX-XXX-XXXX",
    "email": "info@pacelinkdispatch.com",
    "url": "https://www.pacelinkdispatch.com",
    "areaServed": {
      "@type": "Country",
      "name": "United States"
    },
    "priceRange": "$$",
    "sameAs": [
      "https://www.facebook.com/pacelinkdispatch",
      "https://www.twitter.com/pacelinkdispatch",
      "https://www.linkedin.com/company/pacelinkdispatch"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
    />
  );
}
