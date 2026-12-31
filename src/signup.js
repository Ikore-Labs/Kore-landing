import { CONFIG } from './config.js'

const phone = (input) => {
  const digits = input.replace(/\D/g, '')
  if (digits.startsWith('234')) return `+${digits}`
  if (digits.startsWith('0')) return `+234${digits.slice(1)}`
  return `+${digits}`
}

// Sends a sign up to the waitlist Apps Script and returns { success, message }.
// The script cannot answer a CORS preflight, so this must stay text/plain.
export async function sendSignup(d) {
  const r = await fetch(CONFIG.signupUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain' },
    body: JSON.stringify({
      name: d.name.trim(),
      email: d.email.trim().toLowerCase(),
      phone: phone(d.phone),
      location: d.location.trim(),
      role: d.role,
      origin: window.location.origin
    })
  })
  if (!r.ok) throw new Error(`Network error: ${r.status}`)
  return r.json()
}

// Live sign up counts by role, kept for 5 minutes. Returns null if unavailable.
export async function signupCounts() {
  if (!CONFIG.signupUrl) return null
  const KEY = 'kore_waitlist_stats'
  try {
    const age = Date.now() - Number(localStorage.getItem(`${KEY}_time`))
    const saved = localStorage.getItem(KEY)
    if (saved && age < 5 * 60 * 1000) return JSON.parse(saved)
  } catch {
    // Storage can be blocked. Ask the waitlist instead.
  }
  try {
    const r = await fetch(`${CONFIG.signupUrl}?action=stats`)
    const json = await r.json()
    if (!r.ok || !json.success || !json.data) return null
    try {
      localStorage.setItem(KEY, JSON.stringify(json.data))
      localStorage.setItem(`${KEY}_time`, String(Date.now()))
    } catch {
      // Not saved, which only means asking again next time.
    }
    return json.data
  } catch {
    return null
  }
}
