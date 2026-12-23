import { JsonLd } from "@/components/JsonLd";
import { tools } from "@/data/tools";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/** WebApplication + BreadcrumbList structured data for a single /tools/* page. */
export function ToolJsonLd({ href }: { href: (typeof tools)[number]["href"] }) {
  const tool = tools.find((item) => item.href === href);
  if (!tool) return null;
  const url = `${SITE_URL}${tool.href}/`;
  return (
    <JsonLd
      data={[
        {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: tool.name,
          description: tool.summary,
          url,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any (web browser)",
          browserRequirements: "Requires JavaScript",
          isAccessibleForFree: true,
          isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE_URL}/tools/` },
            { "@type": "ListItem", position: 3, name: tool.name, item: url },
          ],
        },
      ]}
    />
  );
}
