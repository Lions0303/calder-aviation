"use client";

import { useEffect, useId, useRef, useState } from "react";
import { InquiryForm } from "@/components/InquiryForm";

export function InquiryDialog({ aircraftHint }: { aircraftHint: string }) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    const trigger = triggerRef.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <button ref={triggerRef} type="button" className="btn" onClick={() => setOpen(true)}>
        Confidential inquiry
      </button>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-obsidian/80 p-4 md:items-center"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <p id={titleId} className="font-serif text-2xl text-ivory">
                Confidential inquiry
              </p>
              <button ref={closeRef} type="button" className="btn-ghost btn" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
            <InquiryForm defaultInterest="Inventory inquiry" aircraftHint={aircraftHint} />
          </div>
        </div>
      ) : null}
    </>
  );
}
