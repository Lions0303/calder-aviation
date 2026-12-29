export function AircraftMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 640 180"
      fill="none"
      aria-hidden="true"
      style={{ color: "var(--gold)" }}
    >
      <g
        stroke="currentColor"
        strokeWidth="2.5"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="miter"
        strokeLinecap="butt"
        strokeMiterlimit="8"
      >
        {/* needle nose, slim fuselage, hard taper to the tail */}
        <path
          vectorEffect="non-scaling-stroke"
          d="M8 99 L 128 74 L 168 71 L 446 70.5 L 516 75 L 570 89 L 584 95 L 556 100 L 490 103.5 L 176 104.5 L 100 102 Z"
        />
        {/* low, raked windshield */}
        <path
          vectorEffect="non-scaling-stroke"
          strokeWidth="2.2"
          d="M78 85.5 L 124 75 L 140 74.5 L 136 82 L 90 87 Z"
        />
        {/* cabin window streak */}
        <path
          vectorEffect="non-scaling-stroke"
          strokeWidth="2.2"
          strokeLinecap="round"
          d="M162 82.5 L 404 81.5"
        />
        {/* strongly swept wing */}
        <path vectorEffect="non-scaling-stroke" d="M220 104.5 L 312 150 L 340 149 L 398 104.5" />
        {/* sleek rear-mounted engine nacelle */}
        <path
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
          d="M448 66 C 452 59, 462 57, 474 57 L 508 57.5 C 518 58, 524 62, 524 67 C 524 72, 518 75, 508 75.5 L 472 76 C 460 76, 450 73, 448 66 Z"
        />
        {/* sharply swept fin */}
        <path vectorEffect="non-scaling-stroke" d="M508 77 L 572 14 L 592 14 L 548 86" />
        {/* swept T-tail plane */}
        <path vectorEffect="non-scaling-stroke" d="M552 14 L 566 7 L 630 7 L 618 14 Z" />
      </g>
    </svg>
  );
}
