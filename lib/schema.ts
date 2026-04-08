import { site } from "@/content/site";

// Loose types — content layer is owned by another agent.
type ProductLike = {
  slug: string;
  name: string;
  description?: string;
  image?: string;
  brand?: string;
  category?: string;
  identifier?: string;
};

type ServiceLike = {
  slug: string;
  name: string;
  description?: string;
  serviceType?: string;
  areaServed?: string[];
};

type CaseStudyLike = {
  slug: string;
  title?: string;
  headline?: string;
  name?: string;
  excerpt?: string;
  description?: string;
  image?: string;
  author?: string;
  datePublished?: string;
  publishedAt?: string;
};

type FaqItem = { question: string; answer: string };
type BreadcrumbItem = { name: string; url: string };

function absoluteUrl(path: string = "/"): string {
  const base = site.url.replace(/\/$/, "");
  if (!path) return base;
  if (/^https?:\/\//i.test(path)) return path;
  if (!path.startsWith("/")) path = `/${path}`;
  return `${base}${path}`;
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}#organization`,
    name: site.parentName ?? "Reliant Water Technologies",
    legalName: site.legalName,
    url: site.url,
    logo: absoluteUrl("/logo.png"),
    description: site.description,
    foundingDate: site.founded,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: site.phone,
        email: site.email,
        contactType: "sales",
        areaServed: ["US-LA", "US-TX"],
        availableLanguage: ["English"],
      },
    ],
    sameAs: [] as string[],
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}#localbusiness`,
    name: `${site.legalName} — ${site.brand}`,
    image: absoluteUrl(site.ogImagePath ?? "/opengraph-image"),
    url: site.url,
    telephone: site.phone,
    email: site.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.hqAddress.street,
      addressLocality: site.hqAddress.city,
      addressRegion: site.hqAddress.state,
      postalCode: site.hqAddress.zip,
      addressCountry: site.hqAddress.country ?? "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 30.0205,
      longitude: -89.9876,
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Louisiana" },
      { "@type": "AdministrativeArea", name: "Texas" },
    ],
    openingHoursSpecification: site.hours
      ? [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "17:00",
          },
        ]
      : undefined,
  };
}

export function productSchema(product: ProductLike) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description ?? site.description,
    image: product.image ? absoluteUrl(product.image) : absoluteUrl(site.ogImagePath ?? "/opengraph-image"),
    category: product.category ?? "Wastewater Treatment",
    brand: {
      "@type": "Brand",
      name: product.brand ?? site.brand,
    },
    manufacturer: {
      "@type": "Organization",
      name: site.parentName ?? "Reliant Water Technologies",
    },
    identifier: product.identifier ?? site.patentNumber,
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Patent Number",
        value: site.patentNumber,
      },
    ],
  };
}

export function serviceSchema(service: ServiceLike) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description ?? site.description,
    serviceType: service.serviceType ?? service.name,
    provider: {
      "@type": "Organization",
      name: site.legalName,
      url: site.url,
    },
    areaServed: (service.areaServed ?? ["Louisiana", "Texas"]).map((a) => ({
      "@type": "AdministrativeArea",
      name: a,
    })),
  };
}

export function articleSchema(caseStudy: CaseStudyLike) {
  const headline = caseStudy.headline ?? caseStudy.title ?? caseStudy.name ?? "";
  const datePublished = caseStudy.datePublished ?? caseStudy.publishedAt ?? new Date().toISOString();
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description: caseStudy.excerpt ?? caseStudy.description ?? "",
    image: caseStudy.image
      ? absoluteUrl(caseStudy.image)
      : absoluteUrl(site.ogImagePath ?? "/opengraph-image"),
    datePublished,
    author: {
      "@type": "Organization",
      name: caseStudy.author ?? site.legalName,
    },
    publisher: {
      "@type": "Organization",
      name: site.parentName ?? "Reliant Water Technologies",
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/logo.png"),
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/case-studies/${caseStudy.slug}`),
    },
  };
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.url),
    })),
  };
}

export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}#website`,
    name: site.brand,
    url: site.url,
    description: site.description,
    publisher: {
      "@id": `${site.url}#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${site.url}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}
