import { useState } from 'react'
import { postQuestion, updateQuestionStatus } from '../../services/apiClient.js'
import { useSessionStore } from '../../store/useSessionStore.js'
import { useSuggestionsStore } from '../../store/useSuggestionsStore.js'

export default function SuggestionCard({ item }) {
  const { sessionId } = useSessionStore()
  const { ask } = useSuggestionsStore()
  const [busy, setBusy] = useState(false)

  async function handleAsk() {
    if (busy) return
    setBusy(true)
    try {
      if (sessionId) {
        const created = await postQuestion(sessionId, { text: item.text, type: item.type })
        const qid = created?.id || created?.questionId || item.id
        if (qid) await updateQuestionStatus(qid, { status: 'ACCEPTED' })
      }
      ask(item)
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error('postQuestion failed', e)
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="panel" style={{ padding: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <div>
          <div style={{ fontWeight: 600 }}>{item.text}</div>
          <div className="muted">Type: {item.type} • Confidence: {(item.confidence * 100).toFixed(0)}%</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="btn primary" onClick={handleAsk} aria-label={`Ask: ${item.text}`} disabled={busy} style={{ pointerEvents: busy ? 'none' : 'auto' }}>{busy ? 'Queued' : 'Ask'}</button>
          <button className="btn ghost" onClick={() => {
            const newText = window.prompt('Edit question', item.text)
            if (newText) {
              useSuggestionsStore.getState().edit(item, newText)
              const qid = item.id
              if (qid) updateQuestionStatus(qid, { status: 'EDITED', text: newText }).catch(() => {})
            }
          }}>Edit</button>
          <button className="btn ghost" onClick={() => useSuggestionsStore.getState().swap(item)}>Swap</button>
          <button className="btn ghost" onClick={() => {
            const qid = item.id
            if (qid) updateQuestionStatus(qid, { status: 'REJECTED' }).catch(() => {})
            // optimistically remove from UI
            const s = useSuggestionsStore.getState()
            s.setItems((s.items || []).filter(i => i !== item))
          }}>Dismiss</button>
        </div>
      </div>
    </div>
  )
}

