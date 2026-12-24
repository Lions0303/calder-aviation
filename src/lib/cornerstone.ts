import fs from "node:fs";
import path from "node:path";
import { cache } from "react";

export type CornerstoneMeta = {
  slug: string;
  file: string;
  category: string;
  toolHref: string;
  toolLabel: string;
};

export type CornerstoneArticle = CornerstoneMeta & {
  titleTag: string;
  metaDescription: string;
  title: string;
  dek: string;
  readTime: string;
  updated: string;
  body: string;
  faqs: { question: string; answer: string }[];
  headings: { id: string; text: string }[];
};

export const cornerstoneCatalog: CornerstoneMeta[] = [
  {
    slug: "how-to-buy-a-private-jet-complete-guide",
    file: "how-to-buy-a-private-jet-complete-guide.md",
    category: "Acquisition",
    toolHref: "/tools/range-planner",
    toolLabel: "Range planner",
  },
  {
    slug: "private-jet-operating-costs-by-class-2027",
    file: "private-jet-operating-costs-by-class-2027.md",
    category: "Operating costs",
    toolHref: "/tools/operating-cost",
    toolLabel: "Operating cost calculator",
  },
  {
    slug: "charter-vs-fractional-vs-whole-ownership-breakeven",
    file: "charter-vs-fractional-vs-whole-ownership-breakeven.md",
    category: "Ownership",
    toolHref: "/tools/ownership-breakeven",
    toolLabel: "Ownership break-even",
  },
  {
    slug: "aircraft-pre-buy-inspection-checklist-and-red-flags",
    file: "aircraft-pre-buy-inspection-checklist-and-red-flags.md",
    category: "Inspection",
    toolHref: "/tools/pre-buy-checklist",
    toolLabel: "Pre-buy checklist",
  },
  {
    slug: "business-aviation-bonus-depreciation-tax-guide",
    file: "business-aviation-bonus-depreciation-tax-guide.md",
    category: "Tax",
    toolHref: "/tools/tax-depreciation",
    toolLabel: "Tax depreciation estimator",
  },
  {
    slug: "gulfstream-g650er-vs-bombardier-global-7500-buyers-comparison",
    file: "gulfstream-g650er-vs-bombardier-global-7500-buyers-comparison.md",
    category: "Comparison",
    toolHref: "/tools/compare?models=gulfstream-g650er,bombardier-global-7500",
    toolLabel: "Compare these aircraft",
  },
  {
    slug: "how-to-sell-an-aircraft-for-maximum-value",
    file: "how-to-sell-an-aircraft-for-maximum-value.md",
    category: "Selling",
    toolHref: "/tools/valuation",
    toolLabel: "Aircraft valuation",
  },
  {
    slug: "how-much-does-a-private-jet-cost",
    file: "how-much-does-a-private-jet-cost.md",
    category: "Costs",
    toolHref: "/tools/valuation",
    toolLabel: "Aircraft valuation",
  },
  {
    slug: "pilatus-pc-12-ngx-vs-beechcraft-king-air-360",
    file: "pilatus-pc-12-ngx-vs-beechcraft-king-air-360.md",
    category: "Comparison",
    toolHref: "/tools/compare?models=pilatus-pc-12-ngx,beechcraft-king-air-360",
    toolLabel: "Compare these aircraft",
  },
  {
    slug: "embraer-phenom-300e-vs-cessna-citation-cj4-gen2",
    file: "embraer-phenom-300e-vs-cessna-citation-cj4-gen2.md",
    category: "Comparison",
    toolHref: "/tools/compare?models=embraer-phenom-300e,cessna-citation-cj4-gen2",
    toolLabel: "Compare these aircraft",
  },
  {
    slug: "cessna-citation-latitude-vs-embraer-praetor-500",
    file: "cessna-citation-latitude-vs-embraer-praetor-500.md",
    category: "Comparison",
    toolHref: "/tools/compare?models=cessna-citation-latitude,embraer-praetor-500",
    toolLabel: "Compare these aircraft",
  },
  {
    slug: "how-to-choose-an-aircraft-broker",
    file: "how-to-choose-an-aircraft-broker.md",
    category: "Advisory",
    toolHref: "/tools/valuation",
    toolLabel: "Aircraft valuation",
  },
  {
    slug: "aircraft-records-and-logbooks-guide",
    file: "aircraft-records-and-logbooks-guide.md",
    category: "Records",
    toolHref: "/tools/pre-buy-checklist",
    toolLabel: "Pre-buy checklist",
  },
  {
    slug: "aircraft-escrow-and-title-process",
    file: "aircraft-escrow-and-title-process.md",
    category: "Transaction",
    toolHref: "/tools/pre-buy-checklist",
    toolLabel: "Pre-buy checklist",
  },
  {
    slug: "private-jet-financing-guide",
    file: "private-jet-financing-guide.md",
    category: "Financing",
    toolHref: "/tools/valuation",
    toolLabel: "Aircraft valuation",
  },
  {
    slug: "aircraft-management-vs-in-house-flight-department",
    file: "aircraft-management-vs-in-house-flight-department.md",
    category: "Ownership",
    toolHref: "/tools/ownership-breakeven",
    toolLabel: "Ownership break-even",
  },
  {
    slug: "aircraft-sales-and-use-tax-by-state",
    file: "aircraft-sales-and-use-tax-by-state.md",
    category: "Tax",
    toolHref: "/tools/tax-depreciation",
    toolLabel: "Tax depreciation estimator",
  },
  {
    slug: "private-jet-range-explained",
    file: "private-jet-range-explained.md",
    category: "Aircraft research",
    toolHref: "/tools/range-planner",
    toolLabel: "Range planner",
  },
];

