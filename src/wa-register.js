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
	}, { quoted: m });
}

export async function showSchedules(naze, m, prefix, modeArg, pageArg) {
	const mode = String(modeArg || '').toUpperCase();
	if (!['BR', 'CS'].includes(mode)) return startRegistration(naze, m, prefix);
	let data;
	try {
		data = await listWebsiteSchedules(phoneOf(m), { all: true });
	} catch (error) {
		return m.reply(`❌ Jadwal belum bisa dimuat: ${error.message}\nCoba lagi sebentar lagi atau daftar lewat https://warungft.my.id/daftar`);
	}
	// Sama dengan halaman Daftar Slot: yang terbuka tampil dulu, lalu yang tutup/penuh lengkap dengan alasannya
	const all = (data.schedules || []).filter((s) => s.gameMode === mode);
	const ordered = [...all.filter(isOpen), ...all.filter((s) => !isOpen(s))];
	if (!ordered.length) {
		return naze.sendListMsg(m.chat, {
			title: `JADWAL ${mode}`,
			text: `Belum ada jadwal ${mode} di website.\nPantau jadwal terbaru di website.`,
			footer: 'WarungFT · Pendaftaran',
			buttons: [
				quick(mode === 'BR' ? 'Lihat jadwal CS' : 'Lihat jadwal BR', `${prefix}regmode ${mode === 'BR' ? 'CS' : 'BR'}`),
				{ name: 'cta_url', buttonParamsJson: { display_text: 'Buka website', url: 'https://warungft.my.id/daftar', merchant_url: 'https://warungft.my.id/daftar' } },
			],
		}, { quoted: m });
	}
	// Semua jadwal tampil: dibagi per halaman karena WhatsApp membatasi 10 baris per daftar pilihan
	const pages = Math.max(1, Math.ceil(ordered.length / PAGE_SIZE));
	const page = Math.min(pages, Math.max(1, parseInt(pageArg, 10) || 1));
	const start = (page - 1) * PAGE_SIZE;
	const shown = ordered.slice(start, start + PAGE_SIZE);
	lastLists.set(phoneOf(m), { ids: ordered.map((s) => s.id), mode, at: Date.now() });
	const rows = shown.map((s, i) => ({
		header: `${start + i + 1}`,
		title: `${isOpen(s) ? '🟢' : '🔒'} ${s.slotTime} ${String(s.code).replace(s.slotTime, '').trim()} ${s.slotDate.slice(5)}`.slice(0, 24),
		description: (isOpen(s)
			? `Sisa ${s.remaining}/${s.maxSlots} slot · ${rupiah(s.fee)}`
			: `TUTUP · ${closedNote(s)}`).slice(0, 72),
		id: `${prefix}regjadwal ${s.id}`,
	}));
	if (page > 1) rows.push({ header: '⬅️', title: `Halaman ${page - 1}`, description: `Lihat jadwal sebelumnya (${pages} halaman)`, id: `${prefix}regmode ${mode} ${page - 1}` });
	if (page < pages) rows.push({ header: '➡️', title: `Halaman ${page + 1}`, description: `Lihat jadwal berikutnya (${pages} halaman)`, id: `${prefix}regmode ${mode} ${page + 1}` });
	const openCount = ordered.filter(isOpen).length;
	await naze.sendListMsg(m.chat, {
		title: `JADWAL ${mode}`,
		subtitle: 'Sesuai jadwal di website',
		text: `Pilih jadwal ${mode} yang kamu mau (${openCount} terbuka dari ${ordered.length} jadwal${pages > 1 ? `, halaman ${page}/${pages}` : ''}):\n\n${shown.map((s, i) => isOpen(s)
			? `${start + i + 1}. 🟢 *${s.code}* — ${s.slotDate} ${s.slotTime} WIB\n   Sisa ${s.remaining}/${s.maxSlots} · ${rupiah(s.fee)}`
			: `${start + i + 1}. 🔒 *${s.code}* — ${s.slotDate} ${s.slotTime} WIB\n   TUTUP: ${closedNote(s)}`).join('\n')}${pages > 1 ? `\n\n_Halaman lain: ketik *${prefix}regmode ${mode} 2* dst._` : ''}\n\nKalau tombol tidak muncul, ketik *${prefix}regjadwal NOMOR* (contoh: ${prefix}regjadwal ${start + 1}).`,
		footer: 'WarungFT · Pendaftaran',
		buttons: [
			{ name: 'single_select', buttonParamsJson: { title: 'Pilih jadwal', sections: [{ title: `Jadwal ${mode}`, rows }] } },
			quick('⬅️ Kembali', `${prefix}daftar`),
		],
	}, { quoted: m });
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
		}, { quoted: m });
	}
	flows.set(phone, { step: 'team', mode: schedule.gameMode, scheduleId: schedule.id, label: `${schedule.code} ${schedule.slotDate} ${schedule.slotTime}`, mode: schedule.gameMode, at: Date.now() });
	await naze.sendListMsg(m.chat, {
		title: 'DATA TIM',
		text: [
			`Jadwal terpilih: *${schedule.code}* (${schedule.gameMode})`,
			`${schedule.slotDate} ${schedule.slotTime} WIB · ${rupiah(schedule.fee)} · sisa ${schedule.remaining}/${schedule.maxSlots}`,
			'',
			...(schedule.gameMode === 'CS'
				? ['Sekarang kirim *nama tim* saja.', '', 'Contoh:', 'RRQ Hoshi']
				: ['Sekarang kirim *nama tim* dan *nick perwakilan* dalam satu pesan, dipisah tanda |', '', 'Contoh:', 'RRQ Hoshi | Budi07']),
		].join('\n'),
		footer: 'Batas waktu 10 menit',
		buttons: [quick('Batal', `${prefix}regbatal`)],
	}, { quoted: m });
}

