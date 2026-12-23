import Link from "next/link";
import { notFound } from "next/navigation";
import { InquiryDialog } from "@/components/InquiryDialog";
import { JsonLd } from "@/components/JsonLd";
import { getListing, inventory, listingModel } from "@/data/inventory";
import { formatFeet, formatNumber, formatUsd } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return inventory.map((listing) => ({ slug: listing.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const listing = getListing(slug);
  if (!listing) return pageMetadata("Listing", "Representative brokerage listing.", "/inventory");
  const model = listingModel(listing);
  return pageMetadata(
    `${listing.year} ${model.name}`,
    `Representative brokerage listing ${listing.reference}: ${listing.year} ${model.name} with ${listing.airframeHours} hours.`,
    `/inventory/${listing.slug}`,
  );
}

export default async function ListingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const listing = getListing(slug);
  if (!listing) notFound();
  const model = listingModel(listing);

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: `${listing.year} ${model.name}`,
          description: `Representative brokerage inventory ${listing.reference}. Not live MLS data.`,
          brand: model.manufacturer,
          category: model.category,
          url: `${SITE_URL}/inventory/${listing.slug}`,
          offers: {
            "@type": "Offer",
            priceCurrency: "USD",
            price: listing.askingPrice ?? undefined,
            availability: "https://schema.org/LimitedAvailability",
            url: `${SITE_URL}/inventory/${listing.slug}`,
          },
        }}
      />
      <p className="text-xs uppercase tracking-[0.16em] text-gold">
        Representative brokerage inventory · {listing.reference}
      </p>
      <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="font-serif text-5xl text-ivory">
            {listing.year} {model.name}
          </h1>
          <p className="mt-3 text-slate">
            {listing.status} · {listing.location} · based {listing.baseAirport}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <p className="font-serif text-3xl text-gold-bright">
            {listing.askingPrice ? formatUsd(listing.askingPrice) : "Price on request"}
          </p>
          <InquiryDialog aircraftHint={`${listing.year} ${model.name} · ${listing.reference}`} />
        </div>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-4">
        <Spec label="Airframe hours" value={formatNumber(listing.airframeHours)} />
        <Spec label="Landings" value={formatNumber(listing.landings)} />
        <Spec label="Seats" value={String(listing.seats)} />
        <Spec label="Published range" value={`${formatNumber(model.rangeNm)} nm`} />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <section className="panel p-6">
          <h2 className="font-serif text-3xl text-ivory">Cabin layout</h2>
          <ul className="mt-4 space-y-2 text-sm leading-7 text-ivory-muted">
            {listing.cabinLayout.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-slate">
            Cabin {formatFeet(model.cabinHeightFt)} high, {formatFeet(model.cabinWidthFt)} wide,{" "}
            {formatFeet(model.cabinLengthFt)} long.
          </p>
        </section>
        <section className="panel p-6">
          <h2 className="font-serif text-3xl text-ivory">Programs and avionics</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <Row label="Engines" value={model.engines} />
            <Row label="Engine program" value={listing.engineProgram} />
            <Row label="Airframe program" value={listing.airframeProgram} />
            <Row label="Avionics" value={listing.avionics} />
            <Row label="Paint / interior" value={`${listing.paintYear} / ${listing.interiorYear}`} />
          </dl>
        </section>
      </div>

      <section className="panel mt-6 p-6">
        <h2 className="font-serif text-3xl text-ivory">Listing notes</h2>
        <ul className="mt-4 space-y-2 text-sm leading-7 text-ivory-muted">
          {listing.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-7 text-slate">
          This page describes representative brokerage inventory. It is not an offer to sell
          and it is not live MLS data. Specifications for the model are manufacturer-published
          typical figures.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href={`/aircraft/${model.slug}`} className="btn-ghost btn">
            Model specifications
          </Link>
          <Link href={`/tools/operating-cost`} className="btn-ghost btn">
            Operating cost
          </Link>
          <Link href="/inventory" className="btn-ghost btn">
            Back to inventory
          </Link>
        </div>
      </section>
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="panel p-4">
      <p className="kicker">{label}</p>
      <p className="mt-2 font-serif text-2xl text-ivory">{value}</p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 border-b border-line/70 pb-3 sm:flex-row sm:justify-between">
      <dt className="text-slate">{label}</dt>
      <dd className="text-ivory">{value}</dd>
    </div>
  );
}
