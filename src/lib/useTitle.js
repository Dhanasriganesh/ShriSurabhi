import { useEffect } from 'react'

export function useTitle(title) {
  useEffect(() => {
    document.title = title || 'Shri Surabhi Flours'
  }, [title])
}
