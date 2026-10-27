import { profile } from '../data'

const inputs = [155, 215, 275, 335]
const hidden1 = [195, 255]
const hidden2 = [175, 235, 295]

function HeroVisual() {
  return (
    <svg viewBox="0 0 460 460" className="h-auto w-full max-w-[480px]" aria-hidden="true">
      <defs>
        <radialGradient id="hbg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1c3664" stopOpacity=".12" />
          <stop offset="100%" stopColor="#1c3664" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="230" cy="230" r="200" fill="url(#hbg)" />
      <ellipse cx="230" cy="230" rx="155" ry="52" fill="none" stroke="#1c3664" strokeDasharray="7 9" opacity=".18"
        className="animate-spin-slow" style={{ transformOrigin: '230px 230px' }} />
      <ellipse cx="230" cy="230" rx="115" ry="38" fill="none" stroke="#c9963c" strokeDasharray="5 12" opacity=".16"
        className="animate-spin-slow" style={{ transformOrigin: '230px 230px', animationDirection: 'reverse', animationDuration: '22s' }} />

      <g opacity=".22" stroke="#1c3664">
        {inputs.map((y, i) => <line key={y} x1="95" y1={y} x2="192" y2={hidden1[i < 2 ? 0 : 1]} />)}
        {hidden1.flatMap((y1) => hidden2.map((y2) => <line key={`${y1}-${y2}`} x1="192" y1={y1} x2="290" y2={y2} />))}
      </g>
      <g opacity=".35" stroke="#c9963c" strokeWidth="1.5">
        {hidden2.map((y) => <line key={y} x1="290" y1={y} x2="376" y2="226" />)}
      </g>

      {inputs.map((y, i) => <circle key={y} cx="95" cy={y} r="6" fill="#1c3664" className="animate-node-pulse" style={{ animationDelay: `${i * 0.3}s` }} />)}
      {hidden1.map((y, i) => <circle key={y} cx="192" cy={y} r="8" fill="#1c3664" className="animate-node-pulse" style={{ animationDelay: `${0.2 + i * 0.5}s` }} />)}
      {hidden2.map((y, i) => <circle key={y} cx="290" cy={y} r="8" fill="#2a4f9e" className="animate-node-pulse" style={{ animationDelay: `${0.4 + i * 0.35}s` }} />)}
      <g className="animate-float">
        <circle cx="376" cy="226" r="14" fill="#c9963c" opacity=".92" />
        <circle cx="376" cy="226" r="22" fill="none" stroke="#c9963c" strokeWidth="1.5" opacity=".3" />
      </g>

      {[
        { x: 134, y: 60, w: 110, text: 'Python · FastAPI', color: '#1c3664', delay: '.4s' },
        { x: 278, y: 342, w: 110, text: 'React · Tailwind', color: '#c9963c', delay: '1s' },
        { x: 18, y: 360, w: 84, text: 'RAG · LLMs', color: '#1c3664', delay: '.2s' },
      ].map((t) => (
        <g key={t.text} className="animate-float" style={{ animationDelay: t.delay }}>
          <rect x={t.x} y={t.y} width={t.w} height="26" rx="6" fill="white" stroke="#e4e1da" />
          <text x={t.x + t.w / 2} y={t.y + 17} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill={t.color}>{t.text}</text>
        </g>
      ))}
    </svg>
  )
}

export default function Hero() {
  return (
    <section id="top" className="px-4 pt-28 pb-16 sm:px-[6vw] lg:pt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:min-h-[calc(100vh-5rem)] lg:grid-cols-2">
        <div>
          <p className="mb-5 flex items-center gap-3 font-mono text-[0.73rem] uppercase tracking-[0.12em] text-gold">
            <span className="h-px w-8 bg-gold" />
            Portfolio · 2026
          </p>
          <h1 className="mb-4 font-serif text-5xl leading-[1.06] font-extrabold tracking-tight text-ink sm:text-6xl lg:text-7xl">
            {profile.first}
            <br />
            <em className="text-navy">{profile.last}</em>
          </h1>
          <div className="mb-6 flex flex-wrap gap-2">
            {profile.roles.map((r) => (
              <span key={r} className="rounded-full border-[1.5px] border-navy px-3.5 py-1 text-[0.78rem] font-medium text-navy">{r}</span>
            ))}
          </div>
          <p className="mb-6 max-w-[500px] leading-relaxed text-muted">{profile.tagline}</p>
          <p className="mb-9 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[0.8rem] text-ink">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Currently: Backend Developer Intern @ Pranaga Solutions
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary">✉ Get In Touch</a>
            <a href="#projects" className="btn-ghost">View Work</a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost">GitHub ↗</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">LinkedIn ↗</a>
          </div>
        </div>
        <div className="hidden justify-center lg:flex">
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}
