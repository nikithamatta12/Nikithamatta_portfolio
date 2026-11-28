export function Pill({ children, active = false }) {
  return (
    <span
      className={`cursor-default rounded-full border px-3 py-1 text-[0.8rem] font-medium transition-colors ${
        active
          ? 'border-navy/40 bg-navy-tint text-navy'
          : 'border-line bg-surface text-ink backdrop-blur-sm hover:border-navy/50 hover:bg-navy-tint hover:text-navy'
      }`}
    >
      {children}
    </span>
  )
}

export function StackTag({ children }) {
  return (
    <span className="rounded-md border border-navy/20 bg-navy-tint px-2 py-0.5 font-mono text-[0.68rem] font-medium text-navy">
      {children}
    </span>
  )
}

export function Bullets({ items, className = '' }) {
  return (
    <ul className={`space-y-1.5 ${className}`}>
      {items.map((p) => (
        <li key={p} className="flex gap-2.5 text-[0.9rem] leading-relaxed text-muted">
          <span className="font-bold text-gold">›</span>
          <span>{p}</span>
        </li>
      ))}
    </ul>
  )
}
