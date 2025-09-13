import { useEffect } from 'react'

export default function useKeyboardShortcuts(map = {}) {
  useEffect(() => {
    function onKey(e) {
      const key = e.key.toLowerCase()
      const handler = map[key]
      if (handler) {
        e.preventDefault()
        handler(e)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [JSON.stringify(Object.keys(map))])
}

