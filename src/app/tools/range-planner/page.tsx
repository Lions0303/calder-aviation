import Link from "next/link";
import { ToolGuide } from "@/components/ToolGuide";
import { ToolJsonLd } from "@/components/ToolJsonLd";
import { Suspense, type ReactNode } from "react";
import { RangePlanner } from "@/components/tools/RangePlanner";
import { capableAircraft, routeDistanceNm, routes } from "@/data/routes";
import { rangePlannerGuide } from "@/data/toolGuides";
import { formatNumber } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Private Jet Range and Mission Planner",
  "Calculate great-circle distance between business aviation airports and see which aircraft can fly the mission nonstop with NBAA IFR reserves.",
  "/tools/range-planner",
);

export default function RangePlannerPage() {
  return (
    <ToolFrame
      kicker="Tool 01"
      title="Range and mission planner"
      copy="Select an origin and destination. The planner measures the great-circle distance and lists every aircraft in the directory whose published range covers the sector."
    >
      <Suspense fallback={<p className="text-slate">Loading planner…</p>}>
        <RangePlanner />
      </Suspense>
      <ToolGuide guide={rangePlannerGuide}>
        <RouteTable />
      </ToolGuide>
    </ToolFrame>
  );
}

/** Reference results for every route guide, shortest sector first. In-development models are not counted. */
function RouteTable() {
  const rows = routes
    .map((route) => {
      const capable = capableAircraft(route)
        .map((row) => row.model)
        .filter((model) => !model.inDevelopment)
        .sort((a, b) => a.rangeNm - b.rangeNm);
      return { route, distance: routeDistanceNm(route), capable };
    })
    .sort((a, b) => a.distance - b.distance);
  return (
    <section className="mt-14">
      <h2 className="font-serif text-3xl text-ivory">Nonstop reference table by route</h2>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">
        Great-circle distance for each route guide, with the in-service aircraft in the Calder
        directory whose published range covers it. The shortest-range match has the thinnest
        margin, so read it as a starting point and not a recommendation. Wind and payload are not
        modeled, and the basis for published range differs by aircraft.
      </p>
      <div className="panel mt-6 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-line text-xs uppercase tracking-[0.14em] text-gold">
            <tr>
              <th className="px-4 py-3 font-medium">Route</th>
              <th className="px-4 py-3 font-medium">Distance</th>
              <th className="px-4 py-3 font-medium">In-service models with enough published range</th>
              <th className="px-4 py-3 font-medium">Shortest-range match</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ route, distance, capable }) => (
              <tr key={route.slug} className="border-b border-line/70">
                <td className="px-4 py-3">
                  <Link href={`/routes/${route.slug}`} className="text-ivory hover:text-gold-bright">
                    {route.originCity} to {route.destinationCity}
                  </Link>
                </td>
                <td className="px-4 py-3">{formatNumber(distance)} nm</td>
                <td className="px-4 py-3">{capable.length}</td>
                <td className="px-4 py-3 text-slate">
                  {capable[0] ? (
                    <Link href={`/aircraft/${capable[0].slug}`} className="hover:text-gold-bright">
                      {capable[0].name} ({formatNumber(capable[0].rangeNm)} nm{capable[0].rangeLabel ? `, ${capable[0].rangeLabel.toLowerCase().replace("vfr", "VFR").replace("nbaa ifr", "NBAA IFR")}` : ""})
                    </Link>
                  ) : (
                    "None, fuel stop required"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function ToolFrame({
  kicker,
  title,
  copy,
  children,
}: {
  kicker: string;
  title: string;
  copy: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <ToolJsonLd href="/tools/range-planner" />
      <p className="kicker">{kicker}</p>
      <h1 className="mt-3 font-serif text-5xl text-ivory">{title}</h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">{copy}</p>
      <div className="mt-10">{children}</div>
    </div>
  );
}
