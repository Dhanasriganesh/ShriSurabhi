import { useEffect, useState } from 'react'

function useMatch(queryText) {
  const [matches, setMatches] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia(queryText).matches
  ))

  useEffect(() => {
    const query = window.matchMedia(queryText)
    const onChange = () => setMatches(query.matches)
    onChange()
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [queryText])

  return matches
}

export function useIsMobile() {
  return useMatch('(max-width: 767px)')
}

export function useCompact() {
  return useMatch('(max-width: 899px)')
}
