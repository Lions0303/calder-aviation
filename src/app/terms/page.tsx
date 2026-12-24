import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata = pageMetadata(
  "Terms of Use",
  "Terms of Use for calderaviation.com: informational purpose of site content and planning tools, intellectual property, third-party manufacturer specifications, and limitation of liability.",
  "/terms",
);

const UPDATED = "December 23, 2026";

export default function Page() {
  const pageUrl = `${SITE_URL}/terms/`;
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 lg:px-8">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Terms of Use",
            description: "Terms of Use for calderaviation.com: informational purpose of site content and planning tools, intellectual property, third-party manufacturer specifications, and limitation of liability.",
            url: pageUrl,
            dateModified: "2026-12-23",
            publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Terms of Use", item: pageUrl },
            ],
          },
        ]}
      />
      <p className="kicker">Legal · Updated {UPDATED}</p>
      <h1 className="mt-4 font-serif text-5xl leading-tight text-ivory">Terms of Use</h1>
      <p className="mt-5 text-lg leading-8 text-ivory-muted">
        These terms govern your use of calderaviation.com, including its aircraft information, guides and planning tools.
      </p>

      <div className="prose-calder mt-10">
        <h2>Acceptance of these terms</h2>
        <p>
          By using calderaviation.com, you agree to these Terms of Use. If you do not agree, please do not use the site.
          Separate written agreements govern any brokerage or advisory engagement with Calder Aviation.
        </p>

        <h2>Informational purpose</h2>
        <p>
          The content on this site, including aircraft model pages, class guides, route guides, comparisons, insights and
          market commentary, is provided for general information and orientation. It is not an offer to buy or sell any
          aircraft, a solicitation, an appraisal, or professional advice.
        </p>

        <h2>Planning tools and calculators</h2>
        <p>
          The tools under <Link href="/tools">/tools</Link>, such as the range planner, operating cost calculator,
          ownership breakeven, tax and depreciation estimator, valuation snapshot and pre-buy checklist, produce
          illustrative planning results from the inputs you provide and from published or typical assumptions shown on
          each tool. Results are estimates for discussion. They are not quotes, appraisals, flight plans, tax
          calculations or financing offers, and they should not be relied on for operational, financial or legal
          decisions without independent verification.
        </p>

        <h2>Aircraft specifications and third-party information</h2>
        <p>
          Aircraft specifications on this site reflect figures published by manufacturers or other public sources at the
          time of preparation. Manufacturers may revise specifications, and actual performance varies by serial number,
          configuration, completion weight, equipment and operating conditions. Calder Aviation does not warrant the
          accuracy, completeness or current status of third-party manufacturer specifications or other third-party
          information. See our <Link href="/disclosure">Advisory Disclosure</Link> for more detail.
        </p>

        <h2>Representative inventory</h2>
        <p>
          Listings under <Link href="/inventory">/inventory</Link> that are labeled as representative are illustrative
          brokerage examples. They are not live listings, not a multiple listing service feed, and not binding offers.
        </p>

        <h2>No professional advice</h2>
        <p>
          Guides on tax, depreciation, financing, legal, registration and insurance topics are general educational
          information. They are not tax, legal, financial, insurance or operational advice. Consult qualified aviation
          tax, legal, financial and insurance professionals before acting.
        </p>

        <h2>Intellectual property</h2>
        <p>
          Unless stated otherwise, the text, layout, graphics, tools and design of this site are owned by Calder
          Aviation or used with permission and are protected by applicable intellectual property laws. You may view and
          print pages for your own personal or internal business use. You may not copy, republish, sell or commercially
          exploit site content without prior written permission. Manufacturer names, model names and trademarks belong
          to their respective owners and are used only to identify the aircraft discussed.
        </p>

        <h2>Acceptable use</h2>
        <ul>
          <li>Do not use the site for unlawful purposes or to misrepresent your identity or authority.</li>
          <li>Do not attempt to interfere with the site&apos;s operation or security.</li>
          <li>Do not scrape or reproduce site content at scale without permission.</li>
        </ul>

        <h2>External links</h2>
        <p>
          The site may link to third-party websites for reference. Calder Aviation does not control those sites and is not
          responsible for their content or practices.
        </p>

        <h2>Disclaimer of warranties</h2>
        <p>
          The site, its content and its tools are provided &quot;as is&quot; and &quot;as available&quot;, without
          warranties of any kind, express or implied, to the extent permitted by law, including warranties of accuracy,
          merchantability, fitness for a particular purpose and non-infringement.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          To the extent permitted by law, Calder Aviation and its principals, employees and agents are not liable for any
          direct, indirect, incidental, consequential or special loss or damage arising from your use of, or reliance on,
          this site, its content or its tools, including decisions made about buying, selling, operating, financing or
          insuring an aircraft.
        </p>

        <h2>Privacy</h2>
        <p>
          Our handling of inquiries and contact details is described in the <Link href="/privacy">Privacy Policy</Link>.
        </p>

        <h2>Changes to these terms</h2>
        <p>
          We may update these terms from time to time. The date at the top of this page shows when they were last
          updated. Continued use of the site after changes means you accept the updated terms.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about these terms can be sent to{" "}
          <a href="mailto:advisory@calderaviation.com">advisory@calderaviation.com</a> or through the{" "}
          <Link href="/contact">contact page</Link>.
        </p>
      </div>
    </div>
  );
}
