// Pendaftaran peserta lewat WhatsApp dengan tombol. Semua data (jadwal, mode BR/CS, kuota, biaya,
// status bayar) diambil dari website; bot tidak menyimpan harga atau slot sendiri.
import { listWebsiteSchedules, registerWebsiteSlot, submitWebsiteProof } from './website-slots-client.js';

const FLOW_TTL_MS = 10 * 60 * 1000;
const MAX_ROWS = 10; // batas baris satu daftar pilihan WhatsApp
const PAGE_SIZE = 8; // jadwal per halaman; sisa 2 baris untuk tombol halaman sebelumnya/berikutnya
const flows = new Map(); // nomor -> { step: 'team' | 'proof', ... }
const lastLists = new Map(); // nomor -> { ids: string[], mode, at }

const rupiah = (n) => `Rp${Number(n || 0).toLocaleString('id-ID')}`;
const phoneOf = (m) => String(m.sender || '').split('@')[0];

function getFlow(phone, step) {
	const flow = flows.get(phone);
	if (!flow) return null;
	if (Date.now() - flow.at > FLOW_TTL_MS) { flows.delete(phone); return null; }
	return !step || flow.step === step ? flow : null;
}

export function hasActiveRegistrationFlow(m) {
	return Boolean(getFlow(phoneOf(m), 'team'));
}

// Jadwal dianggap terbuka bila website bilang open (website lama tanpa field itu: lihat sisa slot)
const isOpen = (s) => (typeof s.open === 'boolean' ? s.open : s.remaining > 0);
const closedNote = (s) => s.closedReason || (s.remaining <= 0 ? 'Slot penuh' : 'Pendaftaran sedang ditutup');

const quick = (text, id) => ({ name: 'quick_reply', buttonParamsJson: { display_text: text, id } });

function messageOptions(m) {
	return {
		quoted: m,
		...(m.quoted?.fromMe && m.quoted.key ? { replaceMessageKey: m.quoted.key } : {}),
	};
}

export async function startRegistration(naze, m, prefix) {
	flows.delete(phoneOf(m));
	await naze.sendListMsg(m.chat, {
		title: 'DAFTAR TURNAMEN',
		subtitle: 'Jadwal dan harga mengikuti website',
		text: 'Pilih jenis turnamen yang ingin kamu ikuti. Setelah itu kamu bisa memilih jadwal dan slot yang tersedia.',
		footer: 'WarungFT · Pendaftaran',
		buttons: [
			quick('Daftar BR (Battle Royal)', `${prefix}regmode BR`),
			quick('Daftar CS (Clash Squad)', `${prefix}regmode CS`),
			{ name: 'cta_url', buttonParamsJson: { display_text: 'Daftar lewat website', url: 'https://warungft.my.id/daftar', merchant_url: 'https://warungft.my.id/daftar' } },
		],
	}, messageOptions(m));
}

const FORMAT_RE = /\b([1-4])\s*v(?:s)?\s*([1-4])\b/i;
const formatOf = (s) => { const f = FORMAT_RE.exec(`${s.code || ''}`); return f ? `${f[1]}v${f[2]}` : ''; };
const CS_FORMATS = ['1v1', '2v2', '3v3', '4v4'];

