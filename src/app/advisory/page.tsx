import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Acquisitions, Sales and Fleet Advisory",
  "Calder Aviation advisory for aircraft acquisitions, discreet sales, and fleet decisions.",
  "/advisory",
);

const mandates = [
  {
    title: "Acquisitions",
    copy: "We define the mission, screen the market, and represent the buyer through letter of intent, pre-buy, and closing. The objective is the right aircraft, documented, at a price the diligence supports.",
  },
  {
    title: "Sales",
    copy: "A sale is prepared before it is offered. Records, pricing, and the buyer audience are settled first. Introductions are made to qualified parties, with discretion where the owner requires it.",
  },
  {
    title: "Fleet advisory",
    copy: "For owners with more than one aircraft, or a decision between charter, share, and ownership, we model utilization, cost, and residual value before capital is committed or released.",
  },
];

export default function AdvisoryPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <p className="kicker">Advisory</p>
      <h1 className="mt-3 max-w-3xl font-serif text-5xl text-ivory">
        Acquisitions, sales, and fleet advisory
      </h1>
      <p className="mt-5 max-w-3xl text-base leading-8 text-ivory-muted">
        Calder Aviation works for the client in front of us. The mandate is written, the
        conflicts are disclosed, and the recommendation is allowed to be “do not buy.”
      </p>
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {mandates.map((mandate) => (
          <section key={mandate.title} className="panel p-6">
            <h2 className="font-serif text-3xl text-ivory">{mandate.title}</h2>
            <p className="mt-4 text-sm leading-7 text-slate">{mandate.copy}</p>
          </section>
        ))}
      </div>
      <section className="panel mt-8 p-8">
        <p className="kicker">How an engagement proceeds</p>
        <ol className="mt-5 grid gap-4 md:grid-cols-2">
          {[
            "Confidential briefing on mission, timing, and constraints.",
            "Written scope covering representation, fee, and communication.",
            "Market screen and a short list, including aircraft not publicly offered.",
            "Technical diligence, negotiation, and a closing file the owner can keep.",
          ].map((step, index) => (
            <li key={step} className="text-sm leading-7 text-ivory-muted">
              <span className="mr-2 text-gold">0{index + 1}</span>
              {step}
            </li>
          ))}
        </ol>
        <Link href="/contact" className="btn mt-8">
          Request a confidential briefing
        </Link>
      </section>
    </div>
  );
}
