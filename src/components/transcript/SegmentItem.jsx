import { useSessionStore } from '../../store/useSessionStore.js'

export default function SegmentItem({ segment }) {
  const { patientName, doctorName } = useSessionStore()
  const color = segment.speaker === 'doctor' ? '#5aa9ff' : segment.speaker === 'customer' ? '#6ee7b7' : '#d1b3ff'
  const speakerLabel = segment.speaker === 'doctor'
    ? (doctorName || 'Doctor')
    : segment.speaker === 'customer'
      ? (patientName || 'Patient')
      : (segment.speaker || 'Other')
  return (
    <div style={{ borderLeft: `3px solid ${color}`, paddingLeft: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <strong style={{ color }}>{speakerLabel}{segment.note ? ' (note)' : ''}</strong>
        <span className="badge">{segment.sentiment || 'neutral'}</span>
      </div>
      <div>{segment.text}</div>
    </div>
  )
}

