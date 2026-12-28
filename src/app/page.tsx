import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import { AircraftMark } from "@/components/AircraftMark";
import { MissionFinder } from "@/components/MissionFinder";
import { aircraftModels } from "@/data/aircraft";
import { insights } from "@/data/insights";
import { inventory, listingModel } from "@/data/inventory";
import { tools } from "@/data/tools";
import { formatNumber, formatUsdCompact } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata = pageMetadata(
  "Calder Aviation",
  "Global aircraft acquisitions and advisory. Review representative brokerage inventory, aircraft data, and planning tools for private aviation decisions.",
  "/",
);

export default function HomePage() {
  const featured = inventory.slice(0, 3);
  const report = insights[0];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE_NAME,
          url: `${SITE_URL}/`,
          description:
            "Global aircraft acquisitions and advisory. Review representative brokerage inventory, aircraft data, and planning tools for private aviation decisions.",
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          inLanguage: "en-US",
        }}
      />
      <section className="relative overflow-hidden border-b border-line">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-28">
          <div>
            <p className="kicker">Private aviation brokerage</p>
            <h1 className="mt-5 max-w-3xl font-serif text-5xl leading-[0.95] text-ivory md:text-7xl">
              Global Aircraft Acquisitions &amp; Advisory
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-ivory-muted">
              Calder Aviation represents principals, family offices, and flight departments
              in the purchase and sale of private aircraft across every class. The work is
              confidential, technical, and paced to the decision rather than the listing.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn">
                Start a confidential inquiry
              </Link>
              <Link href="/inventory" className="btn-ghost btn">
                View inventory
              </Link>
              <Link href="/market" className="btn-ghost btn">
                December 2026 market hub
              </Link>
            </div>
          </div>
          <div className="flex flex-col justify-end">
            <AircraftMark className="w-full text-gold/80" />
            <p className="mt-4 text-right text-xs uppercase tracking-[0.18em] text-slate">
              Acquisitions · Sales · Fleet advisory
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-5 pb-12 lg:px-8">
          <MissionFinder />
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-3 lg:px-8">
          {[
            ["01", "Buyer representation", "Search, diligence, and negotiation conducted for the purchaser."],
            ["02", "Discreet sales", "Aircraft introduced to qualified buyers without a public spectacle."],
            ["03", "Fleet judgment", "Mission, cost, and residual value considered before capital is committed."],
          ].map(([index, title, copy]) => (
            <div key={index}>
              <p className="text-xs tracking-[0.2em] text-gold">{index}</p>
              <h2 className="mt-3 font-serif text-2xl text-ivory">{title}</h2>
              <p className="mt-2 text-sm leading-7 text-slate">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="kicker">Featured inventory</p>
            <h2 className="mt-3 font-serif text-4xl text-ivory">Representative aircraft</h2>
          </div>
          <Link href="/inventory" className="text-sm text-gold-bright">
            All listings
          </Link>
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate">
          Representative brokerage inventory for discussion. These listings are not live MLS data.
        </p>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {featured.map((listing) => {
            const model = listingModel(listing);
            return (
              <Link key={listing.slug} href={`/inventory/${listing.slug}`} className="panel block p-5 hover:border-gold">
                <p className="text-xs uppercase tracking-[0.16em] text-gold">{listing.reference}</p>
                <h3 className="mt-3 font-serif text-3xl text-ivory">
                  {listing.year} {model.name}
                </h3>
                <p className="mt-3 text-sm text-slate">
                  {formatNumber(listing.airframeHours)} hours · {listing.seats} seats · {listing.location}
                </p>
                <p className="mt-4 text-gold-bright">
                  {listing.askingPrice ? formatUsdCompact(listing.askingPrice) : "Price on request"}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="border-y border-line bg-navy/40">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <p className="kicker">Interactive tools</p>
          <h2 className="mt-3 font-serif text-4xl text-ivory">Seven instruments for a serious decision</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {tools.map((tool) => (
              <Link key={tool.href} href={tool.href} className="panel block p-5 hover:border-gold">
                <h3 className="font-serif text-2xl text-ivory">{tool.name}</h3>
                <p className="mt-3 text-sm leading-7 text-slate">{tool.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="kicker">Market intelligence · December 2026</p>
          <h2 className="mt-3 font-serif text-4xl text-ivory">{report.title}</h2>
          <p className="mt-4 text-sm leading-7 text-slate">{report.dek}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/market" className="btn">
              Open market hub
            </Link>
            <Link href={`/insights/${report.slug}`} className="btn-ghost btn">
              Read the outlook
            </Link>
          </div>
        </div>
        <div className="panel p-6">
          <p className="kicker">Directory &amp; methodology</p>
          <p className="mt-3 font-serif text-3xl text-ivory">{aircraftModels.length} aircraft models</p>
          <p className="mt-3 text-sm leading-7 text-slate">
            Manufacturer-published range, cabin, cruise speed, and planning benchmarks from piston
            aircraft through ultra-long-range jets, backed by documented sourcing standards.
          </p>
          <div className="mt-5 flex flex-wrap gap-5 text-sm">
            <Link href="/aircraft" className="text-gold-bright hover:underline">
              Open the model directory
            </Link>
            <Link href="/about" className="text-gold-bright hover:underline">
              About Calder Aviation
            </Link>
            <Link href="/editorial-standards" className="text-gold-bright hover:underline">
              Editorial standards
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-16 lg:flex-row lg:items-end lg:justify-between lg:px-8">
          <div>
            <p className="kicker">Confidential advisory</p>
            <h2 className="mt-3 max-w-2xl font-serif text-4xl text-ivory">
              Begin with the mission, not the brochure.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate">
              Acquiring an aircraft, preparing a discreet sale, or reviewing fleet options? Reach
              the desk confidentially or write to{" "}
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
            <Link href="/advisory" className="btn-ghost btn">
              Advisory mandates
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
