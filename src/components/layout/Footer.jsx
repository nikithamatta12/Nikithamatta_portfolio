import { profile } from '../../data'

export default function Footer() {
  return (
    <footer className="border-t border-line px-4 py-8 text-[0.8rem] text-muted sm:px-[6vw]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
        <span className="font-serif text-base text-ink">{profile.name}</span>
        <div className="flex gap-6">
          <a href={`mailto:${profile.email}`} className="transition-colors hover:text-navy">Email</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-navy">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-navy">LinkedIn</a>
        </div>
        <span>© {new Date().getFullYear()} {profile.name}</span>
      </div>
    </footer>
  )
}
