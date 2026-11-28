import Section from '../../components/ui/Section'
import Reveal from '../../components/ui/Reveal'
import Icon from '../../components/ui/Icon'
import CountUp from '../../components/ui/CountUp'
import { about, profile, stats } from '../../data'

const contacts = [
  { icon: 'pin', label: 'Location', value: profile.location },
  { icon: 'mail', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: 'github', label: 'GitHub', value: profile.githubHandle, href: profile.github },
  { icon: 'linkedin', label: 'LinkedIn', value: profile.linkedinHandle, href: profile.linkedin },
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
              <div key={s.label} className="panel p-4 text-center">
                <div className="font-serif text-2xl text-navy"><CountUp value={s.value} /></div>
                <div className="mt-1 text-[0.7rem] uppercase tracking-wider text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={100} className="flex flex-col gap-2.5">
          {contacts.map((c) => {
            const external = c.href?.startsWith('http')
            return (
              <div key={c.label} className="flex items-center gap-4 panel panel-hover !rounded-xl px-4 py-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-tint text-navy"><Icon name={c.icon} /></div>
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
