# Integrasi pendaftaran web BR/CS dengan bot Baileys

Website `hitungpointv2` adalah sumber kebenaran jadwal, kuota, pendaftaran, dan status pembayaran. Pendaftaran dari web dan WhatsApp masuk ke tabel `SlotRegistration` yang sama. Reservasi WhatsApp memakai fungsi `registerSlot` milik website: transaksi mengunci baris jadwal, memeriksa kuota dan memasukkan pendaftaran secara atomik. Bot tidak menyimpan atau menghitung kuota lokal; data sesi lokal hanya dipakai untuk operasi grup/pairing setelah website menyatakan pembayaran terverifikasi.

## Environment variables

Di Vercel untuk website, atur:

- `BOTWA_WEBHOOK_URL`: URL HTTPS publik server Pterodactyl sampai endpoint `/api/web/registration`.
- `BOTWA_WEBHOOK_TOKEN`: rahasia acak panjang yang sama dengan token di server bot.
- `DATABASE_URL`: database produksi website yang sama dengan fitur jadwal/slot.

Di Pterodactyl untuk bot, atur:

- `BOTWA_WEBHOOK_TOKEN`: nilai yang sama dengan Vercel.
- `WEBSITE_URL`: origin website, biasanya `https://warungft.my.id`.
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
4. Gunakan satu grup WhatsApp khusus untuk setiap jadwal. Dari dalam grup tersebut, owner menjalankan `.webslot [ID jadwal] [BR|CS]`, misalnya `.webslot ID_JADWAL BR`. Sebelum menautkan, bot mengecek ID dan mode secara langsung ke website, menolak ID yang tidak ditemukan atau mode yang berbeda, serta menolak grup/ID yang sudah tertaut ke sesi lain. Balasan bot menampilkan kode jadwal, tanggal, jam, mode, dan kapasitas resmi sebagai konfirmasi.
5. Pastikan `BOTWA_WEBHOOK_TOKEN` sama pada Vercel dan Pterodactyl, `WEBSITE_URL` mengarah ke website, serta `BOTWA_WEBHOOK_URL` mengarah ke bot. Deploy website dan restart bot.
6. Untuk BR, isi teks OPR/GAS sesuai jadwal sesi. Jika baru ditambahkan setelah sesi penuh, jalankan `.brtimer` di grup sesi; panggilan berikutnya tidak akan mengatur ulang timer.

## Siklus harian (jadwal otomatis tiap hari)

Jadwal di website kini dibuat otomatis tiap hari dari **siklus** (mis. `20:00 C1`). ID jadwal berganti setiap hari, jadi grup ditautkan ke **ID siklus** yang tetap, bukan ke ID jadwal harian.

- Tautkan sekali per siklus: di grup sesi jalankan `.webslot` lalu pilih jadwal hari ini dari siklus itu (atau `.webslot ID_JADWAL BR`). Bot menyimpan ID siklusnya, sehingga grup yang sama berlaku setiap hari. Menjalankan `.webslot` lagi di grup yang sama hanya menampilkan info, tanpa mengubah apa pun.
- Pendaftaran pertama pada hari baru mereset sesi: peserta hari sebelumnya dikeluarkan dari grup, grup ditutup lagi, daftar tim/penanda penuh/timer dikosongkan, lalu grup monitor diberi tahu. Pendaftaran untuk tanggal yang sudah lewat ditolak.
- Webhook website kini membawa `cycleId`, `slotDate`, `slotTime`, dan `movedFrom`. Bila `movedFrom` terisi, peserta dipindahkan otomatis dari sesi yang sudah penuh ke siklus berikutnya; bot menambahkan catatan itu pada pesan konfirmasi.
- Jadwal lama tanpa siklus tetap memakai ID jadwal seperti sebelumnya.

## Alur otomatis

