import Section from '../../components/ui/Section'
import Icon from '../../components/ui/Icon'
import Reveal from '../../components/ui/Reveal'
import { education, certifications } from '../../data'

export default function Education() {
  return (
    <Section id="education" index="05" eyebrow="Education" title="Education & Certifications" alt>
      <Reveal className="mb-8 flex flex-col gap-6 panel p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-navy to-navy-light text-white"><Icon name="graduation" size={26} /></div>
        <div className="flex-1">
          <p className="mb-1 font-mono text-[0.72rem] tracking-wider text-muted">{education.period}</p>
          <h3 className="font-serif text-lg text-ink">{education.degree}</h3>
          <p className="mt-1 text-[0.92rem] text-muted">{education.school}, {education.place}</p>
        </div>
        <span className="self-start rounded-full border border-gold-light bg-gold-tint px-4 py-1.5 text-sm font-semibold text-gold sm:self-center">
          {education.grade}
        </span>
      </Reveal>

      <h3 className="mb-5 text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-muted">Certifications &amp; Workshops</h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => (
          <Reveal key={c.name} delay={(i % 3) * 80} className="flex items-start gap-3.5 panel panel-hover !rounded-xl p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-navy to-navy-light text-white"><Icon name={c.icon} size={19} /></div>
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
