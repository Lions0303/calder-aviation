import type { MetadataRoute } from "next";
import { aircraftModels } from "@/data/aircraft";
import { aircraftClasses } from "@/data/aircraftClasses";
import { insights } from "@/data/insights";
import { cornerstoneCatalog } from "@/lib/cornerstone";
import { inventory } from "@/data/inventory";
import { tools } from "@/data/tools";
import { routes } from "@/data/routes";
import { comparisons } from "@/data/comparisons";
import { SITE_URL } from "@/lib/site";

/** Static routes added or updated on 2026-12-28. */
const STATIC_UPDATED_2026_12_28: string[] = [
  "",
  "/about",
  "/editorial-standards",
  "/market",
  "/compare",
];

/** Tool pages updated on 2026-12-28. */
const TOOLS_UPDATED_2026_12_28: string[] = [
  "/tools/valuation",
  "/tools/range-planner",
  "/tools/operating-cost",
  "/tools/compare",
];

/** Model pages with corrected cabin dimensions. */
const MODELS_UPDATED_2026_12_25 = ["gulfstream-g280", "gulfstream-g550"];

/** Older guides consolidated into cornerstone guides (noindex redirect pages). */
const CONSOLIDATED_INSIGHT_SLUGS = ["how-to-buy-a-private-jet", "pre-buy-inspection-deep-dive"];

export const dynamic = "force-static";

function absoluteUrl(path: string): string {
  if (!path || path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.endsWith("/") ? path : `${path}/`}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/editorial-standards",
    "/market",
    "/inventory",
    "/aircraft",
    "/tools",
    "/insights",
    "/routes",
    "/compare",
    "/advisory",
    "/contact",
    "/privacy",
    "/terms",
    "/disclosure",
  ].map((path) => ({
    url: absoluteUrl(path),
    lastModified: new Date(STATIC_UPDATED_2026_12_28.includes(path) ? "2026-12-28" : "2026-12-23"),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : path === "/market" ? 0.9 : 0.8,
  }));

  return [
    ...staticRoutes,
    ...inventory.map((listing) => ({
      url: absoluteUrl(`/inventory/${listing.slug}`),
      lastModified: new Date("2026-12-23"),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...aircraftClasses.map((item) => ({
      url: absoluteUrl(`/aircraft/class/${item.slug}`),
      lastModified: new Date("2026-12-23"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...aircraftModels.map((model) => ({
      url: absoluteUrl(`/aircraft/${model.slug}`),
      lastModified: new Date(MODELS_UPDATED_2026_12_25.includes(model.slug) ? "2026-12-25" : "2026-12-23"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...routes.map((route) => ({
      url: absoluteUrl(`/routes/${route.slug}`),
      lastModified: new Date("2026-12-28"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...comparisons.map((item) => ({
      url: absoluteUrl(`/compare/${item.slug}`),
      lastModified: new Date("2026-12-23"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...tools.map((tool) => ({
      url: absoluteUrl(tool.href),
      lastModified: new Date(TOOLS_UPDATED_2026_12_28.includes(tool.href) ? "2026-12-28" : "2026-12-23"),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...insights
      .filter((article) => !CONSOLIDATED_INSIGHT_SLUGS.includes(article.slug))
      .map((article) => ({
        url: absoluteUrl(`/insights/${article.slug}`),
        lastModified: new Date(article.date),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    ...cornerstoneCatalog.map((article) => ({
      url: absoluteUrl(`/insights/${article.slug}`),
      lastModified: new Date("2026-12-23"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
