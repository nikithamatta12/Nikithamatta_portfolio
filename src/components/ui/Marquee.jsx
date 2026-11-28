import { skills } from '../../data'

// Slow, endlessly scrolling strip of the technologies from the resume.
const items = [...new Set(skills.flatMap((g) => g.items))]

export default function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-line bg-surface py-3 backdrop-blur-md [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
    >
      <div className="flex w-max animate-marquee gap-10 font-mono text-[0.78rem] text-muted">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            {t}
            <span className="text-gold">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
