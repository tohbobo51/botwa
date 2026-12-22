import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

// Cadangan terpisah dari database.json: ID grup sesi tetap tersimpan walau database bot direset/rusak
const BACKUP_FILE = path.join(process.cwd(), 'database', 'web-slot-sessions.backup.json');

const OPEN_DELAY_MS = 40 * 60 * 1000;
const CAPACITY = { BR: 12, CS: 4 };
const timers = new Map();
const sessionLocks = new Map();
const timerLocks = new Map();

function sessions() {
  if (!global.db) throw new Error('Database bot belum siap.');
  if (!global.db.game) global.db.game = {};
  if (!global.db.game.webSlotSessions) global.db.game.webSlotSessions = {};
  const all = global.db.game.webSlotSessions;
  if (Object.keys(all).length === 0 && !global.__webSlotRestored) {
    global.__webSlotRestored = true;
    try {
      const saved = JSON.parse(fs.readFileSync(BACKUP_FILE, 'utf8'));
      if (saved && typeof saved === 'object' && Object.keys(saved).length) {
        Object.assign(all, saved);
        console.log(`[web-slots] ${Object.keys(saved).length} grup sesi dipulihkan dari cadangan.`);
      }
    } catch { /* belum ada cadangan */ }
  }
  return all;
}

function normalizeJid(number) {
  const digits = String(number || '').replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) throw new Error('Nomor WhatsApp tidak valid.');
  return `${digits}@s.whatsapp.net`;
}

