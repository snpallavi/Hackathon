import SuggestionList from './SuggestionList.jsx'
import SuggestionTabs from './SuggestionTabs.jsx'
import QueuedBar from './QueuedBar.jsx'
import { useEffect, useState } from 'react'
import { useSessionStore } from '../../store/useSessionStore.js'
import useSuggestionsStore from '../../store/useSuggestionsStore.js'
import { connectSSE, closeSSE } from '../../services/sse.js'
import { useTranslation } from 'react-i18next'

export default function SuggestionsPanel() {
  const { sessionId } = useSessionStore()
  const setItems = useSuggestionsStore(s => s.setItems)
  const { t } = useTranslation()
  const [banner, setBanner] = useState(null)

  useEffect(() => {
    if (!sessionId) return
    const es = connectSSE(`/sessions/${encodeURIComponent(sessionId)}/questions/stream`, {
      onMessage: (payload) => {
        if (payload && payload.suggestions) setItems(payload.suggestions)
        if (payload && payload.status) setBanner(payload.status)
      },
    })
    return () => closeSSE(es)
  }, [sessionId, setItems])
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 160px)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h3 style={{ marginTop: 0 }}>{t('suggestions.title')}</h3>
        <SuggestionTabs />
      </div>
      {banner && (
        <div className={`panel ${banner.level || 'info'}`} style={{ marginBottom: 8, padding: 8 }}>
          {banner.message || ''}
        </div>
      )}
      <div style={{ flex: 1, overflow: 'auto' }}>
        <SuggestionList />
      </div>
      <div style={{ marginTop: 8 }}>
        <QueuedBar />
      </div>
    </div>
  )
}

