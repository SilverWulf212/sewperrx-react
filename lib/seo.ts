import type { Metadata } from "next";
import { site } from "@/content/site";

export type BuildMetadataArgs = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
};

function absoluteUrl(path: string = "/"): string {
  const base = site.url.replace(/\/$/, "");
  if (!path.startsWith("/")) path = `/${path}`;
  return `${base}${path}`;
}

function absoluteImage(image?: string): string {
  const img = image ?? site.ogImagePath ?? "/opengraph-image";
  if (/^https?:\/\//i.test(img)) return img;
  return absoluteUrl(img);
}

export function buildMetadata({
  title,
  description,
  path = "/",
  image,
}: BuildMetadataArgs = {}): Metadata {
  const fullTitle = title ? `${title} | ${site.brand}` : `${site.brand} — ${site.tagline}`;
  const desc = description ?? site.description;
  const url = absoluteUrl(path);
  const img = absoluteImage(image);

  return {
    metadataBase: new URL(site.url),
    title: fullTitle,
    description: desc,
    keywords: [...site.keywords],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      url,
      siteName: site.brand,
      title: fullTitle,
      description: desc,
      images: [
        {
          url: img,
          width: 1200,
          height: 630,
          alt: `${site.brand} — ${site.tagline}`,
        },
      ],
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [img],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}