export async function showSchedules(naze, m, prefix, modeArg, arg2, arg3) {
	// BR: .regmode BR [halaman]   CS: .regmode CS [1v1|2v2|3v3|4v4|lain] [halaman]
	const isCsFormat = (v) => /^([1-4]v[1-4]|lain)$/i.test(String(v || ''));
	const csFormat = String(modeArg || '').toUpperCase() === 'CS' && isCsFormat(arg2) ? String(arg2).toLowerCase() : '';
	const pageArg = csFormat ? arg3 : arg2;
	const mode = String(modeArg || '').toUpperCase();
	if (!['BR', 'CS'].includes(mode)) return startRegistration(naze, m, prefix);
	let data;
	try {
		data = await listWebsiteSchedules(phoneOf(m), { all: true });
	} catch (error) {
		return m.reply(`❌ Jadwal belum bisa dimuat: ${error.message}\nCoba lagi sebentar lagi atau daftar lewat https://warungft.my.id/daftar`);
	}
	// Sama dengan halaman Daftar Slot: yang terbuka tampil dulu, lalu yang tutup/penuh lengkap dengan alasannya
	const modeAll = (data.schedules || []).filter((s) => s.gameMode === mode);
	if (mode === 'CS' && !csFormat) {
		// Pilih format dulu: 1v1 / 2v2 / 3v3 / 4v4 (tiap format punya jam buka sendiri di website)
		const count = (f) => modeAll.filter((s) => formatOf(s) === f);
		const others = modeAll.filter((s) => !CS_FORMATS.includes(formatOf(s)));
		const options = CS_FORMATS.map((f) => ({ f, list: count(f) })).filter((o) => o.list.length > 0 || true);
		const rows = options.map(({ f, list }) => ({
			header: f,
			title: `Clash Squad ${f}`.slice(0, 24),
			description: (list.length ? `${list.filter(isOpen).length} sesi terbuka dari ${list.length}` : 'Belum ada sesi').slice(0, 72),
			id: `${prefix}regmode CS ${f}`,
		}));
		if (others.length) rows.push({ header: '•', title: 'CS lainnya', description: `${others.filter(isOpen).length} sesi terbuka dari ${others.length}`, id: `${prefix}regmode CS lain` });
		return naze.sendListMsg(m.chat, {
			title: 'DAFTAR CS (CLASH SQUAD)',
			subtitle: 'Pilih format',
			text: `Pilih format Clash Squad yang ingin kamu ikuti:\n\n${options.map(({ f, list }) => `• *${f}* — ${list.length ? `${list.filter(isOpen).length} sesi terbuka` : 'belum ada sesi'}`).join('\n')}\n\nKalau tombol tidak muncul, ketik *${prefix}regmode CS 2v2*.`,
			footer: 'WarungFT · Pendaftaran',
			buttons: [
				{ name: 'single_select', buttonParamsJson: { title: 'Pilih format', sections: [{ title: 'Format CS', rows }] } },
				quick('⬅️ Kembali', `${prefix}daftar`),
			],
		}, messageOptions(m));
	}
	const all = mode === 'CS' ? modeAll.filter((s) => (csFormat === 'lain' ? !CS_FORMATS.includes(formatOf(s)) : formatOf(s) === csFormat)) : modeAll;
	const modeLabel = mode === 'CS' ? `CS ${csFormat === 'lain' ? '' : csFormat}`.trim() : mode;
	const modeCmd = mode === 'CS' ? `${mode} ${csFormat}` : mode;
	const ordered = [...all.filter(isOpen), ...all.filter((s) => !isOpen(s))];
	if (!ordered.length) {
		return naze.sendListMsg(m.chat, {
			title: `JADWAL ${modeLabel}`,
			text: `Belum ada jadwal ${modeLabel} di website.\nPantau jadwal terbaru di website.`,
			footer: 'WarungFT · Pendaftaran',
			buttons: [
				quick(mode === 'BR' ? 'Lihat jadwal CS' : 'Lihat jadwal BR', `${prefix}regmode ${mode === 'BR' ? 'CS' : 'BR'}`),
				{ name: 'cta_url', buttonParamsJson: { display_text: 'Buka website', url: 'https://warungft.my.id/daftar', merchant_url: 'https://warungft.my.id/daftar' } },
			],
		}, messageOptions(m));
	}
	// Semua jadwal tampil: dibagi per halaman karena WhatsApp membatasi 10 baris per daftar pilihan
	const pages = Math.max(1, Math.ceil(ordered.length / PAGE_SIZE));
	const page = Math.min(pages, Math.max(1, parseInt(pageArg, 10) || 1));
	const start = (page - 1) * PAGE_SIZE;
	const shown = ordered.slice(start, start + PAGE_SIZE);
	lastLists.set(phoneOf(m), { ids: ordered.map((s) => s.id), mode, at: Date.now() });
	const rows = shown.map((s, i) => ({
		header: `${start + i + 1}`,
		title: `${isOpen(s) ? '🟢' : '🔒'} ${s.gameMode === 'CS' ? s.code : `${s.slotTime} ${String(s.code).replace(s.slotTime, '').trim()}`} ${s.slotDate.slice(5)}`.slice(0, 24),
		description: (isOpen(s)
			? `Sisa ${s.remaining}/${s.maxSlots} slot · ${rupiah(s.fee)}`
			: `TUTUP · ${closedNote(s)}`).slice(0, 72),
		id: `${prefix}regjadwal ${s.id}`,
	}));
	if (page > 1) rows.push({ header: '⬅️', title: `Halaman ${page - 1}`, description: `Lihat jadwal sebelumnya (${pages} halaman)`, id: `${prefix}regmode ${modeCmd} ${page - 1}` });
	if (page < pages) rows.push({ header: '➡️', title: `Halaman ${page + 1}`, description: `Lihat jadwal berikutnya (${pages} halaman)`, id: `${prefix}regmode ${modeCmd} ${page + 1}` });
	const openCount = ordered.filter(isOpen).length;
	await naze.sendListMsg(m.chat, {
		title: `JADWAL ${modeLabel}`,
		subtitle: 'Sesuai jadwal di website',
		text: `Pilih jadwal ${modeLabel} yang kamu mau (${openCount} terbuka dari ${ordered.length} jadwal${pages > 1 ? `, halaman ${page}/${pages}` : ''}):\n\n${shown.map((s, i) => isOpen(s)
			? `${start + i + 1}. 🟢 *${s.code}* — ${s.slotDate}${s.gameMode === 'CS' ? '' : ` ${s.slotTime} WIB`}\n   Sisa ${s.remaining}/${s.maxSlots} · ${rupiah(s.fee)}`
			: `${start + i + 1}. 🔒 *${s.code}* — ${s.slotDate}${s.gameMode === 'CS' ? '' : ` ${s.slotTime} WIB`}\n   TUTUP: ${closedNote(s)}`).join('\n')}${pages > 1 ? `\n\n_Halaman lain: ketik *${prefix}regmode ${modeCmd} 2* dst._` : ''}\n\nKalau tombol tidak muncul, ketik *${prefix}regjadwal NOMOR* (contoh: ${prefix}regjadwal ${start + 1}).`,
		footer: 'WarungFT · Pendaftaran',
		buttons: [
			{ name: 'single_select', buttonParamsJson: { title: 'Pilih jadwal', sections: [{ title: `Jadwal ${modeLabel}`, rows }] } },
			quick('⬅️ Kembali', mode === 'CS' ? `${prefix}regmode CS` : `${prefix}daftar`),
		],
	}, messageOptions(m));
}

