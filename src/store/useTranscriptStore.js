import { create } from 'zustand'
import { getTranscripts, generateSummary } from '../services/apiClient.js'
import { connectSSE, closeSSE } from '../services/sse.js'
import { useSessionStore } from './useSessionStore.js'

export const useTranscriptStore = create((set, get) => ({
  segments: [],
  lastCount: 0,
  isPolling: false,
  pollIntervalMs: 1500,
  _timer: null,
  _sse: null,
  isSummarizing: false,
  lastSummaryAt: 0,
  summaryDebounceMs: 10000,

  setSegments(segments) { set({ segments }) },

  async maybeGenerateSummary() {
    const sessionId = useSessionStore.getState().sessionId
    if (!sessionId) return
    const now = Date.now()
    const { isSummarizing, lastSummaryAt, summaryDebounceMs, segments } = get()
    if (isSummarizing) return
    if (!segments || segments.length === 0) return
    if (now - lastSummaryAt < summaryDebounceMs) return
    set({ isSummarizing: true })
    try {
      const uiLang = (navigator.language || '').toLowerCase().startsWith('hi') || (useSessionStore.getState().language || '').startsWith('hi') ? 'hi' : 'en'
      await generateSummary(sessionId, { language: uiLang })
    } catch {
      // ignore auto summary errors
    } finally {
      set({ isSummarizing: false, lastSummaryAt: Date.now() })
    }
  },

  startPolling() {
    if (get().isPolling) return
    set({ isPolling: true })
    const tick = async () => {
      const sessionId = useSessionStore.getState().sessionId
      if (!sessionId) return
      try {
        const res = await getTranscripts(sessionId)
        const incoming = res.segments || res.transcripts || []
        if (incoming.length !== get().lastCount) {
          set({ segments: incoming, lastCount: incoming.length })
          await get().maybeGenerateSummary()
        }
      } catch (e) {
        // swallow for now
      }
    }
    const run = async () => { await tick(); get()._timer = setTimeout(run, get().pollIntervalMs) }
    run()
  },

  startSSE() {
    const sessionId = useSessionStore.getState().sessionId
    if (!sessionId || get()._sse) return
    const path = `/sessions/${encodeURIComponent(sessionId)}/transcripts/stream`
    const es = connectSSE(path, {
      onMessage: (payload) => {
        const incoming = payload.segments || payload.transcripts || []
        if (!incoming.length) return
        set({ segments: incoming, lastCount: incoming.length })
        get().maybeGenerateSummary()
      },
      onError: () => {
        // fallback to polling on error
        get().stopSSE(); get().startPolling()
      },
    })
    set({ _sse: es })
  },

  stopSSE() {
    const es = get()._sse
    if (es) closeSSE(es)
    set({ _sse: null })
  },

  stopPolling() {
    const t = get()._timer
    if (t) clearTimeout(t)
    set({ isPolling: false, _timer: null })
  },

  reset() { set({ segments: [], lastCount: 0 }); get().stopPolling(); get().stopSSE() },
}))

export default useTranscriptStore

