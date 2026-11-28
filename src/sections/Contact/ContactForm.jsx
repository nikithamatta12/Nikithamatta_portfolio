import { useState } from 'react'
import Icon from '../../components/ui/Icon'
import { profile } from '../../data'

const field =
  'w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted backdrop-blur-sm outline-none transition duration-200 focus:border-navy focus:ring-2 focus:ring-navy/25'

// Sends the message to the Formspree endpoint set in data/profile.js (formEndpoint).
// If no endpoint is configured yet, it falls back to opening the visitor's email app
// with the message pre-filled, so the form never silently does nothing.
export default function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('_gotcha')) return // honeypot: bots fill this hidden field

    if (!profile.formEndpoint) {
      const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`)
      const body = encodeURIComponent(`${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(profile.formEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })
      if (!res.ok) throw new Error('bad response')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="panel flex flex-col items-center justify-center gap-3 p-10 text-center" role="status">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-tint text-navy"><Icon name="mail" size={22} /></span>
        <h3 className="text-xl text-ink">Message sent</h3>
        <p className="text-sm text-muted">Thanks for reaching out. I’ll reply to your email soon.</p>
        <button type="button" onClick={() => setStatus('idle')} className="btn-ghost mt-2 !py-2">Send another</button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="panel flex flex-col gap-4 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-[0.78rem] font-medium text-muted">
          Name
          <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
        </label>
        <label className="flex flex-col gap-1.5 text-[0.78rem] font-medium text-muted">
          Email
          <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={field} />
        </label>
      </div>
      <label className="flex flex-col gap-1.5 text-[0.78rem] font-medium text-muted">
        Message
        <textarea name="message" required rows={5} placeholder="Tell me about the role or project…" className={`${field} resize-y`} />
      </label>
      {/* honeypot — hidden from people */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === 'sending'} className="btn-primary disabled:opacity-60">
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        {status === 'error' && (
          <p className="text-sm text-gold" role="alert">
            Couldn’t send. Please email me directly at <a href={`mailto:${profile.email}`} className="underline">{profile.email}</a>.
          </p>
        )}
      </div>
    </form>
  )
}
