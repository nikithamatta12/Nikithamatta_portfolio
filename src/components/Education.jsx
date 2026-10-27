import Section from './Section'
import Reveal from './Reveal'
import { education, certifications } from '../data'

export default function Education() {
  return (
    <Section id="education" index="05" eyebrow="Education" title="Education & Certifications" alt>
      <Reveal className="mb-12 flex flex-col gap-6 rounded-2xl border border-line bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-navy to-navy-light text-2xl">🎓</div>
        <div className="flex-1">
          <p className="mb-1 font-mono text-[0.72rem] tracking-wider text-muted">{education.period}</p>
          <h3 className="font-serif text-xl font-bold text-ink">{education.degree}</h3>
          <p className="mt-1 text-[0.92rem] text-muted">{education.school}, {education.place}</p>
        </div>
        <span className="self-start rounded-full border border-gold-light bg-gold-tint px-4 py-1.5 text-sm font-semibold text-gold sm:self-center">
          {education.grade}
        </span>
      </Reveal>

      <h3 className="mb-5 text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-muted">Certifications &amp; Workshops</h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => (
          <Reveal key={c.name} delay={(i % 3) * 80} className="flex items-start gap-3.5 rounded-xl border border-line bg-white p-5 transition hover:border-navy hover:shadow-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-navy to-[#3a5f9a] text-lg">{c.icon}</div>
            <div>
              <div className="text-[0.88rem] leading-snug font-semibold">{c.name}</div>
              <div className="mt-0.5 text-[0.74rem] font-medium text-gold">{c.issuer}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
