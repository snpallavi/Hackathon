// Common formatters used across the app

export function formatDateISOToDisplay(iso) {
  if (!iso) return ''
  try {
    const d = new Date(iso)
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${y}-${m}-${day}`
  } catch {
    return iso
  }
}

export function formatSentiment(s) {
  if (!s) return 'neutral'
  return s
}


