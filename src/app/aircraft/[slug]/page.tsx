import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { aircraftModels, getAircraft, hourlyDoc, typicalAnnualBudget } from "@/data/aircraft";
import { formatFeet, formatNumber, formatUsd, formatUsdCompact } from "@/lib/format";
import { classForCategory } from "@/data/aircraftClasses";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return aircraftModels.map((model) => ({ slug: model.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const model = getAircraft(slug);
  if (!model) return pageMetadata("Aircraft", "Business aircraft specifications.", "/aircraft");
  return pageMetadata(
    model.name,
    `${model.name} specifications: ${model.rangeNm} nm range, cabin dimensions, operating cost, and typical pre-owned value.`,
    `/aircraft/${model.slug}`,
  );
}

export default async function AircraftModelPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const model = getAircraft(slug);
  if (!model) notFound();

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: model.name,
          brand: model.manufacturer,
          category: model.category,
          description: model.overview,
          url: `${SITE_URL}/aircraft/${model.slug}`,
          additionalProperty: [
            { "@type": "PropertyValue", name: "Range", value: `${model.rangeNm} nm` },
            { "@type": "PropertyValue", name: "Cruise speed", value: `${model.cruiseKtas} kt` },
            { "@type": "PropertyValue", name: "Passengers", value: String(model.passengersMax) },
          ],
        }}
      />
      <p className="kicker">
        {model.manufacturer} ·{" "}
        {classForCategory(model.category) ? (
          <Link href={`/aircraft/class/${classForCategory(model.category)!.slug}`} className="hover:text-gold-bright">
            {model.category === "Heavy" ? "Large-cabin (heavy) jets" : `${model.category} jets`}
          </Link>
        ) : (
          model.category
        )}
      </p>
      <h1 className="mt-3 font-serif text-5xl text-ivory">{model.name}</h1>
      <p className="mt-5 max-w-3xl text-base leading-8 text-ivory-muted">{model.overview}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={`/tools/compare?models=${model.slug}`} className="btn">
          Compare this model
        </Link>
        <Link href={`/tools/operating-cost?model=${model.slug}`} className="btn-ghost btn">
          Calculate operating cost
        </Link>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <Spec label="NBAA IFR range" value={`${formatNumber(model.rangeNm)} nm`} />
        <Spec label="Typical cruise" value={`${formatNumber(model.cruiseKtas)} kt`} />
        <Spec label="High-speed cruise" value={`${formatNumber(model.highSpeedKtas)} kt`} />
        <Spec label="Cabin height" value={formatFeet(model.cabinHeightFt)} />
        <Spec label="Cabin width" value={formatFeet(model.cabinWidthFt)} />
        <Spec label="Cabin length" value={formatFeet(model.cabinLengthFt)} />
        <Spec label="Passengers" value={`${model.passengersTypical} typical · ${model.passengersMax} max`} />
        <Spec label="Hourly direct operating cost" value={formatUsd(hourlyDoc(model))} />
        <Spec label="Typical annual budget, 400 hr" value={formatUsd(typicalAnnualBudget(model))} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="panel p-6">
          <h2 className="font-serif text-3xl text-ivory">Cabin</h2>
          <ul className="mt-4 space-y-2 text-sm leading-7 text-ivory-muted">
            {model.cabinHighlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section className="panel p-6">
          <h2 className="font-serif text-3xl text-ivory">Acquisition notes</h2>
          <ul className="mt-4 space-y-2 text-sm leading-7 text-ivory-muted">
            {model.acquisitionNotes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between gap-4 border-b border-line/70 pb-2">
              <dt className="text-slate">Engines</dt>
              <dd>{model.engines}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-line/70 pb-2">
              <dt className="text-slate">Avionics</dt>
              <dd className="text-right">{model.avionics}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-line/70 pb-2">
              <dt className="text-slate">Baggage</dt>
              <dd>{formatNumber(model.baggageCuFt)} cu ft</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate">Typical pre-owned value</dt>
              <dd>
                {formatUsdCompact(model.marketValueLow)}–{formatUsdCompact(model.marketValueHigh)}
              </dd>
            </div>
          </dl>
        </section>
      </div>
      <p className="mt-6 text-sm leading-7 text-slate">
        Range figures follow manufacturer NBAA IFR publications where available. Operating
        costs assume $6.75 per gallon and a managed-aircraft cost structure. Market values
        are typical ranges for orientation, not appraisals.
      </p>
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
