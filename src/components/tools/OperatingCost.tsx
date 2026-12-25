"use client";

import { useMemo, useState } from "react";
import { costModels, getAircraft, hasCostData } from "@/data/aircraft";
import { formatNumber, formatUsd } from "@/lib/format";

const TIERS = {
  lean: { label: "Lean / owner-supported", crew: 0.55, hangar: 0.8, management: 0.45, training: 0.7 },
  managed: { label: "Managed aircraft", crew: 1, hangar: 1, management: 1, training: 1 },
  department: { label: "Dedicated flight department", crew: 1.25, hangar: 1.2, management: 0.7, training: 1.2 },
} as const;

type TierKey = keyof typeof TIERS;

export function OperatingCost({ initialSlug = "gulfstream-g650er" }: { initialSlug?: string }) {
  const [slug, setSlug] = useState(initialSlug);
  const [hours, setHours] = useState(400);
  const [fuel, setFuel] = useState(6.75);
  const [tier, setTier] = useState<TierKey>("managed");

  const requested = getAircraft(slug);
  const model = requested && hasCostData(requested) ? requested : costModels[0];
  const factors = TIERS[tier];

  const result = useMemo(() => {
    const fuelCost = (model.fuelBurnGph ?? 0) * fuel;
    const hourlyVariable =
      fuelCost + (model.maintenanceReservePerHour ?? 0) + (model.engineReservePerHour ?? 0) + (model.feesPerHour ?? 0);
    const annualFixed =
      (model.crewAnnual ?? 0) * factors.crew +
      (model.hangarAnnual ?? 0) * factors.hangar +
      (model.insuranceAnnual ?? 0) +
      (model.managementAnnual ?? 0) * factors.management +
      (model.trainingAnnual ?? 0) * factors.training +
      (model.miscFixedAnnual ?? 0);
    const annualVariable = hourlyVariable * hours;
    const total = annualFixed + annualVariable;
    const costPerHour = total / hours;
    const annualNm = hours * (model.cruiseKtas ?? model.highSpeedKtas ?? 1);
    const costPerNm = total / annualNm;
    return { fuelCost, hourlyVariable, annualFixed, annualVariable, total, costPerHour, costPerNm };
  }, [model, hours, fuel, factors]);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <div className="panel grid gap-5 p-6">
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          Aircraft
          <select className="field" value={model.slug} onChange={(event) => setSlug(event.target.value)}>
            {costModels.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}{item.inDevelopment ? " (in development, not yet in service)" : ""}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          Annual flight hours: {hours}
          <input
            type="range"
            min={50}
            max={800}
            step={10}
            value={hours}
            onChange={(event) => setHours(Number(event.target.value))}
          />
        </label>
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          Fuel price per gallon
          <input
            className="field"
            type="number"
            min={3}
            max={15}
            step={0.05}
            value={fuel}
            onChange={(event) => setFuel(Number(event.target.value))}
          />
        </label>
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          Hangar, crew, and management tier
          <select className="field" value={tier} onChange={(event) => setTier(event.target.value as TierKey)}>
            {Object.entries(TIERS).map(([key, value]) => (
              <option key={key} value={key}>
                {value.label}
              </option>
            ))}
          </select>
        </label>
        <p className="text-sm leading-7 text-slate">
          Figures are illustrative direct operating and ownership costs for planning. They
          exclude capital cost, financing, and tax. Actual budgets depend on base, crew
          market, insurance, and program rates.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Result label="Hourly variable cost" value={formatUsd(result.hourlyVariable)} />
        <Result label="Annual fixed costs" value={formatUsd(result.annualFixed)} />
        <Result label="Annual variable costs" value={formatUsd(result.annualVariable)} />
        <Result label="Total annual budget" value={formatUsd(result.total)} />
        <Result label="Cost per flight hour" value={formatUsd(result.costPerHour)} />
        <Result label="Cost per nautical mile" value={formatUsd(result.costPerNm, 2)} />
        <div className="panel p-5 sm:col-span-2">
          <p className="kicker">Variable build-up</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory-muted">
            <li>Fuel: {formatUsd(result.fuelCost)} / hr at {formatNumber((model.fuelBurnGph ?? 0))} gal/hr</li>
            <li>Airframe maintenance reserve: {formatUsd((model.maintenanceReservePerHour ?? 0))} / hr</li>
            <li>Engine program reserve: {formatUsd((model.engineReservePerHour ?? 0))} / hr</li>
            <li>Fees and handling allowance: {formatUsd((model.feesPerHour ?? 0))} / hr</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Result({ label, value }: { label: string; value: string }) {
  return (
    <div className="panel p-5">
      <p className="kicker">{label}</p>
      <p className="mt-3 font-serif text-3xl text-ivory">{value}</p>
    </div>
  );
}