- Setelah pembayaran diterima dan pendaftaran berstatus diterima, website mengirim ID pendaftaran, mode, nama tim, nick perwakilan, dan nomor WhatsApp ke bot melalui endpoint ber-token.
- Peserta WA dapat menjalankan `.jadwalweb` untuk membaca jadwal dan sisa slot dari website, lalu `.daftarweb ID_JADWAL | NAMA TIM | NICK PERWAKILAN` di chat pribadi. Reservasi langsung dibuat di database website dengan operasi atomik yang sama seperti web; nomor WhatsApp menjadi pemilik pendaftaran. Pemilik boleh mendaftar pada banyak jadwal berbeda; website tetap mencegah lebih dari satu pendaftaran aktif dari nomor yang sama pada jadwal yang sama. Pengaturan admin `Batas slot aktif lintas jadwal = 0` berarti tanpa batas lintas jadwal; pembatasan anti-spam lima percobaan per 10 menit tetap berlaku.
- Bot menampilkan kode pendaftaran, biaya, QRIS website (bila dikonfigurasi), dan masa tahan. Peserta mengirim bukti sebagai foto dengan caption `.buktiweb KODE`; bukti/status berubah pada pendaftaran website yang sama dan diperiksa melalui panel admin website. `.statusweb` menampilkan status tersimpan tersebut.
- Status `DITERIMA` menjadi tanda pembayaran terverifikasi bagi kedua kanal. Pembayaran eksternal tetap ditautkan ke `registrationId` pada data pembayaran website; notifikasi ke bot hanya dikirim sesudah website menyelesaikan keputusan penerimaan.
- Bot menambahkan nomor perwakilan ke grup. Jika WhatsApp menolak direct-add, bot mengirim tautan undangan ke nomor tersebut; bila keduanya gagal, grup monitor diberi peringatan untuk penanganan manual.
- Website juga mengirim penanda jadwal penuh yang berasal dari hitungan database; bot memakai penanda tersebut untuk pairing/pembukaan grup. Bot tidak menggunakan panjang daftar lokal untuk menolak atau menerima reservasi.
- CS: setelah jadwal penuh menurut website, urutan peserta yang sudah diterima diacak, pairing dikirim, lalu grup dibuka.
- BR: setelah jadwal penuh menurut website, daftar tim yang sudah diterima diacak dan bot mengirim rules serta informasi laporan. Bot mengirim OPR dan GAS dari environment; grup terbuka otomatis 40 menit setelah pesan GAS bot. Pesan admin tidak memulai ulang timer.
- Waktu pembukaan disimpan di database bot sehingga dijadwalkan kembali setelah restart. Bot harus tetap berjalan dan menjadi admin grup.

Jembatan ini aktif setelah website dan bot dideploy serta environment URL/token diatur. Source code tidak mengubah environment/deployment produksi.

Website mencatat kegagalan pemanggilan webhook ke log server, tetapi saat ini belum memiliki outbox/retry otomatis. Jika pembayaran/pendaftaran sudah diterima di website namun peserta tidak diproses bot, periksa log deployment Vercel dan log bot, pastikan sesi tertaut serta token cocok, kemudian lakukan penanganan atau pemrosesan ulang secara manual. Jangan menganggap status pendaftaran yang diterima berarti bot telah berhasil menambahkan peserta.

## Pendaftaran WhatsApp dengan tombol (mengikuti website)

- Peserta mengetik `daftar` di chat pribadi bot. Bot menampilkan tombol **Daftar BR** dan **Daftar CS**, lalu daftar jadwal terbuka dari website (sisa slot dan biaya). Setelah memilih jadwal, peserta mengirim `NAMA TIM | NICK PERWAKILAN`, membayar lewat QRIS, dan mengirim foto bukti. Semua data dibaca dan ditulis lewat `/api/bot/whatsapp/slots`.
- Bot tidak menyimpan harga, slot, atau kuota sendiri. Perintah lama (`.setharga`, `.setgame`, `.addgrub`, `.delgrub`, `.listgrub`, `.resettur`, `.setmode`, `.setgateway`, `.infomode`, `.close/.open daftar`) dinonaktifkan dan hanya menampilkan petunjuk ke website.
- Di dalam grup sesi, owner mengetik `.webslot` tanpa argumen untuk memilih jadwal dari website dengan tombol. Mode dan kapasitas ikut jadwal website.
