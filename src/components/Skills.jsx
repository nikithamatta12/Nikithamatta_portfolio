import Section from './Section'
import Reveal from './Reveal'
import { Pill } from './Tag'
import { skills } from '../data'

export default function Skills() {
  return (
    <Section id="skills" index="03" eyebrow="Skills" title="Technical Expertise" alt>
      <div className="flex flex-col gap-6">
        {skills.map((group, i) => (
          <Reveal key={group.category} delay={i * 60} className="grid gap-3 md:grid-cols-[200px_1fr] md:gap-6">
            <h3 className="border-b-2 border-line pb-2 font-serif text-[0.95rem] font-semibold text-ink md:border-r-2 md:border-b-0 md:pt-1 md:pr-6 md:pb-0">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((s) => <Pill key={s} active={group.highlight.includes(s)}>{s}</Pill>)}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
