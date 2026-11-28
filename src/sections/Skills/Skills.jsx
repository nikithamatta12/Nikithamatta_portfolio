import Section from '../../components/ui/Section'
import Reveal from '../../components/ui/Reveal'
import { Pill } from '../../components/ui/Tag'
import { skills } from '../../data'

export default function Skills() {
  return (
    <Section id="skills" index="03" eyebrow="Skills" title="Technical Expertise" alt>
      <div className="flex flex-col gap-6">
        {skills.map((group, i) => (
          <Reveal key={group.category} delay={i * 60} className="grid gap-3 md:grid-cols-[200px_1fr] md:gap-6">
            <h3 className="border-b border-line pb-2 font-serif text-[0.9rem] text-ink md:border-r md:border-b-0 md:pt-1 md:pr-6 md:pb-0">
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
