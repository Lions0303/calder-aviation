import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata = pageMetadata(
  "Advisory Disclosure",
  "Calder Aviation disclosure on representative inventory, manufacturer specification sourcing, in-development aircraft, and the educational nature of tax, financing, legal and insurance guides.",
  "/disclosure",
);

const UPDATED = "December 23, 2026";

export default function Page() {
  const pageUrl = `${SITE_URL}/disclosure/`;
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 lg:px-8">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Advisory Disclosure",
            description: "Calder Aviation disclosure on representative inventory, manufacturer specification sourcing, in-development aircraft, and the educational nature of tax, financing, legal and insurance guides.",
            url: pageUrl,
            dateModified: "2026-12-23",
            publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Advisory Disclosure", item: pageUrl },
            ],
          },
        ]}
      />
      <p className="kicker">Disclosure · Updated {UPDATED}</p>
      <h1 className="mt-4 font-serif text-5xl leading-tight text-ivory">Advisory, Spec-Sourcing and Representative Inventory Disclosure</h1>
      <p className="mt-5 text-lg leading-8 text-ivory-muted">
        This disclosure explains how to read the inventory, specifications, values and educational guides published on calderaviation.com.
      </p>

      <div className="prose-calder mt-10">
        <h2>Representative inventory</h2>
        <p>
          Listings under <Link href="/inventory">/inventory</Link> that are labeled as representative are illustrative
          brokerage examples. They show the kind of aircraft, specification and presentation a buyer or seller might
          discuss with the desk. They are not live multiple listing service feeds, not confirmations that a specific
          aircraft is currently available, and not binding offers to sell. Any sample figures shown with a representative
          listing are for illustration only. For current availability, contact the desk at{" "}
          <a href="mailto:advisory@calderaviation.com">advisory@calderaviation.com</a>.
        </p>

        <h2>Aircraft specifications</h2>
        <p>
          Specifications on aircraft model pages, class guides, comparisons and route guides reflect figures published by
          the manufacturers or other public sources, and source notes are shown where relevant. Published performance is
          based on stated assumptions. Actual figures vary by serial number, configuration, completion and interior
          weight, installed equipment, modifications, and operating conditions such as payload, winds, temperature and
          runway. Route guides compare published range with great-circle distance for orientation; they are not flight
          plans.
        </p>
        <p>
          Aircraft that are still in development, such as the{" "}
          <Link href="/aircraft/dassault-falcon-10x">Dassault Falcon 10X</Link>, are identified as in development and not
          yet in service. Their published figures remain subject to certification and completion, and they are not
          available as in-service pre-owned aircraft.
        </p>

        <h2>Values, operating costs and market commentary</h2>
        <p>
          Any value ranges, operating-cost figures and market commentary on this site are for orientation. They are not
          appraisals, are not Calder Aviation transaction data, and should be confirmed against current market evidence
          and a qualified appraisal where one is needed. Calder Aviation makes no claims about its own transaction
          history.
        </p>

        <h2>Tax, depreciation, financing, legal and insurance guides</h2>
        <p>
          Guides on tax, depreciation, financing, legal, registration, escrow and insurance topics, and the tax and
          depreciation estimator, provide general educational information. They are not tax, legal, financial or
          insurance advice, and they do not create a professional relationship. Rules change and depend on individual
          facts and jurisdiction. Consult qualified aviation tax counsel, legal counsel, financial advisors and insurance
          professionals before acting.
        </p>

        <h2>Advisory engagements and compensation</h2>
        <p>
          The scope of any acquisition, sale or advisory engagement, including whom Calder Aviation represents and how it
          is compensated, is set out in a written agreement for that engagement. Ask the desk to explain representation
          and compensation before substantive negotiations begin. Our guide on{" "}
          <Link href="/insights/how-to-choose-an-aircraft-broker">how to choose an aircraft broker</Link> lists useful
          questions to ask any firm.
        </p>

        <h2>No offer</h2>
        <p>
          Nothing on this site is an offer to buy or sell an aircraft or a commitment to enter into any transaction.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about this disclosure can be sent to{" "}
          <a href="mailto:advisory@calderaviation.com">advisory@calderaviation.com</a> or through the{" "}
          <Link href="/contact">contact page</Link>. See also our <Link href="/privacy">Privacy Policy</Link> and{" "}
          <Link href="/terms">Terms of Use</Link>.
        </p>
      </div>
    </div>
  );
}
