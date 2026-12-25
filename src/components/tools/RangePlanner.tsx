"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { aircraftModels, planningSpeedKtas } from "@/data/aircraft";
import { airports, getAirport } from "@/data/airports";
import { formatHoursMinutes, formatNumber } from "@/lib/format";
import { greatCircleNm } from "@/lib/geo";

export function RangePlanner() {
  const searchParams = useSearchParams();
  const initialOrigin = getAirport(searchParams.get("origin") ?? "")?.code ?? "TEB";
  const initialDestination = getAirport(searchParams.get("destination") ?? "")?.code ?? "LBG";
  const [origin, setOrigin] = useState(initialOrigin);
  const [destination, setDestination] = useState(initialDestination);

  const result = useMemo(() => {
    const from = getAirport(origin);
    const to = getAirport(destination);
    if (!from || !to || from.code === to.code) return null;
    const distance = greatCircleNm(from.lat, from.lon, to.lat, to.lon);
    const capable = aircraftModels
      .map((model) => {
        const margin = model.rangeNm - distance;
        const speed = planningSpeedKtas(model);
        const flightHours = speed ? distance / speed + 0.35 : null;
        return { model, margin, flightHours, capable: model.rangeNm >= distance };
      })
      .filter((row) => row.capable)
      .sort((a, b) => a.model.rangeNm - b.model.rangeNm);
    return { from, to, distance, capable };
  }, [origin, destination]);

  return (
    <div className="grid gap-8">
      <div className="panel grid gap-4 p-6 md:grid-cols-2">
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          Origin
          <select className="field" value={origin} onChange={(event) => setOrigin(event.target.value)}>
            {airports.map((airport) => (
              <option key={airport.code} value={airport.code}>
                {airport.code} · {airport.city} · {airport.name}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          Destination
          <select
            className="field"
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
          >
            {airports.map((airport) => (
              <option key={airport.code} value={airport.code}>
                {airport.code} · {airport.city} · {airport.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      {!result ? (
        <p className="text-slate">Select two different airports to plan the mission.</p>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-3">
            <Stat label="Great-circle distance" value={`${formatNumber(result.distance)} nm`} />
            <Stat
              label="Aircraft able to fly nonstop"
              value={`${result.capable.length} of ${aircraftModels.length}`}
            />
            <Stat
              label="Planning basis"
              value="Published range"
            />
          </div>
          <p className="text-sm leading-7 text-slate">
            Distance is the great-circle track between {result.from.code} and {result.to.code}.
            An aircraft is listed when its published range is at least that distance. Jet
            ranges generally follow NBAA IFR publications, while piston and some very light jet
            ranges follow the manufacturer&apos;s stated basis, which may not include the same reserves. Check the basis on each model page. Winds, routing, payload, and runway limits
            can reduce usable range. Flight time uses the published cruise speed (maximum cruise where typical cruise is not published) plus 20 minutes for
            climb and descent.
          </p>
          <p className="text-xs uppercase tracking-[0.14em] text-slate md:hidden">Scroll sideways for margin and flight time</p>
          <div className="overflow-x-auto panel">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-b border-line text-xs uppercase tracking-[0.14em] text-gold">
                <tr>
                  <th className="px-4 py-3 font-medium">Aircraft</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Published range</th>
                  <th className="px-4 py-3 font-medium">Margin</th>
                  <th className="px-4 py-3 font-medium">Est. flight time</th>
                </tr>
              </thead>
              <tbody>
                {result.capable.map((row) => (
                  <tr key={row.model.slug} className="border-b border-line/70">
                    <td className="px-4 py-3">
                      <Link href={`/aircraft/${row.model.slug}`} className="text-ivory hover:text-gold-bright">
                        {row.model.name}
                      </Link>
                      {row.model.inDevelopment ? (
                        <span className="block text-xs text-gold">In development — not yet in service</span>
                      ) : null}
                    </td>
                    <td className="px-4 py-3 text-slate">{row.model.category}</td>
                    <td className="px-4 py-3">{formatNumber(row.model.rangeNm)} nm</td>
                    <td className="px-4 py-3">
                      {formatNumber(row.margin)} nm
                      {row.margin < result.distance * 0.08 ? (
                        <span className="ml-2 text-xs uppercase tracking-[0.12em] text-gold">Tight</span>
                      ) : null}
                    </td>
                    <td className="px-4 py-3">{row.flightHours === null ? "Not published" : formatHoursMinutes(row.flightHours)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {result.capable.length === 0 ? (
            <p className="text-slate">
              No aircraft in the directory covers this sector nonstop on published range.
              A fuel stop would be required.
            </p>
          ) : null}
        </>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="panel p-5">
      <p className="kicker">{label}</p>
      <p className="mt-3 font-serif text-3xl text-ivory">{value}</p>
    </div>
  );
}
