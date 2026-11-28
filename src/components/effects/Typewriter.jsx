import { useEffect, useState } from 'react'

// Cycles through role titles with a typewriter effect.
export default function Typewriter({ words }) {
  const [i, setI] = useState(0)
  const [n, setN] = useState(0)
  const [del, setDel] = useState(false)

  useEffect(() => {
    const w = words[i]
    const t = setTimeout(() => {
      if (!del && n < w.length) setN(n + 1)
      else if (!del) setDel(true)
      else if (n > 0) setN(n - 1)
      else { setDel(false); setI((i + 1) % words.length) }
    }, !del && n === w.length ? 1400 : del ? 40 : 85)
    return () => clearTimeout(t)
  }, [n, del, i, words])

  return <span>{words[i].slice(0, n)}<span className="ml-0.5 animate-pulse">|</span></span>
}
