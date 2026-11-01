/**
 * seo.js — SEO utilities: structured data injection
 * Injects Organization + AutoDealer schema on every page.
 */

(function () {
  'use strict';

  const ORG = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["AutoDealer", "LocalBusiness"],
        "@id": "https://d-autos.de/#organization",
        "name": "Daehan NRW Autos",
        "legalName": "DAEHAN NRW TRADING",
        "url": "https://d-autos.de",
        "logo": "https://d-autos.de/assets/images/logo.png",
        "telephone": "+4917689146689",
        "email": "germany101werlte@gmail.com",
        "taxID": "414-40-01183",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Rheinstr. 86",
          "addressLocality": "Düren",
          "postalCode": "52353",
          "addressCountry": "DE"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 50.804,
          "longitude": 6.489
        },
        "sameAs": [
          "https://d-autos.com",
          "https://d-autos.co.kr"
        ],
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
            "opens": "09:00",
            "closes": "18:00"
          },
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": "Saturday",
            "opens": "10:00",
            "closes": "15:00"
          }
        ],
        "areaServed": ["DE", "KR", "AE", "SA", "QA"],
        "currenciesAccepted": "EUR",
        "paymentAccepted": "Cash, Bank Transfer",
        "priceRange": "€€"
      },
      {
        "@type": "WebSite",
        "@id": "https://d-autos.de/#website",
        "url": "https://d-autos.de",
        "name": "Daehan NRW Autos",
        "description": "Premium used cars from Germany, available for export worldwide.",
        "publisher": { "@id": "https://d-autos.de/#organization" },
        "inLanguage": ["de", "en", "ko"],
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://d-autos.de/vehicles/?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      }
    ]
  };

  function injectSchema(schema) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  document.addEventListener('DOMContentLoaded', () => {
    injectSchema(ORG);
  });

  window.seo = { injectSchema };
})();
