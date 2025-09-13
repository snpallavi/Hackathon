export function buildWsUrl(baseHttpUrl, path) {
  try {
    const u = new URL(baseHttpUrl)
    u.protocol = u.protocol === 'https:' ? 'wss:' : 'ws:'
    u.pathname = path
    return u.toString()
  } catch {
    return path
  }
}

