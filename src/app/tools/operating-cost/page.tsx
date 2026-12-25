import Link from "next/link";
import { ToolGuide } from "@/components/ToolGuide";
import { ToolJsonLd } from "@/components/ToolJsonLd";
import { Suspense } from "react";
import { OperatingCostFromQuery } from "@/components/tools/OperatingCostFromQuery";
import { costModels } from "@/data/aircraft";
import { operatingCostGuide } from "@/data/toolGuides";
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
      <ToolGuide guide={operatingCostGuide}>
        <section className="mt-14">
          <h2 className="font-serif text-3xl text-ivory">Aircraft covered by the calculator</h2>
          <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {costModels.map((model) => (
              <li key={model.slug}>
                <Link href={`/aircraft/${model.slug}`} className="text-ivory-muted hover:text-gold-bright">
                  {model.name}
                </Link>
                {model.inDevelopment ? (
                  <span className="text-slate"> (In development — not yet in service)</span>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      </ToolGuide>
    </div>
  );
}
