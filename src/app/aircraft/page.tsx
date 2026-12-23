import Link from "next/link";
import { aircraftModels, CATEGORIES, hourlyDoc, typicalAnnualBudget } from "@/data/aircraft";
import { formatNumber, formatUsd, formatUsdCompact } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Aircraft Model Directory",
  "Specifications for 26 business jets and turboprops, including range, cabin dimensions, operating cost, and typical pre-owned market value.",
  "/aircraft",
);

export default function AircraftDirectoryPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <p className="kicker">Directory</p>
      <h1 className="mt-3 font-serif text-5xl text-ivory">Business aircraft models</h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">
        Manufacturer-published typical performance, with illustrative operating cost and
        pre-owned value ranges. Actual aircraft vary by completion, weight, and condition.
      </p>
      <div className="mt-10 grid gap-10">
        {CATEGORIES.map((category) => (
          <section key={category}>
            <h2 className="font-serif text-3xl text-ivory">{category}</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {aircraftModels
                .filter((model) => model.category === category)
                .map((model) => (
                  <Link key={model.slug} href={`/aircraft/${model.slug}`} className="panel block p-5 hover:border-gold">
                    <p className="text-xs uppercase tracking-[0.16em] text-gold">{model.manufacturer}</p>
                    <h3 className="mt-2 font-serif text-3xl text-ivory">{model.name}</h3>
                    <p className="mt-3 text-sm text-slate">
                      {formatNumber(model.rangeNm)} nm · {formatNumber(model.cruiseKtas)} kt ·{" "}
                      {model.passengersTypical} seats · DOC {formatUsd(hourlyDoc(model))}/hr
                    </p>
                    <p className="mt-2 text-sm text-gold-bright">
                      {formatUsdCompact(model.marketValueLow)}–{formatUsdCompact(model.marketValueHigh)} · annual{" "}
                      {formatUsdCompact(typicalAnnualBudget(model))}
                    </p>
                  </Link>
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
