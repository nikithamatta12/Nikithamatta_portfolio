import { profile } from '../../data'
import Icon from '../../components/ui/Icon'
import HeroVisual from './HeroVisual'
import Typewriter from '../../components/effects/Typewriter'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-4 pt-28 pb-10 sm:px-[6vw] lg:pt-20">
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:min-h-[calc(100vh-5rem)] lg:grid-cols-2">
        <div>
          <p className="mb-5 flex items-center gap-3 font-mono text-[0.73rem] uppercase tracking-[0.12em] text-gold">
            <span className="h-px w-8 bg-gold" />
            Portfolio · 2026
          </p>
          <h1 className="mb-4 font-serif text-5xl leading-[1.08] text-ink sm:text-6xl lg:text-7xl">
            {profile.first}
            <br />
            <em className="bg-gradient-to-r from-navy to-gold bg-clip-text not-italic text-transparent">{profile.last}</em>
          </h1>
          <p className="mb-4 font-mono text-lg font-medium text-gold sm:text-xl">
            &gt; <Typewriter words={profile.roles} />
          </p>
          <div className="mb-6 flex flex-wrap gap-2">
            {profile.roles.map((r) => (
              <span key={r} className="rounded-full border border-navy/30 bg-navy-tint px-3.5 py-1 text-[0.78rem] font-medium text-navy">{r}</span>
            ))}
          </div>
          <p className="mb-6 max-w-[500px] leading-relaxed text-muted">{profile.tagline}</p>
          <div className="mb-9 flex flex-col items-start gap-2">
            <p className="inline-flex items-center gap-2 panel !rounded-full px-3.5 py-1.5 text-[0.8rem] font-medium text-ink">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span><strong className="font-semibold">Open to work</strong> · {profile.openTo}</span>
            </p>
            <p className="pl-1 text-[0.8rem] text-muted">Currently: Backend Developer Intern @ Pranaga Solutions</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary"><Icon name="mail" size={16} /> Get In Touch</a>
            <a href="#projects" className="btn-ghost">View Work</a>
            <a href={`${import.meta.env.BASE_URL}${profile.resume}`} download className="btn-ghost"><Icon name="download" size={16} /> Resume</a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost">GitHub <Icon name="external" size={15} /><span className="sr-only"> (opens in a new tab)</span></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">LinkedIn <Icon name="external" size={15} /><span className="sr-only"> (opens in a new tab)</span></a>
          </div>
        </div>
        <div className="hidden justify-center lg:flex">
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}
