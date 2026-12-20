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

// all: true → ikut jadwal yang tutup/penuh (lengkap dengan alasan), sama seperti halaman Daftar Slot di website
export function listWebsiteSchedules(phone, { all = false } = {}) {
  const params = new URLSearchParams()
  if (phone) params.set('phone', phone)
  if (all) params.set('all', '1')
  const query = params.toString()
  return request(`/api/bot/whatsapp/slots${query ? `?${query}` : ''}`)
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
