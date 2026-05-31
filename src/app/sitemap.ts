import type { MetadataRoute } from "next";

const baseUrl = "https://chinamotor.org";

const publicRoutes = [
  "",
  "/sourcing-risks",
  "/categories",
  "/categories/pump-motors",
  "/categories/fan-hvac-motors",
  "/verification-framework",
  "/knowledge-base",
  "/request-assessment",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return publicRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
