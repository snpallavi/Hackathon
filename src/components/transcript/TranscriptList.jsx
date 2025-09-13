import SegmentItem from './SegmentItem.jsx'
import { useTranscriptStore } from '../../store/useTranscriptStore.js'

export default function TranscriptList() {
  const segments = useTranscriptStore(s => s.segments)
  if (!segments.length) {
    return <div className="muted">Waiting for transcript…</div>
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {segments.map(s => (
        <SegmentItem key={s.id || `${s.startMs}-${s.endMs}`} segment={{
          speaker: s.speaker || 'customer',
          text: s.text || (s.tokens ? s.tokens.map(t => t.text).join('') : ''),
          sentiment: s.sentiment || 'neutral',
        }} />
      ))}
    </div>
  )
}

