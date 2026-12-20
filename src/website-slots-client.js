const baseUrl = () => (process.env.WEBSITE_URL || 'https://warungft.my.id').replace(/\/$/, '')

async function request(path, body) {
  const token = process.env.BOTWA_WEBHOOK_TOKEN || ''
  if (!token) throw new Error('BOTWA_WEBHOOK_TOKEN belum diatur di server bot.')
  const response = await fetch(`${baseUrl()}${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { authorization: `Bearer ${token}`, ...(body ? { 'content-type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(12000),
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(result.error || `Website menolak permintaan (${response.status}).`)
  return result
}

export function listWebsiteSchedules(phone) {
  const suffix = phone ? `?phone=${encodeURIComponent(phone)}` : ''
  return request(`/api/bot/whatsapp/slots${suffix}`)
}

export async function getWebsiteSchedule(scheduleId) {
  const result = await request(`/api/bot/whatsapp/slots?scheduleId=${encodeURIComponent(scheduleId)}`)
  return result.schedule
}

export function registerWebsiteSlot({ phone, userName, scheduleId, teamName, representative }) {
  return request('/api/bot/whatsapp/slots', { action: 'register', phone, userName, scheduleId, teamName, representative })
}

export function submitWebsiteProof({ phone, code, dataUrl }) {
  return request('/api/bot/whatsapp/slots', { action: 'proof', phone, code, dataUrl })
}
