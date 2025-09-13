import { useTranslation } from 'react-i18next'

const modulesKeys = [
  'intro', 'basic', 'lifestyle', 'history', 'recent', 'hosp', 'vision', 'additional', 'insurance', 'female', 'final', 'closing'
]

export default function ModuleChecklist() {
  const { t } = useTranslation()
  return (
    <div>
      <h4 style={{ margin: '8px 0' }}>{t('checklist.title')}</h4>
      <ul>
        {modulesKeys.map((key) => (
          <li key={key} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', borderBottom: '1px dashed rgba(255,255,255,0.06)' }}>
            <span className="badge">0%</span>
            <span>{t(`checklist.modules.${key}`)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

