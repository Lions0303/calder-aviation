import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { getAircraft } from "@/data/aircraft";
import { classForCategory } from "@/data/aircraftClasses";
import { comparisons, getComparison } from "@/data/comparisons";
import { formatFeet, formatNumber } from "@/lib/format";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import type { AircraftModel } from "@/lib/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return comparisons.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getComparison(slug);
  if (!item) return {};
  const path = `/compare/${item.slug}`;
  return {
    title: { absolute: `${item.titleTag} · ${SITE_NAME}` },
    description: item.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: `${item.titleTag} · ${SITE_NAME}`,
      description: item.metaDescription,
      url: path,
      siteName: SITE_NAME,
      type: "article",
      locale: "en_US",
    },
    twitter: { card: "summary_large_image", title: `${item.titleTag} · ${SITE_NAME}`, description: item.metaDescription },
  };
}

const NA = "Not published";

function speed(model: AircraftModel): string {
  const parts: string[] = [];
  if (model.cruiseKtas !== null) parts.push(`${formatNumber(model.cruiseKtas)} kt typical cruise`);
  if (model.highSpeedKtas !== null) {
    const label = model.cruiseKtas === null ? (model.category === "Piston" || model.category === "Very Light" ? "maximum cruise" : "high-speed cruise") : model.category === "Piston" ? "maximum cruise" : "high-speed cruise";
    parts.push(`${formatNumber(model.highSpeedKtas)} kt ${label}`);
  }
  return parts.length ? parts.join(" · ") : NA;
}

function cabin(model: AircraftModel): string {
  const dims: string[] = [];
  if (model.cabinHeightFt !== null) dims.push(`${formatFeet(model.cabinHeightFt)} high`);
  if (model.cabinWidthFt !== null) dims.push(`${formatFeet(model.cabinWidthFt)} wide`);
  if (model.cabinLengthFt !== null) dims.push(`${formatFeet(model.cabinLengthFt)} long`);
  return dims.length ? dims.join(", ") : NA;
}

function baggage(model: AircraftModel): string {
  if (model.baggageCuFt !== null) return `${formatNumber(model.baggageCuFt)} cu ft`;
  return model.baggageNote ?? NA;
}

