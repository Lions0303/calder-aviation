import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { classForCategory } from "@/data/aircraftClasses";
import {
  ROUTE_GROUPS,
  airportLabel,
  capableAircraft,
  routeAirports,
  routeDistanceNm,
  routes,
} from "@/data/routes";
import { formatNumber } from "@/lib/format";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE = "Private Jet Routes: Distance and Nonstop Aircraft by City Pair";
const DESCRIPTION =
  "Private jet route guides with great-circle distance between business-aviation airports, nonstop-capable aircraft from the Calder directory, winds, and airport notes.";

export const metadata = {
  title: { absolute: `${TITLE} · ${SITE_NAME}` },
  description: DESCRIPTION,
  alternates: { canonical: "/routes" },
  openGraph: { title: `${TITLE} · ${SITE_NAME}`, description: DESCRIPTION, url: "/routes", siteName: SITE_NAME, type: "website", locale: "en_US" },
};

export default function RoutesHubPage() {
  const pageUrl = `${SITE_URL}/routes/`;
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
            name: "Private jet route guides",
            numberOfItems: routes.length,
            itemListElement: routes.map((route, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: `${route.originCity} to ${route.destinationCity} by private jet`,
              url: `${SITE_URL}/routes/${route.slug}/`,
            })),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Routes", item: pageUrl },
            ],
          },
        ]}
      />
      <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.16em] text-slate">
        <Link href="/" className="hover:text-gold-bright">Home</Link>
        <span className="px-2">/</span>
        <span className="text-gold">Routes</span>
      </nav>
      <p className="kicker mt-6">Route guides</p>
      <h1 className="mt-3 font-serif text-5xl text-ivory">Private jet routes: distance and nonstop aircraft</h1>
      <p className="mt-5 max-w-3xl text-base leading-8 text-ivory-muted">
        Each route guide measures the great-circle distance between two business-aviation airports, lists the aircraft in
        the Calder directory whose published range covers the sector, and explains winds, airport considerations, and
        planning points for buyers and owners.
      </p>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">
        Distances are great-circle figures computed from published airport coordinates. Real-world block time and fuel
        planning depend on winds aloft, routing, payload, and reserves. For any other city pair, use the{" "}
        <Link href="/tools/range-planner" className="text-gold-bright">range planner</Link>.
      </p>

      {ROUTE_GROUPS.map((group) => {
        const items = routes.filter((route) => route.group === group);
        if (items.length === 0) return null;
        return (
          <section key={group} className="mt-14">
            <h2 className="font-serif text-4xl text-ivory">{group}</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {items.map((route) => {
                const { from, to } = routeAirports(route);
                const distance = routeDistanceNm(route);
                const capable = capableAircraft(route);
                const classes = [...new Set(capable.map((row) => row.model.category))];
                return (
                  <Link key={route.slug} href={`/routes/${route.slug}`} className="panel block p-5 hover:border-gold">
                    <p className="text-xs uppercase tracking-[0.16em] text-gold">
                      {from.icao} → {to.icao}
                    </p>
                    <h3 className="mt-2 font-serif text-3xl text-ivory">
                      {route.originCity} to {route.destinationCity}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-ivory-muted">{route.summary}</p>
                    <p className="mt-3 text-sm text-slate">
                      {airportLabel(from)} to {airportLabel(to)} · {formatNumber(distance)} nm · {capable.length} models
                      cover it on published range
                    </p>
                    <p className="mt-2 text-xs uppercase tracking-[0.12em] text-slate-dim">
                      {classes.map((category) => classForCategory(category)?.name ?? category).join(" · ")}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}

      <section className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="panel p-6">
          <h2 className="font-serif text-3xl text-ivory">How to read a route guide</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-ivory-muted">
            <li>Distance is the great-circle track between the named airports, not the flown route.</li>
            <li>
              An aircraft is listed as nonstop-capable when its published range is at least the great-circle distance, the
              same rule the range planner uses.
            </li>
            <li>
              A margin under 8% of the sector is marked tight, because headwinds, routing, payload, and reserves can use it
              up.
            </li>
            <li>
              Published range bases differ, especially for piston aircraft and some very light jets, so check the basis on
              each model page.
            </li>
          </ul>
        </div>
        <div className="panel p-6">
          <h2 className="font-serif text-3xl text-ivory">Related tools and guides</h2>
          <ul className="mt-4 space-y-2 text-sm leading-7">
            <li><Link href="/tools/range-planner" className="text-gold-bright">Range and mission planner</Link></li>
            <li><Link href="/compare" className="text-gold-bright">Aircraft comparisons</Link></li>
            <li><Link href="/aircraft" className="text-gold-bright">Aircraft directory</Link></li>
            <li><Link href="/tools/ownership-breakeven" className="text-gold-bright">Ownership breakeven calculator</Link></li>
            <li><Link href="/insights/how-to-buy-a-private-jet-complete-guide" className="text-gold-bright">How to buy a private jet: complete guide</Link></li>
          </ul>
        </div>
      </section>

      <aside className="panel mt-14 p-6">
        <p className="kicker">Calder Aviation Advisory</p>
        <h2 className="mt-3 font-serif text-3xl text-ivory">Match the aircraft to your routes.</h2>
        <p className="mt-3 text-sm leading-7 text-slate">
          Tell the advisory desk your typical city pairs and passenger loads, or email{" "}
          <a href="mailto:advisory@calderaviation.com" className="text-gold-bright">advisory@calderaviation.com</a> for a
          confidential review.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/tools/range-planner" className="btn">Range planner</Link>
          <Link href="/contact" className="btn-ghost btn">Contact the desk</Link>
        </div>
      </aside>
    </div>
  );
}
