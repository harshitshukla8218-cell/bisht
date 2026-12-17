import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "shop", "our-story", "himalayan-roots", "reviews", "contact", "faq", "shipping", "refunds", "privacy", "terms"];
  return routes.map((route) => ({
    url: `https://bisht-sepia.vercel.app/${route}`,
    lastModified: new Date(),
  }));
}
