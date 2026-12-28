"use client";

import { FormEvent, useMemo, useState } from "react";
import { aircraftModels as aircraft, getAircraft, hasMarketValue } from "@/data/aircraft";
import { formatUsd, formatUsdCompact } from "@/lib/format";

const PROGRAMS = {
  enrolled: { label: "Enrolled: JSSI, MSP, PowerAdvantage, or OEM equivalent", factor: 1.04 },
  partial: { label: "Partial or recently re-enrolled", factor: 0.98 },
  none: { label: "None", factor: 0.9 },
} as const;

const CONDITIONS = {
  excellent: { label: "Excellent paint and interior", factor: 1.05 },
  good: { label: "Good, consistent with age", factor: 1 },
  dated: { label: "Dated, refresh likely", factor: 0.92 },
} as const;

type ProgramKey = keyof typeof PROGRAMS;
type ConditionKey = keyof typeof CONDITIONS;

export function ValuationSnapshot() {
  const currentYear = 2026;
  const [slug, setSlug] = useState("cessna-citation-latitude");
  const [year, setYear] = useState(2019);
  const [hours, setHours] = useState(2100);
  const [program, setProgram] = useState<ProgramKey>("enrolled");
  const [condition, setCondition] = useState<ConditionKey>("good");
  const [requested, setRequested] = useState(false);
  const [mailtoHref, setMailtoHref] = useState("mailto:advisory@calderaviation.com");

  const model = getAircraft(slug) ?? aircraft[0];
  const hasSnapshot = hasMarketValue(model) && !model.inDevelopment;

  const snapshot = useMemo(() => {
    if (!hasSnapshot) return null;
    const age = Math.max(0, currentYear - year);
    const mid = ((model.marketValueLow ?? 0) + (model.marketValueHigh ?? 0)) / 2;
    const ageFactor = Math.max(0.55, 1 - age * 0.035);
    const expectedHours = Math.max(400, age * 380);
    const hoursFactor = hours <= expectedHours ? 1.03 : Math.max(0.82, 1 - (hours - expectedHours) / 20000);
    const adjusted = mid * ageFactor * hoursFactor * PROGRAMS[program].factor * CONDITIONS[condition].factor;
    const low = adjusted * 0.92;
    const high = adjusted * 1.08;
    return { low, high, mid: adjusted };
  }, [hasSnapshot, model, year, hours, program, condition]);

  function onRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = `Calder Aviation appraisal request: ${year} ${model.name}`;
    const body = [
      `Name: ${String(data.get("name") ?? "")}`,
      `Email: ${String(data.get("email") ?? "")}`,
      `Aircraft: ${year} ${model.name}`,
      `Hours: ${hours}`,
      `Engine program: ${PROGRAMS[program].label}`,
      `Condition: ${CONDITIONS[condition].label}`,
      "",
      String(data.get("notes") ?? ""),
    ].join("\n");
    setMailtoHref(`mailto:advisory@calderaviation.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    setRequested(true);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="panel grid gap-5 p-6">
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          Model ({aircraft.length} directory models)
          <select className="field" value={model.slug} onChange={(event) => { setSlug(event.target.value); setRequested(false); }}>
            {aircraft.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
                {item.inDevelopment
                  ? " (in development)"
                  : !hasMarketValue(item)
                    ? " (desk review)"
                    : ""}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          Year
          <input className="field" type="number" min={1995} max={2027} value={year} onChange={(event) => setYear(Number(event.target.value))} />
        </label>
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          Total airframe hours
          <input className="field" type="number" min={0} max={30000} value={hours} onChange={(event) => setHours(Number(event.target.value))} />
        </label>
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          Engine program
          <select className="field" value={program} onChange={(event) => setProgram(event.target.value as ProgramKey)}>
            {Object.entries(PROGRAMS).map(([key, value]) => (
              <option key={key} value={key}>
                {value.label}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          Paint and interior
          <select className="field" value={condition} onChange={(event) => setCondition(event.target.value as ConditionKey)}>
            {Object.entries(CONDITIONS).map(([key, value]) => (
              <option key={key} value={key}>
                {value.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid gap-4">
        <div className="panel p-6">
          <p className="kicker">Illustrative market range</p>
          {snapshot ? (
            <>
              <p className="mt-3 font-serif text-4xl text-ivory">
                {formatUsdCompact(snapshot.low)} – {formatUsdCompact(snapshot.high)}
              </p>
              <p className="mt-3 text-sm leading-7 text-slate">
                Midpoint {formatUsd(snapshot.mid)} for a {year} {model.name} with {hours.toLocaleString("en-US")} hours.
                This snapshot is a screening range. It is not an appraisal, a bid, or an offer.
                Damage history, inspection status, and comparable closings can move value outside this band.
              </p>
            </>
          ) : (
            <>
              <p className="mt-3 font-serif text-3xl text-ivory">
                {model.inDevelopment ? "In development — no pre-owned market range" : "Confidential desk review required"}
              </p>
              <p className="mt-3 text-sm leading-7 text-slate">
                {model.inDevelopment
                  ? `The ${model.name} is still in development and does not yet have an in-service pre-owned transaction market. Submit the form below to discuss delivery positions or comparable in-service alternatives.`
                  : `Calder does not publish an automated online range for the ${model.name}. Valuation for this model depends closely on serial-specific equipment, avionics, records, and recent private closings. Use the form below to request a confidential desk review.`}
              </p>
            </>
          )}
        </div>
        {requested ? (
          <div className="panel p-6" role="status">
            <p className="kicker">Appraisal request prepared</p>
            <p className="mt-3 text-sm leading-7 text-slate">
              This static site does not transmit the request to a server. Email the advisory
              desk to continue. A confidential appraisal requires records, photographs, and a
              review by the desk.
            </p>
            <a className="btn mt-5" href={mailtoHref}>
              Email advisory@calderaviation.com
            </a>
          </div>
        ) : (
          <form className="panel grid gap-4 p-6" onSubmit={onRequest}>
            <p className="kicker">Confidential appraisal request</p>
            <input className="field" name="name" placeholder="Name" required />
            <input className="field" name="email" type="email" placeholder="Email" required />
            <textarea className="field min-h-24" name="notes" placeholder="Serial context, location, and timing" />
            <div className="flex flex-wrap items-center gap-4">
              <button className="btn justify-self-start" type="submit">
                Request confidential appraisal
              </button>
              <a className="text-sm text-gold-bright underline decoration-gold/40 underline-offset-4" href="mailto:advisory@calderaviation.com">
                Or email advisory@calderaviation.com
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
