export function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw == null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

const bus = new EventTarget()

export function emitLocal(key) {
  bus.dispatchEvent(new Event(key))
}

export function onLocal(key, fn) {
  bus.addEventListener(key, fn)
  return () => bus.removeEventListener(key, fn)
}
