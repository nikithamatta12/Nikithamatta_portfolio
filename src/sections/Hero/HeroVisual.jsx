// Animated architecture diagram drawn from the resume:
//   top row    — the Pranaga backends: React client → FastAPI → PostgreSQL (+ auth layer)
//   bottom row — the RAG project: PDF → chunks → FAISS → Llama 3
// Small "packets" travel along the lines. All colours come from theme variables.

const Box = ({ x, y, w, h = 52, label, sub, accent = false }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="12" fill="var(--surface-solid)" fillOpacity=".75"
      stroke={accent ? 'var(--accent)' : 'var(--primary)'} strokeOpacity={accent ? 0.7 : 0.45} />
    <text x={x + w / 2} y={y + (sub ? h / 2 - 2 : h / 2 + 4)} textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12.5" fontWeight="600" fill="var(--text)">{label}</text>
    {sub && <text x={x + w / 2} y={y + h / 2 + 14} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="var(--text-muted)">{sub}</text>}
  </g>
)

// A dot that loops along a path (SMIL). `begin` staggers the packets.
const Packet = ({ path, dur = '3s', begin = '0s', color = 'var(--accent)' }) => (
  <circle r="4" fill={color} className="packet">
    <animateMotion dur={dur} begin={begin} repeatCount="indefinite" path={path} />
    <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.9;1" dur={dur} begin={begin} repeatCount="indefinite" />
  </circle>
)

export default function HeroVisual() {
  const line = { stroke: 'var(--primary)', strokeOpacity: 0.35, strokeWidth: 1.5, strokeDasharray: '4 5', fill: 'none' }
  return (
    <div className="panel w-full max-w-[500px] p-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <span className="font-mono text-[0.68rem] text-muted">system_overview.py</span>
      </div>

      <svg viewBox="0 0 480 330" className="h-auto w-full" role="img" aria-label="Animated diagram: React client calls a FastAPI backend backed by PostgreSQL, and a RAG pipeline from PDF to Llama 3">
        <text x="0" y="14" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="var(--accent)"># backend · inventory system &amp; company website</text>

        {/* request path */}
        <path d="M130 70 H190 M290 70 H350" {...line} />
        <Box x={20} y={44} w={110} label="React" sub="client" />
        <Box x={190} y={44} w={100} label="FastAPI" sub="REST APIs" accent />
        <Box x={350} y={44} w={110} label="PostgreSQL" sub="schemas" />
        <Packet path="M130 70 H350" dur="3.2s" />
        <Packet path="M350 82 H130" dur="3.2s" begin="1.6s" color="var(--primary)" />

        {/* auth layer */}
        <path d="M240 96 V128" {...line} />
        <rect x="150" y="128" width="180" height="30" rx="15" fill="var(--surface-solid)" fillOpacity=".75" stroke="var(--accent)" strokeOpacity=".5" />
        <text x="240" y="147" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="var(--text)">OAuth · OTP · CAPTCHA</text>
        <Packet path="M240 96 V128" dur="1.8s" begin=".6s" />

        {/* divider */}
        <line x1="0" y1="188" x2="480" y2="188" stroke="var(--border)" />
        <text x="0" y="212" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="var(--accent)"># RAG pipeline · PDF question answering</text>

        {/* RAG pipeline */}
        <path d="M106 262 H132 M218 262 H244 M330 262 H356" {...line} />
        <Box x={20} y={236} w={86} label="PDF" sub="PyPDF2" />
        <Box x={132} y={236} w={86} label="Chunks" sub="embeddings" />
        <Box x={244} y={236} w={86} label="FAISS" sub="search" />
        <Box x={356} y={236} w={104} label="Llama 3" sub="Ollama" accent />
        <Packet path="M20 262 H460" dur="4.5s" />
        <Packet path="M20 262 H460" dur="4.5s" begin="2.2s" color="var(--primary)" />

        <text x="240" y="318" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="var(--text-muted)">answer = llm(retrieve(question))</text>
      </svg>
    </div>
  )
}
