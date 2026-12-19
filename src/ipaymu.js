import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

export function getIpaymuConfig() {
  const va = String(process.env.IPAYMU_VA || '').trim();
  const apiKey = String(process.env.IPAYMU_API_KEY || '').trim();
  const mode = String(process.env.IPAYMU_MODE || 'sandbox').trim().toLowerCase();
  if (!va || !apiKey) throw new Error('IPAYMU_VA dan IPAYMU_API_KEY belum diatur.');
  if (!['sandbox', 'production'].includes(mode)) throw new Error('IPAYMU_MODE harus sandbox atau production.');
  return { va, apiKey, mode };
}

export function isIpaymuConfigured() {
  try { getIpaymuConfig(); return true; } catch { return false; }
}

export function createIpaymuSignature(body, config) {
  const bodyHash = createHash('sha256').update(body).digest('hex').toLowerCase();
  const stringToSign = `POST:${config.va}:${bodyHash}:${config.apiKey}`;
  return createHmac('sha256', config.apiKey).update(stringToSign).digest('hex');
}

function timestampNow() {
  const now = new Date();
  return [now.getUTCFullYear(), String(now.getUTCMonth() + 1).padStart(2, '0'), String(now.getUTCDate()).padStart(2, '0'), String(now.getUTCHours()).padStart(2, '0'), String(now.getUTCMinutes()).padStart(2, '0'), String(now.getUTCSeconds()).padStart(2, '0')].join('');
}

export async function createIpaymuPayment({ amount, referenceId, teamName, email, phone, returnUrl, notifyUrl, cancelUrl }) {
  const config = getIpaymuConfig();
  const nominal = Number(amount);
  if (!Number.isSafeInteger(nominal) || nominal < 1000 || !referenceId) throw new Error('Nominal atau reference ID iPaymu tidak valid.');
  for (const value of [returnUrl, notifyUrl, cancelUrl]) {
    const url = new URL(value);
    if (url.protocol !== 'https:') throw new Error('URL callback iPaymu wajib HTTPS.');
  }
  const name = String(teamName || 'Peserta').slice(0, 100);
  const body = JSON.stringify({
    product: [`Pendaftaran turnamen ${name}`.slice(0, 100)],
    qty: [1],
    price: [nominal],
    description: [`Pendaftaran turnamen ${referenceId}`],
    returnUrl,
    notifyUrl,
    cancelUrl,
    referenceId: String(referenceId),
    buyerName: name,
    buyerEmail: email || 'peserta@example.com',
    ...(phone ? { buyerPhone: String(phone).replace(/\D/g, '').slice(0, 20) } : {}),
    expired: 15,
  });
  const endpoint = config.mode === 'production' ? 'https://my.ipaymu.com/api/v2/payment' : 'https://sandbox.ipaymu.com/api/v2/payment';
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', va: config.va, signature: createIpaymuSignature(body, config), timestamp: timestampNow() },
    body,
    signal: AbortSignal.timeout(20_000),
  });
  const result = await response.json().catch(() => null);
  const url = result?.Data?.Url;
  const sessionId = result?.Data?.SessionID;
  if (!response.ok || result?.Status !== 200 || !url || !sessionId) {
    throw new Error(`iPaymu gagal membuat checkout (HTTP ${response.status}${result?.Message ? `: ${result.Message}` : ''}).`);
  }
  const parsed = new URL(url);
  if (parsed.protocol !== 'https:' || !(parsed.hostname === 'ipaymu.com' || parsed.hostname.endsWith('.ipaymu.com'))) {
    throw new Error('iPaymu mengembalikan URL checkout yang tidak aman.');
  }
  return { url: parsed.toString(), sessionId };
}

function sortedJson(value) {
  if (Array.isArray(value)) return `[${value.map(sortedJson).join(',')}]`;
  if (value && typeof value === 'object') {
    return `{${Object.keys(value).sort((a, b) => a < b ? -1 : a > b ? 1 : 0).map(key => `${JSON.stringify(key)}:${sortedJson(value[key])}`).join(',')}}`;
  }
  return JSON.stringify(value);
}

export function parseIpaymuCallback(raw, contentType = '') {
  try {
    const text = Buffer.isBuffer(raw) ? raw.toString('utf8') : String(raw ?? '');
    let source;
    if (contentType.toLowerCase().includes('application/json')) {
      source = JSON.parse(text);
      if (!source || typeof source !== 'object' || Array.isArray(source)) return null;
    } else {
      const params = new URLSearchParams(text);
      if (!params.size) return null;
      source = {};
      for (const [key, value] of params) source[key] = value;
    }
    const normalized = {};
    for (const [key, input] of Object.entries(source)) {
      if (key === 'signature') continue;
      if (['trx_id', 'status_code', 'transaction_status_code', 'paid_off'].includes(key)) {
        const parsed = typeof input === 'number' ? input : typeof input === 'string' && /^-?\d+$/.test(input) ? Number(input) : NaN;
        normalized[key] = Number.isSafeInteger(parsed) ? parsed : input;
      } else if (key === 'is_escrow') {
        normalized[key] = input === true || input === 1 || input === '1' || input === 'true';
      } else if (key === 'additional_info') {
        normalized[key] = input === '[]' || input == null ? [] : input;
      } else {
        normalized[key] = input == null ? '' : String(input);
      }
    }
    if (!Object.prototype.hasOwnProperty.call(normalized, 'additional_info')) normalized.additional_info = [];
    return normalized;
  } catch {
    return null;
  }
}

export function verifyIpaymuCallback(payload, signature, va) {
  if (!payload || !signature || !va) return false;
  const expected = createHmac('sha256', va).update(sortedJson(payload)).digest();
  let received;
  try { received = Buffer.from(String(signature).trim(), 'hex'); } catch { return false; }
  return received.length === expected.length && timingSafeEqual(received, expected);
}
