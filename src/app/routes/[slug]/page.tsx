import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { aircraftModels, categoryLabel } from "@/data/aircraft";
import { classForCategory } from "@/data/aircraftClasses";
import {
  airportLabel,
  capableAircraft,
  capableByCategory,
  getRoute,
  notCapable,
  routeAirports,
  routeDistanceNm,
  routes,
} from "@/data/routes";
import { formatHoursMinutes, formatNumber } from "@/lib/format";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return routes.map((route) => ({ slug: route.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const route = getRoute(slug);
  if (!route) return {};
  const path = `/routes/${route.slug}`;
  return {
    title: { absolute: `${route.titleTag} · ${SITE_NAME}` },
    description: route.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: `${route.titleTag} · ${SITE_NAME}`,
      description: route.metaDescription,
      url: path,
      siteName: SITE_NAME,
      type: "article",
      locale: "en_US",
    },
    twitter: { card: "summary_large_image", title: `${route.titleTag} · ${SITE_NAME}`, description: route.metaDescription },
  };
}

function rangeBasis(model: { rangeLabel?: string }): string {
  return model.rangeLabel ?? "NBAA IFR range";
}

export default async function RoutePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const route = getRoute(slug);
  if (!route) notFound();

  const { from, to } = routeAirports(route);
  const distance = routeDistanceNm(route);
  const km = distance * 1.852;
  const miles = distance * 1.150779;
  const capable = capableAircraft(route);
  const groups = capableByCategory(route);
  const shorter = notCapable(route);
  const times = capable.map((row) => row.planningHours).filter((value): value is number => value !== null);
  const minTime = times.length ? Math.min(...times) : null;
  const maxTime = times.length ? Math.max(...times) : null;
  const related = route.relatedRoutes.map(getRoute).filter((item): item is NonNullable<typeof item> => Boolean(item));
  const pageUrl = `${SITE_URL}/routes/${route.slug}/`;
  const h1 = `${route.originCity} to ${route.destinationCity} by Private Jet: Distance and Nonstop Aircraft`;
  const plannerHref = `/tools/range-planner?origin=${from.code}&destination=${to.code}`;

  const fill = (text: string) =>
    text
      .replaceAll("{distance}", formatNumber(distance))
      .replaceAll("{km}", formatNumber(km))
      .replaceAll("{capableCount}", String(capable.length))
      .replaceAll("{totalCount}", String(aircraftModels.length));
  const faqs = route.faqs.map((faq) => ({ question: faq.question, answer: fill(faq.answer) }));

  const graph = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: h1,
      description: route.metaDescription,
      url: pageUrl,
      mainEntityOfPage: pageUrl,
      datePublished: "2026-12-23",
      dateModified: "2026-12-28",
      author: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
      publisher: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Routes", item: `${SITE_URL}/routes/` },
        { "@type": "ListItem", position: 3, name: `${route.originCity} to ${route.destinationCity}`, item: pageUrl },
      ],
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
  ];

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <JsonLd data={graph} />
      <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.16em] text-slate">
        <Link href="/" className="hover:text-gold-bright">Home</Link>
        <span className="px-2">/</span>
        <Link href="/routes" className="hover:text-gold-bright">Routes</Link>
        <span className="px-2">/</span>
        <span className="text-gold">{route.originCity} to {route.destinationCity}</span>
      </nav>
      <p className="kicker mt-6">Route guide · {route.group}</p>
      <h1 className="mt-3 font-serif text-5xl text-ivory">{h1}</h1>
      {route.intro.map((paragraph) => (
        <p key={paragraph} className="mt-5 max-w-3xl text-base leading-8 text-ivory-muted">{paragraph}</p>
      ))}

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <div className="panel p-5">
          <p className="kicker">Great-circle distance</p>
          <p className="mt-3 font-serif text-3xl text-ivory">{formatNumber(distance)} nm</p>
          <p className="mt-2 text-sm text-slate">{formatNumber(km)} km · {formatNumber(miles)} mi</p>
        </div>
        <div className="panel p-5">
          <p className="kicker">Airports used</p>
          <p className="mt-3 font-serif text-2xl text-ivory">{from.icao} → {to.icao}</p>
          <p className="mt-2 text-sm text-slate">{airportLabel(from)} to {airportLabel(to)}</p>
        </div>
        <div className="panel p-5">
          <p className="kicker">Nonstop on published range</p>
          <p className="mt-3 font-serif text-3xl text-ivory">{capable.length} of {aircraftModels.length} models</p>
          <p className="mt-2 text-sm text-slate">
            {minTime !== null && maxTime !== null
              ? `Planning flight time about ${formatHoursMinutes(minTime)} to ${formatHoursMinutes(maxTime)}`
              : "Planning flight time not available"}
          </p>
        </div>
      </div>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">
        Distance is the great-circle track between {airportLabel(from)} and {airportLabel(to)}, computed from published
        airport coordinates. Real-world block time and fuel planning depend on winds aloft, routing, payload, and
        reserves. The planning flight time uses each capable model&apos;s published cruise speed plus 20 minutes for climb
        and descent, the same method as the range planner, and assumes no wind.
      </p>

      <section className="mt-14">
        <h2 className="font-serif text-4xl text-ivory">Aircraft that can fly {route.originCity} to {route.destinationCity} nonstop</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate">
          An aircraft is listed when its published range is at least the {formatNumber(distance)} nm great-circle
          distance. Margin is published range minus that distance. As in the range planner, a margin under 8% of the
          sector is marked tight: headwinds, routing, payload, and reserves can use up a thin margin, so treat tight
          models as candidates to check carefully rather than guaranteed nonstops.
        </p>

        {capable.length > 0 ? (
          <div className="mt-6">
            <h3 className="font-serif text-2xl text-ivory">Nonstop range comparison table</h3>
            <p className="mt-2 text-xs uppercase tracking-[0.14em] text-slate">
              Manufacturer-published specifications vs {formatNumber(distance)} nm great-circle sector ({from.icao} → {to.icao})
            </p>
            <div className="panel mt-4 overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="border-b border-line text-xs uppercase tracking-[0.14em] text-gold">
                  <tr>
                    <th className="px-4 py-3 font-medium">Aircraft model</th>
                    <th className="px-4 py-3 font-medium">Class</th>
                    <th className="px-4 py-3 font-medium">Published range</th>
                    <th className="px-4 py-3 font-medium">Range margin</th>
                    <th className="px-4 py-3 font-medium">Cruise speed</th>
                    <th className="px-4 py-3 font-medium">Est. flight time</th>
                    <th className="px-4 py-3 font-medium">Seating</th>
                  </tr>
                </thead>
                <tbody>
                  {capable.map((row) => {
                    const speed = row.model.cruiseKtas ?? row.model.highSpeedKtas;
                    return (
                      <tr key={row.model.slug} className="border-b border-line/60">
                        <td className="px-4 py-3">
                          <Link href={`/aircraft/${row.model.slug}`} className="text-ivory hover:text-gold-bright">
                            {row.model.name}
                          </Link>
                          {row.model.inDevelopment ? (
                            <span className="ml-2 text-[0.68rem] uppercase tracking-[0.12em] text-gold-bright">
                              In development
                            </span>
                          ) : null}
                        </td>
                        <td className="px-4 py-3 text-slate">{categoryLabel(row.model.category)}</td>
                        <td className="px-4 py-3 text-ivory-muted">
                          {formatNumber(row.model.rangeNm)} nm
                          <span className="block text-xs text-slate">{rangeBasis(row.model)}</span>
                        </td>
                        <td className="px-4 py-3 text-ivory-muted">
                          +{formatNumber(row.marginNm)} nm
                          {row.tight ? (
                            <span className="ml-2 text-xs uppercase tracking-[0.12em] text-gold">Tight</span>
                          ) : null}
                        </td>
                        <td className="px-4 py-3 text-slate">
                          {speed !== null ? `${formatNumber(speed)} ktas` : "Not published"}
                        </td>
                        <td className="px-4 py-3 text-slate">
                          {row.planningHours !== null ? formatHoursMinutes(row.planningHours) : "—"}
                        </td>
                        <td className="px-4 py-3 text-slate">
                          {row.model.seatingLabel ?? `${row.model.passengersTypical} typical`}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="panel mt-4 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm leading-7 text-ivory-muted">
                Evaluating an acquisition or sale for {route.originCity}–{route.destinationCity} missions?
                Request a confidential shortlist with realistic wind and payload margins.
              </p>
              <Link href="/contact" className="btn shrink-0">
                Request mission brief
              </Link>
            </div>
          </div>
        ) : null}

        {groups.map((group) => {
          const hub = classForCategory(group.category);
          return (
            <div key={group.category} className="mt-10">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="font-serif text-3xl text-ivory">{classForCategory(group.category)?.name ?? categoryLabel(group.category)}</h3>
                {hub ? (
                  <Link href={`/aircraft/class/${hub.slug}`} className="text-sm text-gold-bright">{hub.name} class guide</Link>
                ) : null}
              </div>
              <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {group.rows.map((row) => (
                  <Link key={row.model.slug} href={`/aircraft/${row.model.slug}`} className="panel block p-5 hover:border-gold">
                    <p className="text-xs uppercase tracking-[0.16em] text-gold">{row.model.manufacturer}</p>
                    <h4 className="mt-2 font-serif text-2xl text-ivory">{row.model.name}</h4>
                    {row.model.inDevelopment ? (
                      <p className="mt-1 text-xs uppercase tracking-[0.14em] text-gold-bright">In development</p>
                    ) : null}
                    <p className="mt-3 text-sm text-slate">
                      {rangeBasis(row.model)}: {formatNumber(row.model.rangeNm)} nm
                    </p>
                    <p className="mt-1 text-sm text-slate">
                      Margin {formatNumber(row.marginNm)} nm
                      {row.tight ? <span className="ml-2 text-xs uppercase tracking-[0.12em] text-gold">Tight</span> : null}
                    </p>
                    <p className="mt-1 text-sm text-slate">
                      {row.model.seatingLabel ?? `${row.model.passengersTypical} typical seats`}
                      {row.planningHours !== null ? ` · about ${formatHoursMinutes(row.planningHours)}` : ""}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
        {shorter.length > 0 ? (
          <div className="panel mt-8 p-6">
            <h3 className="font-serif text-2xl text-ivory">Shorter published range than this sector</h3>
            <p className="mt-3 text-sm leading-7 text-ivory-muted">
              These models have a published range below {formatNumber(distance)} nm, so a fuel stop would be needed on
              published figures:{" "}
              {shorter.map((model, index) => (
                <span key={model.slug}>
                  {index > 0 ? ", " : ""}
                  <Link href={`/aircraft/${model.slug}`} className="text-gold-bright">{model.name}</Link>
                  {model.inDevelopment ? <span className="ml-1 text-xs uppercase tracking-[0.12em] text-gold-bright">(In development)</span> : null} ({formatNumber(model.rangeNm)} nm)
                </span>
              ))}
              .
            </p>
          </div>
        ) : null}
      </section>

      <section className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="panel p-6">
          <h2 className="font-serif text-3xl text-ivory">Winds and seasonal considerations</h2>
          {route.winds.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-sm leading-7 text-ivory-muted">{paragraph}</p>
          ))}
        </div>
        <div className="panel p-6">
          <h2 className="font-serif text-3xl text-ivory">Fuel stops and alternates</h2>
          <p className="mt-4 text-sm leading-7 text-ivory-muted">{route.fuelStopNote}</p>
          <h3 className="mt-6 font-serif text-2xl text-ivory">Ownership vs charter</h3>
          <p className="mt-3 text-sm leading-7 text-ivory-muted">{route.ownership}</p>
          <p className="mt-3 text-sm leading-7 text-slate">
            Compare options with the{" "}
            <Link href="/tools/ownership-breakeven" className="text-gold-bright">ownership breakeven calculator</Link> and read{" "}
            <Link href="/insights/charter-vs-fractional-vs-whole-ownership-breakeven" className="text-gold-bright">charter vs fractional vs whole ownership</Link>.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-4xl text-ivory">Airport and operational considerations</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {route.airports.map((section) => (
            <div key={section.heading} className="panel p-6">
              <h3 className="font-serif text-2xl text-ivory">{section.heading}</h3>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-sm leading-7 text-ivory-muted">{paragraph}</p>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-4xl text-ivory">Frequently asked questions</h2>
        <div className="mt-6 grid gap-4">
          {faqs.map((faq) => (
            <div key={faq.question} className="panel p-6">
              <h3 className="font-serif text-2xl text-ivory">{faq.question}</h3>
              <p className="mt-3 text-sm leading-7 text-ivory-muted">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="panel p-6">
          <h2 className="font-serif text-3xl text-ivory">Related routes</h2>
          <ul className="mt-4 space-y-2 text-sm leading-7">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/routes/${item.slug}`} className="text-gold-bright">{item.originCity} to {item.destinationCity} by private jet</Link>
              </li>
            ))}
            <li><Link href="/routes" className="text-gold-bright">All route guides</Link></li>
          </ul>
        </div>
        <div className="panel p-6">
          <h2 className="font-serif text-3xl text-ivory">Tools and guides</h2>
          <ul className="mt-4 space-y-2 text-sm leading-7">
            <li><Link href={plannerHref} className="text-gold-bright">Plan {from.code} to {to.code} in the range planner</Link></li>
            <li><Link href="/market" className="text-gold-bright">December 2026 Market Intelligence Hub</Link></li>
            <li><Link href="/compare" className="text-gold-bright">Aircraft comparisons</Link></li>
            <li><Link href="/insights/how-to-buy-a-private-jet-complete-guide" className="text-gold-bright">How to buy a private jet: complete guide</Link></li>
            <li><Link href="/editorial-standards" className="text-gold-bright">Editorial standards &amp; range methodology</Link></li>
          </ul>
        </div>
      </section>

      <aside className="panel mt-14 p-6">
        <p className="kicker">Calder Aviation Advisory</p>
        <h2 className="mt-3 font-serif text-3xl text-ivory">Which aircraft fits your {route.originCity} to {route.destinationCity} missions?</h2>
        <p className="mt-3 text-sm leading-7 text-slate">
          Test the city pair in the{" "}
          <Link href={plannerHref} className="text-gold-bright">range planner</Link>, then contact the Calder Aviation desk or email{" "}
          <a href="mailto:advisory@calderaviation.com" className="text-gold-bright">advisory@calderaviation.com</a> for a confidential buyer or seller review.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/contact" className="btn">Contact the desk</Link>
          <Link href={plannerHref} className="btn-ghost btn">Range planner</Link>
        </div>
      </aside>
    </div>
  );
}
