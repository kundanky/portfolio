import type { MetadataRoute } from "next";

const SITE_URL = "https://kundanky.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/projects/legal-clm`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/writing/advocates-act-irac-memo`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/projects/legal-case-system`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
