export function Pill({ children, active = false }) {
  return (
    <span
      className={`cursor-default rounded-full border-[1.5px] px-3 py-1 text-[0.8rem] font-medium transition-colors ${
        active
          ? 'border-navy bg-navy-tint text-navy'
          : 'border-line bg-white text-ink hover:border-navy hover:bg-navy-tint hover:text-navy'
      }`}
    >
      {children}
    </span>
  )
}

export function StackTag({ children }) {
  return (
    <span className="rounded border border-[#d0d8f0] bg-navy-tint px-2 py-0.5 font-mono text-[0.68rem] font-medium text-navy">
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
