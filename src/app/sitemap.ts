import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/business";
import { articles } from "@/lib/articles";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";
import { cities } from "@/lib/cities";

const url = (path: string) => `${SITE_URL}${path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: url("/"), lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: url("/services"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/collections"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/custom-cabinets"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/builders"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/faq"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/privacy"), lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: url("/projects"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/resources"), lastModified: now, changeFrequency: "weekly", priority: 0.6 },
  ];

  const articlePages: MetadataRoute.Sitemap = articles.map((a) => ({
    url: url(`/resources/${a.slug}`),
    lastModified: new Date(a.updated),
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  const servicePages: MetadataRoute.Sitemap = services.map((s) => ({
    url: url(`/services/${s.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const cityPages: MetadataRoute.Sitemap = cities.map((c) => ({
    url: url(`/custom-cabinets/${c.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const projectPages: MetadataRoute.Sitemap = projects.map((p) => ({
    url: url(`/projects/${p.slug}`),
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  return [...staticPages, ...servicePages, ...cityPages, ...projectPages, ...articlePages];
}
