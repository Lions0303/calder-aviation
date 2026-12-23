import { ToolJsonLd } from "@/components/ToolJsonLd";
import { Suspense, type ReactNode } from "react";
import { RangePlanner } from "@/components/tools/RangePlanner";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Private Jet Range and Mission Planner",
  "Calculate great-circle distance between business aviation airports and see which aircraft can fly the mission nonstop with NBAA IFR reserves.",
  "/tools/range-planner",
);

export default function RangePlannerPage() {
  return (
    <ToolFrame
      kicker="Tool 01"
      title="Range and mission planner"
      copy="Select an origin and destination. The planner measures the great-circle distance and lists every aircraft in the directory whose published range covers the sector."
    >
      <Suspense fallback={<p className="text-slate">Loading planner…</p>}>
        <RangePlanner />
      </Suspense>
    </ToolFrame>
  );
}

function ToolFrame({
  kicker,
  title,
  copy,
  children,
}: {
  kicker: string;
  title: string;
  copy: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <ToolJsonLd href="/tools/range-planner" />
      <p className="kicker">{kicker}</p>
      <h1 className="mt-3 font-serif text-5xl text-ivory">{title}</h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">{copy}</p>
      <div className="mt-10">{children}</div>
    </div>
  );
}
