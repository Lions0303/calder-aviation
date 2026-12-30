import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import {
  aircraftModels,
  categoryLabel,
  getAircraft,
  hasCostData,
  hasMarketValue,
  hourlyDoc,
  typicalAnnualBudget,
} from "@/data/aircraft";
import { formatFeet, formatNumber, formatUsd, formatUsdCompact } from "@/lib/format";
import { classForCategory } from "@/data/aircraftClasses";
import { modelFaqs, relatedGuides } from "@/data/aircraftModelContent";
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
  const description = model.inDevelopment
    ? `${model.name} specifications from manufacturer publications: ${model.rangeNm} nm range, cabin, speed and seating. In development and not yet in service.`
    : hasCostData(model)
    ? `${model.name} specifications: ${model.rangeNm} nm range, cabin dimensions, operating cost, and typical pre-owned value.`
    : `${model.name} specifications from manufacturer publications: ${model.rangeNm} nm range, cruise speed, seating, cabin, and buyer checks.`;
  return pageMetadata(model.name, description, `/aircraft/${model.slug}`);
}

export default async function AircraftModelPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const model = getAircraft(slug);
  if (!model) notFound();

  const classHub = classForCategory(model.category);
  // In-development models are not yet in service, so planning cost figures are not shown.
  const withCosts = hasCostData(model) && !model.inDevelopment;
  const doc = hourlyDoc(model);
  const annual = typicalAnnualBudget(model);

  const specs: { label: string; value: string }[] = [
    { label: model.rangeLabel ?? "NBAA IFR range", value: `${formatNumber(model.rangeNm)} nm` },
  ];
  if (model.cruiseKtas !== null) {
    specs.push({
      label: model.category === "Piston" ? "Cruise speed" : "Typical cruise",
      value: `${formatNumber(model.cruiseKtas)} kt`,
    });
  }
  if (model.highSpeedKtas !== null) {
    specs.push({
      label: model.cruiseKtas === null || model.category === "Piston" ? "Maximum cruise" : "High-speed cruise",
      value: `${formatNumber(model.highSpeedKtas)} kt`,
    });
  }
  if (model.cruiseKtas === null && model.highSpeedKtas === null && model.maxMach !== null) {
    specs.push({ label: "Maximum operating Mach", value: `Mach ${model.maxMach}` });
  }
  if (model.cabinHeightFt !== null) specs.push({ label: "Cabin height", value: formatFeet(model.cabinHeightFt) });
  if (model.cabinWidthFt !== null) specs.push({ label: "Cabin width", value: formatFeet(model.cabinWidthFt) });
  if (model.cabinLengthFt !== null) specs.push({ label: "Cabin length", value: formatFeet(model.cabinLengthFt) });
  specs.push({
    label: model.seatingLabel ? "Seating" : "Passengers",
    value: model.seatingLabel ?? `${model.passengersTypical} typical · ${model.passengersMax} max`,
  });
  if (withCosts && doc !== null) specs.push({ label: "Hourly direct operating cost", value: formatUsd(doc) });
  if (withCosts && annual !== null) specs.push({ label: "Typical annual budget, 400 hr", value: formatUsd(annual) });

  const cruiseForSchema = model.cruiseKtas ?? model.highSpeedKtas;
  const faqs = modelFaqs(model);
  const related = relatedGuides(model);
  const pageUrl = `${SITE_URL}/aircraft/${model.slug}/`;
  const breadcrumbItems = [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "Aircraft", item: `${SITE_URL}/aircraft/` },
    ...(classHub
      ? [{ "@type": "ListItem", position: 3, name: classHub.name, item: `${SITE_URL}/aircraft/class/${classHub.slug}/` }]
      : []),
    {
      "@type": "ListItem",
      position: classHub ? 4 : 3,
      name: model.name,
      item: pageUrl,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <JsonLd
        data={[
        {
          "@context": "https://schema.org",
          "@type": "Product",
          name: model.name,
          brand: model.manufacturer,
          category: model.category,
          description: model.overview,
          url: pageUrl,
          additionalProperty: [
            { "@type": "PropertyValue", name: "Range", value: `${model.rangeNm} nm` },
            ...(cruiseForSchema !== null
              ? [{ "@type": "PropertyValue", name: "Cruise speed", value: `${cruiseForSchema} kt` }]
              : []),
            { "@type": "PropertyValue", name: "Passengers", value: String(model.passengersMax) },
          ],
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: breadcrumbItems,
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        },
        ]}
      />
      <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.16em] text-slate">
        <Link href="/" className="hover:text-gold-bright">Home</Link>
        <span className="px-2">/</span>
        <Link href="/aircraft" className="hover:text-gold-bright">Aircraft</Link>
        {classHub ? (
          <>
            <span className="px-2">/</span>
            <Link href={`/aircraft/class/${classHub.slug}`} className="hover:text-gold-bright">
              {classHub.name}
            </Link>
          </>
        ) : null}
        <span className="px-2">/</span>
        <span className="text-gold">{model.name}</span>
      </nav>
      <p className="kicker mt-6">
        {model.manufacturer} ·{" "}
        {classHub ? (
          <Link href={`/aircraft/class/${classHub.slug}`} className="hover:text-gold-bright">
            {categoryLabel(model.category)}
          </Link>
        ) : (
          model.category
        )}
      </p>
      <h1 className="mt-3 font-serif text-5xl text-ivory">{model.name}</h1>
      {model.inDevelopment ? (
        <aside
          role="note"
          aria-label="Development status"
          className="mt-6 max-w-3xl rounded-sm border border-gold/70 bg-gold/10 px-5 py-4"
        >
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-gold-bright">
            In development — not yet in service
          </p>
          <p className="mt-2 text-sm leading-7 text-ivory-muted">
            The {model.name} is still in development and has not entered service. It is not available as an
            in-service pre-owned aircraft. Published figures remain subject to certification and completion; contact
            the desk to discuss delivery positions or in-service alternatives.
          </p>
        </aside>
      ) : null}
      <p className="mt-5 max-w-3xl text-base leading-8 text-ivory-muted">{model.overview}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={`/tools/compare?models=${model.slug}`} className="btn">
          Compare this model
        </Link>
        {withCosts ? (
          <Link href={`/tools/operating-cost?model=${model.slug}`} className="btn-ghost btn">
            Calculate operating cost
          </Link>
        ) : (
          <Link href="/contact" className="btn-ghost btn">
            Ask the desk about this model
          </Link>
        )}
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {specs.map((spec) => (
          <Spec key={spec.label} label={spec.label} value={spec.value} />
        ))}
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
              <dd className="text-right">{model.engines}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-line/70 pb-2">
              <dt className="text-slate">Avionics</dt>
              <dd className="text-right">{model.avionics}</dd>
            </div>
            {model.baggageCuFt !== null || model.baggageNote ? (
              <div className="flex justify-between gap-4 border-b border-line/70 pb-2">
                <dt className="text-slate">Baggage</dt>
                <dd className="text-right">
                  {model.baggageCuFt !== null ? `${formatNumber(model.baggageCuFt)} cu ft` : model.baggageNote}
                </dd>
              </div>
            ) : null}
            {model.inDevelopment ? (
              <div className="flex justify-between gap-4">
                <dt className="text-slate">Pre-owned value</dt>
                <dd className="text-right">Not yet in service</dd>
              </div>
            ) : hasMarketValue(model) ? (
              <div className="flex justify-between gap-4">
                <dt className="text-slate">Typical pre-owned value</dt>
                <dd>
                  {formatUsdCompact(model.marketValueLow)}–{formatUsdCompact(model.marketValueHigh)}
                </dd>
              </div>
            ) : (
              <div className="flex justify-between gap-4">
                <dt className="text-slate">Pre-owned value</dt>
                <dd className="text-right">
                  <Link href="/contact" className="text-gold-bright">
                    Ask the desk for a current review
                  </Link>
                </dd>
              </div>
            )}
          </dl>
        </section>
      </div>
      {classHub ? (
        <p className="mt-6 text-sm leading-7 text-slate">
          See more {classHub.name.toLowerCase()} in the{" "}
          <Link href={`/aircraft/class/${classHub.slug}`} className="text-gold-bright">
            {classHub.name} class guide
          </Link>
          , or browse the{" "}
          <Link href="/aircraft" className="text-gold-bright">
            aircraft model directory
          </Link>
          .
        </p>
      ) : null}
      <section className="mt-14" aria-labelledby="buyer-seller-faqs">
        <h2 id="buyer-seller-faqs" className="font-serif text-4xl text-ivory">
          Buyer &amp; Seller FAQs
        </h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {faqs.map((faq) => (
            <div key={faq.question} className="panel p-6">
              <h3 className="font-serif text-2xl text-ivory">{faq.question}</h3>
              <p className="mt-3 text-sm leading-7 text-ivory-muted">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14" aria-labelledby="related-guides">
        <h2 id="related-guides" className="font-serif text-4xl text-ivory">
          Related Guides &amp; Comparisons
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="panel block h-full p-4 text-sm text-gold-bright hover:border-gold">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-10 text-sm leading-7 text-slate">
        {model.specNote ??
          "Range figures follow manufacturer NBAA IFR publications where available. Operating costs assume $6.75 per gallon and a managed-aircraft cost structure. Market values are typical ranges for orientation, not appraisals."}
      </p>
      {model.specSource ? (
        <p className="mt-3 text-sm leading-7 text-slate">
          Manufacturer source:{" "}
          <a href={model.specSource.url} className="text-gold-bright underline" rel="noopener noreferrer">
            {model.specSource.label}
          </a>
        </p>
      ) : null}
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
