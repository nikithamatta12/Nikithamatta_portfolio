import Section from './Section'
import Reveal from './Reveal'
import { StackTag, Bullets } from './Tag'
import { experience } from '../data'

export default function Experience() {
  return (
    <Section id="experience" index="02" eyebrow="Experience" title="Professional Experience">
      <div className="relative">
        <div className="absolute top-2 bottom-0 left-[7px] w-0.5 bg-line" />
        {experience.map((job) => (
          <Reveal key={job.period} className="relative mb-10 pl-9 last:mb-0 sm:pl-10">
            <span className={`absolute top-7 left-0 z-10 h-4 w-4 rounded-full border-[3px] ${job.current ? 'border-gold bg-gold' : 'border-navy bg-white'}`} />
            <article className="rounded-2xl border border-line bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-8">
              <div className="mb-1 flex flex-wrap items-center gap-3">
                <span className="font-mono text-[0.72rem] tracking-wider text-muted">{job.period}</span>
                {job.current && (
                  <span className="rounded-full border border-gold-light bg-gold-tint px-2.5 py-0.5 text-[0.68rem] font-semibold uppercase tracking-wider text-gold">Current</span>
                )}
              </div>
              <h3 className="font-serif text-xl font-bold text-ink sm:text-2xl">{job.role}</h3>
              <p className="mt-1 mb-5 text-[0.92rem] text-muted">
                <span className="font-semibold text-navy">{job.company}</span>
                <span className="mx-2 text-line">|</span>
                {job.project}
                {job.link && (
                  <>
                    <span className="mx-2 text-line">|</span>
                    <a href={job.link} target="_blank" rel="noreferrer" className="font-medium text-gold hover:underline">{job.linkLabel} ↗</a>
                  </>
                )}
              </p>
              <Bullets items={job.points} className="mb-5" />
              <div className="flex flex-wrap gap-1.5">
                {job.stack.map((s) => <StackTag key={s}>{s}</StackTag>)}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
