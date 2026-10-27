import Section from './Section'
import Reveal from './Reveal'
import { StackTag, Bullets } from './Tag'
import { VoiceVisual, RagVisual } from './ProjectVisuals'
import { projects } from '../data'

const visuals = { voice: VoiceVisual, rag: RagVisual }

export default function Projects() {
  return (
    <Section id="projects" index="04" eyebrow="Projects" title="Featured Work">
      <div className="flex flex-col gap-10">
        {projects.map((p) => {
          const Visual = visuals[p.id]
          return (
            <Reveal key={p.id} as="article" className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg">
              <Visual />
              <div className="p-5 sm:px-9 sm:py-8">
                <div className="mb-3 flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[0.72rem] tracking-wider text-muted">{p.date}</span>
                  <span className="rounded-full border border-gold-light bg-gold-tint px-2.5 py-0.5 text-[0.68rem] font-semibold uppercase tracking-wider text-gold">{p.badge}</span>
                </div>
                <h3 className="mb-4 font-serif text-xl font-bold tracking-tight text-ink sm:text-2xl">{p.title}</h3>
                <Bullets items={p.points} className="mb-6" />
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.map((s) => <StackTag key={s}>{s}</StackTag>)}
                  </div>
                  <a href={p.link} target="_blank" rel="noreferrer" className="text-sm font-semibold text-navy hover:text-gold">
                    View on GitHub ↗
                  </a>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
