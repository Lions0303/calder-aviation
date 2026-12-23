import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24 text-center">
      <p className="kicker">404</p>
      <h1 className="mt-4 font-serif text-5xl text-ivory">This page is not on the chart.</h1>
      <p className="mt-4 text-sm leading-7 text-slate">
        The address may have changed. Return to the inventory, the aircraft directory, or the advisory desk.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn">
          Home
        </Link>
        <Link href="/inventory" className="btn-ghost btn">
          Inventory
        </Link>
      </div>
    </div>
  );
}
