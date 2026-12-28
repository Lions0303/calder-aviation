import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { aircraftModels } from "@/data/aircraft";
import { aircraftClasses } from "@/data/aircraftClasses";
import { pageMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE = "About Calder Aviation";
const DESCRIPTION =
  "Independent aircraft acquisition, discreet brokerage sales, and fleet advisory across piston, turboprop, and business jet classes, built on mission-first diligence and OEM-sourced data.";

export const metadata = pageMetadata(TITLE, DESCRIPTION, "/about");

const principles = [
  {
    index: "01",
    title: "Mission before metal",
    copy: "Every acquisition or fleet review starts with real city pairs, passenger loads, runway limits, and annual utilization — not an available tail number or a brochure range figure.",
  },
  {
    index: "02",
    title: "Written, conflict-clear mandates",
    copy: "Representation, scope, and compensation are documented in writing before substantive negotiations begin. The advisory recommendation is always allowed to be 'do not buy' or 'wait.'",
  },
  {
    index: "03",
    title: "Technical diligence first",
    copy: "Logbook completeness, maintenance program transferability, damage history, and pre-buy inspection findings drive valuation and negotiation rather than asking prices.",
  },
  {
    index: "04",
    title: "Transparent, OEM-sourced reference data",
    copy: "Specifications published across calderaviation.com come from manufacturer documentation, representative inventory is labeled clearly, and planning tools state their assumptions openly.",
  },
];

export default function AboutPage() {
  const pageUrl = `${SITE_URL}/about/`;

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: TITLE,
            description: DESCRIPTION,
            url: pageUrl,
            dateModified: "2026-12-28",
            isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
            mainEntity: {
              "@type": "Organization",
              name: SITE_NAME,
              url: `${SITE_URL}/`,
              email: "advisory@calderaviation.com",
              description:
                "Global private aviation brokerage and advisory for aircraft acquisitions, sales, and fleet planning across piston, turboprop, and business jet classes.",
              areaServed: "Worldwide",
              knowsAbout: [
                "Private aircraft acquisitions",
                "Aircraft brokerage and discreet sales",
                "Pre-buy inspection planning",
                "Business aviation operating costs",
                "Fleet and mission planning",
              ],
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "About", item: pageUrl },
            ],
          },
        ]}
      />

      <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.16em] text-slate">
        <Link href="/" className="hover:text-gold-bright">Home</Link>
        <span className="px-2">/</span>
        <span className="text-gold">About</span>
      </nav>

      <p className="kicker mt-6">About Calder Aviation</p>
      <h1 className="mt-3 max-w-4xl font-serif text-5xl leading-tight text-ivory">
        Mission-first aircraft acquisitions, sales, and advisory across every class
      </h1>
      <p className="mt-5 max-w-3xl text-base leading-8 text-ivory-muted">
        Calder Aviation advises principals, owner-pilots, family offices, and corporate flight
        departments on buying, selling, and evaluating private aircraft. Our scope spans single-engine
        pistons and turboprops through light, midsize, super-midsize, large-cabin, and ultra-long-range
        business jets.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/contact" className="btn">
          Start a confidential inquiry
        </Link>
        <Link href="/advisory" className="btn-ghost btn">
          Advisory mandates
        </Link>
        <Link href="/editorial-standards" className="btn-ghost btn">
          Editorial standards
        </Link>
      </div>

      <section className="mt-14">
        <p className="kicker">How we work</p>
        <h2 className="mt-3 font-serif text-4xl text-ivory">Four operating principles</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {principles.map((item) => (
            <div key={item.index} className="panel p-6">
              <p className="text-xs tracking-[0.2em] text-gold">{item.index}</p>
              <h3 className="mt-3 font-serif text-2xl text-ivory">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate">{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="panel p-6">
          <p className="kicker">For buyers</p>
          <h2 className="mt-3 font-serif text-3xl text-ivory">Structured acquisition representation</h2>
          <p className="mt-4 text-sm leading-7 text-ivory-muted">
            Buying an aircraft involves far more than locating a listing. We work with purchasers to
            translate mission profiles into a disciplined model shortlist, screen both public and
            off-market serial numbers, coordinate technical records review and pre-buy inspection
            scope, and manage negotiation through escrow and registry closing.
          </p>
          <ul className="mt-4 space-y-2 text-sm leading-7 text-slate">
            <li>• Mission and range screening across all {aircraftModels.length} directory models</li>
            <li>• Total ownership cost and charter-vs-ownership modeling</li>
            <li>• Letter of intent structure, pre-buy oversight, and closing file discipline</li>
          </ul>
          <Link href="/contact" className="mt-6 inline-block text-sm text-gold-bright">
            Discuss a buyer mandate →
          </Link>
        </div>

        <div className="panel p-6">
          <p className="kicker">For sellers</p>
          <h2 className="mt-3 font-serif text-3xl text-ivory">Prepared, discreet aircraft sales</h2>
          <p className="mt-4 text-sm leading-7 text-ivory-muted">
            Well-prepared aircraft hold value better during diligence. Before an aircraft is introduced
            to the market, we help owners organize maintenance records, reconcile configuration and
            program status, establish evidence-based pricing expectations, and determine whether a
            discreet off-market introduction or broader exposure fits the owner&apos;s goals.
          </p>
          <ul className="mt-4 space-y-2 text-sm leading-7 text-slate">
            <li>• Pre-listing logbook, pedigree, and maintenance-program review</li>
            <li>• Confidential desk valuation and market positioning</li>
            <li>• Qualified buyer screening and structured LOI-to-closing execution</li>
          </ul>
          <Link href="/contact" className="mt-6 inline-block text-sm text-gold-bright">
            Request a confidential seller review →
          </Link>
        </div>
      </section>

      <section className="mt-14">
        <p className="kicker">All aircraft classes</p>
        <h2 className="mt-3 font-serif text-4xl text-ivory">Full-spectrum coverage</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate">
          Whether you are stepping into your first owner-flown piston or turboprop or evaluating an
          intercontinental cabin, Calder Aviation maintains OEM-sourced reference pages across every
          class in our directory.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {aircraftClasses.map((cls) => (
            <Link
              key={cls.slug}
              href={`/aircraft/class/${cls.slug}`}
              className="panel block p-5 hover:border-gold"
            >
              <h3 className="font-serif text-2xl text-ivory">{cls.name}</h3>
              <p className="mt-2 text-xs uppercase tracking-[0.14em] text-gold">
                Explore class guide
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="panel mt-14 p-8">
        <p className="kicker">Data &amp; disclosure standards</p>
        <h2 className="mt-3 font-serif text-3xl text-ivory">How we source and label information</h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-ivory-muted">
          Specifications on this site are compiled from published manufacturer sources with stated
          range assumptions. Aircraft still in development are clearly flagged as not yet in service.
          Representative inventory listings are illustrative brokerage examples rather than live MLS
          feeds, and planning tools provide orientation rather than formal appraisals or tax advice.
        </p>
        <div className="mt-6 flex flex-wrap gap-4 text-sm">
          <Link href="/editorial-standards" className="text-gold-bright hover:underline">
            Read Editorial Standards &amp; Methodology
          </Link>
          <Link href="/disclosure" className="text-gold-bright hover:underline">
            Read Advisory Disclosure
          </Link>
          <Link href="/market" className="text-gold-bright hover:underline">
            Open Market Intelligence Hub
          </Link>
        </div>
      </section>

      <aside className="mt-14 flex flex-col gap-6 border-t border-line pt-12 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="kicker">Confidential advisory desk</p>
          <h2 className="mt-3 max-w-2xl font-serif text-4xl text-ivory">
            Buying, selling, or evaluating your next aircraft?
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate">
            Send a brief through the confidential desk or write directly to{" "}
            <a href="mailto:advisory@calderaviation.com" className="text-gold-bright">
              advisory@calderaviation.com
            </a>
            .
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="btn">
            Contact the desk
          </Link>
          <Link href="/tools" className="btn-ghost btn">
            Open planning tools
          </Link>
        </div>
      </aside>
    </div>
  );
}
