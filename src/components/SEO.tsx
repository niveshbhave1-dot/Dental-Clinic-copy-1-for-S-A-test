"use client";

import React, { useEffect } from 'react';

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
  
  useEffect(() => {
    // Update Title
    document.title = title;

    // Helper to update or create meta tags
    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const selector = isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let element = document.querySelector(selector);
      
      if (!element) {
        element = document.createElement('meta');
        if (isProperty) {
          element.setAttribute('property', name);
        } else {
          element.setAttribute('name', name);
        }
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Update Meta Tags
    updateMetaTag('description', description);
    updateMetaTag('og:type', 'website', true);
    updateMetaTag('og:url', canonical, true);
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:image', ogImage, true);
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:url', canonical);
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', ogImage);

    // Update Canonical Link
    let link: HTMLLinkElement | null = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonical);

    // Update JSON-LD Schema
    const schemaId = 'json-ld-schema';
    let script = document.getElementById(schemaId) as HTMLScriptElement;
    if (!script) {
      script = document.createElement('script');
      script.id = schemaId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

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

    script.text = JSON.stringify(schemaData);

  }, [title, description, canonical, ogImage]);

  return null; // This component doesn't render anything to the DOM
};

export default SEO;