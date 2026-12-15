import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { type ReviewItem, getReviewSchema, AGGREGATE_RATING } from "@/data/reviewData";

interface FaqItem {
  question: string;
  answer: string;
}

interface HowToStep {
  name: string;
  text: string;
}

interface AreaServedItem {
  type: "City" | "AdministrativeArea" | "State";
  name: string;
}

interface ServiceSchemaProps {
  name: string;
  description: string;
  url: string;
  image?: string;
  estimatedCost?: string;
  serviceOutput?: string;
  howToSteps?: HowToStep[];
  howToName?: string;
  areaServed?: AreaServedItem[];
}

interface LocalBusinessSchemaProps {
  cityName: string;
  countyName: string;
  geoLat?: number;
  geoLng?: number;
}

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  faqItems?: FaqItem[];
  serviceSchema?: ServiceSchemaProps;
  reviews?: ReviewItem[];
  localBusiness?: LocalBusinessSchemaProps;
  brandSuffix?: string;
}

// The prerendered HTML carries a description written by server/meta.ts for the
// URL the visitor landed on. Capture it before React mounts so that, on that
// first page, Helmet re-emits the SAME text instead of adding a second,
// different description tag (crawlers that run JS would otherwise see two).
const normalizePath = (p: string) => p.replace(/\/$/, "") || "/";
const ssrDescription: { path: string; text: string } | null = (() => {
  if (typeof document === "undefined") return null;
  const tag = document.querySelector('meta[name="description"][data-ssr]');
  const text = tag?.getAttribute("content") ?? "";
  return text ? { path: normalizePath(window.location.pathname), text } : null;
})();

