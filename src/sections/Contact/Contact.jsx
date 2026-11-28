import Section from '../../components/ui/Section'
import Icon from '../../components/ui/Icon'
import Reveal from '../../components/ui/Reveal'
import ContactForm from './ContactForm'
import { profile } from '../../data'

// Direct links — each opens the real destination (mail app, GitHub, LinkedIn, resume PDF).
const links = [
  { icon: 'mail', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: 'github', label: 'GitHub', value: profile.githubHandle, href: profile.github, external: true },
  { icon: 'linkedin', label: 'LinkedIn', value: profile.linkedinHandle, href: profile.linkedin, external: true },
]

export default function Contact() {
  return (
    <Section id="contact" index="07" eyebrow="Contact" title="Let’s Connect" alt>
      <div className="grid items-start gap-10 lg:grid-cols-[2fr_3fr] lg:gap-14">
        <Reveal>
          <p className="mb-8 leading-relaxed text-muted">
            I’m open to roles in <strong className="text-ink">Backend Development</strong>, <strong className="text-ink">Full-Stack Development</strong> and{' '}
            <strong className="text-ink">AI Engineering</strong>. Whether you have an opportunity or just want to talk tech, send a message or reach me directly.
          </p>
          <div className="flex flex-col gap-2.5">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                {...(l.external && { target: '_blank', rel: 'noreferrer' })}
                className="panel panel-hover flex items-center gap-4 !rounded-xl px-4 py-3"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-tint text-navy"><Icon name={l.icon} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.7rem] uppercase tracking-wider text-muted">{l.label}</span>
                  <span className="block truncate text-sm font-medium text-ink">{l.value}</span>
                </span>
                {l.external && (
                  <>
                    <Icon name="external" size={16} className="text-muted" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </>
                )}
              </a>
            ))}
          </div>
          <a href={`${import.meta.env.BASE_URL}${profile.resume}`} download className="btn-ghost mt-5">
            <Icon name="download" size={16} /> Download resume
          </a>
        </Reveal>

        <Reveal delay={100}>
          <h3 className="mb-2 font-serif text-3xl leading-tight text-ink sm:text-4xl">
            Let’s work{' '}
            <span className="bg-gradient-to-r from-navy to-navy-light bg-clip-text text-transparent">together</span>
          </h3>
          <p className="mb-6 max-w-lg text-muted">
            Have a role or project in mind? Drop your email and a short message below, and I’ll get back to you personally.
          </p>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  )
}
