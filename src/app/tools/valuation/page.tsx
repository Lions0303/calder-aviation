import Link from "next/link";
import { ToolGuide } from "@/components/ToolGuide";
import { ToolJsonLd } from "@/components/ToolJsonLd";
import { ValuationSnapshot } from "@/components/tools/ValuationSnapshot";
import { aircraftModels as aircraft, categoryLabel, hasMarketValue } from "@/data/aircraft";
import { valuationGuide } from "@/data/toolGuides";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Market Valuation Snapshot",
  "Illustrative private aircraft market value range and confidential desk appraisal coverage across all 46 directory models, based on year, hours, engine program, and condition.",
  "/tools/valuation",
);

export default function ValuationPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <ToolJsonLd href="/tools/valuation" />
      <p className="kicker">Tool 07</p>
      <h1 className="mt-3 font-serif text-5xl text-ivory">Valuation snapshot</h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">
        Select any of the {aircraft.length} aircraft models in the Calder directory along with year,
        hours, engine-program status, and condition. Models with a published reference band return an
        illustrative screening range; all models support a confidential desk appraisal request.
      </p>
      <div className="mt-10">
        <ValuationSnapshot />
      </div>
      <ToolGuide guide={valuationGuide}>
        <ValuationCoverageTable />
      </ToolGuide>
    </div>
  );
}

function ValuationCoverageTable() {
  return (
    <section className="mt-14">
      <h2 className="font-serif text-3xl text-ivory">Directory model valuation coverage</h2>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">
        Every aircraft in the Calder Aviation directory is supported for confidential desk valuation.
        Models marked &ldquo;Illustrative snapshot&rdquo; also generate an instant screening band above.
      </p>
      <div className="panel mt-6 overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="border-b border-line text-xs uppercase tracking-[0.14em] text-gold">
            <tr>
              <th className="px-4 py-3 font-medium">Aircraft model</th>
              <th className="px-4 py-3 font-medium">Class</th>
              <th className="px-4 py-3 font-medium">Valuation mode</th>
            </tr>
          </thead>
          <tbody>
            {aircraft.map((model) => (
              <tr key={model.slug} className="border-b border-line/70">
                <td className="px-4 py-3">
                  <Link href={`/aircraft/${model.slug}`} className="text-ivory hover:text-gold-bright">
                    {model.name}
                  </Link>
                </td>
                <td className="px-4 py-3 text-slate">{categoryLabel(model.category)}</td>
                <td className="px-4 py-3 text-slate">
                  {model.inDevelopment
                    ? "In development — desk inquiry"
                    : hasMarketValue(model)
                      ? "Illustrative snapshot + desk appraisal"
                      : "Confidential desk appraisal"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
