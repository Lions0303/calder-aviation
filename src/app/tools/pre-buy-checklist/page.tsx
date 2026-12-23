import { ToolJsonLd } from "@/components/ToolJsonLd";
import { PreBuyChecklist } from "@/components/tools/PreBuyChecklist";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Pre-Buy Inspection and Acquisition Checklist",
  "Interactive multi-phase checklist for private aircraft acquisition, from mission and budget through registry transfer.",
  "/tools/pre-buy-checklist",
);

export default function ChecklistPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <ToolJsonLd href="/tools/pre-buy-checklist" />
      <p className="kicker">Tool 06</p>
      <h1 className="mt-3 font-serif text-5xl text-ivory">Pre-buy inspection checklist</h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">
        Mark each phase as the acquisition proceeds. Progress is saved in this browser.
        Print or export the summary for the closing file.
      </p>
      <div className="mt-10">
        <PreBuyChecklist />
      </div>
    </div>
  );
}
