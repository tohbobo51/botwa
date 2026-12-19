import express from 'express';
import { createServer } from 'http';
import { createRequire } from 'module';
import { handleWebRegistration, verifyWebSlotToken } from './web-slots.js';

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

// Jembatan privat: website memanggil endpoint ini hanya setelah pembayaran diterima.
app.post('/api/web/registration', express.json({ limit: '32kb' }), async (req, res) => {
  if (!verifyWebSlotToken(req)) return res.status(401).json({ error: 'Unauthorized' });
  if (!global.naze || !global.db) return res.status(503).json({ error: 'Bot WhatsApp belum siap' });
  try {
    const result = await handleWebRegistration(global.naze, req.body);
    res.status(200).json(result);
  } catch (error) {
    const status = Number(error?.status) || 400;
    res.status(status).json({ error: error?.message || 'Gagal memproses pendaftaran' });
  }
});

export { app, server, PORT };
