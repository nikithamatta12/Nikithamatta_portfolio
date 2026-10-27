import Section from './Section'
import Reveal from './Reveal'
import { leadership } from '../data'

export default function Leadership() {
  return (
    <Section id="leadership" index="06" eyebrow="Leadership" title="Beyond the Code">
      <div className="grid gap-6 lg:grid-cols-2">
        {leadership.map((l, i) => (
          <Reveal key={l.title} delay={i * 100} className="rounded-2xl bg-gradient-to-br from-navy to-navy-light p-6 text-white sm:p-9">
            <div className="mb-4 text-3xl">{l.icon}</div>
            <h3 className="mb-1 font-serif text-xl font-bold sm:text-[1.35rem]">{l.title}</h3>
            <p className="mb-5 text-[0.83rem] tracking-wide text-white/65">{l.sub}</p>
            <ul className="flex flex-col gap-2.5">
              {l.points.map((p) => (
                <li key={p} className="flex gap-2.5 text-[0.9rem] leading-relaxed text-white/85">
                  <span className="text-gold-light">→</span>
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
