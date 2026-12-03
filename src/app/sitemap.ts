import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { projects } from "@/content/projects";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const home = locales.map((lang) => ({ url: `${siteUrl}/${lang}`, priority: 1 }));
  const pages = locales.flatMap((lang) =>
    projects.map((p) => ({ url: `${siteUrl}/${lang}/projects/${p.slug}`, priority: 0.7 })),
  );
  return [...home, ...pages];
}