export function cancelRegistration(m) {
	flows.delete(phoneOf(m));
	return m.reply('Pendaftaran dibatalkan. Ketik *daftar* kapan saja untuk memulai lagi.');
}

// Pesan teks biasa saat menunggu nama tim. Mengembalikan true bila pesan sudah ditangani.
export async function handleRegistrationText(naze, m, body, prefix, isCmd) {
	const phone = phoneOf(m);
	const flow = getFlow(phone, 'team');
	if (!flow || isCmd || !body || m.type === 'imageMessage') return false;
	const clean = (v) => v.replace(/[=]/g, ' ').replace(/\s+/g, ' ').trim();
	let teamName;
	let representative;
	if (flow.mode === 'CS') {
		// Clash Squad: cukup nama tim (perwakilan otomatis memakai nama tim)
		teamName = clean(body.split('\n')[0].split('|')[0]);
		representative = teamName.slice(0, 20);
		if (teamName.length < 3 || teamName.length > 30) {
			await m.reply('Format belum sesuai. Kirim *NAMA TIM* saja (3–30 karakter).\nContoh: RRQ Hoshi');
			return true;
		}
	} else {
		const fields = body.split(/[|\n]/).map((v) => clean(v)).filter(Boolean);
		if (fields.length !== 2 || fields[0].length < 3 || fields[0].length > 30 || fields[1].length < 2 || fields[1].length > 20) {
			await m.reply('Format belum sesuai. Kirim: *NAMA TIM | NICK PERWAKILAN*\n(nama tim 3–30 karakter, nick 2–20 karakter)\nContoh: RRQ Hoshi | Budi07');
			return true;
		}
		[teamName, representative] = fields;
	}
	try {
		const result = await registerWebsiteSlot({ phone, userName: m.pushName || 'WhatsApp', scheduleId: flow.scheduleId, teamName, representative });
		const r = result.registration;
		flows.delete(phone);
		const payUrl = result.payment?.paymentUrl;
		const lines = [
			'✅ *Slot berhasil ditahan*',
			flow.mode === 'CS' ? `Tim: *${r.teamName}*` : `Tim: *${r.teamName}* (${r.representative})`,
			`Jadwal: *${r.scheduleCode}* — ${r.slotDate} ${r.slotTime} WIB`,
			`Biaya: *${rupiah(r.fee)}*`,
			`Kode pendaftaran: *${r.code}*`,
			'',
			payUrl
				? `Bayar lewat *QRIS* dengan menekan tombol *Bayar QRIS* di bawah. Pembayaran terdeteksi otomatis, tidak perlu kirim bukti.`
				: `⚠️ ${result.paymentError || 'Tautan pembayaran belum tersedia.'}\nBayar lewat website: https://warungft.my.id/daftar (kode ${r.code}).`,
			`Slot ditahan ${result.holdMinutes || 15} menit. Setelah pembayaran berhasil, kamu otomatis dimasukkan ke grup sesi.`,
		];
		const buttons = [];
		if (payUrl) buttons.push({ name: 'cta_url', buttonParamsJson: { display_text: 'Bayar QRIS', url: payUrl, merchant_url: payUrl } });
		buttons.push(quick('Cek status', `${prefix}statusweb`));
		await naze.sendListMsg(m.chat, { title: 'PEMBAYARAN', text: lines.join('\n'), footer: 'Kode: ' + r.code, buttons }, { quoted: m });
	} catch (error) {
		flows.delete(phone);
		await m.reply(`❌ ${error.message}\n\nKetik *daftar* untuk memilih jadwal lagi.`);
	}
	return true;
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