export async function chooseSchedule(naze, m, prefix, arg) {
	const phone = phoneOf(m);
	let scheduleId = String(arg || '').trim();
	if (/^\d{1,3}$/.test(scheduleId)) {
		const list = lastLists.get(phone);
		scheduleId = list && Date.now() - list.at < FLOW_TTL_MS ? list.ids[Number(scheduleId) - 1] : '';
		if (!scheduleId) return m.reply(`Daftar jadwal sudah kedaluwarsa. Ketik *daftar* untuk mulai lagi.`);
	}
	if (!scheduleId) return startRegistration(naze, m, prefix);
	let schedule;
	try {
		const data = await listWebsiteSchedules(phone, { all: true });
		schedule = (data.schedules || []).find((s) => s.id === scheduleId);
	} catch (error) {
		return m.reply(`❌ Jadwal belum bisa dimuat: ${error.message}`);
	}
	if (!schedule) return m.reply('Jadwal itu sudah ditutup atau tidak ditemukan. Ketik *daftar* untuk melihat jadwal terbaru.');
	if (!isOpen(schedule)) {
		return naze.sendListMsg(m.chat, {
			title: 'JADWAL TUTUP',
			text: `🔒 *${schedule.code}* (${schedule.gameMode}) — ${schedule.slotDate} ${schedule.slotTime} WIB\n\nAlasan: ${closedNote(schedule)}\n\nPilih jadwal lain yang terbuka, atau pantau website.`,
			footer: 'WarungFT · Pendaftaran',
			buttons: [
				quick(`⬅️ Lihat jadwal ${schedule.gameMode}`, `${prefix}regmode ${schedule.gameMode}`),
				{ name: 'cta_url', buttonParamsJson: { display_text: 'Buka website', url: 'https://warungft.my.id/daftar', merchant_url: 'https://warungft.my.id/daftar' } },
			],
		}, messageOptions(m));
	}
	flows.set(phone, { step: 'team', mode: schedule.gameMode, scheduleId: schedule.id, label: `${schedule.code} ${schedule.slotDate} ${schedule.slotTime}`, mode: schedule.gameMode, at: Date.now() });
	await naze.sendListMsg(m.chat, {
		title: 'DATA TIM',
		text: [
			`Jadwal terpilih: *${schedule.code}* (${schedule.gameMode})`,
			`${schedule.slotDate}${schedule.gameMode === 'CS' ? '' : ` ${schedule.slotTime} WIB`} · ${rupiah(schedule.fee)} · sisa ${schedule.remaining}/${schedule.maxSlots}`,
			'',
			...(schedule.gameMode === 'CS'
				? ['Sekarang kirim *nama tim* saja.', '', 'Contoh:', 'RRQ Hoshi']
				: ['Sekarang kirim *nama tim* dan *nama perwakilan* dalam satu pesan, dipisah tanda - (spasi boleh ada atau tidak)', '', 'Contoh:', 'RRQ Hoshi - Budi07', 'atau RRQHoshi-Budi07']),
		].join('\n'),
		footer: 'Batas waktu 10 menit',
		buttons: [quick('Batal', `${prefix}regbatal`)],
	}, messageOptions(m));
}

