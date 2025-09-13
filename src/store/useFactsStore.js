import { create } from 'zustand'

// Centralized facts/risk state fed by backend NLU (via SSE)
export const useFactsStore = create((set, get) => ({
  facts: [],            // [{ id?, label, type, memberId? }]
  riskFlags: [],        // [string]
  completedModules: {}, // { intro: true, history: true, ... }

  setFacts(facts = []) { set({ facts }) },
  setRiskFlags(flags = []) { set({ riskFlags: flags }) },

  // Simple auto-completion rules. Extend/replace with backend-provided module statuses.
  recomputeModules() {
    const modules = {}
    const facts = get().facts || []
    const has = (name) => facts.some(f => f.label && f.label.toLowerCase().includes(name))
    if (facts.length) modules.intro = true
    if (has('diabetes') || has('hypertension') || has('thyroid') || has('asthma')) modules.history = true
    if (has('tobacco') || has('alcohol')) modules.lifestyle = true
    if (has('surgery') || has('procedure') || has('hospital')) modules.hosp = true
    if (facts.some(f => f.type === 'vision')) modules.vision = true
    set({ completedModules: modules })
  },

  applyPayload(payload = {}) {
    if (payload.facts) set({ facts: payload.facts })
    if (payload.riskFlags) set({ riskFlags: payload.riskFlags })
    get().recomputeModules()
  },
}))

export default useFactsStore

