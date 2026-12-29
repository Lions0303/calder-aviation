export function AircraftMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 640 180"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
        {/* fuselage: long, tapered nose, tail cone */}
        <path d="M20 101 C 28 93, 44 85, 64 80 C 82 75, 100 72, 122 71 L 446 70 C 476 70, 500 73, 520 79 C 538 84, 552 90, 562 96 C 552 101, 540 105, 524 108 C 502 112, 474 114, 446 114 L 150 114 C 112 114, 76 111, 48 107 C 34 105, 24 103, 20 101 Z" />
        {/* cockpit windshield */}
        <path d="M60 85 C 71 79, 86 76, 101 75 L 105 84 C 90 85, 75 87, 64 88 Z" strokeWidth="1.1" />
        {/* cabin door */}
        <path d="M124 78 L 124 109 M 136 78 L 136 109" strokeWidth="1" opacity="0.75" />
        {/* cabin windows */}
        <g strokeWidth="1.1">
          <rect x="150" y="83" width="10" height="14" rx="5" />
          <rect x="174" y="83" width="10" height="14" rx="5" />
          <rect x="198" y="83" width="10" height="14" rx="5" />
          <rect x="222" y="83" width="10" height="14" rx="5" />
          <rect x="246" y="83" width="10" height="14" rx="5" />
          <rect x="270" y="83" width="10" height="14" rx="5" />
          <rect x="294" y="83" width="10" height="14" rx="5" />
          <rect x="318" y="83" width="10" height="14" rx="5" />
          <rect x="342" y="83" width="10" height="14" rx="5" />
        </g>
        {/* swept wing */}
        <path d="M228 114 L 196 152 L 236 152 L 322 114" />
        {/* rear engine nacelle, fuselage mounted */}
        <path d="M452 66 C 452 60, 460 57, 474 57 L 506 58 C 516 59, 520 63, 520 68 C 520 73, 516 77, 506 78 L 474 79 C 460 79, 452 76, 452 70 Z" />
        <path d="M458 61 C 456 64, 456 71, 458 75" strokeWidth="1" opacity="0.7" />
        {/* swept vertical stabilizer, rooted on the tail cone behind the nacelle */}
        <path d="M512 80 L 556 20 L 580 20 L 548 84" />
        {/* T-tail horizontal stabilizer */}
        <path d="M540 20 L 532 13 L 612 13 L 604 20 Z" />
      </g>
    </svg>
  );
}
