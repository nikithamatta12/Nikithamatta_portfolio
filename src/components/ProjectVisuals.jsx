// Decorative banner illustrations for the project cards.

const bars = [18, 38, 22, 52, 30, 14, 44, 60, 28, 48, 18, 40, 56, 24, 44, 34, 14, 48, 26, 60, 18, 38, 30, 50, 22, 42, 18, 54, 26, 46, 16, 36, 52, 20, 40, 16, 44, 28, 58, 20, 32, 48, 18, 38, 54]

function Grid() {
  return (
    <g opacity=".05" stroke="white">
      {[46, 92, 138, 184].map((y) => <line key={`h${y}`} x1="0" y1={y} x2="900" y2={y} />)}
      {[180, 360, 540, 720].map((x) => <line key={`v${x}`} x1={x} y1="0" x2={x} y2="230" />)}
    </g>
  )
}

function Bubble({ x, y, w, title, sub, gold = false }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <rect width={w} height="40" rx="12" fill={gold ? 'rgba(201,150,60,.18)' : 'rgba(255,255,255,.1)'} stroke={gold ? 'rgba(201,150,60,.3)' : 'none'} />
      <text x={w / 2} y="17" textAnchor="middle" fontFamily="Work Sans, sans-serif" fontSize="11" fill={gold ? 'rgba(255,210,100,.95)' : 'rgba(255,255,255,.85)'}>{title}</text>
      <text x={w / 2} y="32" textAnchor="middle" fontFamily="Work Sans, sans-serif" fontSize="9.5" fill={gold ? 'rgba(201,150,60,.65)' : 'rgba(255,255,255,.45)'}>{sub}</text>
    </g>
  )
}

export function VoiceVisual() {
  const waves = [
    { d: 'M395 72 Q382 98 395 124', o: 0.55, w: 2.5 },
    { d: 'M373 60 Q354 98 373 136', o: 0.35, w: 2 },
    { d: 'M351 48 Q325 98 351 148', o: 0.18, w: 1.5 },
  ]
  return (
    <svg viewBox="0 0 900 230" preserveAspectRatio="xMidYMid slice" className="block h-[200px] w-full sm:h-[230px]" aria-hidden="true">
      <defs>
        <linearGradient id="v-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1c3664" />
          <stop offset="100%" stopColor="#122448" />
        </linearGradient>
      </defs>
      <rect width="900" height="230" fill="url(#v-bg)" />
      <Grid />
      <rect x="437" y="38" width="26" height="64" rx="13" fill="#c9963c" />
      <path d="M413 88 Q413 122 450 122 Q487 122 487 88" fill="none" stroke="#c9963c" strokeWidth="3" strokeLinecap="round" />
      <path d="M450 122 V148 M430 148 H470" stroke="#c9963c" strokeWidth="3" strokeLinecap="round" />
      {waves.map((w, i) => (
        <g key={i} className="animate-wave" style={{ animationDelay: `${i * 0.3}s` }}>
          <path d={w.d} fill="none" stroke={`rgba(201,150,60,${w.o})`} strokeWidth={w.w} strokeLinecap="round" />
          <path d={w.d} transform="translate(900,0) scale(-1,1)" fill="none" stroke={`rgba(201,150,60,${w.o})`} strokeWidth={w.w} strokeLinecap="round" />
        </g>
      ))}
      <g transform="translate(218,190)" opacity=".78">
        {bars.map((h, i) => (
          <rect key={i} x={i * 10} y={-h / 2} width="5" height={h} rx="2.5" fill="#c9963c" className="animate-bar" style={{ animationDelay: `${(i % 9) * 0.07}s` }} />
        ))}
      </g>
      <Bubble x={28} y={28} w={170} title="👋 Welcome! Ready to order?" sub="Drive-Thru AI · NLP" />
      <Bubble x={28} y={122} w={170} title="✅ Order confirmed! #2847" sub="📦 Barcode → SQLite" />
      <Bubble x={688} y={68} w={180} title="🍔 One burger, please!" sub="STT → NLP → TTS pipeline" gold />
      <text x="862" y="22" textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fill="rgba(255,255,255,.25)">01 / VOICE AI</text>
    </svg>
  )
}

const faiss = [
  [16, 16], [56, 16], [96, 16, true], [136, 16],
  [16, 56], [56, 56, true], [96, 56], [136, 56],
  [16, 96], [56, 96], [96, 96], [136, 96, true],
]

function Arrow({ x1, x2, label }) {
  return (
    <g>
      <line x1={x1} y1="95" x2={x2} y2="95" stroke="rgba(201,150,60,.6)" strokeWidth="1.8" strokeDasharray="6 4" markerEnd="url(#arr)" />
      <text x={(x1 + x2) / 2} y="86" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="rgba(201,150,60,.6)">{label}</text>
    </g>
  )
}

