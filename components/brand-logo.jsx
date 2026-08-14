function Mark({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      >
        <line x1="22" y1="25" x2="22" y2="75" />
        <line x1="36" y1="25" x2="36" y2="75" />
        <line x1="50" y1="25" x2="50" y2="75" />
        <line x1="64" y1="25" x2="64" y2="75" opacity="0.32" />
        <line x1="78" y1="25" x2="78" y2="75" />
      </g>
    </svg>
  )
}

export default function BrandLogo({ compact = false, className = '' }) {
  if (compact) {
    return (
      <span className={`flex items-center gap-3 ${className}`}>
        <span className="flex h-11 w-11 items-center justify-center text-ink">
          <Mark className="h-10 w-10" />
        </span>
        <span className="grid gap-0.5">
          <strong className="text-sm font-semibold tracking-[-0.02em] text-ink">知白序列</strong>
          <small className="text-xs tracking-[0.22em] text-graphite">Blank Order</small>
        </span>
      </span>
    )
  }

  return (
    <div className={`flex flex-col items-start gap-4 ${className}`}>
      <div className="flex h-28 w-28 items-center justify-center text-ink">
        <Mark className="h-24 w-24" />
      </div>
      <div className="grid gap-2">
        <strong className="text-[clamp(2.4rem,5vw,4.6rem)] font-medium tracking-[-0.04em] text-ink">知白序列</strong>
        <div className="flex items-center gap-4 text-sm tracking-[0.34em] text-graphite">
          <span className="h-px w-10 bg-line" />
          <span>Blank Order</span>
          <span className="h-px w-10 bg-line" />
        </div>
      </div>
    </div>
  )
}
