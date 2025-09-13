// Simple client-side sentiment heuristic
export function detectSentiment(text = '') {
  const negative = /(pain|worried|confused|sad|not\s+sure|dizzy|problem|issue|no idea)/i
  const positive = /(okay|fine|good|great|sure|yes)/i
  if (negative.test(text)) return 'distressed'
  if (positive.test(text)) return 'positive'
  return 'neutral'
}

// Simple rule-based suggestions from transcript text
export function suggestQuestionsFromText(text = '') {
  const items = []
  if (/diabet(es|ic)/i.test(text)) {
    items.push({ text: 'How long have you had diabetes?', type: 'open', confidence: 0.9 })
    items.push({ text: 'Are you on any diabetes medication? (Yes/No)', type: 'binary', confidence: 0.85 })
  }
  if (/surgery|operation/i.test(text)) {
    items.push({ text: 'When did you have the surgery?', type: 'open', confidence: 0.86 })
    items.push({ text: 'Were there any complications?', type: 'binary', confidence: 0.8 })
  }
  if (/alcohol|drink/i.test(text)) {
    items.push({ text: 'How frequently do you consume alcohol? (daily/weekly/rarely)', type: 'open', confidence: 0.75 })
  }
  if (/tobacco|smok(e|ing)|chew/i.test(text)) {
    items.push({ text: 'Frequency of tobacco use? (daily/3-4x week/few times a year)', type: 'open', confidence: 0.74 })
  }
  return items
}

// Extract basic facts from text (demo rules)
export function extractFactsFromText(text = '') {
  const facts = []
  if (/diabet(es|ic)/i.test(text)) facts.push({ label: 'Diabetes', type: 'condition' })
  if (/blood pressure|hypertension|high\s+bp|bp\s+high/i.test(text)) facts.push({ label: 'Hypertension', type: 'condition' })
  const surgeryMatch = text.match(/surgery|operation\s*(in|on)?\s*(\w+)?/i)
  if (surgeryMatch) facts.push({ label: 'Recent Surgery', type: 'procedure' })
  const alcohol = /alcohol|drink/i.test(text)
  if (alcohol) facts.push({ label: 'Alcohol Use', type: 'lifestyle' })
  const tobacco = /tobacco|smok(e|ing)|chew/i.test(text)
  if (tobacco) facts.push({ label: 'Tobacco Use', type: 'lifestyle' })
  return facts
}

// Risk flags derived from facts (demo)
export function deriveRiskFlags(facts = []) {
  const flags = []
  const has = (name) => facts.some(f => f.label === name)
  if (has('Diabetes') && has('Hypertension')) flags.push('Metabolic syndrome risk')
  if (has('Recent Surgery')) flags.push('Recent surgery - request discharge summary')
  if (has('Tobacco Use')) flags.push('Tobacco use - advise cessation and risk disclosure')
  return flags
}

export function alternateSuggestions(item) {
  if (!item) return []
  if (item.type === 'open') return [
    { text: 'When were you first diagnosed?', type: 'open', confidence: 0.7 },
    { text: 'Any current symptoms or issues?', type: 'open', confidence: 0.7 },
  ]
  if (item.type === 'binary') return [
    { text: 'Have you been hospitalized for this? (Yes/No)', type: 'binary', confidence: 0.7 },
  ]
  return []
}

