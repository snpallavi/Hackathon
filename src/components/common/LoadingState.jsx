export default function LoadingState({ label = 'Loading…' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <span style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--brand)', display: 'inline-block', animation: 'pulse 1s infinite alternate' }} />
      <span className="muted">{label}</span>
      <style>{`@keyframes pulse { from { opacity: .4 } to { opacity: 1 } }`}</style>
    </div>
  )
}

