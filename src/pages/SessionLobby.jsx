import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useSessionStore } from '../store/useSessionStore.js'
import { useTranscriptStore } from '../store/useTranscriptStore.js'
import { useTranslation } from 'react-i18next'

export default function SessionLobby() {
  const navigate = useNavigate()
  const [micStatus, setMicStatus] = useState('idle') // idle | ok | blocked | error
  const [errorMsg, setErrorMsg] = useState('')
  const [doctorNameInput, setDoctorNameInput] = useState('')
  const [patientNameInput, setPatientNameInput] = useState('')
  const [patientDobInput, setPatientDobInput] = useState('')
  const { startSession, isStarting, setPatient, setDoctor } = useSessionStore()
  const { reset, startPolling, startSSE } = useTranscriptStore()
  const { t } = useTranslation()

  async function handleStart() {
    setErrorMsg('')
    try {
      reset()
      const name = (patientNameInput || '').trim()
      const dob = (patientDobInput || '').trim()
      const doctorName = (doctorNameInput || '').trim()
      if (!name) {
        setErrorMsg('Please enter the details')
        return
      }
      setPatient(name, dob)
      setDoctor(doctorName)
      // Backend expects doctorId/patientId; derive from names for lookup
      const patientId = name
      const doctorId = doctorName
      const id = await startSession({ patientId, doctorId, dob })
      if (id) {
        // prefer SSE, fallback to polling
        startSSE()
        startPolling()
        navigate('/consult')
      }
    } catch (e) {
      setErrorMsg('Failed to start session. Is the backend running?')
      // eslint-disable-next-line no-console
      console.error(e)
    }
  }

  async function handleMicTest() {
    setMicStatus('idle')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      setMicStatus('ok')
      // stop tracks after quick test
      setTimeout(() => stream.getTracks().forEach(t => t.stop()), 500)
    } catch (err) {
      const name = (err && err.name) || ''
      setMicStatus(name === 'NotAllowedError' ? 'blocked' : 'error')
    }
  }
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
      <div className="panel" style={{ width: '100%', maxWidth: 900, marginTop: 12 }}>
        <h2 style={{ marginTop: 0 }}>{t('sessionLobby.title')}</h2>
        <p className="muted">{t('sessionLobby.subtitle')}</p>
        <div className="spacer" />
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <button className="btn" onClick={handleMicTest}>{t('buttons.micTest')}</button>
          {micStatus === 'ok' && <span className="badge" style={{ color: '#6ee7b7', borderColor: '#6ee7b7' }}>{t('sessionLobby.micOk')}</span>}
          {micStatus === 'blocked' && <span className="badge" style={{ color: '#ff6b6b', borderColor: '#ff6b6b' }}>{t('sessionLobby.micBlocked')}</span>}
          {micStatus === 'error' && <span className="badge" style={{ color: '#ff6b6b', borderColor: '#ff6b6b' }}>{t('sessionLobby.micError')}</span>}
        </div>
        <div className="spacer" />
        <div className="panel" style={{ padding: 12 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 12, color: '#777' }}>Doctor Name</label>
              <input value={doctorNameInput} onChange={e => setDoctorNameInput(e.target.value)} placeholder="Dr. John Doe" className="input" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 12, color: '#777' }}>Patient Name</label>
              <input value={patientNameInput} onChange={e => setPatientNameInput(e.target.value)} placeholder="Jane Smith" className="input" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 12, color: '#777' }}>Patient DOB</label>
              <input type="date" value={patientDobInput} onChange={e => setPatientDobInput(e.target.value)} className="input" />
            </div>
          </div>
        </div>
        <div className="spacer" />
        <button className="btn primary" onClick={handleStart} disabled={isStarting}>{isStarting ? 'Starting…' : t('sessionLobby.start')}</button>
        {!!errorMsg && (
          <>
            <div className="spacer" />
            <div className="muted" style={{ color: '#ff6b6b' }}>{errorMsg}</div>
          </>
        )}
      </div>
    </div>
  )
}

