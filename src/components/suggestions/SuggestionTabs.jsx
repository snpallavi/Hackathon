import useSuggestionsStore from '../../store/useSuggestionsStore.js'

export default function SuggestionTabs() {
  const activeTab = useSuggestionsStore(s => s.activeTab)
  const setActiveTab = useSuggestionsStore(s => s.setActiveTab)
  const tabs = [
    { key: 'all', label: 'All' },
    { key: 'open', label: 'Open' },
    { key: 'binary', label: 'Yes/No' },
    { key: 'scale', label: 'Scale' },
  ]
  return (
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {tabs.map(tab => (
        <button
          key={tab.key}
          type="button"
          onClick={() => setActiveTab(tab.key)}
          className={`badge ${activeTab === tab.key ? 'primary' : ''}`}
          style={{ cursor: 'pointer' }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

