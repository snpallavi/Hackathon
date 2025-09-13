import { useSuggestionsStore } from '../../store/useSuggestionsStore.js'

export default function QueuedBar() {
  const { queued, clearQueue } = useSuggestionsStore()
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span className="muted">Queued:</span>
      <span className="badge">{queued.length}</span>
      <div style={{ marginLeft: 'auto' }}>
        <button className="btn ghost" onClick={clearQueue}>Clear</button>
      </div>
    </div>
  )
}

