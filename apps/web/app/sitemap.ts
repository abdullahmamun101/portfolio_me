import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return ["", "/projects", "/about", "/contact"].map((path) => ({ url: `${base.replace(/\/$/, "")}${path}`, lastModified: new Date() }));
}
