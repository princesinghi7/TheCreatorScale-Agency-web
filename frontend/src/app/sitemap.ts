import type { MetadataRoute } from "next";
import { nav } from "@/utils/content";
import { siteUrl } from "@/utils/siteUrl";

export default function sitemap(): MetadataRoute.Sitemap {
  return nav.map(([, path]) => ({
    url: new URL(path, `${siteUrl}/`).toString(),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
