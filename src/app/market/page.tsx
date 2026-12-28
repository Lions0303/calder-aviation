import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { aircraftModels } from "@/data/aircraft";
import { aircraftClasses } from "@/data/aircraftClasses";
import { routes } from "@/data/routes";
import { tools } from "@/data/tools";
import { pageMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE = "December 2026 Aircraft Market Intelligence Hub";
const DESCRIPTION =
  "December 2026 private aircraft market intelligence hub: buyer and seller evaluation framework, interactive planning tools, aircraft class guides, and tax, pre-buy, and escrow resources.";

export const metadata = pageMetadata(TITLE, DESCRIPTION, "/market");

const pillars = [
  {
    index: "01",
    title: "Mission fit & realistic range margin",
    copy: "Start with your actual city pairs, passenger counts, and seasonal headwinds rather than headline brochure range. Test westbound and winter sectors with a clear reserve margin before locking in an aircraft class.",
    href: "/tools/range-planner",
    cta: "Open Range & Mission Planner",
  },
  {
    index: "02",
    title: "Pre-buy inspection windows & records",
    copy: "Year-end and Q1 MRO calendars tighten quickly. Buyers and sellers both benefit from auditing logbooks, airframe/engine program status, and inspection slot availability before signing a letter of intent.",
    href: "/insights/aircraft-pre-buy-inspection-checklist-and-red-flags",
    cta: "Review Pre-Buy Checklist Guide",
  },
  {
    index: "03",
    title: "Tax timing & state sales/use structure",
    copy: "Placed-in-service deadlines, qualified business-use documentation, depreciation schedules, and state sales/use tax exemptions all affect net acquisition cost and closing location. Coordinate aviation tax counsel early.",
    href: "/insights/business-aviation-bonus-depreciation-tax-guide",
    cta: "Read Bonus Depreciation Guide",
  },
  {
    index: "04",
    title: "Total ownership cost & utilization",
    copy: "Acquisition price is only part of the commitment. Compare fixed costs (crew, hangar, insurance, management), hourly reserves, and charter-vs-fractional breakeven across a realistic multi-year holding period.",
    href: "/tools/operating-cost",
    cta: "Model Operating Costs",
  },
];

const keyGuides = [
  {
    href: "/insights/how-to-buy-a-private-jet-complete-guide",
    category: "Buyer guide",
    title: "How to Buy a Private Jet: Complete Guide",
    note: "Step-by-step workflow from mission brief and LOI through pre-buy and closing.",
  },
  {
    href: "/insights/how-to-sell-an-aircraft-for-maximum-value",
    category: "Seller guide",
    title: "How to Sell an Aircraft for Maximum Value",
    note: "Pre-listing logbook preparation, positioning, buyer qualification, and closing discipline.",
  },
  {
    href: "/insights/business-aviation-bonus-depreciation-tax-guide",
    category: "Tax planning",
    title: "Business Aviation Bonus Depreciation Tax Guide",
    note: "Educational overview of U.S. business-use rules, MACRS, and placed-in-service timing.",
  },
  {
    href: "/insights/aircraft-sales-and-use-tax-by-state",
    category: "Tax planning",
    title: "Aircraft Sales and Use Tax by State",
    note: "Decision matrix covering delivery states, fly-away exemptions, and registration structure.",
  },
  {
    href: "/insights/aircraft-pre-buy-inspection-checklist-and-red-flags",
    category: "Technical diligence",
    title: "Aircraft Pre-Buy Inspection Checklist & Red Flags",
    note: "How to scope an independent pre-buy and handle airworthiness vs cosmetic discrepancies.",
  },
  {
    href: "/insights/aircraft-escrow-and-title-process",
    category: "Closing",
    title: "Aircraft Escrow and Title Process",
    note: "Title search, International Registry filings, escrow funding, and delivery mechanics.",
  },
  {
    href: "/insights/private-jet-operating-costs-by-class-2027",
    category: "Ownership cost",
    title: "Private Jet Operating Costs by Class",
    note: "How fixed and variable budgets scale from light jets to ultra-long-range cabins.",
  },
  {
    href: "/insights/charter-vs-fractional-vs-whole-ownership-breakeven",
    category: "Fleet strategy",
    title: "Charter vs Fractional vs Whole Ownership",
    note: "Framework for matching annual flight hours and schedule control to the right structure.",
  },
];

export default function MarketHubPage() {
  const pageUrl = `${SITE_URL}/market/`;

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
            datePublished: "2026-12-28",
            dateModified: "2026-12-28",
            isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
            publisher: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Market Intelligence", item: pageUrl },
            ],
          },
        ]}
      />

      <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.16em] text-slate">
        <Link href="/" className="hover:text-gold-bright">Home</Link>
        <span className="px-2">/</span>
        <span className="text-gold">Market Intelligence</span>
      </nav>

      <p className="kicker mt-6">Market Intelligence · Updated December 2026</p>
      <h1 className="mt-3 max-w-4xl font-serif text-5xl leading-tight text-ivory">
        December 2026 Aircraft Market Intelligence Hub
      </h1>
      <p className="mt-5 max-w-3xl text-base leading-8 text-ivory-muted">
        A structured starting point for principals, family offices, and aircraft owners evaluating
        an acquisition, sale, or fleet transition heading into 2027. Combine OEM-sourced directory
        data across {aircraftModels.length} aircraft models, {routes.length} nonstop route guides,
        and seven interactive planning tools with confidential advisory support.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/contact" className="btn">
          Request buyer or seller consultation
        </Link>
        <Link href="/tools/valuation" className="btn-ghost btn">
          Valuation snapshot
        </Link>
        <Link href="/tools/range-planner" className="btn-ghost btn">
          Range planner
        </Link>
      </div>

      <section className="mt-14">
        <p className="kicker">December 2026 decision framework</p>
        <h2 className="mt-3 font-serif text-4xl text-ivory">
          What disciplined buyers and sellers evaluate right now
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate">
          Rather than relying on headline market commentary, serious aircraft transactions turn on
          four verifiable factors: mission capability, inspection readiness, tax and closing
          structure, and multi-year ownership economics.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {pillars.map((pillar) => (
            <div key={pillar.index} className="panel flex flex-col justify-between p-6">
              <div>
                <p className="text-xs tracking-[0.2em] text-gold">{pillar.index}</p>
                <h3 className="mt-3 font-serif text-2xl text-ivory">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate">{pillar.copy}</p>
              </div>
              <Link href={pillar.href} className="mt-5 inline-block text-sm text-gold-bright">
                {pillar.cta} →
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="kicker">Interactive planning suite</p>
            <h2 className="mt-3 font-serif text-4xl text-ivory">
              Valuation, range, cost, and comparison tools
            </h2>
          </div>
          <Link href="/tools" className="text-sm text-gold-bright">
            All seven tools →
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <Link key={tool.href} href={tool.href} className="panel block p-5 hover:border-gold">
              <h3 className="font-serif text-2xl text-ivory">{tool.name}</h3>
              <p className="mt-3 text-sm leading-7 text-slate">{tool.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="kicker">Browse by segment</p>
            <h2 className="mt-3 font-serif text-4xl text-ivory">Aircraft class hubs</h2>
          </div>
          <Link href="/aircraft" className="text-sm text-gold-bright">
            Full {aircraftModels.length}-model directory →
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {aircraftClasses.map((cls) => {
            const count = aircraftModels.filter((m) => m.category === cls.category).length;
            return (
              <Link
                key={cls.slug}
                href={`/aircraft/class/${cls.slug}`}
                className="panel block p-5 hover:border-gold"
              >
                <p className="text-xs uppercase tracking-[0.16em] text-gold">
                  {count} {count === 1 ? "model" : "models"}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-ivory">{cls.name}</h3>
                <p className="mt-2 text-xs text-slate">View OEM specs &amp; class guide</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="kicker">Core briefings</p>
            <h2 className="mt-3 font-serif text-4xl text-ivory">Buyer, seller, and tax guides</h2>
          </div>
          <Link href="/insights" className="text-sm text-gold-bright">
            All insights →
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {keyGuides.map((guide) => (
            <Link key={guide.href} href={guide.href} className="panel block p-5 hover:border-gold">
              <p className="text-xs uppercase tracking-[0.16em] text-gold">{guide.category}</p>
              <h3 className="mt-2 font-serif text-2xl text-ivory">{guide.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate">{guide.note}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="panel p-6">
          <p className="kicker">Mission &amp; comparison hubs</p>
          <h2 className="mt-3 font-serif text-3xl text-ivory">Routes and head-to-heads</h2>
          <p className="mt-3 text-sm leading-7 text-ivory-muted">
            Verify which aircraft cover specific city pairs nonstop or review side-by-side model
            comparisons built from manufacturer-published specifications.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/routes" className="btn">
              Browse {routes.length} route guides
            </Link>
            <Link href="/compare" className="btn-ghost btn">
              Aircraft comparisons
            </Link>
          </div>
        </div>
        <div className="panel p-6">
          <p className="kicker">Methodology &amp; standards</p>
          <h2 className="mt-3 font-serif text-3xl text-ivory">Verified sourcing, zero hype</h2>
          <p className="mt-3 text-sm leading-7 text-ivory-muted">
            Specifications reflect manufacturer-published figures, planning tools state their
            assumptions, and educational tax or legal guides are not professional advice.
          </p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm">
            <Link href="/editorial-standards" className="text-gold-bright hover:underline">
              Editorial Standards →
            </Link>
            <Link href="/about" className="text-gold-bright hover:underline">
              About Calder Aviation →
            </Link>
            <Link href="/disclosure" className="text-gold-bright hover:underline">
              Advisory Disclosure →
            </Link>
          </div>
        </div>
      </section>

      <aside className="panel mt-14 p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="kicker">Confidential buyer &amp; seller desk</p>
            <h2 className="mt-3 max-w-2xl font-serif text-4xl text-ivory">
              Ready to evaluate a specific mission or aircraft?
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate">
              Share your target city pairs, timeline, or current tail number for a confidential
              acquisition brief or pre-listing valuation discussion. You can also email{" "}
              <a href="mailto:advisory@calderaviation.com" className="text-gold-bright">
                advisory@calderaviation.com
              </a>
              .
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn">
              Contact the advisory desk
            </Link>
            <Link href="/advisory" className="btn-ghost btn">
              How engagements work
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
