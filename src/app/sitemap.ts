import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/business";
import { articles } from "@/lib/articles";
import { projects } from "@/lib/projects";

const url = (path: string) => `${SITE_URL}${path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: url("/"), lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: url("/projects"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/resources"), lastModified: now, changeFrequency: "weekly", priority: 0.6 },
  ];

  const articlePages: MetadataRoute.Sitemap = articles.map((a) => ({
    url: url(`/resources/${a.slug}`),
    lastModified: new Date(a.updated),
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  const projectPages: MetadataRoute.Sitemap = projects.map((p) => ({
    url: url(`/projects/${p.slug}`),
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  return [...staticPages, ...projectPages, ...articlePages];
}
