export function AircraftMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 640 180"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M28 104c48-8 92-18 148-22 22-18 48-34 86-40 18-3 34 2 46 12l38 4c28-22 62-34 104-30 18 2 30 12 34 26l92 10c18 2 30 10 36 22-18 8-42 12-70 12H392l-28 28c-10 10-24 16-40 16H214c-22 0-40-8-52-22l-46-4C78 122 48 116 28 104Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path d="M250 78h86" stroke="currentColor" strokeWidth="1" opacity="0.7" />
      <path d="M318 54c18 8 28 22 30 40" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <circle cx="168" cy="118" r="3" fill="currentColor" />
      <circle cx="214" cy="116" r="3" fill="currentColor" />
      <circle cx="260" cy="114" r="3" fill="currentColor" />
    </svg>
  );
}