function shuffled(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

async function persist() {
  if (typeof global.persistBotData === 'function') await global.persistBotData();
  try {
    const all = global.db?.game?.webSlotSessions;
    if (all && Object.keys(all).length) {
      fs.mkdirSync(path.dirname(BACKUP_FILE), { recursive: true });
      fs.writeFileSync(BACKUP_FILE, JSON.stringify(all, null, 2));
    }
  } catch (error) {
    console.warn('[web-slots] gagal menulis cadangan grup sesi:', error?.message || error);
  }
}

/** Kunci sesi: satu grup per siklus + jam main (siklus punya banyak sesi per hari) */
function cycleSessionKey(cycleId, slotTime) {
  return cycleId && slotTime ? `${cycleId}@${slotTime}` : '';
}

/** Cari sesi tertaut; sesi lama (kunci = cycleId saja) otomatis dipindah ke kunci baru bila jam mainnya cocok */
function resolveSessionKey(all, payload) {
  const cycleId = String(payload?.cycleId || '').trim();
  const slotTime = String(payload?.slotTime || '').trim();
  const scheduleId = String(payload?.scheduleId || '').trim();
  const gameMode = String(payload?.gameMode || '').toUpperCase();
  // CS memakai satu slotTime teknis 00:00 untuk semua batch; gunakan scheduleId.
  if (gameMode === 'CS' && scheduleId && all[scheduleId]) return scheduleId;
  const k = cycleSessionKey(cycleId, slotTime);
  if (k && all[k]) return k;
  if (k && all[cycleId]) {
    const legacy = all[cycleId];
    if (legacy.slotTime === slotTime || (!legacy.slotTime && String(legacy.scheduleLabel || '').includes(slotTime))) {
      const oldTimer = timers.get(cycleId);
      if (oldTimer) { clearTimeout(oldTimer); timers.delete(cycleId); }
      all[k] = legacy;
      delete all[cycleId];
      legacy.scheduleId = k;
      legacy.slotTime = slotTime;
      return k;
    }
  }
  if (all[scheduleId]) return scheduleId;
  return '';
}

/**
 * Setiap batch CS (C1, C2, dst.) yang belum punya grup dibuat otomatis oleh bot,
 * lalu owner ditambahkan sebagai admin dan grup ditutup sampai sesi dimulai.
 */
async function autoCreateSessionGroup(client, all, payload) {
  const cycleId = String(payload?.cycleId || '').trim();
  const slotTime = String(payload?.slotTime || '').trim();
  const code = String(payload?.scheduleCode || '').trim();
  const match = /\bC(\d+)\b/i.exec(code);
  const gameMode = String(payload.gameMode || '').toUpperCase();
  const key = gameMode === 'CS' ? String(payload?.scheduleId || '').trim() : cycleSessionKey(cycleId, slotTime);
  if (!cycleId || (gameMode === 'BR' && (!slotTime || !match || Number(match[1]) < 2)) || (gameMode === 'CS' && (!key || !match))) return '';
  const owners = Array.from(new Set((global.owner || []).map((n) => String(n).replace(/\D/g, '')).filter(Boolean))).map((n) => `${n}@s.whatsapp.net`);
  const format = /\b([1-4]v[1-4])\b/i.exec(code)?.[1] || '';
  const batch = match ? `C${match[1]}` : code;
  const name = gameMode === 'CS' ? `CS ${format} ${batch}`.trim().slice(0, 100) : code.slice(0, 100);
  let group;
  try {
    group = await client.groupCreate(name, owners);
  } catch (error) {
    console.warn('[web-slots] groupCreate dengan owner gagal, coba tanpa peserta:', error?.message || error);
    group = await client.groupCreate(name, []);
  }
  const groupJid = group?.id;
  if (!groupJid) throw Object.assign(new Error('Gagal membuat grup sesi otomatis.'), { status: 502 });
  const notes = [];
  if (owners.length) {
    try {
      await client.groupParticipantsUpdate(groupJid, owners, 'promote');
    } catch (error) {
      notes.push('owner belum bisa dijadikan admin otomatis');
      try {
        const invite = await client.groupInviteCode(groupJid);
        for (const owner of owners) await client.sendMessage(owner, { text: `Grup sesi baru *${name}* sudah dibuat. Masuk lewat https://chat.whatsapp.com/${invite} lalu jadikan dirimu admin.` }).catch(() => {});
      } catch { /* abaikan */ }
    }
  }
  await client.groupSettingUpdate(groupJid, 'announcement').catch(() => {});
  linkWebSession({
    scheduleId: key,
    cycleId,
    slotTime,
    day: payload.slotDate,
    gameMode,
    groupJid,
    label: `${code} ${payload.slotDate}${gameMode === 'CS' ? '' : ` ${slotTime}`}`.trim(),
    capacity: payload.scheduleCapacity,
  });
  await persist();
  const monitor = global.db?.game?.[gameMode === 'BR' ? 'webMonitorBR' : 'webMonitorCS'];
  if (monitor) await client.sendMessage(monitor, { text: `🆕 Grup sesi *${name}* dibuat otomatis dan ditautkan (${gameMode}).${notes.length ? ` Catatan: ${notes.join(', ')}.` : ' Owner sudah jadi admin.'}` }).catch(() => {});
  return key;
}

async function openSession(client, scheduleId, session) {
  if (!session || session.opened || !session.openAt || Date.now() < session.openAt) return;
  try {
    await client.groupSettingUpdate(session.groupJid, 'not_announcement');
    session.opened = true;
    session.openedAt = Date.now();
    await persist();
    const text = `🔓 Grup sesi *${session.gameMode}* sekarang dibuka. Silakan mulai chat sesuai aturan panitia.`;
    await client.sendMessage(session.groupJid, { text });
    const monitor = global.db?.game?.[session.gameMode === 'BR' ? 'webMonitorBR' : 'webMonitorCS'];
    if (monitor) await client.sendMessage(monitor, { text: `✅ Grup sesi ${session.gameMode} ${session.scheduleLabel || scheduleId} dibuka otomatis setelah 40 menit.` });
  } catch (error) {
    console.error('[web-slots] gagal membuka grup:', scheduleId, error?.message || error);
    session.opened = false;
    await persist().catch(() => {});
    scheduleOpen(client, scheduleId, session, 60_000);
  }
}

function scheduleOpen(client, scheduleId, session, delayOverride) {
  const old = timers.get(scheduleId);
  if (old) clearTimeout(old);
  if (!session?.openAt || session.opened) return;
  const delay = delayOverride ?? Math.max(0, session.openAt - Date.now());
  const timer = setTimeout(() => openSession(client, scheduleId, session), delay);
  timer.unref?.();
  timers.set(scheduleId, timer);
}

export function resumeWebSlotTimers(client) {
  let all;
  try { all = sessions(); } catch { return; }
  for (const [scheduleId, session] of Object.entries(all)) {
    if (session.openAt && !session.opened) scheduleOpen(client, scheduleId, session);
    if (!session.fullNotified && session.capacityReached) sendSessionFull(client, scheduleId, session);
  }
}

export async function startBrTimer(client, scheduleId) {
	const pending = timerLocks.get(scheduleId);
	if (pending) return pending;
	const operation = (async () => {
	const session = sessions()[scheduleId];
	if (!session || session.gameMode !== 'BR') throw new Error('Sesi BR tidak ditemukan.');
		if (!session.capacityReached) throw new Error('Timer hanya bisa dimulai setelah website menyatakan jadwal penuh.');
  if (session.openAt || session.opened) return { alreadyStarted: true, openAt: session.openAt || session.openedAt };
  const opr = process.env.BOTWA_BR_OPR_TEXT?.trim();
  const gas = process.env.BOTWA_BR_GAS_TEXT?.trim();
  if (!opr || !gas) throw new Error('Atur BOTWA_BR_OPR_TEXT dan BOTWA_BR_GAS_TEXT di environment Pterodactyl terlebih dahulu.');
  await client.sendMessage(session.groupJid, { text: `*OPR*\n${opr}` });
  const gasResult = await client.sendMessage(session.groupJid, { text: `*GAS*\n${gas}` });
  session.lastOprGasMessageId = gasResult?.key?.id || null;
  session.openAt = Date.now() + OPEN_DELAY_MS;
  await persist();
  scheduleOpen(client, scheduleId, session);
  const monitor = global.db?.game?.webMonitorBR;
	if (monitor) await client.sendMessage(monitor, { text: `⏱️ Timer BR ${session.scheduleLabel || scheduleId} dimulai. Grup terbuka 40 menit setelah pesan GAS bot.` });
	return { alreadyStarted: false, openAt: session.openAt };
	})();
	timerLocks.set(scheduleId, operation);
	try {
		return await operation;
	} finally {
		if (timerLocks.get(scheduleId) === operation) timerLocks.delete(scheduleId);
	}
}

function sendSessionFull(client, scheduleId, session) {
  if (session.fullNotified || !session.capacityReached) return;
  session.fullNotified = true;
  const teams = shuffled(session.registrations).slice(0, session.capacity);
  session.pairing = teams.map((team, i) => ({ position: i + 1, teamName: team.teamName, representative: team.representative, whatsappNumber: team.whatsappNumber }));
  const mentions = teams.map((team) => normalizeJid(team.whatsappNumber));
  const bracket = session.gameMode === 'CS'
    ? `*BRACKET CLASH SQUAD — 4 TIM*\n${teams[0].teamName} vs ${teams[1].teamName}\n${teams[2].teamName} vs ${teams[3].teamName}`
    : `*DAFTAR TIM BATTLE ROYAL — 12 TIM*\n${teams.map((team, i) => `${i + 1}. ${team.teamName} — ${team.representative}`).join('\n')}`;
  const rules = process.env[session.gameMode === 'BR' ? 'BOTWA_BR_RULES' : 'BOTWA_CS_RULES'] || 'Aturan sesi akan disampaikan admin. Ikuti instruksi panitia di grup.';
  const room = session.gameMode === 'CS'
    ? (process.env.BOTWA_CS_ROOM_TEXT || 'Untuk Clash Squad, pemain membuat room sendiri sesuai arahan panitia.')
    : '';
  const report = 'Untuk laporan atau komplain, hubungi admin melalui pesan pribadi.';
  (async () => {
    try {
      await client.sendMessage(session.groupJid, { text: `✅ *SESI PENUH — ${session.gameMode}*\n${session.scheduleLabel || scheduleId}\nTotal: ${session.capacity} tim.` });
      await client.sendMessage(session.groupJid, { text: rules });
      if (room) await client.sendMessage(session.groupJid, { text: room });
      await client.sendMessage(session.groupJid, { text: bracket, mentions });
      await client.sendMessage(session.groupJid, { text: report });
      if (session.gameMode === 'BR') {
        try {
          await startBrTimer(client, scheduleId);
        } catch (timerError) {
          await client.sendMessage(session.groupJid, { text: `⚠️ Grup tetap tertutup sampai owner mengatur jadwal OPR/GAS dan menjalankan .brtimer. Timer belum dimulai.` }).catch(() => {});
          const monitor = global.db?.game?.webMonitorBR;
          if (monitor) await client.sendMessage(monitor, { text: `⚠️ Sesi BR ${session.scheduleLabel || scheduleId} penuh, tetapi timer belum dimulai: ${timerError.message}` });
        }
      } else {
        await client.groupSettingUpdate(session.groupJid, 'not_announcement');
        session.opened = true;
        session.openedAt = Date.now();
        await client.sendMessage(session.groupJid, { text: '🔓 Grup Clash Squad dibuka agar peserta dapat berkoordinasi membuat room.' });
      }
      await persist();
      const monitor = global.db?.game?.[session.gameMode === 'BR' ? 'webMonitorBR' : 'webMonitorCS'];
      if (monitor) await client.sendMessage(monitor, { text: session.gameMode === 'BR'
        ? `🏁 Sesi BR ${session.scheduleLabel || scheduleId} penuh (12 tim). Timer berjalan setelah OPR/GAS bot; admin dapat menjalankan .brtimer bila belum dimulai.`
        : `🏁 Sesi CS ${session.scheduleLabel || scheduleId} penuh (4 tim) dan grup sudah dibuka.` });
    } catch (error) {
      session.fullNotified = false;
      console.error('[web-slots] gagal mengirim pesan sesi penuh:', error?.message || error);
      await persist().catch(() => {});
    }
  })();
}

// Sesi yang tertaut ke SIKLUS harian dipakai ulang tiap hari. Saat pendaftaran pertama hari baru masuk,
// status hari kemarin dibersihkan: peserta lama dikeluarkan, grup ditutup lagi, timer dan penanda penuh direset.
async function rollSessionDay(client, key, session, day, payload) {
  const oldTimer = timers.get(key);
  if (oldTimer) { clearTimeout(oldTimer); timers.delete(key); }
  const leaving = [];
  for (const entry of session.registrations || []) {
    try { leaving.push(normalizeJid(entry.whatsappNumber)); } catch { /* nomor tidak valid, lewati */ }
  }
  const monitor = global.db?.game?.[session.gameMode === 'BR' ? 'webMonitorBR' : 'webMonitorCS'];
  if (leaving.length) {
    try {
      await client.groupParticipantsUpdate(session.groupJid, leaving, 'remove');
    } catch (error) {
      console.warn('[web-slots] gagal mengeluarkan peserta sesi kemarin:', error?.message || error);
      if (monitor) await client.sendMessage(monitor, { text: `⚠️ Sesi baru ${session.scheduleLabel || key}: gagal mengeluarkan ${leaving.length} peserta hari sebelumnya dari grup. Keluarkan manual.` }).catch(() => {});
    }
  }
  await client.groupSettingUpdate(session.groupJid, 'announcement').catch(() => {});
  session.day = day;
  session.registrations = [];
  session.capacityReached = false;
  session.fullNotified = false;
  session.opened = false;
  delete session.openAt;
  delete session.openedAt;
  delete session.pairing;
  delete session.lastOprGasMessageId;
  if (payload?.scheduleLabel) session.scheduleLabel = String(payload.scheduleLabel).slice(0, 120);
  await persist();
  if (monitor) await client.sendMessage(monitor, { text: `🔄 Sesi harian ${session.scheduleLabel || key} dimulai untuk ${day}. Peserta hari sebelumnya dikeluarkan (${leaving.length}) dan grup ditutup lagi.` }).catch(() => {});
}

async function processWebRegistration(client, payload) {
  const all = sessions();
  const scheduleId = String(payload?.scheduleId || '').trim();
  const registrationId = String(payload?.registrationId || '').trim();
  const gameMode = String(payload?.gameMode || '').toUpperCase();
  if (!scheduleId || !registrationId || !['BR', 'CS'].includes(gameMode)) throw new Error('scheduleId, registrationId, atau gameMode tidak valid.');
  if (!payload?.whatsappNumber || !payload?.teamName || !payload?.representative) throw new Error('Data pendaftaran belum lengkap.');
  // Grup tertaut ke siklus harian (ID tetap) bila ada; jadwal lama tanpa siklus memakai ID jadwal
  let key = resolveSessionKey(all, payload);
  if (!key) key = await autoCreateSessionGroup(client, all, payload);
  const session = key ? all[key] : null;
  if (!session) throw Object.assign(new Error('Grup sesi belum ditautkan oleh admin bot.'), { status: 409 });
  if (session.gameMode !== gameMode) throw Object.assign(new Error('Mode pendaftaran tidak cocok dengan grup sesi.'), { status: 409 });
  const day = String(payload?.slotDate || '').trim();
  if (session.cycleId && day) {
    if (session.day && day < session.day) throw Object.assign(new Error('Sesi untuk tanggal itu sudah berganti.'), { status: 409 });
    if (session.day !== day) await rollSessionDay(client, key, session, day, payload);
  }
  if (session.scheduleLabel === key && payload.scheduleLabel) session.scheduleLabel = String(payload.scheduleLabel).slice(0, 120);
  const movedNote = payload.movedFrom
    ? `\nℹ️ Sesi *${String(payload.movedFrom).slice(0, 60)}* sudah penuh, jadi pendaftaran Anda otomatis dipindahkan ke sesi berikutnya (pembayaran tetap berlaku).\n`
    : '';
  if (payload.registrationStatus && payload.registrationStatus !== 'DITERIMA') throw Object.assign(new Error('Pendaftaran belum diterima website.'), { status: 409 });
  if (payload.paymentStatus && payload.paymentStatus !== 'TERVERIFIKASI') throw Object.assign(new Error('Pembayaran belum diverifikasi website.'), { status: 409 });
  const websiteCapacity = Number(payload.scheduleCapacity);
  if (Number.isInteger(websiteCapacity) && websiteCapacity > 0) session.capacity = websiteCapacity;
  session.capacityReached = Boolean(payload.scheduleFull);
  const priorEntry = session.registrations.find((r) => r.registrationId === registrationId);
  if (priorEntry && !priorEntry.addFailed) {
    sendSessionFull(client, key, session);
    return { ok: true, duplicate: true, session: session.scheduleLabel };
  }
  if (priorEntry?.addFailed) session.registrations = session.registrations.filter((r) => r.registrationId !== registrationId);
  const jid = normalizeJid(payload.whatsappNumber);
  const entry = {
    registrationId,
    teamName: String(payload.teamName).slice(0, 80),
    representative: String(payload.representative).slice(0, 80),
    whatsappNumber: String(payload.whatsappNumber),
    joined: false,
    registeredAt: Date.now(),
  };
  session.registrations.push(entry);
  let added = false;
  try {
    const result = await client.groupParticipantsUpdate(session.groupJid, [jid], 'add');
    const code = String(result?.[0]?.status || '');
    if (!['403', '401', '408', '500'].includes(code)) {
      entry.joined = true;
      added = true;
    }
  } catch (error) {
    console.warn('[web-slots] direct add gagal, kirim invite:', error?.message || error);
  }
  if (!added) {
    try {
      const inviteCode = await client.groupInviteCode(session.groupJid);
      entry.inviteSentAt = Date.now();
      await client.sendMessage(jid, { text: `✅ *Pendaftaran ${gameMode} terkonfirmasi*\nTim: *${entry.teamName}*\nSesi: *${session.scheduleLabel || key}*\n\nBot belum dapat menambahkan nomor Anda otomatis.${movedNote} Silakan masuk lewat tautan undangan ini:\nhttps://chat.whatsapp.com/${inviteCode}\n\nSimpan nomor bot ini agar pemberitahuan sesi dan bantuan dapat diterima.` });
    } catch (error) {
      entry.addFailed = true;
      const monitor = global.db?.game?.[gameMode === 'BR' ? 'webMonitorBR' : 'webMonitorCS'];
      if (monitor) await client.sendMessage(monitor, { text: `⚠️ Gagal memasukkan/mengundang ${entry.teamName} (${entry.whatsappNumber}) ke grup sesi ${session.scheduleLabel || scheduleId}. Tambahkan manual.` }).catch(() => {});
      await persist();
      throw Object.assign(new Error('Gagal menambahkan peserta dan membuat tautan undangan; admin telah diberi tahu.'), { status: 502 });
    }
  } else {
    await client.sendMessage(jid, { text: `✅ *Pendaftaran ${gameMode} terkonfirmasi*\nTim: *${entry.teamName}*\nSesi: *${session.scheduleLabel || key}*${movedNote}\n\nAnda sudah dimasukkan ke grup WhatsApp sesi. Simpan nomor bot ini agar pemberitahuan dan bantuan sesi dapat diterima.` });
  }
  if (Array.isArray(payload.acceptedRegistrations)) {
    const priorById = new Map(session.registrations.map((entry) => [entry.registrationId, entry]));
    session.registrations = payload.acceptedRegistrations
      .filter((entry) => entry?.registrationId && entry?.teamName && entry?.representative && entry?.whatsappNumber)
      .map((entry) => ({
        ...(priorById.get(String(entry.registrationId)) || {}),
        registrationId: String(entry.registrationId),
        teamName: String(entry.teamName).slice(0, 80),
        representative: String(entry.representative).slice(0, 80),
        whatsappNumber: String(entry.whatsappNumber),
      }));
  }
  await persist();
  sendSessionFull(client, key, session);
  return { ok: true, method: added ? 'direct' : 'invite', session: session.scheduleLabel || key, scheduleFull: session.capacityReached };
}

export async function handleWebRegistration(client, payload) {
  const cycleId = String(payload?.cycleId || '').trim();
  const scheduleId = String(payload?.gameMode || '').toUpperCase() === 'CS'
    ? String(payload?.scheduleId || '').trim()
    : (cycleSessionKey(cycleId, String(payload?.slotTime || '').trim()) || String(payload?.scheduleId || '').trim());
  const previous = sessionLocks.get(scheduleId) || Promise.resolve();
  let release;
  const current = new Promise((resolve) => { release = resolve; });
  sessionLocks.set(scheduleId, current);
  await previous;
  try {
    return await processWebRegistration(client, payload);
  } finally {
    release();
    if (sessionLocks.get(scheduleId) === current) sessionLocks.delete(scheduleId);
  }
}

export function linkWebSession({ scheduleId, cycleId, slotTime, day, gameMode, groupJid, label, capacity }) {
  const all = sessions();
  const mode = String(gameMode || '').toUpperCase();
  // CS ditautkan per scheduleId agar C1, C2, dan seterusnya punya grup sendiri.
  const key = String(mode === 'CS' ? (scheduleId || '') : (cycleSessionKey(cycleId, slotTime) || cycleId || scheduleId || '')).trim();
  if (!key || !CAPACITY[mode]) throw new Error('Format: .webslot [scheduleId] [BR|CS]');
  const existing = all[key];
  if (existing && existing.groupJid !== groupJid) throw new Error('Siklus/jadwal ini sudah tertaut ke grup WhatsApp lain. Periksa sesi yang sudah ada sebelum mengubah pemetaan.');
  if (existing && cycleId) return Object.assign(existing, { alreadyLinked: true });
  if (Object.entries(all).some(([id, session]) => id !== key && session.groupJid === groupJid)) {
    throw new Error('Grup ini sudah tertaut ke sesi lain. Gunakan grup khusus untuk setiap siklus/jadwal agar peserta tidak tercampur.');
  }
  if (existing?.registrations?.length) throw new Error('Sesi ini sudah memiliki pendaftar dan tidak bisa ditautkan ulang.');
  const websiteCapacity = Number(capacity);
  all[key] = {
    scheduleId: key,
    cycleId: cycleId ? String(cycleId) : null,
    slotTime: slotTime ? String(slotTime) : null,
    day: day ? String(day) : null,
    gameMode: mode,
    groupJid,
    scheduleLabel: String(label || scheduleId),
    capacity: Number.isInteger(websiteCapacity) && websiteCapacity > 0 ? websiteCapacity : CAPACITY[mode],
    capacityReached: false,
    registrations: [],
    fullNotified: false,
    opened: false,
    linkedAt: Date.now(),
  };
  return all[key];
}

// Putuskan tautan grup ke sesi web (mis. salah pasang). Mengembalikan sesi yang dihapus, atau null bila grup tidak tertaut.
export function unlinkWebSession(groupJid) {
  const all = sessions();
  const entry = Object.entries(all).find(([, session]) => session.groupJid === groupJid);
  if (!entry) return null;
  const [key, session] = entry;
  const timer = timers.get(key);
  if (timer) { clearTimeout(timer); timers.delete(key); }
  delete all[key];
  return { key, session };
}

export function setWebMonitor(mode, groupJid) {
  if (!['BR', 'CS'].includes(mode)) throw new Error('Mode monitor harus BR atau CS.');
  if (!global.db?.game) global.db.game = {};
  global.db.game[mode === 'BR' ? 'webMonitorBR' : 'webMonitorCS'] = groupJid;
}

export function verifyWebSlotToken(req) {
  const expected = process.env.BOTWA_WEBHOOK_TOKEN || '';
  const provided = String(req.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!expected || !provided) return false;
  const a = Buffer.from(expected);
  const b = Buffer.from(provided);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
