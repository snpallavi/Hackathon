import { useSessionStore } from '../../store/useSessionStore.js'
import { useTranslation } from 'react-i18next'

export default function PatientSidebar() {
  const { patientName, patientDob } = useSessionStore()
  const display = [patientName || '—', patientDob || '—'].join(' • ')
  const { t } = useTranslation()
  return (
    <div>
      <h3 style={{ marginTop: 0 }}>{t('patient.title')}</h3>
      <div className="muted">{display}</div>
      <div className="spacer" />
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        <span className="badge">{t('patient.memberSelf')}</span>
        <span className="badge">{t('patient.memberSpouse')}</span>
      </div>
    </div>
  )
}

