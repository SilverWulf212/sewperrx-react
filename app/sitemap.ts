import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { products } from "@/content/products";
import { services } from "@/content/services";
import { caseStudies } from "@/content/case-studies";
import { parishes } from "@/content/parishes";

type SlugItem = { slug: string };

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const now = new Date();
  const url = (path: string) => `${base}${path.startsWith("/") ? path : `/${path}`}`;

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: url("/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: url("/about"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: url("/products/sewper-rx"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: url("/services"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: url("/case-studies"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: url("/service-area"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: url("/contact"),
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];

  const productEntries: MetadataRoute.Sitemap = (products as SlugItem[]).map((p) => ({
    url: url(`/products/${p.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const serviceEntries: MetadataRoute.Sitemap = (services as SlugItem[]).map((s) => ({
    url: url(`/services/${s.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const caseStudyEntries: MetadataRoute.Sitemap = (caseStudies as SlugItem[]).map((c) => ({
    url: url(`/case-studies/${c.slug}`),
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  const parishEntries: MetadataRoute.Sitemap = (parishes as SlugItem[]).map((p) => ({
    url: url(`/service-area/${p.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    ...staticEntries,
    ...productEntries,
    ...serviceEntries,
    ...caseStudyEntries,
    ...parishEntries,
  ];
}
