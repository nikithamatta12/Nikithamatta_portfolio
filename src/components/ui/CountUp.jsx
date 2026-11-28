import { useEffect, useRef, useState } from 'react'

// Counts up to a value like "2", "7.67" or "700+" the first time it scrolls into view.
export default function CountUp({ value, duration = 1200 }) {
  const ref = useRef(null)
  const [text, setText] = useState(value)
  const match = String(value).match(/^([\d.]+)(.*)$/)

  useEffect(() => {
    if (!match || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const target = parseFloat(match[1])
    const decimals = (match[1].split('.')[1] || '').length
    const suffix = match[2]
    setText((0).toFixed(decimals) + suffix)

    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - p, 3)
        setText((target * eased).toFixed(decimals) + suffix)
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [value]) // eslint-disable-line react-hooks/exhaustive-deps

  return <span ref={ref}>{text}</span>
}