function frontmatterValue(block: string, key: string): string {
  const match = block.match(new RegExp(`^${key}:\\s*\"([\\s\\S]*?)\"\\s*$`, "m"));
  return match?.[1]?.trim() ?? "";
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function plainText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function parseArticle(meta: CornerstoneMeta): CornerstoneArticle {
  const raw = fs.readFileSync(path.join(process.cwd(), "src/content/insights", meta.file), "utf8");
  const parts = raw.split("---");
  const frontmatter = parts[1] ?? "";
  const markdown = parts.slice(2).join("---").trim();
  const lines = markdown.split("\n");
  const title = lines.find((line) => line.startsWith("# "))?.replace(/^#\s+/, "") ?? meta.slug;
  const byline = lines.find((line) => line.startsWith("*By ")) ?? "";
  const readTimeRaw = byline.match(/Estimated reading time:\s*([^*]+)/)?.[1]?.trim() ?? "10 minutes";
  const readTime = readTimeRaw.replace(/minutes?/i, "min");
  const bodyStart = lines.findIndex((line, index) => index > 0 && line.trim() !== "" && !line.startsWith("# ") && !line.startsWith("*By "));
  const body = lines.slice(Math.max(bodyStart, 0)).join("\n").trim();
  const headings = [...body.matchAll(/^##\s+(.+)$/gm)].map((match) => ({
    id: slugifyHeading(match[1]),
    text: match[1],
  }));

  const faqStart = body.indexOf("## Frequently Asked Questions");
  const faqs: { question: string; answer: string }[] = [];
  if (faqStart >= 0) {
    const faqBlock = body.slice(faqStart).split("\n---")[0];
    const chunks = faqBlock.split(/^###\s+/m).slice(1);
    for (const chunk of chunks) {
      const [question, ...rest] = chunk.split("\n");
      faqs.push({
        question: question.trim(),
        answer: plainText(rest.join("\n")),
      });
    }
  }

  const firstParagraph = body
    .split("\n\n")
    .map((block) => block.trim())
    .find((block) => block && !block.startsWith("#") && !block.startsWith(">") && !block.startsWith("*"));

  return {
    ...meta,
    titleTag: frontmatterValue(frontmatter, "title_tag"),
    metaDescription: frontmatterValue(frontmatter, "meta_description"),
    title,
    dek: plainText(firstParagraph ?? ""),
    readTime,
    updated: "December 2026",
    body,
    faqs,
    headings,
  };
}

export const getCornerstoneArticles = cache((): CornerstoneArticle[] => {
  return cornerstoneCatalog.map(parseArticle);
});

export const getCornerstone = cache((slug: string): CornerstoneArticle | undefined => {
  const meta = cornerstoneCatalog.find((article) => article.slug === slug);
  return meta ? parseArticle(meta) : undefined;
});
