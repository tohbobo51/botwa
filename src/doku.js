import axios from 'axios';
import crypto from 'crypto';

const TOKEN_PATH = '/authorization/v1/access-token/b2b';
const QRIS_GENERATE_PATH = '/snap-adapter/b2b/v1.0/qr/qr-mpm-generate';
const QRIS_QUERY_PATH = '/snap-adapter/b2b/v1.0/qr/qr-mpm-query';
let cachedToken = null;
let externalIdCounter = 0;

function getConfig() {
  const env = String(process.env.DOKU_ENV || 'production').trim().toLowerCase();
  const clientId = String(process.env.DOKU_CLIENT_ID || '').trim();
  const privateKey = String(process.env.DOKU_PRIVATE_KEY || '').replace(/\\n/g, '\n').trim();
  const clientSecret = String(process.env.DOKU_CLIENT_SECRET || '').trim();
  const merchantId = String(process.env.DOKU_MERCHANT_ID || '').trim();
  const terminalId = String(process.env.DOKU_TERMINAL_ID || '').trim();
  const postalCode = String(process.env.DOKU_POSTAL_CODE || '').trim();
  const missing = [];
  if (!clientId) missing.push('DOKU_CLIENT_ID');
  if (!privateKey) missing.push('DOKU_PRIVATE_KEY');
  if (!clientSecret) missing.push('DOKU_CLIENT_SECRET');
  if (!merchantId) missing.push('DOKU_MERCHANT_ID');
  if (!terminalId) missing.push('DOKU_TERMINAL_ID');
  if (!/^\d{5}$/.test(postalCode)) missing.push('DOKU_POSTAL_CODE (5 digit)');
  if (!['sandbox', 'production'].includes(env)) missing.push('DOKU_ENV (sandbox or production)');
  if (missing.length) throw new Error('[DOKU] Konfigurasi belum lengkap: ' + missing.join(', '));
  return {
    env,
    clientId,
    privateKey,
    clientSecret,
    merchantId,
    terminalId,
    postalCode,
    baseUrl: env === 'sandbox' ? 'https://api-sandbox.doku.com' : 'https://api.doku.com'
  };
}

export function isDokuConfigured() {
  try {
    getConfig();
    return true;
  } catch {
    return false;
  }
}

function timestamp() {
  return new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
}

function nextExternalId() {
  externalIdCounter = (externalIdCounter + 1) % 1000;
  return String(Date.now()) + String(externalIdCounter).padStart(3, '0');
}

async function getAccessToken(config) {
  if (cachedToken && cachedToken.expiresAt > Date.now()) return cachedToken.value;
  const requestTimestamp = timestamp();
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(config.clientId + '|' + requestTimestamp);
  signer.end();
  const signature = signer.sign(config.privateKey, 'base64');
  const response = await axios.post(config.baseUrl + TOKEN_PATH, {
    grantType: 'client_credentials'
  }, {
    headers: {
      'X-CLIENT-KEY': config.clientId,
      'X-TIMESTAMP': requestTimestamp,
      'X-SIGNATURE': signature,
      'Content-Type': 'application/json'
    },
    timeout: 20000
  });
  const data = response.data;
  if (!data?.accessToken) {
    throw new Error('[DOKU] Gagal memperoleh access token: ' + (data?.responseMessage || 'accessToken tidak ada'));
  }
  const expiresIn = Number(data.expiresIn) || 900;
  cachedToken = { value: data.accessToken, expiresAt: Date.now() + Math.max(30, expiresIn - 60) * 1000 };
  return cachedToken.value;
}

async function dokuPost(path, body) {
  const config = getConfig();
  const accessToken = await getAccessToken(config);
  const requestTimestamp = timestamp();
  const serializedBody = JSON.stringify(body);
  const bodyHash = crypto.createHash('sha256').update(serializedBody).digest('hex').toLowerCase();
  const stringToSign = 'POST:' + path + ':' + accessToken + ':' + bodyHash + ':' + requestTimestamp;
  const signature = crypto.createHmac('sha512', config.clientSecret).update(stringToSign).digest('base64');
  const response = await axios.post(config.baseUrl + path, serializedBody, {
    headers: {
      'Content-Type': 'application/json',
      'X-PARTNER-ID': config.clientId,
      'X-EXTERNAL-ID': nextExternalId(),
      'X-TIMESTAMP': requestTimestamp,
      'X-SIGNATURE': signature,
      'Authorization': 'Bearer ' + accessToken,
      'CHANNEL-ID': 'H2H'
    },
    timeout: 20000
  });
  return response.data;
}

export async function createQrisOrder({ orderId, amount }) {
  const config = getConfig();
  const numericAmount = Number(amount);
  if (!orderId || !Number.isFinite(numericAmount) || numericAmount <= 0 || !Number.isInteger(numericAmount)) {
    throw new Error('[DOKU] Order ID atau nominal QRIS tidak valid');
  }
  const validityPeriod = new Date(Date.now() + 15 * 60 * 1000).toISOString().replace(/\.\d{3}Z$/, 'Z');
  const body = {
    partnerReferenceNo: String(orderId),
    amount: { value: numericAmount.toFixed(2), currency: 'IDR' },
    merchantId: config.merchantId,
    terminalId: config.terminalId,
    validityPeriod,
    additionalInfo: { postalCode: config.postalCode, feeType: '1' }
  };
  const data = await dokuPost(QRIS_GENERATE_PATH, body);
  if (!data?.qrContent) {
    throw new Error('[DOKU] QRIS tidak berhasil dibuat: ' + (data?.responseMessage || 'qrContent tidak ditemukan'));
  }
  return data;
}

export async function checkQrisOrderStatus({ orderId, referenceNo }) {
  const config = getConfig();
  if (!orderId || !referenceNo) throw new Error('[DOKU] Order ID atau reference number tidak tersedia');
  return dokuPost(QRIS_QUERY_PATH, {
    originalReferenceNo: String(referenceNo),
    originalPartnerReferenceNo: String(orderId),
    serviceCode: '47',
    merchantId: config.merchantId
  });
}
