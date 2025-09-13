import TranscriptPanel from '../components/transcript/TranscriptPanel.jsx'
import SuggestionsPanel from '../components/suggestions/SuggestionsPanel.jsx'
import { useSessionStore } from '../store/useSessionStore.js'

export default function ConsultationRoom() {
  const { patientName, patientDob } = useSessionStore()
  return (
    <div style={{ width: '100%' }}>
      <div className="panel" style={{ marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="muted">Patient: {patientName || '—'}{patientDob ? ` • ${patientDob}` : ''}</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, width: '100%' }}>
        <div className="panel">
          <TranscriptPanel />
        </div>
        <div className="panel">
          <SuggestionsPanel />
        </div>
      </div>
    </div>
  )
}

