export function Logo({ className = '', showWord = true }: { className?: string; showWord?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        <rect width="40" height="40" rx="9" fill="#0b1626" stroke="#1a2c4a" strokeWidth="1" />
        <path
          d="M7 29 C 13 25, 15 17, 20 16 S 30 11, 34 7"
          fill="none"
          stroke="#ffcb05"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="34" cy="7" r="2.8" fill="#ffe066" />
        <circle cx="7" cy="29" r="1.8" fill="#b38600" />
      </svg>
      {showWord && (
        <span className="font-display text-[19px] font-semibold tracking-[0.02em]">
          OMNI<span className="text-gold-400">LAUNCH</span>
        </span>
      )}
    </span>
  );
}
