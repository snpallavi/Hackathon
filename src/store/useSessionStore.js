import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { startSession as apiStart, endSession as apiEnd } from '../services/apiClient.js'

export const useSessionStore = create(persist((set, get) => ({
  sessionId: null,
  isStarting: false,
  isEnding: false,
  language: 'auto', // 'auto' | 'en-IN' | 'hi-IN'
  patientName: '',
  patientDob: '',
  doctorName: '',
  patientId: '',
  doctorId: '',

  setLanguage(lang) { set({ language: lang }) },
  setPatient(name, dob) { set({ patientName: name || '', patientDob: dob || '' }) },
  setDoctor(name) { set({ doctorName: name || '' }) },
  setPatientId(id) { set({ patientId: id || '' }) },
  setDoctorId(id) { set({ doctorId: id || '' }) },

  async startSession(payload = {}) {
    if (get().isStarting) return get().sessionId
    set({ isStarting: true })
    try {
      const res = await apiStart(payload)
      const newId = res.sessionId || res.id || res.session_id
      const name = res.customer && (res.customer.name || res.customer.fullName)
      const dob = payload.dob || (res.customer && (res.customer.dob || res.customer.dateOfBirth))
      const doctor = res.doctor?.name || get().doctorName
      const patientId = payload.patientId || res.patient?.id || res.customer?.id || ''
      const doctorId = payload.doctorId || res.doctor?.id || ''
      set({
        sessionId: newId,
        patientName: name || get().patientName,
        patientDob: dob || get().patientDob,
        doctorName: doctor || '',
        patientId,
        doctorId,
      })
      return newId
    } finally {
      set({ isStarting: false })
    }
  },

  async endSession() {
    const id = get().sessionId
    if (get().isEnding) return
    set({ isEnding: true })
    try {
      if (id) {
        await apiEnd(id)
      }
      set({ sessionId: null, patientName: '', patientDob: '', doctorName: '', patientId: '', doctorId: '' })
    } finally {
      set({ isEnding: false })
    }
  },
}), {
  name: 'acko-mer-session',
  storage: createJSONStorage(() => localStorage),
  partialize: (state) => ({
    sessionId: state.sessionId,
    language: state.language,
    patientName: state.patientName,
    patientDob: state.patientDob,
    doctorName: state.doctorName,
    patientId: state.patientId,
    doctorId: state.doctorId,
  }),
}))

export default useSessionStore

