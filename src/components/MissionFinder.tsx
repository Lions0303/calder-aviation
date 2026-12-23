"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { airports } from "@/data/airports";

export function MissionFinder() {
  const router = useRouter();
  const [origin, setOrigin] = useState("TEB");
  const [destination, setDestination] = useState("LBG");
  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const params = new URLSearchParams({ origin, destination });
    router.push(`/tools/range-planner?${params.toString()}`);
  }

  return (
    <form onSubmit={onSubmit} className="panel grid gap-3 p-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
      <label className="grid gap-2 text-[0.68rem] uppercase tracking-[0.16em] text-slate">
        From
        <select className="field" value={origin} onChange={(event) => setOrigin(event.target.value)}>
          {airports.map((airport) => (
            <option key={airport.code} value={airport.code}>
              {airport.code} · {airport.city}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 text-[0.68rem] uppercase tracking-[0.16em] text-slate">
        To
        <select className="field" value={destination} onChange={(event) => setDestination(event.target.value)}>
          {airports.map((airport) => (
            <option key={airport.code} value={airport.code}>
              {airport.code} · {airport.city}
            </option>
          ))}
        </select>
      </label>
      <button className="btn" type="submit">
        Plan mission
      </button>
    </form>
  );
}