export function cancelRegistration(m) {
	flows.delete(phoneOf(m));
	return m.reply('Pendaftaran dibatalkan. Ketik *daftar* kapan saja untuk memulai lagi.');
}

// Pesan teks biasa saat menunggu nama tim. Mengembalikan true bila pesan sudah ditangani.
export async function handleRegistrationText(naze, m, body, prefix, isCmd) {
	const phone = phoneOf(m);
	const flow = getFlow(phone, 'team');
	if (!flow || !body || m.type === 'imageMessage') return false;
	// `|` dipakai sebagai pemisah data BR dan juga terdaftar sebagai karakter
	// prefix di beberapa konfigurasi bot. Jangan buang input valid hanya karena
	// parser utama menandainya sebagai command.
	if (isCmd && flow.mode !== 'BR' && !body.includes('|')) return false;
	const clean = (v) => v.replace(/[=]/g, ' ').replace(/\s+/g, ' ').trim();
	let teamName;
	let representative;
	if (flow.mode === 'CS') {
		teamName = clean(body.split('\n')[0].split('|')[0]);
		representative = teamName.slice(0, 20);
		if (teamName.length < 3 || teamName.length > 30) {
			await m.reply('Format belum sesuai. Kirim *NAMA TIM* saja (3–30 karakter).\nContoh: RRQ Hoshi');
			return true;
		}
	} else {
		// Format utama: NAMATEAM - NAMAPERWAKILAN (dengan atau tanpa spasi, pisah di tanda hubung terakhir).
		// Pemisah lama | atau baris baru tetap diterima.
		let fields;
		if (/[|\n]/.test(body)) fields = body.split(/[|\n]/).map((v) => clean(v)).filter(Boolean);
		else {
			const cut = Math.max(body.lastIndexOf('-'), body.lastIndexOf('–'), body.lastIndexOf('—'));
			fields = cut > 0 ? [clean(body.slice(0, cut)), clean(body.slice(cut + 1))].filter(Boolean) : [clean(body)];
		}
		if (fields.length !== 2 || fields[0].length < 3 || fields[0].length > 30 || fields[1].length < 2 || fields[1].length > 20) {
			await m.reply('Format belum sesuai. Kirim: *NAMATEAM - NAMA PERWAKILAN*\n(nama tim 3–30 karakter, nama perwakilan 2–20 karakter; spasi di sekitar - boleh ada atau tidak)\nContoh: RRQ Hoshi - Budi07 atau RRQHoshi-Budi07');
				return true;
		}
		[teamName, representative] = fields;
	}
	console.info(`[wa-register] input diterima mode=${flow.mode} schedule=${flow.scheduleId}`);
	try {
		const result = await registerWebsiteSlot({ phone, userName: m.pushName || 'WhatsApp', scheduleId: flow.scheduleId, teamName, representative });
		const r = result.registration;
		flows.delete(phone);
		const payUrl = result.payment?.paymentUrl;
		const qr = result.payment?.qr;
		const qrImage = qr ? await buildQrisImage(qr) : null;
		const hasPayment = Boolean(payUrl || qrImage);
		const total = Number(qr?.total) || Number(r.fee);
		const feeLine = qr && Number(qr.fee) > 0 ? ` (termasuk biaya layanan ${rupiah(qr.fee)})` : '';
		const expiry = qr?.expiresAt ? new Date(qr.expiresAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' }).replace('.', ':') : null;
		const lines = [
			'✅ *Pendaftaran tersimpan*',
			flow.mode === 'CS' ? `Tim: *${r.teamName}*` : `Tim: *${r.teamName}* (${r.representative})`,
			`Jadwal: *${r.scheduleCode}* — ${r.slotDate}${r.gameMode === 'CS' ? '' : ` ${r.slotTime} WIB`}`,
			`Biaya: *${rupiah(r.fee)}*`,
			...(qrImage ? [`Total bayar: *${rupiah(total)}*${feeLine}`] : []),
			`Kode pendaftaran: *${r.code}*`,
			'',
			qrImage
				? `Scan *QRIS* di atas dengan aplikasi bank atau e-wallet${expiry ? `, berlaku sampai *${expiry} WIB*` : ''}. Pembayaran terdeteksi otomatis, tidak perlu kirim bukti.`
				: payUrl
					? 'Bayar lewat *QRIS* dengan menekan tombol *Bayar QRIS* di bawah. Pembayaran terdeteksi otomatis, tidak perlu kirim bukti.'
					: `⚠️ ${result.paymentError || 'Tautan pembayaran belum tersedia.'}\nBayar lewat website: https://warungft.my.id/daftar (kode ${r.code}).`,
			'⚡ Slot belum dibebankan ke kuota sebelum pembayaran. Bayar segera; bila sesi asal penuh saat pembayaran terverifikasi, sistem otomatis memindahkan ke sesi C2 berikutnya.',
		];
		const buttons = [];
		if (!qrImage && payUrl) buttons.push({ name: 'cta_url', buttonParamsJson: { display_text: 'Bayar QRIS', url: payUrl, merchant_url: payUrl } });
		buttons.push(quick('Cek status', `${prefix}statusweb`));
		// Satu pesan: gambar QRIS di header + detail pembayaran + tombol. Cadangan: gambar dengan caption.
		const content = { title: 'PEMBAYARAN', text: lines.join('\n'), footer: 'Kode: ' + r.code, buttons };
		if (qrImage) {
			let sent;
			try {
				sent = await naze.sendListMsg(m.chat, { ...content, image: qrImage }, messageOptions(m));
			} catch (error) {
				console.error('[wa-register] pesan QRIS interaktif gagal, kirim gambar dengan caption:', error?.message || error);
				sent = await naze.sendMessage(m.chat, { image: qrImage, caption: lines.join('\n') + `\n\nCek status: ketik *${prefix}statusweb*` }, messageOptions(m));
			}
			const sentId = typeof sent === 'string' ? sent : sent?.key?.id;
			if (sentId && qr?.expiresAt) scheduleQrisExpiry(naze, m, { phone, code: r.code, teamName: r.teamName, expiresAt: qr.expiresAt, key: { remoteJid: m.chat, fromMe: true, id: sentId }, prefix });
		} else {
			await naze.sendListMsg(m.chat, content, messageOptions(m));
		}
	} catch (error) {
		console.error(`[wa-register] register gagal schedule=${flow.scheduleId}:`, error?.stack || error);
		await m.reply(`❌ ${error.message}\n\nFlow masih aktif. Perbaiki data atau ketik *batal* untuk membatalkan, lalu kirim ulang.`);
	}
	return true;
}

// Setelah QRIS kedaluwarsa (batas 5 menit): hapus pesan QR untuk semua orang dan beri tahu harus daftar ulang.
// Pesan tidak dihapus bila pendaftaran sudah dibayar atau sedang menunggu verifikasi.
const PAID_STATUSES = new Set(['DITERIMA', 'MENUNGGU_VERIFIKASI']);
function scheduleQrisExpiry(naze, m, { phone, code, teamName, expiresAt, key, prefix }) {
	const delay = Math.max(1000, new Date(expiresAt).getTime() - Date.now() + 3000);
	const timer = setTimeout(async () => {
		try {
			const data = await listWebsiteSchedules(phone);
			const reg = (data.registrations || []).find((x) => x.code === code);
			if (reg && PAID_STATUSES.has(reg.status)) return;
		} catch (error) {
			console.error('[wa-register] cek status sebelum hapus QRIS gagal:', error?.message || error);
		}
		try { await naze.sendMessage(key.remoteJid, { delete: key }); } catch (error) { console.error('[wa-register] gagal menghapus pesan QRIS:', error?.message || error); }
		try {
			await naze.sendMessage(key.remoteJid, { text: `⏰ *QRIS kedaluwarsa* — tim *${teamName}* (kode ${code})\n\nBatas pembayaran 5 menit sudah lewat, jadi pesan QR tadi saya hapus. *Jangan transfer lagi ke QR itu.*\nUntuk mendaftar, buat pendaftaran baru: ketik *${prefix}daftar*.\n\nKalau kamu sudah terlanjur bayar sebelum waktu habis, ketik *${prefix}statusweb* untuk mengecek.` });
		} catch (error) { console.error('[wa-register] gagal mengirim info kedaluwarsa:', error?.message || error); }
	}, delay);
	timer.unref?.();
}

// Gambar QRIS dari isi QR (EMV) yang dikirim website; cadangan: unduh gambar dari URL QR gateway.
async function buildQrisImage(qr) {
	try {
		if (qr?.content) {
			const QRCode = (await import('qrcode')).default;
			return await QRCode.toBuffer(String(qr.content), { type: 'png', errorCorrectionLevel: 'M', margin: 4, width: 640 });
		}
	} catch (error) {
		console.error('[wa-register] gagal membuat gambar QRIS dari isi QR:', error?.message || error);
	}
	try {
		if (qr?.url && /^https:\/\//.test(qr.url)) {
			const res = await fetch(qr.url, { signal: AbortSignal.timeout(10_000) });
			if (res.ok) return Buffer.from(await res.arrayBuffer());
		}
	} catch (error) {
		console.error('[wa-register] gagal mengunduh gambar QRIS:', error?.message || error);
	}
	return null;
}

// Foto setelah pendaftaran = bukti pembayaran. Mengembalikan true bila ditangani.
export async function handleProofImage(naze, m) {
	const phone = phoneOf(m);
	const flow = getFlow(phone, 'proof');
	if (!flow || m.type !== 'imageMessage') return false;
	try {
		const image = await naze.downloadMediaMessage(m);
		const mime = /^image\/(png|jpeg|jpg|webp)$/i.test(m.msg?.mimetype || '') ? m.msg.mimetype : 'image/jpeg';
		const result = await submitWebsiteProof({ phone, code: flow.code, dataUrl: `data:${mime};base64,${Buffer.from(image).toString('base64')}` });
		flows.delete(phone);
		await m.reply(`🕐 Bukti pembayaran untuk *${result.registration.teamName}* sudah diterima dan menunggu verifikasi admin.\nStatus: *${result.paymentStatus}*. Kamu akan otomatis dimasukkan ke grup setelah diterima.`);
	} catch (error) {
		await m.reply(`❌ ${error.message}\nKirim ulang fotonya, atau pakai *.buktiweb ${flow.code}* dengan foto.`);
	}
	return true;
}
