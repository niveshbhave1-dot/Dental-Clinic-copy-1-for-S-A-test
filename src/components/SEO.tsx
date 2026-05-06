"use client";

import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
}

const SEO = ({ 
  title = "The Dental Studio | Luxury Cosmetic Dentistry & Smile Design", 
  description = "Experience world-class dental care at The Dental Studio. Specializing in natural veneers, smile design, and pain-free treatments in a luxury environment.",
  canonical = "https://thedentalstudio.com",
  ogImage = "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200"
}: SEOProps) => {
  
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "name": "The Dental Studio",
    "image": ogImage,
    "@id": "https://thedentalstudio.com",
    "url": "https://thedentalstudio.com",
    "telephone": "+919876543210",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123 Luxury Lane, Jubilee Hills",
      "addressLocality": "Hyderabad",
      "postalCode": "500033",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 17.4326,
      "longitude": 78.4071
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "10:00",
        "closes": "20:00"
      }
    ],
    "sameAs": [
      "https://www.facebook.com/thedentalstudio",
      "https://www.instagram.com/thedentalstudio",
      "https://www.linkedin.com/company/thedentalstudio"
    ],
    "priceRange": "$$"
  };

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={canonical} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={ogImage} />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>
    </Helmet>
  );
};

export default SEO;