export function RagVisual() {
  return (
    <svg viewBox="0 0 900 230" preserveAspectRatio="xMidYMid slice" className="block h-[200px] w-full sm:h-[230px]" aria-hidden="true">
      <defs>
        <linearGradient id="r-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0d4040" />
          <stop offset="100%" stopColor="#062828" />
        </linearGradient>
        <marker id="arr" markerWidth="7" markerHeight="5" refX="5" refY="2.5" orient="auto">
          <polygon points="0 0,7 2.5,0 5" fill="rgba(201,150,60,.65)" />
        </marker>
      </defs>
      <rect width="900" height="230" fill="url(#r-bg)" />
      <Grid />

      <g opacity=".45" transform="translate(100,30)">
        <rect width="118" height="158" rx="7" fill="#1a6b6b" />
      </g>
      <g transform="translate(124,14)" className="animate-float" style={{ animationDuration: '3.4s' }}>
        <rect width="118" height="158" rx="7" fill="#2f8080" stroke="rgba(255,255,255,.18)" strokeWidth="1.5" />
        <rect x="10" y="6" width="32" height="7" rx="2" fill="#c9963c" />
        <text x="26" y="12.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7" fill="white">PDF</text>
        {[[18, 98, 8, true], [32, 84], [43, 68], [54, 92, 8, true], [68, 78], [79, 55], [90, 85], [101, 70]].map(([y, w, h = 5, gold], i) => (
          <rect key={i} x="10" y={y} width={w} height={h} rx="2.5" fill={gold ? 'rgba(201,150,60,.3)' : 'rgba(255,255,255,.3)'} />
        ))}
      </g>

      <Arrow x1={268} x2={326} label="Chunk + Embed" />

      <g transform="translate(340,44)">
        <g stroke="rgba(255,255,255,.1)">
          {[16, 56, 96].map((y) => <line key={`h${y}`} x1="16" y1={y} x2="136" y2={y} />)}
          {[16, 56, 96, 136].map((x) => <line key={`v${x}`} x1={x} y1="16" x2={x} y2="96" />)}
        </g>
        <path d="M56 16 L96 56 L136 96" stroke="rgba(201,150,60,.38)" strokeWidth="1.5" fill="none" />
        {faiss.map(([cx, cy, hit], i) => (
          <circle key={i} cx={cx} cy={cy} r={hit ? 8 : 6} fill={hit ? '#c9963c' : '#1a6b6b'} stroke={hit ? 'rgba(201,150,60,.55)' : 'rgba(255,255,255,.28)'}
            className="animate-node-pulse" style={{ animationDelay: `${(i * 0.17) % 1.2}s` }} />
        ))}
      </g>

      <Arrow x1={502} x2={558} label="Retrieve" />

      <g transform="translate(572,48)">
        <rect width="148" height="96" rx="9" fill="rgba(255,255,255,.06)" stroke="rgba(201,150,60,.28)" strokeWidth="1.5" />
        <text x="74" y="20" textAnchor="middle" fontFamily="Work Sans, sans-serif" fontSize="10.5" fill="rgba(255,255,255,.5)">Llama 3 · Ollama</text>
        {[[30, 124, '.28'], [42, 100, 'gold'], [54, 116, '.22'], [66, 86, '.18'], [78, 110, '.14']].map(([y, w, o]) => (
          <rect key={y} x="12" y={y} width={w} height="6" rx="3" fill={o === 'gold' ? 'rgba(201,150,60,.5)' : `rgba(255,255,255,${o})`} />
        ))}
      </g>

      <Arrow x1={736} x2={788} label="Respond" />

      <g transform="translate(798,44)">
        <rect width="82" height="96" rx="8" fill="rgba(42,127,127,.35)" stroke="rgba(42,200,200,.2)" />
        <rect x="8" y="12" width="66" height="22" rx="4" fill="rgba(255,255,255,.1)" />
        <text x="41" y="26" textAnchor="middle" fontFamily="Work Sans, sans-serif" fontSize="8" fill="rgba(255,255,255,.6)">Streamlit UI</text>
        {[[40, 66, 6, 'rgba(201,150,60,.4)'], [52, 52], [62, 60], [72, 44], [82, 56]].map(([y, w, h = 4, fill = 'rgba(255,255,255,.18)']) => (
          <rect key={y} x="8" y={y} width={w} height={h} rx="2" fill={fill} />
        ))}
      </g>

      {[[183, 'Documents'], [416, 'FAISS Index'], [646, 'LLM'], [839, 'Interface']].map(([x, t]) => (
        <text key={t} x={x} y="206" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="rgba(255,255,255,.32)">{t}</text>
      ))}
      <text x="860" y="22" textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fill="rgba(255,255,255,.22)">02 / RAG · AI</text>
    </svg>
  )
}
