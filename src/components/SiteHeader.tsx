"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV, SITE_NAME } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-obsidian/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 lg:px-8">
        <Link href="/" className="group flex items-baseline gap-3" onClick={() => setOpen(false)}>
          <span className="font-serif text-2xl tracking-tight text-ivory">{SITE_NAME}</span>
          <span className="hidden text-[0.65rem] uppercase tracking-[0.22em] text-gold sm:inline">
            Advisory
          </span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {NAV.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[0.72rem] uppercase tracking-[0.16em] ${
                  active ? "text-gold-bright" : "text-ivory-muted hover:text-ivory"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/contact" className="btn hidden sm:inline-flex">
            Confidential desk
          </Link>
          <button
            type="button"
            className="btn-ghost btn lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-nav" className="border-t border-line px-5 py-4 lg:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-3">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm uppercase tracking-[0.16em] text-ivory-muted"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="text-sm uppercase tracking-[0.16em] text-gold-bright"
              onClick={() => setOpen(false)}
            >
              Confidential desk
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
