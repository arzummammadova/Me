import type { MetadataRoute } from "next";
import { LOCALES, localeUrl, pageAlternates } from "@/lib/seo";
import { portfolioProjects, projectSlug } from "@/data/site";
import { articleIds } from "@/data/profile";

const staticPaths = ["", "/about", "/projects", "/services", "/why-me", "/blog", "/prompts", "/contact", "/cv"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...staticPaths,
    ...portfolioProjects.map((p) => "/projects/" + projectSlug(p.id)),
    ...articleIds.map((id) => "/blog/" + id),
  ];
  const lastModified = new Date();
  return paths.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: localeUrl(locale, path),
      lastModified,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : path === "/projects" || path === "/about" ? 0.9 : 0.7,
      alternates: { languages: pageAlternates(locale, path).languages },
    })),
  );
}
