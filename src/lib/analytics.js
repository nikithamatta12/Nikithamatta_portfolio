import { profile } from '../data'

// Loads a cookie-free analytics script if one is configured in data/profile.js.
// Skipped on localhost and for visitors who send "Do Not Track".
export function initAnalytics() {
  const { goatcounter, plausible } = profile.analytics || {}
  const local = ['localhost', '127.0.0.1'].includes(location.hostname)
  if (local || navigator.doNotTrack === '1') return

  const s = document.createElement('script')
  s.async = true
  if (goatcounter) {
    s.src = 'https://gc.zgo.at/count.js'
    s.dataset.goatcounter = `https://${goatcounter}.goatcounter.com/count`
  } else if (plausible) {
    s.src = 'https://plausible.io/js/script.js'
    s.defer = true
    s.dataset.domain = plausible
  } else {
    return
  }
  document.head.appendChild(s)
}
