export function connectSSE(path, { onMessage, onError, onOpen } = {}) {
  try {
    if (typeof window === 'undefined' || typeof window.EventSource === 'undefined') {
      onError && onError(new Error('EventSource not supported'))
      return null
    }
    const url = path.startsWith('http') ? path : `${location.origin}${path}`
    const es = new EventSource(url, { withCredentials: false })
    if (onOpen) es.onopen = onOpen
    es.onmessage = (evt) => {
      let data = evt.data
      try { data = JSON.parse(evt.data) } catch {}
      onMessage && onMessage(data)
    }
    es.onerror = (err) => { onError && onError(err) }
    return es
  } catch (e) {
    onError && onError(e)
    return null
  }
}

export function closeSSE(es) {
  if (es && typeof es.close === 'function') es.close()
}

