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


// ── DOKU SNAP QRIS Webhook Endpoint ─────────────────────────────────────
app.use('/doku/webhook', express.json());
app.post('/doku/webhook', async (req, res) => {
  try {
    if (typeof global.dokuWebhookHandler !== 'function') {
      return res.status(503).json({ responseCode: '5035600', responseMessage: 'Payment handler is not ready' });
    }
    await global.dokuWebhookHandler({
      notification: req.body,
      partnerId: req.get('X-PARTNER-ID')
    });
    res.status(200).json({ responseCode: '2005600', responseMessage: 'Successful' });
  } catch (err) {
    console.error('[DOKU Webhook Error]', err.message);
    const status = err.status === 401 ? 401 : 500;
    res.status(status).json({ responseCode: status === 401 ? '4015600' : '5005600', responseMessage: 'Unable to verify or process notification' });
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
