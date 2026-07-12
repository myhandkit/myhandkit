import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://myhandkit.com";
  const routes = [
    "",
    "/tip-calculator",
    "/age-calculator",
    "/word-counter",
    "/password-generator",
    "/percentage-calculator",
    "/unit-converter",
    "/bmi-calculator",
    "/about",
    "/privacy-policy",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));
}
