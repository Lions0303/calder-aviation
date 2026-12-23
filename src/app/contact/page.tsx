import { InquiryForm } from "@/components/InquiryForm";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Confidential Advisory Desk",
  "Contact the Calder Aviation advisory desk for a confidential acquisition, sale, or fleet discussion.",
  "/contact",
);

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
      <div>
        <p className="kicker">Contact</p>
        <h1 className="mt-3 font-serif text-5xl text-ivory">Confidential advisory desk</h1>
        <p className="mt-5 text-sm leading-7 text-slate">
          Use this desk for an acquisition, a sale, a valuation discussion, or a question
          raised by the inventory and tools. Do not include passport numbers, account
          numbers, or other sensitive identifiers in the brief. You can also write directly to{" "}
          <a className="text-gold-bright underline decoration-gold/40 underline-offset-4" href="mailto:advisory@calderaviation.com">
            advisory@calderaviation.com
          </a>
          .
        </p>
        <div className="panel mt-8 p-6">
          <p className="kicker">What to include</p>
          <ul className="mt-4 space-y-2 text-sm leading-7 text-ivory-muted">
            <li>The mission, or the aircraft you already own</li>
            <li>Timing and whether the matter is confidential</li>
            <li>Any listing reference, such as CA-104</li>
          </ul>
        </div>
      </div>
      <InquiryForm />
    </div>
  );
}
