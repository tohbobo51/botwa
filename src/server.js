import express from 'express';
import { createServer } from 'http';
import { createRequire } from 'module';
import { handleWebRegistration, verifyWebSlotToken } from './web-slots.js';
import { createOtpRouter } from './otp-relay.js';
import { isIpaymuConfigured, getIpaymuConfig, parseIpaymuCallback, verifyIpaymuCallback } from './ipaymu.js';

const require = createRequire(import.meta.url);
const packageInfo = require('../package.json');

const app = express();
const server = createServer(app);
const PORT = process.env.PORT || process.env.SERVER_PORT || 3000;

app.all('/', (req, res) => {
	if (process.send) {
		process.send('uptime');
		process.once('message', (uptime) => {
			res.json({
				bot_name: packageInfo.name,
				version: packageInfo.version,
				author: packageInfo.author,
				description: packageInfo.description,
				uptime: `${Math.floor(uptime)} seconds`
			});
		});
	} else res.json({ error: 'Process not running with IPC' });
});

app.all('/process', (req, res) => {
	const { send } = req.query;
	if (!send) return res.status(400).json({ error: 'Missing send query' });
	if (process.send) {
		process.send(send)
		res.json({ status: 'Send', data: send });
	} else res.json({ error: 'Process not running with IPC' });
});

app.all('/chat', (req, res) => {
	const { message, to } = req.query;
	if (!message || !to) return res.status(400).json({ error: 'Missing message or to query' });
	res.json({ status: 200, mess: 'does not start' })
});


// ── Midtrans QRIS webhook ─────────────────────────────────────────────
app.post('/midtrans/webhook', express.json({ limit: '16kb' }), async (req, res) => {
  try {
    if (typeof global.midtransWebhookHandler !== 'function') {
      return res.status(503).json({ error: 'Payment handler is not ready' });
    }
    await global.midtransWebhookHandler({ notification: req.body });
    return res.status(200).json({ status: 'OK' });
  } catch (err) {
    console.error('[Midtrans Webhook Error]', err?.message || err);
    const status = err?.status === 401 ? 401 : 500;
    return res.status(status).json({ error: status === 401 ? 'Invalid signature' : 'Unable to process notification' });
  }
});

// iPaymu signs its normalized callback payload; preserve the raw request body until parsing.
app.post('/ipaymu/webhook', express.raw({ type: '*/*', limit: '16kb' }), async (req, res) => {
  try {
    if (typeof global.ipaymuWebhookHandler !== 'function') {
      return res.status(503).json({ error: 'Payment handler is not ready' });
    }
    const config = getIpaymuConfig();
    const payload = parseIpaymuCallback(req.body, req.get('content-type') || '');
    const signature = req.get('x-signature') || '';
    if (!payload || !verifyIpaymuCallback(payload, signature, config.va)) {
      return res.status(401).json({ error: 'Invalid iPaymu signature or payload' });
    }
    await global.ipaymuWebhookHandler({ payload });
    return res.status(200).json({ status: 'OK' });
  } catch (err) {
    console.error('[iPaymu Webhook Error]', err?.message || err);
    const status = err?.status === 401 ? 401 : !isIpaymuConfigured() ? 503 : 500;
    return res.status(status).json({ error: status === 401 ? 'Invalid signature' : 'Unable to process notification' });
  }
});

app.get('/ipaymu/return', (_req, res) => {
  res.type('html').send('<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pembayaran iPaymu</title><body style="font:16px system-ui;max-width:560px;margin:15vh auto;padding:24px"><h1>Terima kasih</h1><p>iPaymu sedang mengirim konfirmasi pembayaran ke bot. Jika pembayaran berhasil, pendaftaran akan diproses otomatis. Anda dapat kembali ke WhatsApp.</p></body></html>');
});

// Jembatan privat: website memanggil endpoint ini hanya setelah pembayaran diterima.
app.post('/api/web/registration', express.json({ limit: '32kb' }), async (req, res) => {
  if (!verifyWebSlotToken(req)) return res.status(401).json({ error: 'Unauthorized' });
  if (!global.naze || !global.db) return res.status(503).json({ error: 'Bot WhatsApp belum siap' });
  try {
    console.info('[web-registration] masuk', {
      registrationId: req.body?.registrationId,
      scheduleId: req.body?.scheduleId,
      gameMode: req.body?.gameMode,
      paymentStatus: req.body?.paymentStatus,
      registrationStatus: req.body?.registrationStatus,
    });
    const result = await handleWebRegistration(global.naze, req.body);
    console.info('[web-registration] selesai', { registrationId: req.body?.registrationId, result });
    res.status(200).json(result);
  } catch (error) {
    const status = Number(error?.status) || 400;
    console.error('[web-registration] gagal', { registrationId: req.body?.registrationId, status, error: error?.stack || error });
    res.status(status).json({ error: error?.message || 'Gagal memproses pendaftaran' });
  }
});

// Relay OTP verifikasi WhatsApp untuk website (token + HMAC + pembatasan percobaan).
app.use('/api/web/otp', createOtpRouter());

export { app, server, PORT };
