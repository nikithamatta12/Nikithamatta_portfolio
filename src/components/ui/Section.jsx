import Reveal from './Reveal'

export default function Section({ id, index, eyebrow, title, alt = false, center = false, children }) {
  return (
    <section id={id} className={`px-4 py-10 sm:px-[6vw] md:py-12 ${alt ? 'bg-cream-2' : ''}`}>
      <div className="mx-auto max-w-6xl">
        <Reveal className={`mb-8 ${center ? 'text-center' : ''}`}>
          <p className={`mb-2 flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-gold ${center ? 'justify-center' : ''}`}>
            <span className="h-px w-6 bg-gold" />
            {index} — {eyebrow}
          </p>
          <h2 className="font-serif text-3xl text-ink sm:text-4xl">{title}</h2>
          <span className={`mt-3 block h-1 w-12 rounded-full bg-gradient-to-r from-navy to-gold ${center ? 'mx-auto' : ''}`} />
        </Reveal>
        {children}
      </div>
    </section>
  )
}
