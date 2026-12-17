export function inr(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0)
}

export function formatDate(ts) {
  const date = new Date(Number(ts))
  if (!ts || Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

export function makeId(prefix) {
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `${prefix}${Date.now().toString(36).toUpperCase()}${rand}`
}

export function phoneDigits(phone) {
  return String(phone || '').replace(/\D/g, '')
}

export function telHref(phone) {
  const digits = phoneDigits(phone)
  if (!digits) return ''
  const withCountry = digits.length === 10 ? `91${digits}` : digits
  return `tel:+${withCountry}`
}

export function waHref(phone) {
  const digits = phoneDigits(phone)
  if (!digits) return ''
  const withCountry = digits.length === 10 ? `91${digits}` : digits
  return `https://wa.me/${withCountry}`
}

export function friendlyError(error) {
  const code = String(error?.code || '')
  if (code.includes('permission-denied')) {
    return 'Firestore refused this change. Publish the security rules, then sign in with the admin email.'
  }
  if (code.includes('unavailable') || code.includes('network')) {
    return 'The database is briefly unreachable. Try again in a moment.'
  }
  const auth = {
    'auth/invalid-credential': 'That email and password do not match.',
    'auth/email-already-in-use': 'An account with this email already exists.',
    'auth/weak-password': 'Use at least 6 characters.',
    'auth/invalid-email': 'Enter a valid email address.',
    'auth/too-many-requests': 'Too many attempts. Wait a moment and try again.',
    'auth/user-not-found': 'That email and password do not match.',
    'auth/wrong-password': 'That email and password do not match.',
  }
  if (auth[code]) return auth[code]
  return error?.message || 'Something went wrong. Please try again.'
}
