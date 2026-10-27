import Section from './Section'
import Reveal from './Reveal'
import { profile } from '../data'

export function Contact() {
  return (
    <Section id="contact" index="07" eyebrow="Contact" title="Let’s Connect" alt center>
      <Reveal className="text-center">
        <p className="mx-auto mb-9 max-w-xl leading-relaxed text-muted">
          I’m open to roles in <strong className="text-ink">Backend Development</strong>, <strong className="text-ink">Full-Stack Development</strong> and{' '}
          <strong className="text-ink">AI Engineering</strong>. Whether you have an opportunity or just want to talk tech, my inbox is open.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={`mailto:${profile.email}`} className="btn-primary">✉ {profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">LinkedIn ↗</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost">GitHub ↗</a>
        </div>
      </Reveal>
    </Section>
  )
}

export function Footer() {
  return (
    <footer className="bg-ink px-4 py-8 text-[0.8rem] text-white/50 sm:px-[6vw]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
        <span className="font-serif text-base font-bold text-white">{profile.name}</span>
        <div className="flex gap-6">
          <a href={`mailto:${profile.email}`} className="transition-colors hover:text-gold">Email</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-gold">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-gold">LinkedIn</a>
        </div>
        <span>© {new Date().getFullYear()} {profile.name}</span>
      </div>
    </footer>
  )
}
