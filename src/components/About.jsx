import Section from './Section'
import Reveal from './Reveal'
import { about, profile, stats } from '../data'

const contacts = [
  { icon: '📍', label: 'Location', value: profile.location },
  { icon: '✉️', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: '📱', label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { icon: '🐙', label: 'GitHub', value: profile.githubHandle, href: profile.github },
  { icon: '💼', label: 'LinkedIn', value: profile.linkedinHandle, href: profile.linkedin },
]

export default function About() {
  return (
    <Section id="about" index="01" eyebrow="About" title="Who I Am" alt>
      <div className="grid items-start gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
        <Reveal>
          {about.map((p, i) => (
            <p key={i} className="mb-4 leading-relaxed text-muted [&_b]:font-semibold [&_b]:text-ink" dangerouslySetInnerHTML={{ __html: p }} />
          ))}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-line bg-white p-4 text-center">
                <div className="font-serif text-2xl font-bold text-navy">{s.value}</div>
                <div className="mt-1 text-[0.7rem] uppercase tracking-wider text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={100} className="flex flex-col gap-2.5">
          {contacts.map((c) => {
            const external = c.href?.startsWith('http')
            return (
              <div key={c.label} className="flex items-center gap-4 rounded-xl border border-line bg-white px-4 py-3 transition hover:border-navy hover:shadow-sm">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-tint">{c.icon}</div>
                <div className="min-w-0">
                  <div className="text-[0.7rem] uppercase tracking-wider text-muted">{c.label}</div>
                  {c.href ? (
                    <a href={c.href} {...(external && { target: '_blank', rel: 'noreferrer' })} className="block truncate text-sm font-medium text-navy hover:underline">{c.value}</a>
                  ) : (
                    <div className="text-sm font-medium">{c.value}</div>
                  )}
                </div>
              </div>
            )
          })}
        </Reveal>
      </div>
    </Section>
  )
}
