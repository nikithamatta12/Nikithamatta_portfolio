import Reveal from './Reveal'

export default function Section({ id, index, eyebrow, title, alt = false, center = false, children }) {
  return (
    <section id={id} className={`px-4 py-20 sm:px-[6vw] md:py-24 ${alt ? 'bg-cream-2' : ''}`}>
      <div className="mx-auto max-w-6xl">
        <Reveal className={`mb-12 ${center ? 'text-center' : ''}`}>
          <p className={`mb-2 flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-gold ${center ? 'justify-center' : ''}`}>
            <span className="h-px w-6 bg-gold" />
            {index} — {eyebrow}
          </p>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl">{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
