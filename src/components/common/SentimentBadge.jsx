export default function SentimentBadge({ value = 'neutral' }) {
  const color = value === 'positive' ? '#6ee7b7' : value === 'distressed' || value === 'negative' ? '#ff6b6b' : '#9fb0c3'
  return (
    <span className="badge" style={{ border: `1px solid ${color}`, color }}>{value}</span>
  )
}

