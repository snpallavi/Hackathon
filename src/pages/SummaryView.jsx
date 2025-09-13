import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import { useSessionStore } from '../store/useSessionStore.js'
import { generateSummary, getSummary, getTranscripts } from '../services/apiClient.js'
import { useTranslation } from 'react-i18next'

export default function SummaryView() {
  const navigate = useNavigate()
  const { sessionId } = useSessionStore()
  const [content, setContent] = useState(null)
  const [loading, setLoading] = useState(false)
  const { t } = useTranslation()
  const autoTriggered = useRef(false)

  // Auto-fetch summary on mount/session change (if it exists)
  useEffect(() => {
    let isActive = true
    async function init() {
      if (!sessionId) return
      let hasSummary = false
      try {
        const res = await getSummary(sessionId)
        if (!isActive) return
        const summary = res?.summary || res
        if (summary) {
          setContent(summary)
          hasSummary = true
        }
      } catch {}

      if (!isActive || hasSummary || autoTriggered.current) return
      try {
        const tx = await getTranscripts(sessionId)
        if (!isActive) return
        const list = tx.segments || tx.transcripts || []
        if (list.length > 0) {
          autoTriggered.current = true
          await handleGenerate()
        }
      } catch {}
    }
    init()
    return () => { isActive = false }
  }, [sessionId])

  async function handleGenerate() {
    if (!sessionId) { try { window.alert('Start a consultation session first, then generate the summary.') } catch {} return }
    setLoading(true)
    try {
      // Request backend to generate the summary in the selected UI language
      // Backend should honor the 'language' field ('en' | 'hi')
      const uiLang = (navigator.language || '').toLowerCase().startsWith('hi') || (useSessionStore.getState().language || '').startsWith('hi') ? 'hi' : 'en'
      await generateSummary(sessionId, { language: uiLang })
      const res = await getSummary(sessionId)
      setContent(res.summary || res)
    } finally {
      setLoading(false)
    }
  }
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
      <div className="panel" style={{ width: '100%', maxWidth: 900, marginTop: 12 }}>
        <h2 style={{ marginTop: 0 }}>{t('summary.title')}</h2>
        {!content && <p className="muted">{t('summary.subtitle')}</p>}
        {content && (
          <div className="panel" style={{ marginTop: 12 }}>
            <pre style={{ whiteSpace: 'pre-wrap' }}>{typeof content === 'string' ? content : JSON.stringify(content, null, 2)}</pre>
          </div>
        )}
        <div className="spacer" />
        <div style={{ display: 'flex', gap: 12 }}>
          <button className="btn" onClick={handleGenerate} disabled={loading}>{loading ? t('summary.generating') : t('summary.generate')}</button>
          <Link to="/" className="btn primary">{t('buttons.backToLobby')}</Link>
        </div>
      </div>
    </div>
  )
}

