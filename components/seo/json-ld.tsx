import {
  organizationSchema,
  localBusinessSchema,
  websiteSchema,
  productSchema,
  serviceSchema,
  articleSchema,
  breadcrumbSchema,
  faqSchema,
} from "@/lib/schema";

type JsonLdProps = { data: unknown };

function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationLd() {
  return <JsonLd data={organizationSchema()} />;
}

export function LocalBusinessLd() {
  return <JsonLd data={localBusinessSchema()} />;
}

export function WebsiteLd() {
  return <JsonLd data={websiteSchema()} />;
}

export function ProductLd({ product }: { product: Parameters<typeof productSchema>[0] }) {
  return <JsonLd data={productSchema(product)} />;
}

export function ServiceLd({ service }: { service: Parameters<typeof serviceSchema>[0] }) {
  return <JsonLd data={serviceSchema(service)} />;
}

export function ArticleLd({ caseStudy }: { caseStudy: Parameters<typeof articleSchema>[0] }) {
  return <JsonLd data={articleSchema(caseStudy)} />;
}

export function FaqLd({ items }: { items: Parameters<typeof faqSchema>[0] }) {
  return <JsonLd data={faqSchema(items)} />;
}

export function BreadcrumbLd({ items }: { items: Parameters<typeof breadcrumbSchema>[0] }) {
  return <JsonLd data={breadcrumbSchema(items)} />;
}
