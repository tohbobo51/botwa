import axios from 'axios';
import crypto from 'crypto';

function getConfig() {
  const serverKey = String(process.env.MIDTRANS_SERVER_KEY || '').trim();
  const mode = String(process.env.MIDTRANS_MODE || 'sandbox').trim().toLowerCase();
  if (!serverKey) throw new Error('MIDTRANS_SERVER_KEY belum diatur.');
  if (!['sandbox', 'production'].includes(mode)) throw new Error('MIDTRANS_MODE harus sandbox atau production.');
  const host = mode === 'production' ? 'https://api.midtrans.com' : 'https://api.sandbox.midtrans.com';
  return { serverKey, mode, host };
}

export function isMidtransConfigured() {
  try { getConfig(); return true; } catch { return false; }
}

function auth(serverKey) {
  return `Basic ${Buffer.from(`${serverKey}:`).toString('base64')}`;
}

export async function createQrisOrder({ orderId, amount, name, phone }) {
  const config = getConfig();
  const grossAmount = Number(amount);
  if (!orderId || !Number.isSafeInteger(grossAmount) || grossAmount < 1000) throw new Error('Order ID atau nominal QRIS tidak valid.');
  const response = await axios.post(`${config.host}/v2/charge`, {
    payment_type: 'qris',
    transaction_details: { order_id: String(orderId), gross_amount: grossAmount },
    item_details: [{ id: String(orderId).slice(0, 50), price: grossAmount, quantity: 1, name: `Pendaftaran turnamen slot ${String(orderId).split('-')[1] || ''}`.slice(0, 50) }],
    customer_details: { first_name: String(name || 'Peserta').slice(0, 50), phone: String(phone || '').replace(/\D/g, '').slice(0, 20) },
    qris: { acquirer: 'gopay' },
    custom_expiry: { expiry_duration: 15, unit: 'minute' },
  }, { headers: { Authorization: auth(config.serverKey), 'Content-Type': 'application/json', Accept: 'application/json' }, timeout: 20000 });
  const tx = response.data;
  if (tx?.order_id !== orderId || tx?.payment_type !== 'qris' || tx?.transaction_status !== 'pending') throw new Error(tx?.status_message || 'Midtrans tidak mengembalikan transaksi QRIS pending.');
  const qrAction = (tx.actions || []).find((item) => item.name === 'generate-qr-code');
  if (!qrAction?.url) throw new Error('Midtrans tidak menyediakan URL gambar QRIS. Pastikan QRIS GoPay aktif pada merchant.');
  const qrUrl = new URL(qrAction.url);
  const allowed = config.mode === 'production' ? ['api.midtrans.com'] : ['api.sandbox.midtrans.com'];
  if (qrUrl.protocol !== 'https:' || !allowed.includes(qrUrl.hostname)) throw new Error('Host gambar QRIS Midtrans tidak valid.');
  const qr = await axios.get(qrUrl.toString(), { headers: { Authorization: auth(config.serverKey), Accept: 'image/png' }, responseType: 'arraybuffer', timeout: 20000 });
  if (!String(qr.headers['content-type'] || '').includes('image')) throw new Error('Midtrans gagal mengembalikan gambar QRIS.');
  return { qrBuffer: Buffer.from(qr.data), transactionId: tx.transaction_id, grossAmount: Number.parseFloat(tx.gross_amount) };
}

export function verifyMidtransNotification(notification) {
  const { serverKey } = getConfig();
  if (!notification?.order_id || !notification?.status_code || !notification?.gross_amount || !notification?.signature_key) return false;
  const expected = crypto.createHash('sha512')
    .update(`${notification.order_id}${notification.status_code}${notification.gross_amount}${serverKey}`)
    .digest('hex');
  const a = Buffer.from(expected, 'hex');
  const b = Buffer.from(String(notification.signature_key), 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function amountMatches(grossAmount, expectedAmount) {
  const parsed = Number.parseFloat(String(grossAmount));
  return Number.isFinite(parsed) && Math.round(parsed * 100) === Math.round(Number(expectedAmount) * 100);
}
