import { useEffect, useState } from 'react'
import Icon from '../ui/Icon'

// Floating "back to top" button.
export default function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const f = () => setShow(window.scrollY > 600)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <a
      href="#top"
      aria-label="Back to top"
      className={`fixed right-5 bottom-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface text-lg text-ink shadow-lg backdrop-blur-md hover:border-navy hover:text-navy transition ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}
    >
      <Icon name="up" size={18} />
    </a>
  )
}
