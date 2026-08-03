export function Trajectory() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
      <svg viewBox="0 0 1280 560" preserveAspectRatio="none" width="100%" height="100%">
        <path
          className="trajectory-path"
          d="M -40 480 C 220 420, 380 300, 560 260 S 900 120, 1220 60"
        />
        <circle className="trajectory-dot" r="4" />
        <g className="trail-dust">
          <circle cx="180" cy="440" r="1.4" fill="#ffcb05" />
          <circle cx="340" cy="360" r="1.1" fill="#ffcb05" />
          <circle cx="520" cy="280" r="1.6" fill="#ffe066" />
          <circle cx="720" cy="190" r="1.2" fill="#ffcb05" />
          <circle cx="940" cy="110" r="1.4" fill="#ffe066" />
          <circle cx="1080" cy="80" r="1" fill="#ffcb05" />
        </g>
      </svg>
    </div>
  );
}
