import Link from "next/link";
import { ToolGuide } from "@/components/ToolGuide";
import { ToolJsonLd } from "@/components/ToolJsonLd";
import { Suspense } from "react";
import { CompareFromQuery } from "@/components/tools/CompareFromQuery";
import { aircraftModels, getAircraft } from "@/data/aircraft";
import { comparisons } from "@/data/comparisons";
import { compareGuide } from "@/data/toolGuides";
import { formatFeet, formatNumber } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Aircraft Comparison",
  "Compare up to three business aircraft side by side across range, speed, cabin, seats, operating cost, annual budget, and market value.",
  "/tools/compare",
);

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <ToolJsonLd href="/tools/compare" />
      <p className="kicker">Tool 03</p>
      <h1 className="mt-3 font-serif text-5xl text-ivory">Side-by-side comparison</h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">
        Compare as many as three models. Bars show relative magnitude within the selected set.
      </p>
      <div className="mt-10">
        <Suspense fallback={<p className="text-slate">Loading comparison…</p>}>
          <CompareFromQuery />
        </Suspense>
      </div>
      <ToolGuide guide={compareGuide}>
        <section className="mt-14">
          <h2 className="font-serif text-3xl text-ivory">Published specifications at a glance</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">
            Every aircraft in the Calder directory, longest published range first. Range is NBAA IFR
            unless a different basis is shown, so figures with different bases are not directly
            comparable.
          </p>
          <div className="panel mt-6 overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-line text-xs uppercase tracking-[0.14em] text-gold">
                <tr>
                  <th className="px-4 py-3 font-medium">Aircraft</th>
                  <th className="px-4 py-3 font-medium">Class</th>
                  <th className="px-4 py-3 font-medium">Published range</th>
                  <th className="px-4 py-3 font-medium">Cabin height</th>
                  <th className="px-4 py-3 font-medium">Cabin width</th>
                  <th className="px-4 py-3 font-medium">Cabin length</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((model) => (
                  <tr key={model.slug} className="border-b border-line/70">
                    <td className="px-4 py-3">
                      <Link href={`/aircraft/${model.slug}`} className="text-ivory hover:text-gold-bright">
                        {model.name}
                      </Link>
                      {model.inDevelopment ? (
                        <span className="block text-xs text-gold">In development — not yet in service</span>
                      ) : null}
                    </td>
                    <td className="px-4 py-3 text-slate">{model.category}</td>
                    <td className="px-4 py-3">
                      {formatNumber(model.rangeNm)} nm
                      {model.rangeLabel ? (
                        <span className="block text-xs text-slate">{model.rangeLabel}</span>
                      ) : null}
                    </td>
                    <td className="px-4 py-3">{feet(model.cabinHeightFt)}</td>
                    <td className="px-4 py-3">{feet(model.cabinWidthFt)}</td>
                    <td className="px-4 py-3">{feet(model.cabinLengthFt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="mt-14">
          <h2 className="font-serif text-3xl text-ivory">Head-to-head comparison guides</h2>
          <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-2">
            {comparisons.map((item) => (
              <li key={item.slug}>
                <Link href={`/compare/${item.slug}`} className="text-gold hover:text-gold-bright">
                  {getAircraft(item.aSlug)?.name} vs {getAircraft(item.bSlug)?.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </ToolGuide>
    </div>
  );
}

const rows = [...aircraftModels].sort((a, b) => b.rangeNm - a.rangeNm);

function feet(value: number | null): string {
  return value === null ? "Not published" : formatFeet(value);
}
