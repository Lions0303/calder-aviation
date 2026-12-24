import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata = pageMetadata(
  "Privacy Policy",
  "How Calder Aviation handles inquiries and contact details sent to advisory@calderaviation.com, our approach to personal data, and how to make a privacy request.",
  "/privacy",
);

const UPDATED = "December 23, 2026";

export default function PrivacyPage() {
  const pageUrl = `${SITE_URL}/privacy/`;
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 lg:px-8">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Privacy Policy",
            description:
              "How Calder Aviation handles inquiries and contact details sent to advisory@calderaviation.com.",
            url: pageUrl,
            dateModified: "2026-12-23",
            publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Privacy Policy", item: pageUrl },
            ],
          },
        ]}
      />
      <p className="kicker">Legal · Updated {UPDATED}</p>
      <h1 className="mt-4 font-serif text-5xl leading-tight text-ivory">Privacy Policy</h1>
      <p className="mt-5 text-lg leading-8 text-ivory-muted">
        This policy explains what information Calder Aviation receives when you use calderaviation.com or contact the
        advisory desk, how that information is used, and how to ask us about it.
      </p>

      <div className="prose-calder mt-10">
        <h2>Who we are</h2>
        <p>
          Calder Aviation operates calderaviation.com, a website for private aircraft acquisitions, sales and advisory.
          For any privacy question, write to{" "}
          <a href="mailto:advisory@calderaviation.com">advisory@calderaviation.com</a>.
        </p>

        <h2>Information you send us</h2>
        <p>
          The inquiry form on this site asks for your name, email address, telephone number, the type of inquiry, the
          aircraft or mission involved, and a brief message. The site is static: the form does not transmit anything to a
          server. Instead, it prepares an email in your own email program, addressed to{" "}
          <a href="mailto:advisory@calderaviation.com">advisory@calderaviation.com</a>, which you review and send
          yourself. We receive your details only when you choose to send that email, or when you email or call the desk
          directly.
        </p>
        <p>If an engagement proceeds, you may later share further information with us, such as:</p>
        <ul>
          <li>Contact and correspondence details for you, your company, family office or advisors</li>
          <li>Information about an aircraft you wish to buy or sell, including records you choose to provide</li>
          <li>Documents needed to coordinate diligence, escrow, financing or closing with the relevant professionals</li>
        </ul>
        <p>Please do not send sensitive financial account details by ordinary email unless we have agreed a secure method.</p>

        <h2>How we use it</h2>
        <ul>
          <li>To respond to your inquiry and discuss your acquisition, sale or advisory needs</li>
          <li>To coordinate diligence, inspections, escrow, title and closing with professionals you engage or approve</li>
          <li>To keep records of our correspondence and any engagement</li>
          <li>To meet legal, regulatory or contractual obligations</li>
        </ul>
        <p>
          We do not use inquiry details to add you to marketing lists without your consent, and we do not send bulk
          promotional email based on a confidential inquiry.
        </p>

        <h2>We do not sell personal data</h2>
        <p>
          Calder Aviation does not sell, rent or trade personal information. We share information only where it is needed
          to carry out your instructions, for example with an escrow agent, inspection facility, lender, insurer or
          counsel involved in your transaction, or where we are required to do so by law.
        </p>

        <h2>Static site, hosting and analytics</h2>
        <p>
          calderaviation.com is a static website hosted on GitHub Pages. Like most websites, the hosting provider may
          process technical information such as IP addresses in server logs for security and operations, under its own
          terms. The site does not include third-party advertising trackers, and we do not run paid advertising that
          follows you across other sites.
        </p>
        <p>
          The planning tools run in your browser. The pre-buy checklist can save your progress in your browser&apos;s
          local storage so you can return to it; that information stays on your device and is not sent to us. You can
          clear it at any time through your browser settings.
        </p>

        <h2>Cookies</h2>
        <p>
          Calder Aviation does not set advertising or analytics cookies of its own. Your browser may store local data for
          tool features as described above. You can control cookies and stored site data through your browser settings.
        </p>

        <h2>Retention and security</h2>
        <p>
          We keep correspondence and engagement records only as long as needed for the purpose they were collected, or as
          required by law or professional record-keeping. We take reasonable measures to protect information, but no email
          transmission or storage method is completely secure.
        </p>

        <h2>Your privacy requests</h2>
        <p>
          You may ask us what personal information we hold about you, ask us to correct it, or ask us to delete it where we
          are not required to keep it. To make a request, email{" "}
          <a href="mailto:advisory@calderaviation.com">advisory@calderaviation.com</a> with the subject &quot;Privacy
          request&quot;. We may need to confirm your identity before acting on a request.
        </p>

        <h2>External links</h2>
        <p>
          Pages on this site may link to other websites, such as manufacturer publications. We are not responsible for the
          privacy practices of those sites.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          We may update this policy from time to time. The date at the top of this page shows when it was last updated.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about privacy can be sent to{" "}
          <a href="mailto:advisory@calderaviation.com">advisory@calderaviation.com</a> or through the{" "}
          <Link href="/contact">contact page</Link>. See also our <Link href="/terms">Terms of Use</Link> and{" "}
          <Link href="/disclosure">Advisory Disclosure</Link>.
        </p>
      </div>
    </div>
  );
}
