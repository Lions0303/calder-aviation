"use client";

import { useMemo, useState } from "react";
import { formatUsd } from "@/lib/format";

const MACRS_5 = [0.2, 0.32, 0.192, 0.1152, 0.1152, 0.0576];
const MACRS_7 = [0.1429, 0.2449, 0.1749, 0.1249, 0.0893, 0.0892, 0.0893, 0.0446];

function bonusRate(year: number): { rate: number; note: string } {
  if (year >= 2025) {
    return {
      rate: 1,
      note: "For qualified property acquired after January 19, 2025, current law provides 100% bonus depreciation, subject to eligibility.",
    };
  }
  if (year === 2024) return { rate: 0.6, note: "Illustrative TCJA phase-down rate for property placed in service in 2024." };
  if (year === 2023) return { rate: 0.8, note: "Illustrative TCJA phase-down rate for property placed in service in 2023." };
  return { rate: 1, note: "Illustrative 100% bonus rate for the selected earlier year, subject to the law then in force." };
}

export function TaxDepreciation() {
  const [price, setPrice] = useState(25000000);
  const [businessUse, setBusinessUse] = useState(100);
  const [taxRate, setTaxRate] = useState(37);
  const [year, setYear] = useState(2026);
  const [recovery, setRecovery] = useState<"5" | "7">("5");

  const result = useMemo(() => {
    const basis = price * (businessUse / 100);
    const bonus = bonusRate(year);
    const eligible = businessUse > 50;
    const year1Bonus = eligible ? basis * bonus.rate : 0;
    const remaining = basis - year1Bonus;
    const scheduleRates = recovery === "5" ? MACRS_5 : MACRS_7;
    const schedule = scheduleRates.slice(0, 5).map((rate, index) => {
      const macrs = remaining * rate;
      const depreciation = index === 0 ? year1Bonus + macrs : macrs;
      return {
        year: index + 1,
        depreciation,
        taxSavings: depreciation * (taxRate / 100),
      };
    });
    const fiveYearDepreciation = schedule.reduce((sum, row) => sum + row.depreciation, 0);
    const fiveYearSavings = schedule.reduce((sum, row) => sum + row.taxSavings, 0);
    return { basis, bonus, eligible, year1Bonus, schedule, fiveYearDepreciation, fiveYearSavings };
  }, [price, businessUse, taxRate, year, recovery]);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      <div className="panel grid gap-5 p-6">
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          Purchase price
          <input className="field" type="number" min={500000} step={100000} value={price} onChange={(event) => setPrice(Number(event.target.value))} />
        </label>
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          Business-use percentage: {businessUse}%
          <input type="range" min={0} max={100} value={businessUse} onChange={(event) => setBusinessUse(Number(event.target.value))} />
        </label>
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          Marginal tax rate: {taxRate}%
          <input type="range" min={10} max={50} value={taxRate} onChange={(event) => setTaxRate(Number(event.target.value))} />
        </label>
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          Placed-in-service year
          <select className="field" value={year} onChange={(event) => setYear(Number(event.target.value))}>
            {[2023, 2024, 2025, 2026, 2027].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          MACRS recovery period
          <select className="field" value={recovery} onChange={(event) => setRecovery(event.target.value as "5" | "7")}>
            <option value="5">5-year, typical Part 91 business aircraft</option>
            <option value="7">7-year, typical commercial or charter carriage</option>
          </select>
        </label>
      </div>
      <div className="grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Card label="Depreciable business basis" value={formatUsd(result.basis)} />
          <Card label="Year 1 depreciation" value={formatUsd(result.schedule[0]?.depreciation ?? 0)} />
          <Card label="Year 1 illustrative tax savings" value={formatUsd(result.schedule[0]?.taxSavings ?? 0)} />
          <Card label="Five-year illustrative tax savings" value={formatUsd(result.fiveYearSavings)} />
        </div>
        <div className="panel overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-[0.14em] text-gold">
              <tr>
                <th className="px-4 py-3 font-medium">Year</th>
                <th className="px-4 py-3 font-medium">Depreciation</th>
                <th className="px-4 py-3 font-medium">Illustrative tax savings</th>
              </tr>
            </thead>
            <tbody>
              {result.schedule.map((row) => (
                <tr key={row.year} className="border-b border-line/70">
                  <td className="px-4 py-3">{row.year}</td>
                  <td className="px-4 py-3">{formatUsd(row.depreciation)}</td>
                  <td className="px-4 py-3">{formatUsd(row.taxSavings)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="panel p-5 text-sm leading-7 text-slate">
          <p>{result.bonus.note}</p>
          <p className="mt-3">
            {result.eligible
              ? "Business use above 50% is modeled as eligible for bonus depreciation. The remaining basis, if any, follows the selected MACRS half-year schedule."
              : "Business use of 50% or less is modeled as ineligible for bonus depreciation. Listed-property and alternative depreciation rules can further limit the deduction."}
          </p>
          <p className="mt-3 text-ivory-muted">
            Educational modeling only. This estimator is not tax advice, not a tax opinion,
            and not a substitute for counsel. Qualified business use, related-party rules,
            acquisition date, bonus elections, state conformity, and passive-loss limits can
            change the result. Five-year totals on this page are {formatUsd(result.fiveYearDepreciation)} of
            modeled depreciation.
          </p>
        </div>
      </div>
    </div>
  );
}

function Card({ label, value }: { label: string; value: string }) {
  return (
    <div className="panel p-5">
      <p className="kicker">{label}</p>
      <p className="mt-3 font-serif text-3xl text-ivory">{value}</p>
    </div>
  );
}
