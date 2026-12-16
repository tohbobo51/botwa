# Integrasi pendaftaran web BR/CS dengan bot Baileys

Dokumen ini menjelaskan konfigurasi jembatan dari website ke bot WhatsApp. Website tetap menjadi sumber data pendaftaran dan pembayaran; bot hanya memproses pendaftaran yang sudah berstatus diterima.

## Environment variables

Di Vercel untuk website, atur:

- `BOTWA_WEBHOOK_URL`: URL HTTPS publik server Pterodactyl sampai endpoint `/api/web/registration`.
- `BOTWA_WEBHOOK_TOKEN`: rahasia acak panjang yang sama dengan token di server bot.

Di Pterodactyl untuk bot, atur:

- `BOTWA_WEBHOOK_TOKEN`: nilai yang sama dengan Vercel.
- `BOTWA_BR_RULES`: teks rules Battle Royal.
- `BOTWA_BR_OPR_TEXT`: jadwal/pesan OPR yang akan dikirim bot.
- `BOTWA_BR_GAS_TEXT`: jadwal/pesan GAS yang dikirim sesudah OPR; timer mulai setelah pesan bot ini berhasil dikirim.
- `BOTWA_CS_RULES`: rules Clash Squad.
- `BOTWA_CS_ROOM_TEXT`: instruksi bahwa peserta CS membuat room sendiri.

`BOTWA_BR_OPR_TEXT` dan `BOTWA_BR_GAS_TEXT` wajib diisi agar bot dapat mengirim jadwal yang benar dan memulai timer 40 menit. Jika belum diisi saat BR penuh, grup tetap tertutup dan timer tidak dimulai; setelah environment diatur/restart, owner menjalankan `.brtimer` sekali di grup sesi BR. Rules dan teks room CS boleh kosong, tetapi bot akan mengirim instruksi cadangan. Gunakan nilai rahasia yang dibuat sendiri—jangan menaruh token dalam source code, WhatsApp, atau dokumen publik. Pastikan endpoint hanya tersedia lewat HTTPS dan bisa dijangkau dari Vercel.

## Setup grup

1. Pastikan bot sudah menjadi admin di grup sesi BR/CS dan grup monitor masing-masing.
2. Dari dalam grup monitor BR, owner bot menjalankan `.webmonitor BR`; di grup monitor CS jalankan `.webmonitor CS`.
3. Di panel admin web, salin **ID jadwal bot** dari kartu jadwal.
4. Dari dalam grup sesi, owner menjalankan `.webslot [ID jadwal] [BR|CS] [label opsional]`. Contoh format: `.webslot ID_JADWAL BR Jumat-20.00`. Bot menutup grup dan menyimpan pemetaan jadwal.
5. Pastikan kedua environment `BOTWA_WEBHOOK_TOKEN` dan `BOTWA_WEBHOOK_URL` sudah disimpan, lalu restart bot dan deploy website.
6. Untuk BR, isi teks OPR/GAS sesuai jadwal sesi. Jika baru ditambahkan setelah sesi penuh, jalankan `.brtimer` di grup sesi; panggilan berikutnya tidak akan mengatur ulang timer.

## Alur otomatis

- Setelah pembayaran diterima dan pendaftaran berstatus diterima, website mengirim ID pendaftaran, mode, nama tim, nick perwakilan, dan nomor WhatsApp ke bot melalui endpoint ber-token.
- Bot menambahkan nomor perwakilan ke grup. Jika WhatsApp menolak direct-add, bot mengirim tautan undangan ke nomor tersebut; bila keduanya gagal, grup monitor diberi peringatan untuk penanganan manual.
- CS: setelah empat pendaftaran diterima, urutan tim diacak, pairing dikirim, lalu grup dibuka agar peserta dapat membuat room dan koordinasi.
- BR: setelah 12 pendaftaran diterima, daftar tim diacak dan bot mengirim rules serta informasi laporan. Bot mengirim OPR dan GAS dari environment; grup terbuka otomatis 40 menit setelah pesan GAS bot. Pesan admin tidak memulai ulang timer.
- Waktu pembukaan disimpan di database bot sehingga dijadwalkan kembali setelah restart. Bot harus tetap berjalan dan menjadi admin grup.

Jembatan ini baru aktif sesudah URL dan token diatur. Tidak ada deployment Pterodactyl atau perubahan environment produksi yang dilakukan oleh perubahan source code ini.

Website mencatat kegagalan pemanggilan webhook ke log server, tetapi saat ini belum memiliki outbox/retry otomatis. Jika pembayaran/pendaftaran sudah diterima di website namun peserta tidak diproses bot, periksa log deployment Vercel dan log bot, pastikan sesi tertaut serta token cocok, kemudian lakukan penanganan atau pemrosesan ulang secara manual. Jangan menganggap status pendaftaran yang diterima berarti bot telah berhasil menambahkan peserta.
