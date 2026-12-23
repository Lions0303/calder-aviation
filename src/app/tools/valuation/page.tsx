import { ToolJsonLd } from "@/components/ToolJsonLd";
import { ValuationSnapshot } from "@/components/tools/ValuationSnapshot";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Market Valuation Snapshot",
  "Illustrative private aircraft market value range based on model, year, hours, engine program, and condition, with a confidential appraisal request.",
  "/tools/valuation",
);

export default function ValuationPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <ToolJsonLd href="/tools/valuation" />
      <p className="kicker">Tool 07</p>
      <h1 className="mt-3 font-serif text-5xl text-ivory">Valuation snapshot</h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">
        Select model, year, hours, engine-program status, and condition. The snapshot returns
        an illustrative market range. A confidential appraisal requires records and a desk review.
      </p>
      <div className="mt-10">
        <ValuationSnapshot />
      </div>
    </div>
  );
}
