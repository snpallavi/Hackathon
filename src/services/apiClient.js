const BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL) || 'http://localhost:3000'

function getAuthHeader() {
  try {
    const token = localStorage.getItem('authToken')
    if (token) return { Authorization: `Bearer ${token}` }
  } catch {}
  return {}
}

async function request(path, { method = 'GET', body, headers } = {}) {
  const isAbsolute = /^https?:\/\//i.test(path)
  const base = BASE_URL || ''
  const url = isAbsolute ? path : `${base}${path}`
  const init = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader(),
      ...(headers || {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  }
  const res = await fetch(url, init)
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`API ${method} ${path} failed: ${res.status} ${text}`)
  }
  const contentType = res.headers.get('content-type') || ''
  if (contentType.includes('application/json')) return res.json()
  return res.text()
}

// Session APIs
export async function startSession(payload = {}) {
  // POST /sessions/start -> { sessionId }
  return request('/sessions/start', { method: 'POST', body: payload })
}

export async function endSession(sessionId) {
  if (!sessionId) throw new Error('endSession: sessionId required')
  // POST /sessions/{id}/end -> { ok: true }
  return request(`/sessions/${encodeURIComponent(sessionId)}/end`, { method: 'POST' })
}

// Transcript APIs
export async function addTranscript(sessionId, payload) {
  if (!sessionId) throw new Error('addTranscript: sessionId required')
  // POST /sessions/{id}/transcripts
  return request(`/sessions/${encodeURIComponent(sessionId)}/transcripts`, { method: 'POST', body: payload })
}

export async function getTranscripts(sessionId) {
  if (!sessionId) throw new Error('getTranscripts: sessionId required')
  // GET /sessions/{id}/transcripts -> { transcripts: [...] } or { segments: [...] }
  return request(`/sessions/${encodeURIComponent(sessionId)}/transcripts`)
}

// Question APIs
export async function postQuestion(sessionId, payload) {
  if (!sessionId) throw new Error('postQuestion: sessionId required')
  // POST /sessions/{id}/questions -> { id, ... }
  return request(`/sessions/${encodeURIComponent(sessionId)}/questions`, { method: 'POST', body: payload })
}

export async function updateQuestionStatus(questionId, statusPayload) {
  if (!questionId) throw new Error('updateQuestionStatus: questionId required')
  // PUT /questions/{id}/status -> { ok: true }
  return request(`/questions/${encodeURIComponent(questionId)}/status`, { method: 'PUT', body: statusPayload })
}

// Summary APIs
export async function generateSummary(sessionId, payload = {}) {
  if (!sessionId) throw new Error('generateSummary: sessionId required')
  // POST /sessions/{id}/summary -> { summaryId } or { summary }
  return request(`/sessions/${encodeURIComponent(sessionId)}/summary`, { method: 'POST', body: payload })
}

export async function getSummary(sessionId) {
  if (!sessionId) throw new Error('getSummary: sessionId required')
  // GET /sessions/{id}/summary -> { summary }
  return request(`/sessions/${encodeURIComponent(sessionId)}/summary`)
}

export const api = { startSession, endSession, addTranscript, getTranscripts, postQuestion, updateQuestionStatus, generateSummary, getSummary }

