# Relay OTP verifikasi WhatsApp (website → bot Baileys)

Website (Vercel) meminta bot mengirim kode OTP 6 digit ke nomor pemain. Website membuat dan memeriksa kode; bot hanya mengirim pesan.

## Environment

Bot (panel/server bot) dan website (Vercel) memakai **nilai yang sama**:

- `BOTWA_OTP_TOKEN`: rahasia acak minimal 32 karakter, **berbeda** dari `BOTWA_WEBHOOK_TOKEN`. Contoh membuat: `openssl rand -hex 32`.

Hanya di Vercel:

- `BOTWA_RELAY_URL`: hostname HTTPS Cloudflare Tunnel, mis. `https://bot.contoh.com` (tanpa path).
- Opsional: `BOTWA_CF_ACCESS_ID` dan `BOTWA_CF_ACCESS_SECRET` bila tunnel dilindungi Cloudflare Access (service token).

## Cloudflare Tunnel

Arahkan hostname tunnel ke port HTTP bot (`PORT` / `SERVER_PORT`):

```yaml
ingress:
  - hostname: bot.contoh.com
    service: http://localhost:3000
  - service: http_status:404
```

Saran tambahan di dashboard Cloudflare: aturan WAF rate limiting untuk path `/api/web/otp*`, dan Cloudflare Access service token agar hanya Vercel yang bisa menjangkau path tersebut.

## Endpoint

Semua request wajib memuat header:

- `Authorization: Bearer <BOTWA_OTP_TOKEN>`
- `x-otp-timestamp`: detik Unix (selisih maksimum 60 detik)
- `x-otp-nonce`: hex acak 16–64 karakter, sekali pakai
- `x-otp-signature`: `HMAC-SHA256(BOTWA_OTP_TOKEN, "<timestamp>.<nonce>.<body mentah>")` dalam hex (body kosong untuk GET)

| Endpoint | Fungsi |
| --- | --- |
| `GET /api/web/otp/health` | `{ "ok": true, "online": true/false }` — apakah koneksi WhatsApp bot sedang terbuka |
| `POST /api/web/otp` | Body `{ "phone": "62812…", "code": "123456", "ttlMinutes": 10 }`; mengirim pesan OTP |

Respons error: `401` autentikasi/tanda tangan/replay, `400` payload tidak valid, `422` nomor tidak terdaftar di WhatsApp, `429` dibatasi, `502` gagal kirim, `503` bot offline atau relay belum dikonfigurasi.

## Pembatasan percobaan

- 10 autentikasi gagal per IP dalam 10 menit → IP dikunci (429) selama sisa jendela.
- Per nomor: 3 kiriman / 10 menit dan 6 / jam. Per IP: 30 / 10 menit. Global: 120 / jam.
- Hitungan disimpan di memori bot, jadi reset saat bot restart. Batas per akun, jeda resend 60 detik, dan 5 percobaan input kode tetap ditegakkan oleh website.

Kode OTP tidak pernah ditulis ke log; nomor hanya dicatat dalam bentuk samar.
