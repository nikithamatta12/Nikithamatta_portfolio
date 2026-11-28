import Section from '../../components/ui/Section'
import Icon from '../../components/ui/Icon'
import Reveal from '../../components/ui/Reveal'
import { leadership } from '../../data'

export default function Leadership() {
  return (
    <Section id="leadership" index="06" eyebrow="Leadership" title="Beyond the Code">
      <div className="grid gap-6 lg:grid-cols-2">
        {leadership.map((l, i) => (
          <Reveal key={l.title} delay={i * 100} className="panel p-6 sm:p-9">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-navy-tint text-navy"><Icon name={l.icon} size={22} /></div>
            <h3 className="mb-1 text-ink font-serif text-lg sm:text-xl">{l.title}</h3>
            <p className="mb-5 text-[0.83rem] tracking-wide text-muted">{l.sub}</p>
            <ul className="flex flex-col gap-2.5">
              {l.points.map((p) => (
                <li key={p} className="flex gap-2.5 text-[0.9rem] leading-relaxed text-muted">
                  <span className="text-gold">→</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
