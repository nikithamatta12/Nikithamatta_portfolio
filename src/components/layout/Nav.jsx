import { useEffect, useState } from 'react'
import { profile } from '../../data'
import ThemeToggle from './ThemeToggle'

const links = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['education', 'Education'],
  ['leadership', 'Leadership'],
  ['contact', 'Contact'],
]

export default function Nav({ dark, onToggleTheme }) {
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    document.querySelectorAll('section[id]').forEach((s) => spy.observe(s))
    return () => spy.disconnect()
  }, [])

  return (
    <>
      <div
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-navy via-navy-light to-gold"
        style={{ transform: `scaleX(${progress})` }}
      />
      <nav aria-label="Primary" className="fixed inset-x-0 top-[3px] z-40 border-b border-line bg-cream/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-[6vw] xl:px-0">
          <a href="#top" className="font-serif text-lg text-ink">{profile.name}<span className="text-gold">.</span></a>

          <ul className="mx-auto hidden gap-6 lg:flex">
            {links.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  className={`border-b-2 pb-0.5 text-[0.76rem] font-medium uppercase tracking-[0.08em] transition-colors ${
                    active === id ? 'border-gold text-navy' : 'border-transparent text-muted hover:text-navy'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="ml-auto mr-2 flex items-center gap-2 lg:ml-0">
            <ThemeToggle dark={dark} onToggle={onToggleTheme} />
          </div>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-navy lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>

        {open && (
          <ul className="border-t border-line bg-cream px-4 py-3 lg:hidden">
            {links.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`block py-2.5 text-sm font-medium uppercase tracking-[0.08em] ${active === id ? 'text-navy' : 'text-muted'}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </>
  )
}