export default async function ComparisonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getComparison(slug);
  if (!item) notFound();
  const a = getAircraft(item.aSlug);
  const b = getAircraft(item.bSlug);
  if (!a || !b) notFound();

  const h1 = `${a.name} vs ${b.name}: A Buyer's Comparison`;
  const pageUrl = `${SITE_URL}/compare/${item.slug}/`;
  const hubA = classForCategory(a.category);
  const hubB = classForCategory(b.category);
  const hubs = [hubA, hubB].filter((hub, index, all): hub is NonNullable<typeof hub> => Boolean(hub) && all.findIndex((h) => h?.slug === hub?.slug) === index);
  const score = (other: (typeof comparisons)[number]) =>
    [other.aSlug, other.bSlug].some((s) => s === a.slug || s === b.slug)
      ? 0
      : [other.aSlug, other.bSlug].some((s) => getAircraft(s)?.category === a.category || getAircraft(s)?.category === b.category)
        ? 1
        : 2;
  const others = comparisons
    .filter((other) => other.slug !== item.slug)
    .map((other, index) => ({ other, index }))
    .sort((x, y) => score(x.other) - score(y.other) || x.index - y.index)
    .map((entry) => entry.other);

  const rows: { label: string; a: string; b: string }[] = [
    { label: "Manufacturer", a: a.manufacturer, b: b.manufacturer },
    { label: "Class", a: a.category, b: b.category },
    { label: "Published range", a: `${formatNumber(a.rangeNm)} nm`, b: `${formatNumber(b.rangeNm)} nm` },
    { label: "Range basis", a: a.rangeLabel ?? "NBAA IFR range", b: b.rangeLabel ?? "NBAA IFR range" },
    { label: "Cruise speed", a: speed(a), b: speed(b) },
    {
      label: "Maximum operating Mach",
      a: a.maxMach !== null ? `Mach ${a.maxMach}` : NA,
      b: b.maxMach !== null ? `Mach ${b.maxMach}` : NA,
    },
    {
      label: "Seating",
      a: a.seatingLabel ?? `${a.passengersTypical} typical · ${a.passengersMax} max`,
      b: b.seatingLabel ?? `${b.passengersTypical} typical · ${b.passengersMax} max`,
    },
    { label: "Cabin dimensions", a: cabin(a), b: cabin(b) },
    { label: "Baggage", a: baggage(a), b: baggage(b) },
    { label: "Engines", a: a.engines, b: b.engines },
    { label: "Avionics", a: a.avionics, b: b.avionics },
  ];
  if (item.extraRows) {
    const verifiedSpeed = (model: AircraftModel) =>
      model.highSpeedKtas !== null ? `${formatNumber(model.highSpeedKtas)} kt maximum cruise` : speed(model);
    const exactBaggage = (model: AircraftModel) =>
      model.baggageCuFt !== null ? `${formatNumber(model.baggageCuFt, 1)} cu ft` : baggage(model);
    rows.forEach((row, index) => {
      if (row.label === "Cruise speed") rows[index] = { label: row.label, a: verifiedSpeed(a), b: verifiedSpeed(b) };
      if (row.label === "Baggage") rows[index] = { label: row.label, a: exactBaggage(a), b: exactBaggage(b) };
    });
    rows.push(...item.extraRows);
  }
  if (item.verifiedRows) {
    rows.splice(2, rows.length - 2, ...item.verifiedRows);
  }

  const graph = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: h1,
      description: item.metaDescription,
      url: pageUrl,
      mainEntityOfPage: pageUrl,
      datePublished: item.published ?? "2026-12-23",
      dateModified: item.published ?? "2026-12-23",
      author: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
      publisher: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
      about: [a, b].map((model) => ({ "@type": "Product", name: model.name, url: `${SITE_URL}/aircraft/${model.slug}/` })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Comparisons", item: `${SITE_URL}/compare/` },
        { "@type": "ListItem", position: 3, name: `${a.name} vs ${b.name}`, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: item.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <JsonLd data={graph} />
      <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.16em] text-slate">
        <Link href="/" className="hover:text-gold-bright">Home</Link>
        <span className="px-2">/</span>
        <Link href="/compare" className="hover:text-gold-bright">Comparisons</Link>
        <span className="px-2">/</span>
        <span className="text-gold">{a.name} vs {b.name}</span>
      </nav>
      <p className="kicker mt-6">Head-to-head comparison</p>
      <h1 className="mt-3 font-serif text-5xl text-ivory">{h1}</h1>
      {item.intro.map((paragraph) => (
        <p key={paragraph} className="mt-5 max-w-3xl text-base leading-8 text-ivory-muted">{paragraph}</p>
      ))}
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={`/tools/compare?models=${a.slug},${b.slug}`} className="btn">Compare in the comparison tool</Link>
        <Link href={`/aircraft/${a.slug}`} className="btn-ghost btn">{a.name}</Link>
        <Link href={`/aircraft/${b.slug}`} className="btn-ghost btn">{b.name}</Link>
      </div>

      <section className="mt-12">
        <h2 className="font-serif text-4xl text-ivory">Side-by-side specifications</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate">
          {item.verifiedRows ? "Manufacturer-published figures from the sources listed below, checked January 1, 2027." : "Manufacturer-published figures from the Calder aircraft directory."} Actual aircraft vary by completion, weight,
          equipment, and condition. Prices and market values are not shown; contact the desk for a current review.
        </p>
        <p className="mt-3 text-xs uppercase tracking-[0.14em] text-slate md:hidden">Scroll sideways to compare</p>
        <div className="mt-4 overflow-x-auto panel">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-[0.14em] text-gold">
              <tr>
                <th className="px-4 py-3 font-medium">Specification</th>
                <th className="px-4 py-3 font-medium"><Link href={`/aircraft/${a.slug}`} className="hover:text-ivory">{a.name}</Link></th>
                <th className="px-4 py-3 font-medium"><Link href={`/aircraft/${b.slug}`} className="hover:text-ivory">{b.name}</Link></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-b border-line/70 align-top">
                  <th scope="row" className="px-4 py-3 font-medium text-slate">{row.label}</th>
                  <td className="px-4 py-3 text-ivory-muted">{row.a}</td>
                  <td className="px-4 py-3 text-ivory-muted">{row.b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {item.sources ? (
        <section className="mt-6 max-w-3xl text-sm leading-7 text-slate">
          <h2 className="font-serif text-2xl text-ivory">Manufacturer sources</h2>
          <ul className="mt-2 list-disc pl-5">
            {item.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} className="text-gold-bright underline" rel="noopener noreferrer">{source.label}</a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mt-14">
        <h2 className="font-serif text-4xl text-ivory">Mission profile: which fits better?</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="panel p-6">
            <h3 className="font-serif text-3xl text-ivory">When the {a.name} fits better</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-ivory-muted">
              {item.aFits.map((entry) => <li key={entry}>{entry}</li>)}
            </ul>
          </div>
          <div className="panel p-6">
            <h3 className="font-serif text-3xl text-ivory">When the {b.name} fits better</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-ivory-muted">
              {item.bFits.map((entry) => <li key={entry}>{entry}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="panel p-6">
          <h2 className="font-serif text-3xl text-ivory">Pre-buy considerations</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-ivory-muted">
            {item.preBuy.map((entry) => <li key={entry}>{entry}</li>)}
          </ul>
          <p className="mt-4 text-sm leading-7 text-slate">
            Organize the review with the{" "}
            <Link href="/tools/pre-buy-checklist" className="text-gold-bright">pre-buy checklist</Link> and the{" "}
            <Link href="/insights/aircraft-pre-buy-inspection-checklist-and-red-flags" className="text-gold-bright">pre-buy inspection checklist and red flags</Link>.
          </p>
        </div>
        <div className="panel p-6">
          <h2 className="font-serif text-3xl text-ivory">Resale considerations</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-ivory-muted">
            {item.resale.map((entry) => <li key={entry}>{entry}</li>)}
          </ul>
          <p className="mt-4 text-sm leading-7 text-slate">
            Sellers can prepare with the{" "}
            <Link href="/insights/aircraft-records-and-logbooks-guide" className="text-gold-bright">aircraft records and logbooks guide</Link> and{" "}
            <Link href="/insights/how-to-sell-an-aircraft-for-maximum-value" className="text-gold-bright">how to sell an aircraft for maximum value</Link>.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-4xl text-ivory">Frequently asked questions</h2>
        <div className="mt-6 grid gap-4">
          {item.faqs.map((faq) => (
            <div key={faq.question} className="panel p-6">
              <h3 className="font-serif text-2xl text-ivory">{faq.question}</h3>
              <p className="mt-3 text-sm leading-7 text-ivory-muted">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="panel p-6">
          <h2 className="font-serif text-3xl text-ivory">Model pages and class guides</h2>
          <ul className="mt-4 space-y-2 text-sm leading-7">
            <li><Link href={`/aircraft/${a.slug}`} className="text-gold-bright">{a.name} specifications</Link></li>
            <li><Link href={`/aircraft/${b.slug}`} className="text-gold-bright">{b.name} specifications</Link></li>
            {item.sources
              ? comparisons
                  .filter((other) => other.sources && other.slug !== item.slug)
                  .map((other) => (
                    <li key={other.slug}>
                      <Link href={`/compare/${other.slug}`} className="text-gold-bright">
                        {getAircraft(other.aSlug)?.name} vs {getAircraft(other.bSlug)?.name}
                      </Link>
                    </li>
                  ))
              : null}
            {hubs.map((hub) => (
              <li key={hub.slug}><Link href={`/aircraft/class/${hub.slug}`} className="text-gold-bright">{hub.name} class guide</Link></li>
            ))}
            <li><Link href="/compare" className="text-gold-bright">All aircraft comparisons</Link></li>
          </ul>
        </div>
        <div className="panel p-6">
          <h2 className="font-serif text-3xl text-ivory">Tools and related comparisons</h2>
          <ul className="mt-4 space-y-2 text-sm leading-7">
            <li><Link href={`/tools/compare?models=${a.slug},${b.slug}`} className="text-gold-bright">Aircraft comparison tool</Link></li>
            <li><Link href="/tools/range-planner" className="text-gold-bright">Range and mission planner</Link></li>
            <li><Link href="/routes" className="text-gold-bright">Private jet route guides</Link></li>
            <li><Link href="/insights/how-to-buy-a-private-jet-complete-guide" className="text-gold-bright">How to buy a private jet: complete guide</Link></li>
            <li><Link href="/insights/aircraft-escrow-and-title-process" className="text-gold-bright">Aircraft escrow and title process</Link></li>
            {others.slice(0, 3).map((other) => {
              const oa = getAircraft(other.aSlug);
              const ob = getAircraft(other.bSlug);
              return (
                <li key={other.slug}>
                  <Link href={`/compare/${other.slug}`} className="text-gold-bright">{oa?.name} vs {ob?.name}</Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <aside className="panel mt-14 p-6">
        <p className="kicker">Calder Aviation Advisory</p>
        <h2 className="mt-3 font-serif text-3xl text-ivory">Deciding between the {a.name} and the {b.name}?</h2>
        <p className="mt-3 text-sm leading-7 text-slate">
          Contact the Calder Aviation desk or email{" "}
          <a href="mailto:advisory@calderaviation.com" className="text-gold-bright">advisory@calderaviation.com</a> for a confidential review of specific aircraft.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/contact" className="btn">Contact the desk</Link>
          <Link href="/tools/compare" className="btn-ghost btn">Comparison tool</Link>
        </div>
      </aside>
    </div>
  );
}
