"use client";

import { useMemo, useState } from "react";
import { formatUsd, formatUsdCompact } from "@/lib/format";

const CLASSES = {
  light: { label: "Light jet", charter: 6800, acquisition: 10000000, fixed: 820000, variable: 2400, residual: 0.64 },
  midsize: { label: "Midsize", charter: 9200, acquisition: 15000000, fixed: 1150000, variable: 3000, residual: 0.62 },
  supermid: { label: "Super-midsize", charter: 12500, acquisition: 22000000, fixed: 1500000, variable: 3600, residual: 0.6 },
  heavy: { label: "Heavy / large cabin", charter: 16800, acquisition: 38000000, fixed: 2200000, variable: 4800, residual: 0.58 },
  ulr: { label: "Ultra long range", charter: 21500, acquisition: 62000000, fixed: 2900000, variable: 6200, residual: 0.6 },
} as const;

type ClassKey = keyof typeof CLASSES;

export function OwnershipBreakeven() {
  const [hours, setHours] = useState(250);
  const [klass, setKlass] = useState<ClassKey>("supermid");
  const [charterRate, setCharterRate] = useState<number>(CLASSES.supermid.charter);
  const years = 5;

  const profile = CLASSES[klass];

  const series = useMemo(() => {
    const rows = [];
    for (let year = 1; year <= years; year += 1) {
      const charter = charterRate * hours * year;
      const fractionalShare = hours > 180 ? 0.125 : 0.0625;
      const shareCapital = profile.acquisition * fractionalShare * (1 - profile.residual) * (year / years);
      const fractional = shareCapital + (profile.fixed * 0.28 + charterRate * 0.68 * hours) * year;
      const capitalConsumed = profile.acquisition * (1 - profile.residual) * (year / years);
      const whole = capitalConsumed + (profile.fixed + profile.variable * hours) * year;
      rows.push({ year, charter, fractional, whole });
    }
    return rows;
  }, [charterRate, hours, profile]);

  const last = series[series.length - 1];
  const recommendation =
    last.charter <= last.fractional && last.charter <= last.whole
      ? "Charter remains the lower five-year cost at this utilization."
      : last.fractional <= last.whole
        ? "A fractional share is the lower five-year cost at this utilization."
        : "Whole ownership is the lower five-year cost at this utilization, before tax.";

  const max = Math.max(...series.flatMap((row) => [row.charter, row.fractional, row.whole]));

  return (
    <div className="grid gap-8">
      <div className="panel grid gap-5 p-6 md:grid-cols-3">
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          Annual flight hours: {hours}
          <input type="range" min={25} max={600} step={5} value={hours} onChange={(event) => setHours(Number(event.target.value))} />
        </label>
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          Aircraft class
          <select
            className="field"
            value={klass}
            onChange={(event) => {
              const next = event.target.value as ClassKey;
              setKlass(next);
              setCharterRate(CLASSES[next].charter);
            }}
          >
            {Object.entries(CLASSES).map(([key, value]) => (
              <option key={key} value={key}>
                {value.label}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          Charter hourly rate
          <input
            className="field"
            type="number"
            min={2000}
            max={25000}
            step={100}
            value={charterRate}
            onChange={(event) => setCharterRate(Number(event.target.value))}
          />
        </label>
      </div>

      <div className="panel p-6">
        <p className="kicker">Five-year comparison</p>
        <div className="mt-6 grid gap-5">
          {series.map((row) => (
            <div key={row.year}>
              <p className="mb-2 text-sm text-ivory-muted">Year {row.year}</p>
              <Bar label="Charter" value={row.charter} max={max} />
              <Bar label="Fractional" value={row.fractional} max={max} />
              <Bar label="Whole ownership" value={row.whole} max={max} />
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Summary label="Charter, year 5 cumulative" value={formatUsd(last.charter)} />
        <Summary label="Fractional, year 5 cumulative" value={formatUsd(last.fractional)} />
        <Summary label="Whole ownership, year 5 cumulative" value={formatUsd(last.whole)} />
      </div>
      <div className="panel p-6">
        <p className="kicker">Recommendation</p>
        <p className="mt-3 font-serif text-3xl text-ivory">{recommendation}</p>
        <p className="mt-3 text-sm leading-7 text-slate">
          The model uses a class-level acquisition value around {formatUsdCompact(profile.acquisition)},
          five-year residual value, fixed cost, and variable cost. Fractional cost uses a
          one-sixteenth or one-eighth share, depending on hours, plus occupied hourly charges.
          This is a planning comparison, not a proposal from a fractional provider or a charter operator.
        </p>
      </div>
    </div>
  );
}

function Bar({ label, value, max }: { label: string; value: number; max: number }) {
  return (
    <div className="mb-2 grid grid-cols-[140px_1fr_auto] items-center gap-3 text-sm">
      <span className="text-slate">{label}</span>
      <div className="h-1.5 bg-navy-soft">
        <div className="h-1.5 bg-gold" style={{ width: `${Math.max(4, (value / max) * 100)}%` }} />
      </div>
      <span className="text-ivory-muted">{formatUsdCompact(value)}</span>
    </div>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div className="panel p-5">
      <p className="kicker">{label}</p>
      <p className="mt-3 font-serif text-2xl text-ivory">{value}</p>
    </div>
  );
}
