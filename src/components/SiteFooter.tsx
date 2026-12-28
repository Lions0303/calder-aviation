import Link from "next/link";
import { NAV, SECONDARY_DOMAIN, SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-navy">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <p className="font-serif text-3xl text-ivory">{SITE_NAME}</p>
          <p className="mt-3 max-w-md text-sm leading-7 text-slate">
            Global aircraft acquisitions, sales, and advisory. Specifications, inventory,
            valuations, and tax illustrations on this site are for orientation. They are
            not an offer, an appraisal, or tax advice.
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.16em] text-gold">
            calderaviation.com · {SECONDARY_DOMAIN}
          </p>
        </div>
        <div>
          <p className="kicker">Navigate</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory-muted">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-gold-bright">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/routes" className="hover:text-gold-bright">
                Routes
              </Link>
            </li>
            <li>
              <Link href="/compare" className="hover:text-gold-bright">
                Comparisons
              </Link>
            </li>
            <li>
              <Link href="/editorial-standards" className="hover:text-gold-bright">
                Editorial Standards
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-gold-bright">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="kicker">Desk</p>
          <p className="mt-4 text-sm leading-7 text-slate">
            Confidential buyer and seller inquiries are reviewed by the advisory desk.
            Representative brokerage inventory is labeled as such and is not a live MLS feed.
          </p>
          <div className="mt-4 flex flex-col gap-2 text-sm">
            <Link href="/contact" className="text-gold-bright hover:underline">
              Contact the confidential desk →
            </Link>
            <Link href="/tools" className="text-ivory-muted hover:text-gold-bright">
              Open the tools suite
            </Link>
            <a href="mailto:advisory@calderaviation.com" className="text-ivory-muted hover:text-gold-bright">
              advisory@calderaviation.com
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-line px-5 py-4 text-center text-xs tracking-wide text-slate-dim">
        <p>© 2026 Calder Aviation. All rights reserved.</p>
        <nav aria-label="Legal" className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-1">
          <Link href="/about" className="hover:text-gold-bright">
            About
          </Link>
          <Link href="/editorial-standards" className="hover:text-gold-bright">
            Editorial Standards
          </Link>
          <Link href="/privacy" className="hover:text-gold-bright">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-gold-bright">
            Terms of Use
          </Link>
          <Link href="/disclosure" className="hover:text-gold-bright">
            Advisory Disclosure
          </Link>
        </nav>
      </div>
    </footer>
  );
}
