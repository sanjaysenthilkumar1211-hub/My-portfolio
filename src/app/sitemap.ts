import type { MetadataRoute } from "next";
import { allNavRoutes } from "@/content";
import { getSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();

  return allNavRoutes.map((route) => ({
    url: route.href === "/" ? baseUrl : `${baseUrl}${route.href}`,
    changeFrequency: route.href === "/" || route.href === "/work" ? "weekly" : "monthly",
    priority: route.href === "/" ? 1 : route.href.startsWith("/work") ? 0.85 : 0.75,
  }));
}

