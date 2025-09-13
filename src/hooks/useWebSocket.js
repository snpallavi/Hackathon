import { useEffect, useRef } from 'react'

export default function useWebSocket(url, { onMessage, onOpen, onClose } = {}) {
  const wsRef = useRef(null)
  useEffect(() => {
    if (!url) return
    const ws = new WebSocket(url)
    wsRef.current = ws
    ws.onopen = () => onOpen && onOpen()
    ws.onclose = () => onClose && onClose()
    ws.onmessage = (evt) => {
      let data = evt.data
      try { data = JSON.parse(evt.data) } catch {}
      onMessage && onMessage(data)
    }
    return () => ws.close()
  }, [url])
  return wsRef
}