export default function SEO({ 
  title, 
  description, 
  canonical, 
  ogTitle, 
  ogDescription, 
  ogImage,
  faqItems,
  serviceSchema,
  reviews,
  localBusiness,
  brandSuffix
}: SEOProps) {
  // Keep titles <= 60 chars so Google shows them fully: append the short
  // brand suffix only when it fits. Must mirror fitBrand() in server/meta.ts.
  const suffix = brandSuffix ?? "RCC Masonry";
  const fullTitle = title.length + suffix.length + 3 <= 60 ? `${title} | ${suffix}` : title;
  const siteUrl = "https://rccmasonryconcrete.com";
  const fullCanonical = canonical ? `${siteUrl}${canonical}` : siteUrl;

  const faqSchema = faqItems && faqItems.length > 0 ? JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  }) : null;

  const serviceJsonLd = serviceSchema ? JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    "name": serviceSchema.name,
    "description": serviceSchema.description,
    "url": `${siteUrl}${serviceSchema.url}`,
    ...(serviceSchema.image ? { "image": serviceSchema.image } : {}),
    "provider": {
      "@type": ["LocalBusiness", "HomeAndConstructionBusiness", "GeneralContractor"],
      "@id": "https://rccmasonryconcrete.com/#business",
      "name": "RCC Masonry & Concrete",
      "telephone": "+1-224-441-5284",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Lakemoor",
        "addressRegion": "IL",
        "postalCode": "60051",
        "addressCountry": "US"
      }
    },
    "areaServed": serviceSchema.areaServed && serviceSchema.areaServed.length > 0
      ? serviceSchema.areaServed.map(a => ({ "@type": a.type, "name": a.name }))
      : [
          { "@type": "AdministrativeArea", "name": "McHenry County, IL" },
          { "@type": "AdministrativeArea", "name": "Lake County, IL" },
          { "@type": "AdministrativeArea", "name": "Cook County, IL (North Shore)" },
          { "@type": "City", "name": "Lakemoor, IL" },
          { "@type": "City", "name": "Crystal Lake, IL" },
          { "@type": "City", "name": "McHenry, IL" },
          { "@type": "City", "name": "Wauconda, IL" },
          { "@type": "City", "name": "Fox Lake, IL" },
          { "@type": "City", "name": "Woodstock, IL" },
          { "@type": "City", "name": "Cary, IL" },
          { "@type": "City", "name": "Grayslake, IL" },
          { "@type": "City", "name": "Round Lake, IL" },
          { "@type": "City", "name": "Mundelein, IL" }
        ],
    "serviceArea": [
      {
        "@type": "GeoCircle",
        "geoMidpoint": { "@type": "GeoCoordinates", "latitude": 42.328919, "longitude": -88.197236 },
        "geoRadius": "50000"
      },
      {
        "@type": "GeoCircle",
        "geoMidpoint": { "@type": "GeoCoordinates", "latitude": 42.099876, "longitude": -87.768494 },
        "geoRadius": "16093"
      }
    ],
    "serviceType": serviceSchema.name,
    ...(serviceSchema.estimatedCost ? {
      "estimatedCost": serviceSchema.estimatedCost,
      ...(serviceSchema.estimatedCost !== "Contact for estimate" ? {
        "priceRange": `$${serviceSchema.estimatedCost}`
      } : {})
    } : {}),
    ...(serviceSchema.serviceOutput ? {
      "serviceOutput": serviceSchema.serviceOutput
    } : {}),
    ...(reviews && reviews.length > 0 ? {
      "review": reviews.map(getReviewSchema)
    } : {})
  }) : null;

  const localBusinessJsonLd = localBusiness ? JSON.stringify({
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness", "GeneralContractor"],
    "@id": "https://rccmasonryconcrete.com/#business",
    "name": "RCC Masonry & Concrete",
    "alternateName": "Rivera Masonry",
    "description": `Licensed masonry and concrete contractor serving ${localBusiness.cityName}, IL and surrounding areas. Tuckpointing, chimney repair, concrete driveways, patios, foundation repair, and commercial flatwork.`,
    "url": siteUrl,
    "telephone": "+1-224-441-5284",
    "email": "rccmanagement@outlook.com",
    "image": `${siteUrl}/images/rcc_new_driveway_residential.webp`,
    "logo": `${siteUrl}/favicon.png`,
    "priceRange": "$$",
    "currenciesAccepted": "USD",
    "paymentAccepted": "Cash, Check, Credit Card",
    "address": [
      {
        "@type": "PostalAddress",
        "addressLocality": "Lakemoor",
        "addressRegion": "IL",
        "postalCode": "60051",
        "addressCountry": "US"
      },
      {
        "@type": "PostalAddress",
        "streetAddress": "2450 Waukegan Rd",
        "addressLocality": "Northfield",
        "addressRegion": "IL",
        "postalCode": "60093",
        "addressCountry": "US"
      }
    ],
    ...(localBusiness.geoLat && localBusiness.geoLng ? {
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": localBusiness.geoLat,
        "longitude": localBusiness.geoLng
      }
    } : {
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 42.328919,
        "longitude": -88.197236
      }
    }),
    "areaServed": [
      { "@type": "City", "name": localBusiness.cityName, "containedInPlace": { "@type": "State", "name": "Illinois" } },
      { "@type": "AdministrativeArea", "name": "McHenry County, IL" },
      { "@type": "AdministrativeArea", "name": "Lake County, IL" },
      { "@type": "AdministrativeArea", "name": "Cook County, IL (North Shore)" }
    ],
    "serviceArea": [
      {
        "@type": "GeoCircle",
        "geoMidpoint": { "@type": "GeoCoordinates", "latitude": 42.328919, "longitude": -88.197236 },
        "geoRadius": "50000"
      },
      {
        "@type": "GeoCircle",
        "geoMidpoint": { "@type": "GeoCoordinates", "latitude": 42.099876, "longitude": -87.768494 },
        "geoRadius": "16093"
      }
    ],
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "07:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "08:00",
        "closes": "16:00"
      }
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": AGGREGATE_RATING.ratingValue,
      "reviewCount": AGGREGATE_RATING.reviewCount,
      "bestRating": AGGREGATE_RATING.bestRating,
      "worstRating": AGGREGATE_RATING.worstRating
    },
    "knowsAbout": ["Masonry", "Concrete", "Tuckpointing", "Chimney Repair", "Foundation Repair", "Stamped Concrete", "Brick Veneer"]
  }) : null;

  const howToJsonLd = serviceSchema?.howToSteps && serviceSchema.howToSteps.length > 0 ? JSON.stringify({
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": serviceSchema.howToName || `How ${serviceSchema.name} Works`,
    "description": serviceSchema.description,
    "totalTime": "PT1H",
    ...(serviceSchema.estimatedCost && serviceSchema.estimatedCost !== "Contact for estimate" ? {
      "estimatedCost": {
        "@type": "MonetaryAmount",
        "currency": "USD",
        "value": serviceSchema.estimatedCost
      }
    } : {}),
    "step": serviceSchema.howToSteps.map((step, i) => ({
      "@type": "HowToStep",
      "position": i + 1,
      "name": step.name,
      "text": step.text
    }))
  }) : null;

  const breadcrumbSchema = canonical ? JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": siteUrl
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": title.split(" | ")[0],
        "item": fullCanonical
      }
    ]
  }) : null;

  // NOTE: On SSR, head meta (title/description/canonical/OG/Twitter) is
  // emitted exclusively by server/meta.ts (route-aware, per-URL) to avoid
  // duplicate tags. On the client, we re-emit these via Helmet so that
  // SPA route transitions update the document head (tab title, share previews,
  // crawlers that execute JS). Helmet replaces existing tags by attribute,
  // so this does not produce duplicates on the client either.
  const isBrowser = typeof window !== "undefined";
  const onLandingPage = isBrowser && ssrDescription?.path === normalizePath(window.location.pathname);
  const effectiveDescription = onLandingPage && ssrDescription ? ssrDescription.text : description;
  const resolvedOgTitle = ogTitle ?? fullTitle;
  const resolvedOgDescription = ogDescription ?? effectiveDescription;

  // Helmet usually adds its own tags beside the prerendered ones (sometimes
  // React reuses the prerendered tag instead). Remove a prerendered tag only
  // when a second tag of the same kind exists, so exactly one always remains.
  useEffect(() => {
    const dedupe = () => {
      for (const sel of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
        const tags = Array.from(document.querySelectorAll(sel));
        if (tags.length > 1) tags.filter((t) => t.hasAttribute("data-ssr")).forEach((t) => t.remove());
      }
    };
    dedupe();
    const timer = window.setTimeout(dedupe, 500);
    return () => window.clearTimeout(timer);
  }, [effectiveDescription]);
  const resolvedOgImage = ogImage ?? `${siteUrl}/images/og-default.jpg`;

  return (
    <Helmet>
      {isBrowser && <title>{fullTitle}</title>}
      {isBrowser && <meta name="description" content={effectiveDescription} />}
      {isBrowser && <link rel="canonical" href={fullCanonical} />}
      {isBrowser && <meta property="og:title" content={resolvedOgTitle} />}
      {isBrowser && <meta property="og:description" content={resolvedOgDescription} />}
      {isBrowser && <meta property="og:url" content={fullCanonical} />}
      {isBrowser && <meta property="og:image" content={resolvedOgImage} />}
      {isBrowser && <meta name="twitter:title" content={resolvedOgTitle} />}
      {isBrowser && <meta name="twitter:description" content={resolvedOgDescription} />}
      {isBrowser && <meta name="twitter:image" content={resolvedOgImage} />}
      {faqSchema && (
        <script type="application/ld+json">{faqSchema}</script>
      )}
      {serviceJsonLd && (
        <script type="application/ld+json">{serviceJsonLd}</script>
      )}
      {localBusinessJsonLd && (
        <script type="application/ld+json">{localBusinessJsonLd}</script>
      )}
      {howToJsonLd && (
        <script type="application/ld+json">{howToJsonLd}</script>
      )}
      {breadcrumbSchema && (
        <script type="application/ld+json">{breadcrumbSchema}</script>
      )}
    </Helmet>
  );
}
