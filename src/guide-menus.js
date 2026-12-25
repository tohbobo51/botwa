// Teks menu & panduan bot turnamen. Dipisahkan dari naze.js agar mudah diubah.

const LINE = '━━━━━━━━━━━━━━━━━━━━━';

export function buildMainMenu(prefix = '.') {
	const p = prefix;
	return [
		LINE,
		'🏆 *MENU TURNAMEN WARUNGFT*',
		LINE,
		'',
		'Jadwal, slot, dan harga selalu mengikuti *website*.',
		'',
		'👤 *UNTUK PESERTA*',
		'• *daftar* — mulai pendaftaran (tombol BR / CS, lalu pilih jadwal)',
		`• *${p}statusweb* — cek status pendaftaranmu`,
		`• *${p}buktiweb KODE* — kirim bukti bayar (atau cukup kirim fotonya setelah daftar)`,
		`• *${p}panduan* — cara daftar`,
		`• *${p}faqwa* — pertanyaan yang sering ditanya`,
		'• Daftar lewat web: https://warungft.my.id/daftar',
		'',
		'👑 *UNTUK OWNER / ADMIN*',
		`• *${p}adminmenu* — panel admin bertombol`,
		`• *${p}panduanowner* — cara memasang grup dan alur peserta`,
		`• *${p}webslot* — (di dalam grup) pilih jadwal dari website dengan tombol`,
		`• *${p}webunlink* — (di dalam grup) hapus hubungan grup ke jadwal kalau salah pasang`,
		`• *${p}webmonitor BR|CS* — (di grup monitor) laporan sesi BR atau CS`,
		`• *${p}brtimer* — (di grup sesi BR) mulai timer OPR/GAS bila sesi sudah penuh`,
		'',
		'🛠️ *Diatur di website (bukan di bot):* jadwal, kuota, harga, mode BR/CS, buka/tutup pendaftaran, verifikasi pembayaran.',
		'',
		'🧰 *FITUR UMUM BOT*',
		`• *${p}allmenu* — semua fitur lain (AI, stiker, unduh, game, dll.)`,
		LINE,
	].join('\n');
}

export function buildParticipantGuide(prefix = '.') {
	const p = prefix;
	return [
		LINE,
		'📖 *PANDUAN PESERTA*',
		LINE,
		'',
		'*Daftar lewat WhatsApp*',
		'1. Simpan nomor bot ini di kontakmu (supaya bisa dimasukkan ke grup).',
		'2. Di chat pribadi bot ketik *daftar* (tanpa titik).',
		'3. Tekan tombol *Daftar BR* atau *Daftar CS*.',
		'4. Pilih jadwal dari daftar. Sisa slot dan biaya tampil sama seperti di website.',
		'5. Kirim *NAMATEAM - NAMA PERWAKILAN*, contoh: RRQ Hoshi - Budi07 (tanpa spasi juga bisa: RRQHoshi-Budi07)',
		'6. Bot menahan slotmu dan mengirim QRIS. Bayar sesuai biaya, lalu *kirim foto bukti pembayaran* di chat itu.',
		'7. Admin memverifikasi. Setelah diterima, nomormu otomatis masuk ke grup sesi. Kalau tidak bisa ditambahkan, bot mengirim link undangan grup.',
		'',
		'*Daftar lewat website*',
		'Buka https://warungft.my.id/daftar, pilih jadwal, isi data, dan bayar. Pendaftaran web dan WhatsApp memakai kuota yang sama.',
		'',
		'*Penting*',
		'• Slot ditahan sementara (batas waktunya tertera di pesan pendaftaran). Kalau lewat, daftar lagi.',
		'• Satu nomor WhatsApp dipakai untuk undangan grup, jadi isi nomor yang benar.',
		`• Cek status: *${p}statusweb*`,
		'• Bantuan: https://warungft.my.id/kontak',
		LINE,
	].join('\n');
}

export function buildOwnerGuide(prefix = '.') {
	const p = prefix;
	return [
		LINE,
		'👑 *PANDUAN OWNER*',
		LINE,
		'',
		'*Prinsip:* semua jadwal, kuota, harga, dan mode BR/CS dibuat di *website* (panel admin). Bot hanya mengikuti, jadi tidak perlu mengatur ulang di bot.',
		'',
		'*A. Memasang grup sesi*',
		'1. Di website, buat jadwal sesi (BR atau CS) dan tentukan kapasitas serta biayanya.',
		'2. Buat grup WhatsApp untuk sesi itu. Masukkan nomor bot dan *jadikan bot admin*.',
		`3. Di dalam grup ketik *${p}webslot*. Bot menampilkan daftar jadwal dari website sebagai tombol. Pilih jadwal yang sesuai.`,
		'4. Grup ditautkan ke jadwal itu: mode (BR/CS) dan kapasitas ikut website, grup ditutup sampai sesi penuh.',
			`5. Salah pasang? Di dalam grup ketik *${p}webunlink* (atau tombol *Hapus hubungan grup* di ${p}adminmenu) lalu konfirmasi.`,
		'',
		'*B. Alur otomatis setelah ada yang daftar*',
		'• Peserta daftar lewat web atau WhatsApp, lalu membayar dan mengirim bukti.',
		'• Admin menyetujui pembayaran di website.',
		'• Setelah disetujui, bot langsung menambahkan nomor perwakilan ke grup sesi. Kalau WhatsApp menolak, bot mengirim link undangan ke nomornya.',
		'• Saat jadwal penuh menurut website: CS → urutan tim diacak lalu grup dibuka. BR → daftar tim diacak, rules dikirim, OPR/GAS dikirim, grup terbuka 40 menit setelah pesan GAS.',
		`• Untuk BR yang OPR/GAS-nya baru diisi setelah penuh, jalankan *${p}brtimer* di grup sesi.`,
		'',
		'*C. Grup monitor*',
		`• Di grup monitor ketik *${p}webmonitor BR* atau *${p}webmonitor CS*. Laporan sesi penuh dan peringatan dikirim ke sana.`,
		'',
		'*D. Yang diatur di website saja*',
		'• Membuat/menutup jadwal, kuota, biaya, QRIS, dan verifikasi bukti pembayaran.',
		'• Perintah lama di bot (setharga, setgame, addgrub, dll.) dinonaktifkan dan hanya menampilkan petunjuk ke website.',
		'',
		`Panel bertombol: *${p}adminmenu*`,
		LINE,
	].join('\n');
}

export function buildPaymentInfo(prefix, { configured, publicUrlOk, prices, pending }) {
	const fmt = n => new Intl.NumberFormat('id-ID').format(n);
	return [
		LINE,
		'💳 *PEMBAYARAN*',
		LINE,
		'',
		'*Metode:* iPaymu (otomatis)',
		`*Konfigurasi:* ${configured ? '✅ credential iPaymu tersedia' : '⚠️ IPAYMU_VA / IPAYMU_API_KEY belum diisi'}`,
		`*Alamat publik bot:* ${publicUrlOk ? '✅ BOT_PUBLIC_URL HTTPS tersedia' : '⚠️ BOT_PUBLIC_URL belum diisi / bukan HTTPS'}`,
		`*Order menunggu bayar:* ${pending}`,
		'',
		'*Harga slot:*',
		`• Slot 11: Rp ${fmt(prices['11'])}`,
		`• Slot 33: Rp ${fmt(prices['33'])}`,
		`• Slot 44: Rp ${fmt(prices['44'])}`,
		'',
		`Ubah harga: *${prefix}setharga [slot] [nominal]*`,
		`Petunjuk konfigurasi: *${prefix}setipaymu*`,
		LINE,
	].join('\n');
}
