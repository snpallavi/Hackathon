import { useSessionStore } from '../../store/useSessionStore.js'
import { useTranslation } from 'react-i18next'

const OPTIONS = [
  { value: 'auto', label: 'Auto' },
  { value: 'en-IN', label: 'English (India)' },
  { value: 'hi-IN', label: 'Hindi (India)' },
]

export default function LanguageChip() {
  const { language, setLanguage } = useSessionStore()
  const { i18n } = useTranslation()
  function toUiLang(val) {
    if (val === 'hi-IN') return 'hi'
    return 'en'
  }
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: 8, border: '1px solid rgba(255,255,255,0.2)', padding: '4px 8px', borderRadius: 10 }}>
      <span className="muted">Lang:</span>
      <select
        value={language}
        onChange={(e) => { const val = e.target.value; setLanguage(val); i18n.changeLanguage(toUiLang(val)) }}
        style={{ background: 'transparent', color: 'inherit', border: 'none', outline: 'none' }}
      >
        {OPTIONS.map(opt => (
          <option key={opt.value} value={opt.value} style={{ color: '#000' }}>{opt.label}</option>
        ))}
      </select>
    </label>
  )
}

