import { ToolJsonLd } from "@/components/ToolJsonLd";
import { OwnershipBreakeven } from "@/components/tools/OwnershipBreakeven";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Charter vs Fractional vs Ownership Break-Even",
  "Compare charter, fractional ownership, and whole aircraft ownership across annual hours and a five-year horizon.",
  "/tools/ownership-breakeven",
);

export default function BreakevenPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <ToolJsonLd href="/tools/ownership-breakeven" />
      <p className="kicker">Tool 04</p>
      <h1 className="mt-3 font-serif text-5xl text-ivory">Ownership break-even</h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">
        Adjust annual hours, aircraft class, and charter rate. The chart compares cumulative
        cost over five years and states which structure is lower at that utilization.
      </p>
      <div className="mt-10">
        <OwnershipBreakeven />
      </div>
    </div>
  );
}
