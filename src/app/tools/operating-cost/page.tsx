import { ToolJsonLd } from "@/components/ToolJsonLd";
import { Suspense } from "react";
import { OperatingCostFromQuery } from "@/components/tools/OperatingCostFromQuery";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Operating Cost and Ownership Budget Calculator",
  "Estimate hourly variable cost, annual fixed cost, total ownership budget, and cost per nautical mile for business aircraft.",
  "/tools/operating-cost",
);

export default function OperatingCostPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <ToolJsonLd href="/tools/operating-cost" />
      <p className="kicker">Tool 02</p>
      <h1 className="mt-3 font-serif text-5xl text-ivory">Direct operating cost and annual budget</h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">
        Choose a model, annual hours, fuel price, and operating tier. The calculator returns
        hourly variable cost, annual fixed cost, total budget, cost per flight hour, and cost
        per nautical mile.
      </p>
      <div className="mt-10">
        <Suspense fallback={<p className="text-slate">Loading calculator…</p>}>
          <OperatingCostFromQuery />
        </Suspense>
      </div>
    </div>
  );
}
