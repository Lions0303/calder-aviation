"use client";

import { useMemo, useState } from "react";
import { aircraftModels, getAircraft, hasMarketValue, hourlyDoc, typicalAnnualBudget } from "@/data/aircraft";
import { formatFeet, formatNumber, formatUsd, formatUsdCompact } from "@/lib/format";
import type { AircraftModel } from "@/lib/types";

const NA = "Not published";

const METRICS: {
  key: string;
  label: string;
  value: (model: AircraftModel) => number | null;
  display: (model: AircraftModel) => string;
  higherIsMore?: boolean;
}[] = [
  { key: "range", label: "Range", value: (m) => m.rangeNm, display: (m) => `${formatNumber(m.rangeNm)} nm` },
  {
    key: "speed",
    label: "Cruise speed",
    value: (m) => m.cruiseKtas ?? m.highSpeedKtas,
    display: (m) => {
      const speed = m.cruiseKtas ?? m.highSpeedKtas;
      if (speed === null) return NA;
      return m.cruiseKtas === null ? `${formatNumber(speed)} kt max` : `${formatNumber(speed)} kt`;
    },
  },
  { key: "height", label: "Cabin height", value: (m) => m.cabinHeightFt, display: (m) => (m.cabinHeightFt === null ? NA : formatFeet(m.cabinHeightFt)) },
  { key: "width", label: "Cabin width", value: (m) => m.cabinWidthFt, display: (m) => (m.cabinWidthFt === null ? NA : formatFeet(m.cabinWidthFt)) },
  { key: "length", label: "Cabin length", value: (m) => m.cabinLengthFt, display: (m) => (m.cabinLengthFt === null ? NA : formatFeet(m.cabinLengthFt)) },
  {
    key: "seats",
    label: "Typical seats",
    value: (m) => m.passengersTypical,
    display: (m) => m.seatingLabel ?? String(m.passengersTypical),
  },
  {
    key: "doc",
    label: "Hourly DOC",
    value: (m) => hourlyDoc(m),
    display: (m) => {
      const doc = hourlyDoc(m);
      return doc === null ? NA : formatUsd(doc);
    },
    higherIsMore: false,
  },
  {
    key: "budget",
    label: "Annual budget, 400 hr",
    value: (m) => typicalAnnualBudget(m),
    display: (m) => {
      const budget = typicalAnnualBudget(m);
      return budget === null ? NA : formatUsdCompact(budget);
    },
  },
  {
    key: "value",
    label: "Typical market value",
    value: (m) => (hasMarketValue(m) ? (m.marketValueLow + m.marketValueHigh) / 2 : null),
    display: (m) =>
      hasMarketValue(m) ? `${formatUsdCompact(m.marketValueLow)}–${formatUsdCompact(m.marketValueHigh)}` : NA,
  },
];

export function CompareAircraft({ initial = ["gulfstream-g650er", "bombardier-global-7500"] }: { initial?: string[] }) {
  const [selected, setSelected] = useState<string[]>(initial.slice(0, 3));

  const models = useMemo(
    () => selected.map((slug) => getAircraft(slug)).filter((model): model is AircraftModel => Boolean(model)),
    [selected],
  );

  function update(index: number, slug: string) {
    setSelected((current) => {
      const next = [...current];
      next[index] = slug;
      return next;
    });
  }

  function addSlot() {
    if (selected.length >= 3) return;
    const unused = aircraftModels.find((model) => !selected.includes(model.slug));
    if (unused) setSelected((current) => [...current, unused.slug]);
  }

  return (
    <div className="grid gap-8">
      <div className="grid gap-4 md:grid-cols-3">
        {selected.map((slug, index) => (
          <label key={`${slug}-${index}`} className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
            Aircraft {index + 1}
            <select className="field" value={slug} onChange={(event) => update(index, event.target.value)}>
              {aircraftModels.map((model) => (
                <option key={model.slug} value={model.slug}>
                  {model.name}{model.inDevelopment ? " (in development, not yet in service)" : ""}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      {selected.length < 3 ? (
        <button type="button" className="btn-ghost btn justify-self-start" onClick={addSlot}>
          Add a third aircraft
        </button>
      ) : null}

      <div className="grid gap-6">
        {METRICS.map((metric) => {
          const max = Math.max(...models.map((model) => metric.value(model) ?? 0), 1);
          return (
            <div key={metric.key} className="panel p-5">
              <p className="kicker">{metric.label}</p>
              <div className="mt-4 grid gap-3">
                {models.map((model) => {
                  const metricValue = metric.value(model);
                  const width = metricValue === null ? 0 : Math.max(6, (metricValue / max) * 100);
                  return (
                    <div key={model.slug}>
                      <div className="mb-1 flex justify-between gap-4 text-sm">
                        <span>{model.name}{model.inDevelopment ? " (in development)" : ""}</span>
                        <span className="text-gold-bright">{metric.display(model)}</span>
                      </div>
                      <div className="h-1.5 bg-navy-soft">
                        <div className="h-1.5 bg-gold" style={{ width: `${width}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <p className="text-sm leading-7 text-slate">
        Bars compare magnitude within the selected set. Hourly DOC and annual budget are
        illustrative planning figures at $6.75 per gallon and a managed-aircraft cost tier.
        Market values are typical pre-owned ranges, not appraisals. Published range
        figures can use different manufacturer assumptions, so check the basis on each model page. Where a figure is
        marked &quot;Not published&quot;, Calder does not show an estimate.
      </p>
    </div>
  );
}
