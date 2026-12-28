import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { aircraftModels } from "@/data/aircraft";
import { pageMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE = "Editorial Standards & Data Methodology";
const DESCRIPTION =
  "How Calder Aviation sources aircraft specifications, calculates route range and flight times, frames operating cost and valuation snapshots, and reviews buyer and seller guides.";

export const metadata = pageMetadata(TITLE, DESCRIPTION, "/editorial-standards");

const UPDATED = "December 28, 2026";

export default function EditorialStandardsPage() {
  const pageUrl = `${SITE_URL}/editorial-standards/`;

  return (
    <div className="mx-auto max-w-3xl px-5 py-14 lg:px-8">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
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
              { "@type": "ListItem", position: 2, name: "Editorial Standards", item: pageUrl },
            ],
          },
        ]}
      />

      <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.16em] text-slate">
        <Link href="/" className="hover:text-gold-bright">Home</Link>
        <span className="px-2">/</span>
        <span className="text-gold">Editorial Standards</span>
      </nav>

      <p className="kicker mt-6">Methodology · Updated {UPDATED}</p>
      <h1 className="mt-4 font-serif text-5xl leading-tight text-ivory">
        Editorial Standards &amp; Data Methodology
      </h1>
      <p className="mt-5 text-lg leading-8 text-ivory-muted">
        Every specification, route calculation, planning tool, and buyer or seller guide on
        calderaviation.com follows documented sourcing and disclosure rules so principals and
        advisors can verify how figures are derived and where professional diligence is required.
      </p>

      <div className="prose-calder mt-10">
        <h2>1. Aircraft specifications and OEM sourcing</h2>
        <p>
          Model pages across all {aircraftModels.length} aircraft in the{" "}
          <Link href="/aircraft">Calder directory</Link> use manufacturer-published specifications
          (OEM brochures, technical specifications, and public product documentation). Each model
          page states the published basis for its range figure — typically NBAA IFR reserves for
          turbine aircraft, or the manufacturer&apos;s stated cruise/reserve basis for piston aircraft.
        </p>
        <p>
          Because actual performance varies by serial number, interior completion weight, installed
          modifications, payload, temperature, runway elevation, and winds aloft, published figures
          are presented for model-level comparison and initial mission screening. Aircraft that have
          not yet entered service — such as the{" "}
          <Link href="/aircraft/dassault-falcon-10x">Dassault Falcon 10X</Link> — are explicitly
          labeled as <strong>In development</strong>, and their published targets remain subject to
          certification.
        </p>

        <h2>2. Route distance, flight time, and range margin</h2>
        <p>
          Our <Link href="/routes">route guides</Link> and{" "}
          <Link href="/tools/range-planner">Range &amp; Mission Planner</Link> compute great-circle
          distance in nautical miles from published airport coordinates. An aircraft is listed as
          nonstop-capable on published range when its published range meets or exceeds the
          great-circle sector distance.
        </p>
        <ul>
          <li>
            <strong>Range margin:</strong> Published range minus great-circle distance. Any margin
            below 8% of the sector distance is flagged as <em>Tight</em> to highlight where seasonal
            headwinds, airway routing, or payload can require a technical stop.
          </li>
          <li>
            <strong>Planning flight time:</strong> Computed using published cruise speed plus 20
            minutes for climb and descent, assuming zero wind.
          </li>
          <li>
            <strong>Operational verification:</strong> Route guides are for aircraft selection
            orientation only and are never flight plans or dispatch clearances.
          </li>
        </ul>

        <h2>3. Operating cost and valuation snapshots</h2>
        <p>
          The <Link href="/tools/operating-cost">Operating Cost Calculator</Link> and{" "}
          <Link href="/tools/valuation">Valuation Snapshot</Link> use illustrative planning inputs
          for screening and side-by-side orientation. They are not binding quotes, formal USPAP
          appraisals, or Calder Aviation transaction records.
        </p>
        <p>
          Where a model lacks verified planning cost or reference value inputs — or is still in
          development — we leave automated estimates out rather than inventing placeholder numbers.
          All {aircraftModels.length} directory models remain eligible for a confidential desk
          review tailored to a specific serial number, logbook pedigree, and maintenance program.
        </p>

        <h2>4. Tax, financing, escrow, and pre-buy guides</h2>
        <p>
          Educational guides in <Link href="/insights">Insights</Link> and tools such as the{" "}
          <Link href="/tools/tax-depreciation">Tax Depreciation Estimator</Link> and{" "}
          <Link href="/tools/pre-buy-checklist">Pre-Buy Checklist</Link> explain standard aviation
          transaction concepts, statutory frameworks, and inspection workflows. They are strictly
          educational and do not constitute tax, legal, accounting, insurance, or maintenance advice.
          Buyers and sellers should confirm transaction-specific rules with qualified aviation tax
          counsel, FAA/registry legal counsel, and an independent inspection facility.
        </p>

        <h2>5. Representative inventory and no-claims standard</h2>
        <p>
          Listings under <Link href="/inventory">Inventory</Link> are clearly marked as
          representative brokerage examples rather than live MLS feeds. Calder Aviation makes no
          claims regarding transaction counts, years in business, client lists, awards, rankings, or
          testimonials. Full terms appear on our{" "}
          <Link href="/disclosure">Advisory Disclosure</Link> page.
        </p>

        <h2>6. Review cadence and corrections</h2>
        <p>
          We review directory specifications, airport identifiers (such as the July 2026 ICAO update
          at West Palm Beach from KPBI to KDJT), and planning guides whenever manufacturers publish
          revised figures or material regulatory and operational changes occur. If you spot a
          specification update or discrepancy, email{" "}
          <a href="mailto:advisory@calderaviation.com">advisory@calderaviation.com</a> and we will
          verify against primary documentation and update the page.
        </p>
      </div>

      <aside className="panel mt-12 p-6">
        <p className="kicker">Confidential advisory desk</p>
        <h2 className="mt-3 font-serif text-3xl text-ivory">
          Need serial-number-specific diligence?
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate">
          Published specifications and screening tools are the starting point. Contact the Calder
          Aviation desk for a confidential mission review, buyer mandate, or pre-listing seller
          assessment.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/contact" className="btn">
            Contact the desk
          </Link>
          <Link href="/about" className="btn-ghost btn">
            About Calder Aviation
          </Link>
          <Link href="/market" className="btn-ghost btn">
            Market intelligence hub
          </Link>
        </div>
      </aside>
    </div>
  );
}
