import { ToolJsonLd } from "@/components/ToolJsonLd";
import { Suspense } from "react";
import { CompareFromQuery } from "@/components/tools/CompareFromQuery";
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
    </div>
  );
}
