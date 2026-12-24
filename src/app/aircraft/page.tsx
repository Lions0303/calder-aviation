import Link from "next/link";
import { aircraftModels, CATEGORIES, hasMarketValue, hourlyDoc, planningSpeedKtas, typicalAnnualBudget } from "@/data/aircraft";
import { formatNumber, formatUsd, formatUsdCompact } from "@/lib/format";
import { aircraftClasses, classForCategory } from "@/data/aircraftClasses";
import { pageMetadata } from "@/lib/seo";
import type { AircraftCategory } from "@/lib/types";

function directoryHeading(category: AircraftCategory): string {
  if (category === "Very Light") return "Very Light Jets";
  if (category === "Piston") return "Piston Aircraft";
  if (category === "Turboprop") return "Turboprops";
  return category;
}

export const metadata = pageMetadata(
  "Aircraft Model Directory",
  "Specifications for business jets, turboprops, very light jets, and piston aircraft, including range, cabin dimensions, and published performance.",
  "/aircraft",
);

export default function AircraftDirectoryPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <p className="kicker">Directory</p>
      <h1 className="mt-3 font-serif text-5xl text-ivory">Business aircraft models</h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">
        Manufacturer-published typical performance, with illustrative operating cost and
        pre-owned value ranges where available. Actual aircraft vary by completion, weight, and condition.
      </p>
      <section className="panel mt-10 p-6" aria-labelledby="browse-by-class">
        <h2 id="browse-by-class" className="font-serif text-3xl text-ivory">Browse by aircraft class</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate">
          Compare mission profiles, tradeoffs, and the models in each jet class before narrowing to a specific aircraft.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {aircraftClasses.map((item) => (
            <Link
              key={item.slug}
              href={`/aircraft/class/${item.slug}`}
              className="border border-line p-4 hover:border-gold"
            >
              <span className="font-serif text-2xl text-ivory">{item.name}</span>
              <span className="mt-1 block text-xs uppercase tracking-[0.14em] text-gold">Class guide</span>
            </Link>
          ))}
        </div>
      </section>
      <div className="mt-10 grid gap-10">
        {CATEGORIES.map((category) => {
          const classHub = classForCategory(category);
          return (
          <section key={category}>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="font-serif text-3xl text-ivory">{directoryHeading(category)}</h2>
              {classHub ? (
                <Link href={`/aircraft/class/${classHub.slug}`} className="text-sm text-gold-bright">
                  {classHub.name} class guide
                </Link>
              ) : null}
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {aircraftModels
                .filter((model) => model.category === category)
                .map((model) => (
                  <Link key={model.slug} href={`/aircraft/${model.slug}`} className="panel block p-5 hover:border-gold">
                    <p className="text-xs uppercase tracking-[0.16em] text-gold">{model.manufacturer}</p>
                    <h3 className="mt-2 font-serif text-3xl text-ivory">{model.name}</h3>
                    {model.inDevelopment ? (
                      <p className="mt-2 text-xs uppercase tracking-[0.14em] text-gold-bright">In development</p>
                    ) : null}
                    <p className="mt-3 text-sm text-slate">
                      {formatNumber(model.rangeNm)} nm
                      {planningSpeedKtas(model) !== null ? ` · ${formatNumber(planningSpeedKtas(model)!)} kt` : ""}
                      {model.seatingLabel ? ` · ${model.seatingLabel}` : ` · ${model.passengersTypical} seats`}
                      {!model.inDevelopment && hourlyDoc(model) !== null ? ` · DOC ${formatUsd(hourlyDoc(model)!)}/hr` : ""}
                    </p>
                    {model.inDevelopment ? (
                      <p className="mt-2 text-sm text-slate">Not yet in service</p>
                    ) : hasMarketValue(model) && typicalAnnualBudget(model) !== null ? (
                      <p className="mt-2 text-sm text-gold-bright">
                        {formatUsdCompact(model.marketValueLow)}–{formatUsdCompact(model.marketValueHigh)} · annual{" "}
                        {formatUsdCompact(typicalAnnualBudget(model)!)}
                      </p>
                    ) : (
                      <p className="mt-2 text-sm text-gold-bright">Manufacturer-published specifications</p>
                    )}
                  </Link>
                ))}
            </div>
          </section>
          );
        })}
      </div>
      <section className="panel mt-14 p-6" aria-labelledby="routes-and-comparisons">
        <h2 id="routes-and-comparisons" className="font-serif text-3xl text-ivory">Routes and comparisons</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate">
          See which aircraft can fly popular city pairs nonstop, and compare shortlisted models head to head.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/routes" className="btn">Private jet route guides</Link>
          <Link href="/compare" className="btn-ghost btn">Aircraft comparisons</Link>
        </div>
      </section>
    </div>
  );
}
