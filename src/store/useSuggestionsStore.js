import { create } from 'zustand'
import { suggestQuestionsFromText, alternateSuggestions } from '../services/nluEvents.js'

export const useSuggestionsStore = create((set, get) => ({
  items: [],
  queued: [],
  lastEdited: null,
  activeTab: 'all', // 'all' | 'open' | 'binary' | 'scale'

  setItems(items) { set({ items: items || [] }) },
  setActiveTab(tab) { set({ activeTab: tab || 'all' }) },

  updateFromText(text) {
    const generated = suggestQuestionsFromText(text)
    if (!generated.length) return
    const merged = [...generated, ...get().items].slice(0, 20)
    set({ items: merged })
  },

  ask(item) { set({ queued: [...get().queued, item] }) },
  edit(item, newText) {
    const updated = get().items.map(i => i === item ? { ...i, text: newText } : i)
    set({ items: updated, lastEdited: { from: item, to: newText } })
  },
  swap(item) {
    const alts = alternateSuggestions(item)
    if (!alts.length) return
    const updated = get().items.map(i => i === item ? { ...alts[0] } : i)
    set({ items: updated })
  },
  clearQueue() { set({ queued: [] }) },
}))

export default useSuggestionsStore

