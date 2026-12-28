import { aircraftModels, categoryLabel } from "@/data/aircraft";
import { aircraftClasses } from "@/data/aircraftClasses";
import { comparisons } from "@/data/comparisons";
import { insights } from "@/data/insights";
import { routes } from "@/data/routes";
import { tools } from "@/data/tools";
import { getCornerstoneArticles } from "@/lib/cornerstone";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const CONSOLIDATED = ["how-to-buy-a-private-jet", "pre-buy-inspection-deep-dive"];

const link = (path: string, label: string, note?: string) =>
  `- [${label}](${SITE_URL}${path}/)${note ? `: ${note}` : ""}`;

export function GET() {
  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_TAGLINE}. Aircraft specifications, comparisons, route guides, planning tools, and buyer and seller guides for piston aircraft through ultra-long-range jets.`,
    "",
    "## Notes for citing this site",
    "",
    "- Specifications are published manufacturer figures. Each model page states the basis for its range figure.",
    "- Inventory pages are representative examples, not live listings.",
    "- Cost and value figures are illustrative planning figures, not quotes, appraisals, or transaction data.",
    "- Aircraft marked \"In development\" are not yet in service, and their published figures can change.",
    "- Calder Aviation makes no claims about its own transaction history.",
    `- Editorial standards & methodology: ${SITE_URL}/editorial-standards/`,
    `- Full disclosure: ${SITE_URL}/disclosure/`,
    "",
    "## Market intelligence",
    "",
    link("/market", "December 2026 Aircraft Market Intelligence Hub", "Dated buyer/seller evaluation framework, planning tools, class hubs, and tax/pre-buy/escrow guides"),
    "",
    "## Aircraft classes",
    "",
    ...aircraftClasses.map((item) => link(`/aircraft/class/${item.slug}`, item.name)),
    "",
    "## Aircraft models",
    "",
    ...aircraftModels.map((model) =>
      link(
        `/aircraft/${model.slug}`,
        model.name,
        `${categoryLabel(model.category)}${model.inDevelopment ? ". In development, not yet in service" : ""}`,
      ),
    ),
    "",
    "## Aircraft comparisons",
    "",
    ...comparisons.map((item) => link(`/compare/${item.slug}`, item.titleTag)),
    "",
    "## Buyer, seller, and owner guides",
    "",
    ...getCornerstoneArticles().map((item) => link(`/insights/${item.slug}`, item.title)),
    ...insights
      .filter((item) => !CONSOLIDATED.includes(item.slug))
      .map((item) => link(`/insights/${item.slug}`, item.title)),
    "",
    "## Planning tools",
    "",
    ...tools.map((tool) => link(tool.href, tool.name, tool.summary)),
    "",
    "## Route guides",
    "",
    ...routes.map((route) =>
      link(`/routes/${route.slug}`, `${route.originCity} to ${route.destinationCity}`),
    ),
    "",
    "## Company & methodology",
    "",
    link("/about", "About Calder Aviation", "Mission-first aircraft acquisitions, discreet sales, and fleet advisory across all classes"),
    link("/editorial-standards", "Editorial Standards & Data Methodology", "OEM specification sourcing, route range math, tool assumptions, and review cadence"),
    link("/advisory", "Advisory services"),
    link("/contact", "Contact"),
    link("/disclosure", "Disclosure"),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
