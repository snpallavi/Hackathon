import { NavLink, useNavigate } from 'react-router-dom'
import { useSessionStore } from '../../store/useSessionStore.js'
import { useTranscriptStore } from '../../store/useTranscriptStore.js'
import { useTranslation } from 'react-i18next'
import LanguageChip from '../common/LanguageChip.jsx'

export default function HeaderBar() {
  const navigate = useNavigate()
  const { sessionId, endSession, isEnding } = useSessionStore()
  const { stopPolling, reset } = useTranscriptStore()
  const { t } = useTranslation()

  async function handleEnd() {
    stopPolling()
    await endSession()
    reset()
    try { window.alert('Thanks for consulting!') } catch {}
    navigate('/')
  }
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: 16 }}>
      <nav className="nav" style={{ display: 'flex', gap: 16, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
        <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>{t('nav.lobby')}</NavLink>
        <NavLink to="/consult" className={({ isActive }) => isActive ? 'active' : ''}>{t('nav.consult')}</NavLink>
        <NavLink to="/summary" className={({ isActive }) => isActive ? 'active' : ''}>{t('nav.summary')}</NavLink>
        <LanguageChip />
      </nav>
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 8 }}>
        <button className="btn ghost" onClick={handleEnd} disabled={isEnding}>{isEnding ? 'Ending…' : t('buttons.endSession')}</button>
      </div>
    </div>
  )
}

