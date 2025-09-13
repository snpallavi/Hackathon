import { useRef, useState } from 'react'
import { useSessionStore } from '../../store/useSessionStore.js'
import { useTranscriptStore } from '../../store/useTranscriptStore.js'
import { addTranscript } from '../../services/apiClient.js'
import { detectSentiment } from '../../services/nluEvents.js'
import useSuggestionsStore from '../../store/useSuggestionsStore.js'

export default function ComposerBar() {
  const recogRef = useRef(null)
  const [listening, setListening] = useState(false)
  const recogStartAtRef = useRef(0)
  const firstTokenAtRef = useRef(0)
  const [asrLatencyMs, setAsrLatencyMs] = useState(0)
  const { language } = useSessionStore()
  const { sessionId } = useSessionStore()
  const { setSegments, segments } = useTranscriptStore()
  const { updateFromText } = useSuggestionsStore()

  function getLang() {
    if (language === 'auto') {
      const nav = (navigator.language || '').toLowerCase()
      if (nav.startsWith('hi')) return 'hi-IN'
      return 'en-IN'
    }
    return language
  }

  function ensureRecognizer() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) return null
    if (!recogRef.current) {
      const r = new SR()
      r.continuous = true
      r.interimResults = true
      r.lang = getLang()
      r.onresult = async (e) => {
        // capture first token time to compute recognition latency
        if (!firstTokenAtRef.current && e.results && e.results.length) firstTokenAtRef.current = Date.now()
        let finalText = ''
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const res = e.results[i]
          const text = res[0].transcript
          if (res.isFinal) finalText += text
        }
        if (finalText) {
          const now = Date.now()
          const startMark = firstTokenAtRef.current || recogStartAtRef.current || now
          setAsrLatencyMs(now - startMark)
          firstTokenAtRef.current = 0
          const seg = { id: `local-${Date.now()}`, speaker: 'customer', text: finalText, sentiment: detectSentiment(finalText), startMs: Date.now() }
          setSegments([...segments, seg])
          updateFromText(finalText)
          if (sessionId) {
            try { await addTranscript(sessionId, { segments: [seg] }) } catch {}
          }
        }
      }
      r.onend = () => setListening(false)
      recogRef.current = r
    }
    recogRef.current.lang = getLang()
    return recogRef.current
  }

  function toggle() {
    const r = ensureRecognizer()
    if (!r) return
    if (!listening) { recogStartAtRef.current = Date.now(); firstTokenAtRef.current = 0; r.start(); setListening(true) } else { r.stop(); setListening(false) }
  }

  async function handleAddNote() {
    const text = window.prompt('Add a note')
    if (!text) return
    const seg = { id: `note-${Date.now()}`, speaker: 'doctor', text, sentiment: 'neutral', startMs: Date.now(), note: true }
    setSegments([...segments, seg])
    if (sessionId) {
      try { await addTranscript(sessionId, { segments: [seg] }) } catch {}
    }
  }

  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <button className="btn" onClick={toggle}>{listening ? 'Stop Mic' : 'Start Mic'}</button>
      <button className="btn ghost" onClick={handleAddNote}>Add Note</button>
      <div style={{ marginLeft: 'auto', display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'flex-end', textAlign: 'right' }} className="muted">
        <span>ASR latency: {asrLatencyMs}ms</span>
      </div>
    </div>
  )
}

