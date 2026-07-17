import { SITE_URL } from "@/lib/site";
import { counties } from "@/lib/counties";
import { cities } from "@/lib/cities";
import { neighborhoods } from "@/lib/neighborhoods";
import { guides } from "@/lib/guides";

export default function sitemap() {
  const now = new Date();
  const staticPages = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/get-offer", priority: 0.9, changeFrequency: "monthly" },
    { path: "/how-it-works", priority: 0.9, changeFrequency: "monthly" },
    { path: "/locations", priority: 0.8, changeFrequency: "monthly" },
    { path: "/resources", priority: 0.8, changeFrequency: "weekly" },
    { path: "/faq", priority: 0.8, changeFrequency: "monthly" },
    { path: "/about", priority: 0.6, changeFrequency: "yearly" },
    { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
    { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
  ];

  return [
    ...staticPages.map((p) => ({
      url: `${SITE_URL}${p.path}`,
      lastModified: now,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...guides.map((g) => ({
      url: `${SITE_URL}/resources/${g.slug}`,
      lastModified: g.updated,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
    ...counties.map((c) => ({
      url: `${SITE_URL}/county/${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
    ...cities.map((c) => ({
      url: `${SITE_URL}/city/${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
    ...neighborhoods.map((n) => ({
      url: `${SITE_URL}/philadelphia/${n.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
  ];
}
