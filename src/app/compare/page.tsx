import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { getAircraft } from "@/data/aircraft";
import { comparisons, existingInsightComparisons } from "@/data/comparisons";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE = "Aircraft Comparisons: Private Jet, Turboprop and Piston Head-to-Heads";
const DESCRIPTION =
  "Head-to-head aircraft comparisons with side-by-side manufacturer-published specifications, mission fit, and pre-buy considerations for buyers and sellers.";

export const metadata = {
  title: { absolute: `${TITLE} · ${SITE_NAME}` },
  description: DESCRIPTION,
  alternates: { canonical: "/compare" },
  openGraph: { title: `${TITLE} · ${SITE_NAME}`, description: DESCRIPTION, url: "/compare", siteName: SITE_NAME, type: "website", locale: "en_US" },
};

export default function CompareHubPage() {
  const pageUrl = `${SITE_URL}/compare/`;
  const items = [
    ...comparisons.map((item) => {
      const a = getAircraft(item.aSlug);
      const b = getAircraft(item.bSlug);
      return { href: `/compare/${item.slug}`, name: `${a?.name ?? item.aSlug} vs ${b?.name ?? item.bSlug}` };
    }),
    ...existingInsightComparisons.map((item) => ({ href: item.href, name: item.label })),
  ];
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: TITLE,
            description: DESCRIPTION,
            url: pageUrl,
            isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Aircraft comparisons",
            numberOfItems: items.length,
            itemListElement: items.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.name,
              url: `${SITE_URL}${item.href}/`,
            })),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Comparisons", item: pageUrl },
            ],
          },
        ]}
      />
      <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.16em] text-slate">
        <Link href="/" className="hover:text-gold-bright">Home</Link>
        <span className="px-2">/</span>
        <span className="text-gold">Comparisons</span>
      </nav>
      <p className="kicker mt-6">Comparisons</p>
      <h1 className="mt-3 font-serif text-5xl text-ivory">Aircraft comparisons</h1>
      <p className="mt-5 max-w-3xl text-base leading-8 text-ivory-muted">
        Head-to-head comparisons for buyers narrowing a shortlist, from ultra-long-range jets to piston aircraft. Each
        comparison uses manufacturer-published specifications from the Calder aircraft directory and explains when each
        aircraft tends to fit a mission, plus pre-buy and resale considerations.
      </p>

      <section className="mt-12">
        <h2 className="font-serif text-4xl text-ivory">New head-to-head comparisons</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {comparisons.map((item) => {
            const a = getAircraft(item.aSlug);
            const b = getAircraft(item.bSlug);
            return (
              <Link key={item.slug} href={`/compare/${item.slug}`} className="panel block p-5 hover:border-gold">
                <p className="text-xs uppercase tracking-[0.16em] text-gold">{a?.category}</p>
                <h3 className="mt-2 font-serif text-3xl text-ivory">{a?.name} vs {b?.name}</h3>
                <p className="mt-3 text-sm leading-7 text-ivory-muted">{item.summary}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-4xl text-ivory">Comparison guides in Insights</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate">
          These in-depth comparison guides are published in Insights and remain the main comparison for each pair.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {existingInsightComparisons.map((item) => (
            <Link key={item.href} href={item.href} className="panel block p-5 hover:border-gold">
              <p className="text-xs uppercase tracking-[0.16em] text-gold">{item.classes}</p>
              <h3 className="mt-2 font-serif text-3xl text-ivory">{item.label}</h3>
              <p className="mt-3 text-sm leading-7 text-ivory-muted">{item.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="panel p-6">
          <h2 className="font-serif text-3xl text-ivory">Compare any models</h2>
          <p className="mt-4 text-sm leading-7 text-ivory-muted">
            Use the comparison tool to place models from the directory side by side, or browse by class.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/tools/compare" className="btn">Comparison tool</Link>
            <Link href="/aircraft" className="btn-ghost btn">Aircraft directory</Link>
          </div>
        </div>
        <div className="panel p-6">
          <h2 className="font-serif text-3xl text-ivory">Related guides</h2>
          <ul className="mt-4 space-y-2 text-sm leading-7">
            <li><Link href="/routes" className="text-gold-bright">Private jet route guides</Link></li>
            <li><Link href="/insights/how-to-buy-a-private-jet-complete-guide" className="text-gold-bright">How to buy a private jet: complete guide</Link></li>
            <li><Link href="/insights/aircraft-pre-buy-inspection-checklist-and-red-flags" className="text-gold-bright">Aircraft pre-buy inspection checklist and red flags</Link></li>
            <li><Link href="/insights/how-to-sell-an-aircraft-for-maximum-value" className="text-gold-bright">How to sell an aircraft for maximum value</Link></li>
          </ul>
        </div>
      </section>
    </div>
  );
}
