import SuggestionCard from './SuggestionCard.jsx'
import useSuggestionsStore from '../../store/useSuggestionsStore.js'

export default function SuggestionList() {
  const items = useSuggestionsStore(s => s.items)
  const activeTab = useSuggestionsStore(s => s.activeTab)

  const filtered = (items || []).filter(item => {
    if (activeTab === 'all') return true
    if (activeTab === 'open') return item.type === 'open'
    if (activeTab === 'binary') return item.type === 'binary'
    if (activeTab === 'scale') return item.type === 'scale'
    return true
  })

  const list = filtered.length ? filtered : items

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {(list || []).map(item => (
        <SuggestionCard key={item.id} item={item} />
      ))}
      {(!list || list.length === 0) && (
        <div className="muted" style={{ padding: 8 }}>No suggestions yet.</div>
      )}
    </div>
  )
}

