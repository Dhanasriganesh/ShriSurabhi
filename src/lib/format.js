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
    return 'Firestore refused this change. Publish the security rules, then sign in with the admin email. / ಫೈರ್‌ಸ್ಟೋರ್ ಈ ಬದಲಾವಣೆಯನ್ನು ನಿರಾಕರಿಸಿದೆ.'
  }
  if (code.includes('unavailable') || code.includes('network')) {
    return 'The database is briefly unreachable. Try again in a moment. / ಡೇಟಾಬೇಸ್ ಸ್ವಲ್ಪ ಹೊತ್ತು ತಲುಪುತ್ತಿಲ್ಲ. ಸ್ವಲ್ಪ ನಂತರ ಪ್ರಯತ್ನಿಸಿ.'
  }
  const auth = {
    'auth/invalid-credential': 'That email and password do not match. / ಇಮೇಲ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.',
    'auth/email-already-in-use': 'An account with this email already exists. / ಈ ಇಮೇಲ್‌ನಲ್ಲಿ ಈಗಾಗಲೇ ಖಾತೆ ಇದೆ.',
    'auth/weak-password': 'Use at least 6 characters. / ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳನ್ನು ಬಳಸಿ.',
    'auth/invalid-email': 'Enter a valid email address. / ಸರಿಯಾದ ಇಮೇಲ್ ಬರೆಯಿರಿ.',
    'auth/too-many-requests': 'Too many attempts. Wait a moment and try again. / ಹೆಚ್ಚು ಪ್ರಯತ್ನಗಳು. ಸ್ವಲ್ಪ ಕಾದು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    'auth/user-not-found': 'That email and password do not match. / ಇಮೇಲ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.',
    'auth/wrong-password': 'That email and password do not match. / ಇಮೇಲ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.',
    'auth/invalid-login-credentials': 'That email and password do not match. / ಇಮೇಲ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.',
    'auth/operation-not-allowed': 'Email sign-in is not enabled in Firebase yet. / ಫೈರ್‌ಬೇಸ್‌ನಲ್ಲಿ ಇಮೇಲ್ ಪ್ರವೇಶ ಇನ್ನೂ ಆನ್ ಆಗಿಲ್ಲ.',
  }
  if (auth[code]) return auth[code]
  return error?.message || 'Something went wrong. Please try again. / ಏನೋ ತಪ್ಪಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
}
