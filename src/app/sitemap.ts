import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://anjalipatel.dev",
      lastModified: new Date(),
    },
  ];
}