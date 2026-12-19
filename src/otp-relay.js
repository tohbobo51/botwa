import crypto from 'crypto';
import express from 'express';

/**
 * Relay OTP WhatsApp untuk website (Vercel) melalui Cloudflare Tunnel.
 *
 * Keamanan berlapis:
 *  1. Token rahasia (BOTWA_OTP_TOKEN) pada header Authorization: Bearer ...
 *  2. Tanda tangan HMAC-SHA256 atas `${timestamp}.${nonce}.${body}` + jendela waktu 60 detik
 *     + nonce sekali pakai (mencegah replay).
 *  3. Pembatasan percobaan: penguncian IP setelah banyak autentikasi gagal, serta batas kirim
 *     per nomor, per IP, dan global.
 * Kode OTP dan nomor lengkap tidak pernah ditulis ke log.
 */

const MAX_SKEW_MS = 60_000;
const NONCE_TTL_MS = 5 * 60_000;
const LIMITS = {
	authFailPerIp: { max: 10, windowMs: 10 * 60_000 },
	phoneShort: { max: 3, windowMs: 10 * 60_000 },
	phoneLong: { max: 6, windowMs: 60 * 60_000 },
	ip: { max: 30, windowMs: 10 * 60_000 },
	global: { max: 120, windowMs: 60 * 60_000 },
};

const nonces = new Map();
const hits = new Map();

const token = () => process.env.BOTWA_OTP_TOKEN || '';

function safeEqual(a, b) {
	const x = Buffer.from(String(a));
	const y = Buffer.from(String(b));
	return x.length === y.length && crypto.timingSafeEqual(x, y);
}

function recent(key, windowMs) {
	const now = Date.now();
	const list = (hits.get(key) || []).filter((t) => now - t < windowMs);
	if (list.length) hits.set(key, list);
	else hits.delete(key);
	return list;
}
const isLimited = (key, { max, windowMs }) => recent(key, windowMs).length >= max;
function record(key, windowMs) {
	const list = recent(key, windowMs);
	list.push(Date.now());
	hits.set(key, list);
}

setInterval(() => {
	const now = Date.now();
	for (const [n, t] of nonces) if (now - t > NONCE_TTL_MS) nonces.delete(n);
	for (const key of hits.keys()) recent(key, 60 * 60_000);
}, 60_000).unref();

const clientIp = (req) => String(req.get('cf-connecting-ip') || req.ip || 'unknown');
const mask = (phone) => `${phone.slice(0, 4)}****${phone.slice(-2)}`;
const withTimeout = (promise, ms, label) =>
	Promise.race([promise, new Promise((_, reject) => setTimeout(() => reject(new Error(`${label} timeout`)), ms))]);

export const isBotOnline = (sock = global.naze) => global.waConnection === 'open' && Boolean(sock?.user);

/** Verifikasi token + tanda tangan. Mengembalikan null bila sah, atau objek error. */
function authenticate(req, rawBody) {
	const secret = token();
	if (!secret) return { status: 503, error: 'otp_relay_not_configured' };
	const bearer = String(req.get('authorization') || '').replace(/^Bearer\s+/i, '');
	const timestamp = String(req.get('x-otp-timestamp') || '');
	const nonce = String(req.get('x-otp-nonce') || '');
	const signature = String(req.get('x-otp-signature') || '');
	if (!bearer || !safeEqual(bearer, secret)) return { status: 401, error: 'unauthorized' };
	if (!/^\d{10}$/.test(timestamp) || !/^[0-9a-f]{16,64}$/.test(nonce) || !/^[0-9a-f]{64}$/.test(signature)) {
		return { status: 401, error: 'unauthorized' };
	}
	if (Math.abs(Date.now() - Number(timestamp) * 1000) > MAX_SKEW_MS) return { status: 401, error: 'stale_request' };
	const expected = crypto.createHmac('sha256', secret).update(`${timestamp}.${nonce}.${rawBody}`).digest('hex');
	if (!safeEqual(signature, expected)) return { status: 401, error: 'unauthorized' };
	if (nonces.has(nonce)) return { status: 401, error: 'replayed_request' };
	nonces.set(nonce, Date.now());
	return null;
}

export function createOtpRouter(getSock = () => global.naze) {
	const router = express.Router();
	router.use(express.raw({ type: '*/*', limit: '2kb' }));

	// Gerbang autentikasi + penguncian IP setelah terlalu banyak kegagalan.
	router.use((req, res, next) => {
		const ip = clientIp(req);
		const failKey = `authfail:${ip}`;
		if (isLimited(failKey, LIMITS.authFailPerIp)) {
			res.set('Retry-After', '600');
			return res.status(429).json({ error: 'too_many_attempts' });
		}
		const rawBody = Buffer.isBuffer(req.body) ? req.body.toString('utf8') : '';
		const failure = authenticate(req, rawBody);
		if (failure) {
			if (failure.status === 401) record(failKey, LIMITS.authFailPerIp.windowMs);
			// Alasan dicatat (tanpa token/kode) agar admin bisa mendiagnosis dari log panel.
			console.warn(`[otp-relay] ditolak: ${failure.error} (${req.method} ${req.path})`);
			const body = { error: failure.error };
			if (failure.error === 'stale_request') body.serverTime = Math.floor(Date.now() / 1000);
			return res.status(failure.status).json(body);
		}
		req.rawText = rawBody;
		next();
	});

	router.get('/health', (_req, res) => {
		res.json({ ok: true, online: isBotOnline(getSock()) });
	});

	router.post('/', async (req, res) => {
		let body;
		try { body = JSON.parse(req.rawText || '{}'); } catch { return res.status(400).json({ error: 'invalid_json' }); }
		const phone = typeof body.phone === 'string' ? body.phone : '';
		const code = typeof body.code === 'string' ? body.code : '';
		const ttl = Math.min(Math.max(Number(body.ttlMinutes) || 10, 1), 30);
		if (!/^62\d{8,13}$/.test(phone) || !/^\d{6}$/.test(code)) return res.status(400).json({ error: 'invalid_payload' });

		const sock = getSock();
		if (!isBotOnline(sock)) return res.status(503).json({ error: 'bot_offline' });

		const ip = clientIp(req);
		const keys = [
			[`phone-short:${phone}`, LIMITS.phoneShort],
			[`phone-long:${phone}`, LIMITS.phoneLong],
			[`ip:${ip}`, LIMITS.ip],
			['global', LIMITS.global],
		];
		if (keys.some(([key, rule]) => isLimited(key, rule))) {
			res.set('Retry-After', '600');
			return res.status(429).json({ error: 'rate_limited' });
		}
		for (const [key, rule] of keys) record(key, rule.windowMs);

		const jid = `${phone}@s.whatsapp.net`;
		try {
			const [info] = await withTimeout(sock.onWhatsApp(jid), 8000, 'onWhatsApp');
			if (!info?.exists) return res.status(422).json({ error: 'not_on_whatsapp' });
			await withTimeout(sock.sendMessage(info.jid || jid, {
				text: `*WarungFT*\n\nKode verifikasi WhatsApp kamu: *${code}*\nBerlaku ${ttl} menit. Jangan berikan kode ini kepada siapa pun, termasuk admin.`,
			}), 10000, 'sendMessage');
			console.log(`[otp-relay] terkirim ke ${mask(phone)}`);
			return res.json({ ok: true });
		} catch (error) {
			console.error(`[otp-relay] gagal kirim ke ${mask(phone)}:`, error?.message || error);
			return res.status(502).json({ error: 'send_failed' });
		}
	});

	return router;
}
