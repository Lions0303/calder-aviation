import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import { tools } from "@/data/tools";
import { pageMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata = pageMetadata(
  "Interactive Tools",
  "Private aviation planning tools for range, operating cost, comparison, ownership break-even, tax depreciation, pre-buy inspection, and valuation.",
  "/tools",
);

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Interactive Tools",
            description:
              "Private aviation planning tools for range, operating cost, comparison, ownership break-even, tax depreciation, pre-buy inspection, and valuation.",
            url: `${SITE_URL}/tools/`,
            isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: tools.map((tool, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: tool.name,
                url: `${SITE_URL}${tool.href}/`,
              })),
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE_URL}/tools/` },
            ],
          },
        ]}
      />
      <p className="kicker">Tools</p>
      <h1 className="mt-3 font-serif text-5xl text-ivory">Planning instruments</h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">
        Each tool runs in the browser. Results are planning illustrations for discussion
        with the advisory desk, not operational releases, appraisals, or tax advice.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {tools.map((tool, index) => (
          <Link key={tool.href} href={tool.href} className="panel block p-6 hover:border-gold">
            <p className="text-xs tracking-[0.18em] text-gold">0{index + 1}</p>
            <h2 className="mt-3 font-serif text-3xl text-ivory">{tool.name}</h2>
            <p className="mt-3 text-sm leading-7 text-slate">{tool.summary}</p>
          </Link>
        ))}
      </div>
      <section className="panel mt-14 p-6" aria-labelledby="routes-and-comparisons">
        <h2 id="routes-and-comparisons" className="font-serif text-3xl text-ivory">Routes and comparisons</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate">
          See which aircraft can fly popular city pairs nonstop, and compare shortlisted models head to head.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/routes" className="btn">Private jet route guides</Link>
          <Link href="/compare" className="btn-ghost btn">Aircraft comparisons</Link>
        </div>
      </section>
    </div>
  );
}
