import { useEffect } from 'react'
import useFactsStore from '../../store/useFactsStore.js'
import { useSessionStore } from '../../store/useSessionStore.js'
import { connectSSE, closeSSE } from '../../services/sse.js'

export default function FactsPanel() {
  const { facts, riskFlags, applyPayload } = useFactsStore()
  const { sessionId } = useSessionStore()

  useEffect(() => {
    if (!sessionId) return
    const es = connectSSE(`/sessions/${encodeURIComponent(sessionId)}/facts/stream`, {
      onMessage: (payload) => applyPayload(payload || {}),
    })
    return () => closeSSE(es)
  }, [sessionId, applyPayload])

  return (
    <div>
      <h4 style={{ margin: '8px 0' }}>Facts</h4>
      {(!facts || facts.length === 0) && (<div className="muted">No facts extracted yet.</div>)}
      {facts && facts.length > 0 && (
        <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {facts.map((f, idx) => (
            <li key={f.id || `${f.label}-${idx}`} className="badge">{f.label}</li>
          ))}
        </ul>
      )}
      {riskFlags && riskFlags.length > 0 && (
        <div style={{ marginTop: 8 }}>
          <div className="muted" style={{ marginBottom: 4 }}>Risk Flags</div>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {riskFlags.map((r, idx) => (
              <li key={`${r}-${idx}`} className="badge" style={{ borderColor: '#ff6b6b', color: '#ff6b6b' }}>{r}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

