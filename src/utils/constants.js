// Central app constants and helpers

export const LANGUAGE_OPTIONS = [
  { value: 'auto', label: 'Auto' },
  { value: 'en-IN', label: 'English (India)' },
  { value: 'hi-IN', label: 'Hindi (India)' },
]

export const SPEAKERS = {
  DOCTOR: 'doctor',
  CUSTOMER: 'customer',
  OTHER: 'other',
}

export const SENTIMENTS = ['positive', 'neutral', 'negative']

export const API_PATHS = {
  startSession: '/sessions/start',
  endSession: (id) => `/sessions/${encodeURIComponent(id)}/end`,
  transcripts: (id) => `/sessions/${encodeURIComponent(id)}/transcripts`,
  questions: (id) => `/sessions/${encodeURIComponent(id)}/questions`,
  summary: (id) => `/sessions/${encodeURIComponent(id)}/summary`,
}

export const SSE_PATHS = {
  questionsStream: (id) => `/sessions/${encodeURIComponent(id)}/questions/stream`,
  factsStream: (id) => `/sessions/${encodeURIComponent(id)}/facts/stream`,
}

export const UI = {
  DEFAULT_PAGE_SIZE: 20,
}


