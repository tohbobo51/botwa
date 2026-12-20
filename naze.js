process.once('uncaughtException', console.error)
process.once('unhandledRejection', console.error)

/*
	* Create By Naze
	* Follow https://github.com/nazedev
	* Whatsapp : https://whatsapp.com/channel/0029VaWOkNm7DAWtkvkJBK43
*/

import './settings.js';
import fs from 'fs';
import os from 'os';
import util from 'util';
import path from 'path';
import axios from 'axios';
import chalk from 'chalk';
import yts from 'yt-search';
import fetch from 'node-fetch';
import FileType from 'file-type';
import { Chess } from 'chess.js';
import { fileURLToPath } from 'url';
import FormData from 'form-data';
import webp from 'node-webpmux';
import { createRequire } from 'module';
import speed from 'performance-now';
import moment from 'moment-timezone';
import { performance } from 'perf_hooks';
import PhoneNum from 'awesome-phonenumber';
import { exec, spawn, execSync } from 'child_process';
import { generateWAMessageContent, jidNormalizedUser, getContentType } from 'baileys';

import 'moment/min/locales.js';
import { UguuSe } from './lib/uploader.js';
import TicTacToe from './lib/tictactoe.js';
import { antiSpam } from './src/antispam.js';
import { ytMp4, ytMp3 } from './lib/scraper.js';
import templateMenu from './lib/template_menu.js';
import { toAudio, toPTT, toVideo } from './lib/converter.js';
import { GroupUpdate, LoadDataBase } from './src/message.js';
import { JadiBot, StopJadiBot, ListJadiBot } from './src/jadibot.js';
import { cmdAdd, cmdAddHit, addExpired, getPosition, getExpired, getStatus, checkStatus, getAllExpired, checkExpired } from './src/database.js';
import { rdGame, iGame, tGame, gameSlot, gameCasinoSolo, gameSamgongSolo, gameMerampok, gameBegal, daily, buy, setLimit, addLimit, addMoney, setMoney, transfer, Blackjack, SnakeLadder } from './lib/game.js';
import { toBuffer } from 'qrcode';
import { createQrisOrder, isMidtransConfigured, verifyMidtransNotification, amountMatches } from './src/midtrans.js';
import { createIpaymuPayment, isIpaymuConfigured } from './src/ipaymu.js';
import { linkWebSession, setWebMonitor, startBrTimer } from './src/web-slots.js';
import { getWebsiteSchedule, listWebsiteSchedules, registerWebsiteSlot, submitWebsiteProof } from './src/website-slots-client.js';
import { startRegistration, showSchedules, chooseSchedule, cancelRegistration, handleRegistrationText, handleProofImage } from './src/wa-register.js';
import { buildMainMenu, buildParticipantGuide, buildOwnerGuide, buildPaymentInfo } from './src/guide-menus.js';

// Pembayaran: hanya iPaymu. Midtrans dan mode manual dinonaktifkan.
// Mode manual hanya bisa dihidupkan lagi lewat env PAYMENT_ALLOW_MANUAL=true (cadangan darurat).
const manualPaymentAllowed = () => String(process.env.PAYMENT_ALLOW_MANUAL || '').trim().toLowerCase() === 'true';

// Kirim tombol navigasi setelah aksi admin, supaya tidak perlu mengetik .adminmenu lagi.
async function sendAdminBack(client, m, prefix, extra = []) {
	try {
		await client.sendListMsg(m.chat, {
			title: 'PANEL ADMIN',
			text: 'Pilih langkah berikutnya, atau ketik *' + prefix + 'adminmenu* untuk kembali ke menu utama.',
			footer: 'WarungFT · Admin',
			buttons: [
				...extra,
				{ name: 'quick_reply', buttonParamsJson: { display_text: '⬅️ Kembali ke Panel Admin', id: prefix + 'adminmenu' } },
			]
		}, { quoted: m });
	} catch (e) {
		await m.reply('Ketik *' + prefix + 'adminmenu* untuk kembali ke Panel Admin.');
	}
}
import { getRandom, getBuffer, fetchJson, runtime, clockString, sleep, isUrl, formatDate, formatp, generateProfilePicture, errorCache, normalize, runUpdate, updateSettings, parseMention, fixBytes, similarity, pickRandom, encodeToLetters, tarBackup } from './lib/function.js';

const require = createRequire(import.meta.url);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const locales = moment.locales();
const timez = moment.tz.names();
const menfesTimeouts = new Map();
const settingsPath = path.join(__dirname, 'settings.js');

const fileContent = fs.readFileSync(__filename, 'utf-8');
const casesArray = [...fileContent.matchAll(/case\s+['"]([^'"]+)['"]/g)].map(match => match[1]);

const naze = async (naze, m, msg, store) => {
	if (!global.db) global.db = {};
	global.db.cases = global.db.cases || casesArray;
	const cases = global.db.cases;

	await LoadDataBase(naze, m);
	
	const botNumber = naze.decodeJid(naze.user.id);
	
	// Read Database
	const sewa = db.sewa
	const premium = db.premium
	const set = db.set[botNumber]
	
	// Database Game
	let suit = db.game.suit
	let chess = db.game.chess
	let chat_ai = db.game.chat_ai
	let menfes = db.game.menfes
	let tekateki = db.game.tekateki
	let tictactoe = db.game.tictactoe
	let tebaklirik = db.game.tebaklirik
	let kuismath = db.game.kuismath
	let blackjack = db.game.blackjack
	let tebaklagu = db.game.tebaklagu
	let tebakkata = db.game.tebakkata
	let family100 = db.game.family100
	let susunkata = db.game.susunkata
	let tebakbom = db.game.tebakbom
	let ulartangga = db.game.ulartangga
	let tebakkimia = db.game.tebakkimia
	let caklontong = db.game.caklontong
	let tebakangka = db.game.tebakangka
	let tebaknegara = db.game.tebaknegara
	let tebakgambar = db.game.tebakgambar
	let tebakbendera = db.game.tebakbendera
	if (!db.game.tournament) db.game.tournament = {};
	let tournament = db.game.tournament;
	if (!db.game.monitorMap) db.game.monitorMap = {};
	let monitorMap = db.game.monitorMap;
	if (!db.game.pendingApply) db.game.pendingApply = {};
	let pendingApply = db.game.pendingApply;
	if (!db.game.pendingSaveBot) db.game.pendingSaveBot = {};
	let pendingSaveBot = db.game.pendingSaveBot;
	if (!db.game.applySession) db.game.applySession = {};
	let applySession = db.game.applySession;
	if (!db.game.proofQueue) db.game.proofQueue = [];
	let proofQueue = db.game.proofQueue;
	if (db.game.activeProof === undefined) db.game.activeProof = null;
	if (!set.tournamentGroups) set.tournamentGroups = [];
		if (set.tournamentOpen === undefined) set.tournamentOpen = true;
		if (!set.slotOpen) set.slotOpen = { '11': true, '33': true, '44': true };
		// Hanya iPaymu (otomatis). Pengaturan lama manual/Midtrans yang tersimpan di database dipaksa ke iPaymu.
		set.paymentGateway = 'ipaymu';
		if (!manualPaymentAllowed() || !['manual', 'auto'].includes(set.paymentMode)) set.paymentMode = 'auto';
	if (!set.slotPrice) set.slotPrice = { '11': 10000, '33': 10000, '44': 10000 };
	if (!db.game.autoPayOrders) db.game.autoPayOrders = {};

  // Midtrans mengirim notifikasi bertanda tangan; validasi signature, nominal, dan order sebelum memproses pembayaran.
  if (!global._midtransHandlerSet) {
    global._midtransHandlerSet = true;
    global.midtransWebhookHandler = async ({ notification }) => {
      try {
        if (!verifyMidtransNotification(notification)) throw Object.assign(new Error('[Midtrans] Signature notifikasi tidak valid'), { status: 401 });
        const orderId = notification?.order_id;
        const order = db.game.autoPayOrders?.[orderId];
        if (!order || order.status !== 'pending') return;
        if (!['pending', 'settlement', 'capture', 'expire', 'deny', 'cancel'].includes(String(notification?.transaction_status || '').toLowerCase())) return;
        if (!amountMatches(notification?.gross_amount, order.amount)) throw new Error('[Midtrans] Nominal transaksi tidak cocok untuk order ' + orderId);
        const txStatus = String(notification.transaction_status).toLowerCase();
        if (notification.currency && notification.currency !== 'IDR') throw new Error('[Midtrans] Mata uang transaksi bukan IDR untuk order ' + orderId);
        if (!(notification.status_code === '200' && (txStatus === 'settlement' || (txStatus === 'capture' && String(notification.fraud_status || '').toLowerCase() === 'accept')))) {
          if (['expire', 'deny', 'cancel'].includes(txStatus)) { order.status = txStatus === 'expire' ? 'expired' : 'failed'; order.updatedAt = Date.now(); if (typeof global.persistBotData === 'function') await global.persistBotData(); }
          return;
        }
        order.status = 'paid';
        const { autoPayProcessJoin } = await import('./naze.js');
        const result = await autoPayProcessJoin({ naze, set, senderJid: order.senderJid, senderName: order.name, slot: order.pilihan, orderId });
        if (global.db?.game?.tournament?.[order.senderJid]) delete global.db.game.tournament[order.senderJid];
        if (global.tournamentTimers?.[order.senderJid]) { clearTimeout(global.tournamentTimers[order.senderJid]); delete global.tournamentTimers[order.senderJid]; }
        const _mGrp = db.game?.[order.gameMode === 'CS' ? 'webMonitorCS' : 'webMonitorBR'] || set.monitorGroup;
        if (_mGrp) {
          const _hargaFmt = new Intl.NumberFormat('id-ID').format(Number.parseFloat(notification.gross_amount));
          const _notifTxt = result.ok
            ? '💰 *PEMBAYARAN MIDTRANS QRIS BERHASIL!*\n@' + order.senderJid.split('@')[0] + ' (' + order.name + ')\nSlot: *' + order.pilihan + '* | Rp ' + _hargaFmt + '\nGrup: *' + result.grup?.name + '* | Metode: ' + (result.method === 'direct' ? 'Langsung dimasukkan ✅' : 'Kartu undangan dikirim 📨')
            : '⚠️ Pembayaran masuk tapi gagal proses: @' + order.senderJid.split('@')[0] + '\nError: ' + result.reason + '\nTangani manual.';
          await naze.sendMessage(_mGrp, { text: _notifTxt, mentions: [order.senderJid] }).catch(() => {});
        }
        if (typeof global.persistBotData === 'function') await global.persistBotData();
      } catch (err) {
        console.error('[Midtrans Webhook Handler Error]', err);
        throw err;
      }
    };
	  }

	  // iPaymu callback: the HTTP route verifies the signature; this handler checks the order/amount and processes once.
	  if (!global._ipaymuHandlerSet) {
	    global._ipaymuHandlerSet = true;
	    global._ipaymuInFlight = global._ipaymuInFlight || new Set();
	    global.ipaymuWebhookHandler = async ({ payload }) => {
	      const referenceValue = payload?.referenceId ?? payload?.reference_id;
	      const orderId = typeof referenceValue === 'string' ? referenceValue.trim() : '';
	      const order = db.game.autoPayOrders?.[orderId];
	      if (!order) throw new Error('[iPaymu] Referensi transaksi tidak ditemukan: ' + orderId);
	      if (order.gateway !== 'ipaymu') return;
	      const amountRaw = payload.amount ?? payload.total ?? payload.sub_total;
	      const amount = typeof amountRaw === 'number' ? amountRaw : typeof amountRaw === 'string' && /^\d+(?:\.0+)?$/.test(amountRaw) ? Number(amountRaw) : NaN;
	      if (!Number.isSafeInteger(amount) || amount !== Number(order.amount)) throw new Error('[iPaymu] Nominal transaksi tidak cocok untuk order ' + orderId);
	      const status = String(payload.status || '').trim().toLowerCase();
	      const statusCode = Number(payload.status_code ?? payload.statusCode ?? payload.transaction_status_code);
	      if (!(status === 'berhasil' && statusCode === 1)) {
	        if (status === 'expired' || statusCode === -2) {
	          if (order.status === 'pending') { order.status = 'expired'; order.updatedAt = Date.now(); if (typeof global.persistBotData === 'function') await global.persistBotData(); }
	        } else if (['gagal', 'failed', 'cancelled', 'canceled'].includes(status) && order.status === 'pending') {
	          order.status = 'failed'; order.updatedAt = Date.now(); if (typeof global.persistBotData === 'function') await global.persistBotData();
	        }
	        return;
	      }
	      if (order.status === 'paid') return;
	      if (global._ipaymuInFlight.has(orderId)) return;
	      global._ipaymuInFlight.add(orderId);
	      try {
	        order.status = 'processing';
	        order.updatedAt = Date.now();
	        if (typeof global.persistBotData === 'function') await global.persistBotData();
	        const { autoPayProcessJoin } = await import('./naze.js');
	        const result = await autoPayProcessJoin({ naze, set, senderJid: order.senderJid, senderName: order.name, slot: order.pilihan, orderId });
	        order.status = 'paid';
	        order.updatedAt = Date.now();
	        if (global.db?.game?.tournament?.[order.senderJid]) delete global.db.game.tournament[order.senderJid];
	        if (global.tournamentTimers?.[order.senderJid]) { clearTimeout(global.tournamentTimers[order.senderJid]); delete global.tournamentTimers[order.senderJid]; }
	        const monitor = db.game?.[order.gameMode === 'CS' ? 'webMonitorCS' : 'webMonitorBR'] || set.monitorGroup;
	        if (monitor) {
	          const formattedAmount = new Intl.NumberFormat('id-ID').format(amount);
	          const text = result.ok
	            ? '💰 *PEMBAYARAN IPAYMU BERHASIL!*\n@' + order.senderJid.split('@')[0] + ' (' + order.name + ')\nSlot: *' + order.pilihan + '* | Rp ' + formattedAmount + '\nGrup: *' + result.grup?.name + '* | Metode: ' + (result.method === 'direct' ? 'Langsung dimasukkan ✅' : 'Kartu undangan dikirim 📨')
	            : '⚠️ Pembayaran iPaymu masuk tapi gagal proses: @' + order.senderJid.split('@')[0] + '\nError: ' + result.reason + '\nTangani manual.';
	          await naze.sendMessage(monitor, { text, mentions: [order.senderJid] }).catch(() => {});
	        }
	        if (typeof global.persistBotData === 'function') await global.persistBotData();
	      } catch (err) {
	        if (order.status === 'processing') order.status = 'pending';
	        order.updatedAt = Date.now();
	        if (typeof global.persistBotData === 'function') await global.persistBotData().catch(() => {});
	        console.error('[iPaymu Webhook Handler Error]', err);
	        throw err;
	      } finally {
	        global._ipaymuInFlight.delete(orderId);
	      }
	    };
	  }

		if (!global.tournamentTimers) global.tournamentTimers = {};
	if (!global.pendingJoinTimers) global.pendingJoinTimers = {};
	// Migrasi & cleanup: pastikan setiap grup punya joined/pendingJoin, dan hapus invite expired
	{
		const _now = Date.now();
		for (const _g of set.tournamentGroups) {
			if (!_g.joined) _g.joined = [...(_g.participants || [])];
			if (!_g.pendingJoin) _g.pendingJoin = [];
			// Hapus pending invite yang expired
			_g.pendingJoin = _g.pendingJoin.filter(p => {
				if (p.expireAt < _now) {
					const _tk = _g.jid + ':' + p.senderJid;
					if (global.pendingJoinTimers[_tk]) { clearTimeout(global.pendingJoinTimers[_tk]); delete global.pendingJoinTimers[_tk]; }
					return false;
				}
				return true;
			});
			_g.count = _g.joined.length + _g.pendingJoin.length;
		}
	}
	
	const ownerNumber = set.owner = [...new Set([...global.owner, botNumber.split('@')[0], ...set?.owner || []])];
	
	try {
		await GroupUpdate(naze, m, store);
		
		const body = ((m.type === 'conversation') ? m.message.conversation :
		(m.type == 'imageMessage') ? m.message.imageMessage.caption :
		(m.type == 'videoMessage') ? m.message.videoMessage.caption :
		(m.type == 'extendedTextMessage') ? m.message.extendedTextMessage.text :
		(m.type == 'reactionMessage') ? m.message.reactionMessage.text :
		(m.type == 'buttonsResponseMessage') ? m.message.buttonsResponseMessage.selectedButtonId :
		(m.type == 'listResponseMessage') ? m.message.listResponseMessage.singleSelectReply.selectedRowId :
		(m.type == 'templateButtonReplyMessage') ? m.message.templateButtonReplyMessage.selectedId :
		(m.type == 'interactiveResponseMessage'  && m.quoted) ? (m.message.interactiveResponseMessage?.nativeFlowResponseMessage ? JSON.parse(m.message.interactiveResponseMessage.nativeFlowResponseMessage.paramsJson).id : '') :
		(m.type == 'messageContextInfo') ? (m.message.buttonsResponseMessage?.selectedButtonId || m.message.listResponseMessage?.singleSelectReply.selectedRowId || '') :
		(m.type == 'editedMessage') ? (m.message.editedMessage?.message?.protocolMessage?.editedMessage?.extendedTextMessage?.text || m.message.editedMessage?.message?.protocolMessage?.editedMessage?.conversation || '') :
		(m.type == 'protocolMessage') ? (m.message.protocolMessage?.editedMessage?.extendedTextMessage?.text || m.message.protocolMessage?.editedMessage?.conversation || m.message.protocolMessage?.editedMessage?.imageMessage?.caption || m.message.protocolMessage?.editedMessage?.videoMessage?.caption || '') : '') || '';
		
		const budy = (typeof m.text == 'string' ? m.text : '')
		const isCreator = global.isOwner = ownerNumber.some(owner => {
			const ownerJid = owner.includes('@') ? owner : owner + '@s.whatsapp.net';
			const findJid = naze.findJidByLid(jidNormalizedUser(ownerJid), store, true);
			if (!findJid) return false
			return findJid === m.sender
		});
		const symbolMatch = body.match(/^[°•π÷×¶∆£¢€¥®™+✓_=|~!?@()#,'"*+÷/\%^&.©^]/gi);
		const emojiMatch = body.match(/^[\uD800-\uDBFF][\uDC00-\uDFFF]/gi); 
		const listMatch = global.listprefix.find(a => body?.startsWith(a));
		const detectedPrefix = symbolMatch ? symbolMatch[0] : (emojiMatch ? emojiMatch[0] : listMatch);
		const prefix = isCreator ? (detectedPrefix || set.authorPrefix) : set.multiprefix ? (detectedPrefix || '¿') : (listMatch || '¿');
		const isCmd = body.startsWith(prefix)
		const args = body.trim().split(/ +/).slice(1)
		const quoted = m.quoted ? m.quoted : m
		const command = isCmd ? body.replace(prefix, '').trim().split(/ +/).shift().toLowerCase() : '';
		const text = global.q = args.join(' ')
		const mime = (quoted.msg || quoted).mimetype || ''
		const qmsg = (quoted.msg || quoted)
		const author = set.author = global.author || 'Nazedev';
		const packname = set.packname = global.packname || 'Bot WhatsApp';
		const botname = set.botname = global.botname || 'Hitori Bot';
		const badWordsLower = global.badWords.map(v => v.toLowerCase());
		const locale_day = moment.tz(global.timezone).locale(global.locale).format('dddd');
		const date = moment.tz(global.timezone).locale(global.locale).format('DD/MM/YYYY');
		const date_time = moment.tz(global.timezone).locale(global.locale).format('HH:mm:ss');
		const ucapanWaktu = date_time < '05:00:00' ? 'Selamat Pagi 🌉' : date_time < '11:00:00' ? 'Selamat Pagi 🌄' : date_time < '15:00:00' ? 'Selamat Siang 🏙' : date_time < '18:00:00' ? 'Selamat Sore 🌅' : date_time < '19:00:00' ? 'Selamat Sore 🌃' : date_time < '23:59:00' ? 'Selamat Malam 🌌' : 'Selamat Malam 🌌';
		const almost = 0.66
		const time = Date.now()
		const time_now = new Date()
		const time_end = 60000 - (time_now.getSeconds() * 1000 + time_now.getMilliseconds());
		const readmore = String.fromCharCode(8206).repeat(999)
		const setv = pickRandom(global.listv)
		
		const isVip = isCreator || (db.users[m.sender] ? db.users[m.sender].vip : false)
		const isBan = isCreator || (db.users[m.sender] ? db.users[m.sender].ban : false)
		const isLimit = isCreator || (db.users[m.sender] ? (db.users[m.sender].limit > 0) : false)
		const isPremium = isCreator || checkStatus(m.sender, premium) || false
		const isNsfw = m.isGroup ? db.groups[m.chat].nsfw : false
		
		// Fake
		const fkontak = {
			key: {
				remoteJid: '0@s.whatsapp.net',
				participant: '0@s.whatsapp.net',
				fromMe: false,
				id: 'Naze'
			},
			message: {
				contactMessage: {
					displayName: (m.pushName || author),
					vcard: `BEGIN:VCARD\nVERSION:3.0\nN:XL;${m.pushName || author},;;;\nFN:${m.pushName || author}\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`,
					sendEphemeral: true
				}
			}
		}
		
		// Auto Set Bio
		if (set.autobio) {
			if (new Date() * 1 - set.status > 60000) {
				await naze.updateProfileStatus(`${naze.user.name} | 🎯 Runtime : ${runtime(process.uptime())}`).catch(e => {})
				set.status = new Date() * 1
			}
		}
		
		// Set Mode
		if (!isCreator) {
			if ((set.grouponly === set.privateonly)) {
				if (!naze.public && !m.key.fromMe) return
			} else if (set.grouponly) {
				if (!m.isGroup) return
			} else if (set.privateonly) {
				if (m.isGroup) return
			}
		}
		
		// Group Settings
		if (m.isGroup) {
			// Mute
			if (db.groups[m.chat].mute && !isCreator) {
				return
			}
			
			// Anti Hidetag
			if (!m.key.fromMe && m.mentionedJid?.length === m.metadata.participants?.length && db.groups[m.chat].antihidetag && !isCreator && m.isBotAdmin && !m.isAdmin) {
				await naze.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: false, id: m.id, participant: m.sender }})
				await m.reply('*Anti Hidetag Sedang Aktif❗*')
			}
			
			// Anti Tag Sw
			if (!m.key.fromMe && db.groups[m.chat].antitagsw && !isCreator && m.isBotAdmin && !m.isAdmin) {
				if (m.type === 'groupStatusMentionMessage' || m.message?.groupStatusMentionMessage || m.message?.protocolMessage?.type === 25 || Object.keys(m.message).length === 1 && Object.keys(m.message)[0] === 'messageContextInfo') {
					if (!db.groups[m.chat].tagsw[m.sender]) {
						db.groups[m.chat].tagsw[m.sender] = 1
						await m.reply(`Grup ini terdeteksi ditandai dalam Status WhatsApp\n@${m.sender.split('@')[0]}, mohon untuk tidak menandai grup dalam status WhatsApp\nPeringatan ${db.groups[m.chat].tagsw[m.sender]}/5, akan dikick sewaktu waktu❗`)
					} else if (db.groups[m.chat].tagsw[m.sender] >= 5) {
						await naze.groupParticipantsUpdate(m.chat, [m.sender], 'remove').catch((err) => m.reply(global.mess.fail))
						await m.reply(`@${m.sender.split("@")[0]} telah dikeluarkan dari grup\nKarena menandai grup dalam status WhatsApp sebanyak 5x`)
						delete db.groups[m.chat].tagsw[m.sender]
					} else {
						db.groups[m.chat].tagsw[m.sender] += 1
						await m.reply(`Grup ini terdeteksi ditandai dalam Status WhatsApp\n@${m.sender.split('@')[0]}, mohon untuk tidak menandai grup dalam status WhatsApp\nPeringatan ${db.groups[m.chat].tagsw[m.sender]}/5, akan dikick sewaktu waktu❗`)
					}
				}
			}
			
			// Anti Toxic
			if (!m.key.fromMe && db.groups[m.chat].antitoxic && !isCreator && m.isBotAdmin && !m.isAdmin) {
				if (budy.toLowerCase().split(/\s+/).some(word => badWordsLower.includes(word))) {
					await naze.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: false, id: m.id, participant: m.sender }})
					await naze.relayMessage(m.chat, { extendedTextMessage: { text: `Terdeteksi @${m.sender.split('@')[0]} Berkata Toxic\nMohon gunakan bahasa yang sopan.`, contextInfo: { mentionedJid: [m.key.participantAlt || m.sender], isForwarded: true, forwardingScore: 1, quotedMessage: { conversation: '*Anti Toxic❗*'}, ...m.key }}}, {})
				}
			}
			
			// Anti Delete
			if (m.type === 'protocolMessage' && m.msg?.type === 0 && db.groups[m.chat].antidelete && !isCreator && m.isBotAdmin && !m.isAdmin) {
				if (store?.messages?.[m.chat]?.array) {
					const chats = store.messages[m.chat].array.find(a => a.key.id === m.msg.key.id);
					if (!chats?.message) return
					const msgType = Object.keys(chats.message)[0];
					const msgContent = chats.message[msgType];
					if (msgContent.fileSha256 && msgContent.mediaKey) {
						msgContent.mediaKey = fixBytes(msgContent.mediaKey);
						msgContent.fileSha256 = fixBytes(msgContent.fileSha256);
						msgContent.fileEncSha256 = fixBytes(msgContent.fileEncSha256);
					}
					msgContent.contextInfo = { mentionedJid: [chats.key.participantAlt], isForwarded: true, forwardingScore: 1, quotedMessage: { conversation: '*Anti Delete❗*'}, ...chats.key }
					const pesan = msgType === 'conversation' ? { extendedTextMessage: { text: msgContent, contextInfo: { mentionedJid: [chats.key.participantAlt], isForwarded: true, forwardingScore: 1, quotedMessage: { conversation: '*Anti Delete❗*'}, ...chats.key }}} : { [msgType]: msgContent }
					await naze.relayMessage(m.chat, pesan, {})
				}
			}
			
			// Anti Link Group
			if (db.groups[m.chat].antilink && !isCreator && m.isBotAdmin && !m.isAdmin) {
				if (budy.match('chat.whatsapp.com/')) {
					await naze.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: false, id: m.id, participant: m.sender }})
					await naze.relayMessage(m.chat, { extendedTextMessage: { text: `Terdeteksi @${m.sender.split('@')[0]} Mengirim Link Group\nMaaf Link Harus Di Hapus..`, contextInfo: { mentionedJid: [m.key.participantAlt || m.sender], isForwarded: true, forwardingScore: 1, quotedMessage: { conversation: '*Anti Link❗*'}, ...m.key }}}, {})
				}
			}
			
			// Anti Virtex Group
			if (db.groups[m.chat].antivirtex && !isCreator && m.isBotAdmin && !m.isAdmin) {
				if (budy.length > 4500) {
					await naze.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: false, id: m.id, participant: m.sender }})
					await naze.relayMessage(m.chat, { extendedTextMessage: { text: `Terdeteksi @${m.sender.split('@')[0]} Mengirim Virtex..`, contextInfo: { mentionedJid: [m.key.participantAlt || m.sender], isForwarded: true, forwardingScore: 1, quotedMessage: { conversation: '*Anti Virtex❗*'}, ...m.key }}}, {})
					await naze.groupParticipantsUpdate(m.chat, [m.sender], 'remove')
				}
				if (m.msg?.nativeFlowMessage?.messageParamsJson?.length > 3500) {
					await naze.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: false, id: m.id, participant: m.sender }})
					await naze.relayMessage(m.chat, { extendedTextMessage: { text: `Terdeteksi @${m.sender.split('@')[0]} Mengirim Bug..`, contextInfo: { mentionedJid: [m.key.participantAlt || m.sender], isForwarded: true, forwardingScore: 1, quotedMessage: { conversation: '*Anti Bug❗*'}, ...m.key }}}, {})
					await naze.groupParticipantsUpdate(m.chat, [m.sender], 'remove')
				}
			}
			
		}
		
		// Auto Read
		if (m.message && m.key.remoteJid !== 'status@broadcast') {
			if ((set.autoread && naze.public) || isCreator) {
				naze.readMessages([m.key]);
				if (set.log) console.log(chalk.black(chalk.whiteBright('[CHAT]:'), chalk.greenBright(`${locale_day} ${date} (${date_time})`), chalk.hex('#AF26EB')(m.key.id) + '\n' + chalk.hex('#00EAD3')(budy || m.type) + '\n' + chalk.cyanBright('[FROM]:'), chalk.yellowBright(m.pushName || (isCreator ? 'Bot' : 'Anonim')), chalk.hex('#FF449F')(m.sender.split('@')[0]), chalk.hex('#FF5700')(m.isGroup ? m.metadata.subject : m.chat.endsWith('@newsletter') ? 'Newsletter' : 'Private Chat'), chalk.blueBright('(' + m.chat + ')')));
				else console.log(chalk.black(chalk.bgWhite('[CHAT]:'), chalk.bgGreen(`${locale_day} ${date} (${date_time})`), chalk.bgHex('#AF26EB')(m.key.id) + '\n' + chalk.bgHex('#00EAD3')(budy || m.type) + '\n' + chalk.bgCyanBright('[FROM]:'), chalk.bgYellow(m.pushName || (isCreator ? 'Bot' : 'Anonim')), chalk.bgHex('#FF449F')(m.sender), chalk.bgHex('#FF5700')(m.isGroup ? m.metadata.subject : m.chat.endsWith('@newsletter') ? 'Newsletter' : 'Private Chat'), chalk.bgBlue('(' + m.chat + ')')));
			}
		}
		
		// Filter Bot & Ban
		if (m.isBot) return
		if (db.users[m.sender]?.ban && !isCreator) return
		
		// [API Key filter dihapus - bot bisa digunakan tanpa apikey]
		
		// Mengetik & Anti Spam & Hit
		if (naze.public && isCmd) {
			if (set.autotyping) {
				await naze.sendPresenceUpdate('composing', m.chat)
			}
			if (cases.includes(command)) {
				cmdAdd(db.hit);
				cmdAddHit(db.hit, command);
			}
			if (set.antispam && antiSpam.isFiltered(m.sender)) {
				console.log(chalk.bgRed('[ SPAM ] : '), chalk.black(chalk.bgHex('#1CFFF7')(`From -> ${m.sender}`), chalk.bgHex('#E015FF')(` In ${m.isGroup ? m.chat : 'Private Chat'}`)))
				return m.reply('「 ❗ 」Beri Jeda 5 Detik Per Command Kak')
			}
			
			if (command && set.didyoumean) {
				let _b = ''
				let _s = 0
				for (const c of cases) {
			        let sim = similarity(command.toLowerCase(), c.toLowerCase())
			        let lengthDiff = Math.abs(command.length - c.length)
			        if (sim > _s && lengthDiff <= 1) {
			            _s = sim
			            _b = c
			        }
			    }
			    let s_percentage = parseInt(_s * 100)
			    if (_s >= almost && command.toLowerCase() !== _b.toLowerCase()) {
			        return m.reply(`Command Tidak Ditemukan!\nMungkin yang kamu maksud:\n- ${prefix + _b}\n- Similarity: ${s_percentage}%`);
			    }
			}
		}
		
		if (isCmd && !isCreator) antiSpam.addFilter(m.sender)
		
		// Cmd Media
		let fileSha256;
		if (m.isMedia && m.msg.fileSha256 && db.cmd && (m.msg.fileSha256.toString('base64') in db.cmd)) {
			let hash = db.cmd[m.msg.fileSha256.toString('base64')]
			fileSha256 = hash.text
		}
		
		// Salam
		if (/^a(s|ss)alamu('|)alaikum(| )(wr|)( |)(wb|)$/.test(budy?.toLowerCase())) {
			const jwb_salam = ['Wa\'alaikumusalam','Wa\'alaikumusalam wr wb','Wa\'alaikumusalam Warohmatulahi Wabarokatuh']
			m.reply(pickRandom(jwb_salam))
		}
		
		// Cek Expired
		checkExpired(premium);
		checkExpired(sewa, naze);
		
		// TicTacToe
		let room = Object.values(tictactoe).find(room => room.id && room.game && room.state && room.id.startsWith('tictactoe') && [room.game.playerX, room.game.playerO].includes(m.sender) && room.state == 'PLAYING')
		if (room) {
			let now = Date.now();
			if (now - (room.lastMove || now) > 5 * 60 * 1000) {
				m.reply('Game Tic-Tac-Toe dibatalkan karena tidak ada aktivitas selama 5 menit.');
				delete tictactoe[room.id];
				return;
			}
			room.lastMove = now;
			let ok, isWin = false, isTie = false, isSurrender = false;
			if (!/^([1-9]|(me)?nyerah|surr?ender|off|skip)$/i.test(m.text)) return
			isSurrender = !/^[1-9]$/.test(m.text)
			if (m.sender !== room.game.currentTurn) {
				if (!isSurrender) return true
			}
			if (!isSurrender && 1 > (ok = room.game.turn(m.sender === room.game.playerO, parseInt(m.text) - 1))) {
				m.reply({'-3': 'Game telah berakhir','-2': 'Invalid','-1': 'Posisi Invalid',0: 'Posisi Invalid'}[ok])
				return true
			}
			if (m.sender === room.game.winner) isWin = true
			else if (room.game.board === 511) isTie = true
			if (!(room.game instanceof TicTacToe)) {
				room.game = Object.assign(new TicTacToe(room.game.playerX, room.game.playerO), room.game)
			}
			let arr = room.game.render().map(v => ({X: '❌',O: '⭕',1: '1️⃣',2: '2️⃣',3: '3️⃣',4: '4️⃣',5: '5️⃣',6: '6️⃣',7: '7️⃣',8: '8️⃣',9: '9️⃣'}[v]))
			if (isSurrender) {
				room.game._currentTurn = m.sender === room.game.playerX
				isWin = true
			}
			let winner = isSurrender ? room.game.currentTurn : room.game.winner
			if (isWin) {
				db.users[m.sender].limit += 3
				db.users[m.sender].money += 3000
			}
			let str = `Room ID: ${room.id}\n\n${arr.slice(0, 3).join('')}\n${arr.slice(3, 6).join('')}\n${arr.slice(6).join('')}\n\n${isWin ? `@${winner.split('@')[0]} Menang!` : isTie ? `Game berakhir` : `Giliran ${['❌', '⭕'][1 * room.game._currentTurn]} (@${room.game.currentTurn.split('@')[0]})`}\n❌: @${room.game.playerX.split('@')[0]}\n⭕: @${room.game.playerO.split('@')[0]}\n\nKetik *nyerah* untuk menyerah dan mengakui kekalahan`
			if ((room.game._currentTurn ^ isSurrender ? room.x : room.o) !== m.chat)
			room[room.game._currentTurn ^ isSurrender ? 'x' : 'o'] = m.chat
			if (room.x !== room.o) await naze.sendMessage(room.x, { text: str, mentions: parseMention(str) }, { quoted: m })
			await naze.sendMessage(room.o, { text: str, mentions: parseMention(str) }, { quoted: m })
			if (isTie || isWin) delete tictactoe[room.id]
		}
		
		// Suit PvP
		let roof = Object.values(suit).find(roof => roof.id && roof.status && [roof.p, roof.p2].includes(m.sender))
		if (roof) {
			let now = Date.now();
			let win = '', tie = false;
			if (now - (roof.lastMove || now) > 3 * 60 * 1000) {
				m.reply('Game Suit dibatalkan karena tidak ada aktivitas selama 3 menit.');
				delete suit[roof.id];
				return;
			}
			roof.lastMove = now;
			if (m.sender == roof.p2 && /^(acc(ept)?|terima|gas|oke?|tolak|gamau|nanti|ga(k.)?bisa|y)/i.test(m.text) && m.isGroup && roof.status == 'wait') {
				if (/^(tolak|gamau|nanti|n|ga(k.)?bisa)/i.test(m.text)) {
					m.reply(`@${roof.p2.split('@')[0]} menolak suit,\nsuit dibatalkan`)
					delete suit[roof.id]
					return !0
				}
				roof.status = 'play';
				roof.asal = m.chat;
				m.reply(`Suit telah dikirimkan ke chat\n\n@${roof.p.split('@')[0]} dan @${roof.p2.split('@')[0]}\n\nSilahkan pilih suit di chat masing-masing klik https://wa.me/${botNumber.split('@')[0]}`)
				if (!roof.pilih) naze.sendMessage(roof.p, { text: `Silahkan pilih \n\nBatu🗿\nKertas📄\nGunting✂️` }, { quoted: m })
				if (!roof.pilih2) naze.sendMessage(roof.p2, { text: `Silahkan pilih \n\nBatu🗿\nKertas📄\nGunting✂️` }, { quoted: m })
			}
			let jwb = m.sender == roof.p, jwb2 = m.sender == roof.p2;
			let g = /gunting/i, b = /batu/i, k = /kertas/i, reg = /^(gunting|batu|kertas)/i;
			
			if (jwb && reg.test(m.text) && !roof.pilih && !m.isGroup) {
				roof.pilih = reg.exec(m.text.toLowerCase())[0];
				roof.text = m.text;
				m.reply(`Kamu telah memilih ${m.text} ${!roof.pilih2 ? `\n\nMenunggu lawan memilih` : ''}`);
				if (!roof.pilih2) naze.sendMessage(roof.p2, { text: '_Lawan sudah memilih_\nSekarang giliran kamu' })
			}
			if (jwb2 && reg.test(m.text) && !roof.pilih2 && !m.isGroup) {
				roof.pilih2 = reg.exec(m.text.toLowerCase())[0]
				roof.text2 = m.text
				m.reply(`Kamu telah memilih ${m.text} ${!roof.pilih ? `\n\nMenunggu lawan memilih` : ''}`)
				if (!roof.pilih) naze.sendMessage(roof.p, { text: '_Lawan sudah memilih_\nSekarang giliran kamu' })
			}
			let stage = roof.pilih
			let stage2 = roof.pilih2
			if (roof.pilih && roof.pilih2) {
				if (b.test(stage) && g.test(stage2)) win = roof.p
				else if (b.test(stage) && k.test(stage2)) win = roof.p2
				else if (g.test(stage) && k.test(stage2)) win = roof.p
				else if (g.test(stage) && b.test(stage2)) win = roof.p2
				else if (k.test(stage) && b.test(stage2)) win = roof.p
				else if (k.test(stage) && g.test(stage2)) win = roof.p2
				else if (stage == stage2) tie = true
				db.users[roof.p == win ? roof.p : roof.p2].limit += tie ? 0 : 3
				db.users[roof.p == win ? roof.p : roof.p2].money += tie ? 0 : 3000
				naze.sendMessage(roof.asal, { text: `_*Hasil Suit*_${tie ? '\nSERI' : ''}\n\n@${roof.p.split('@')[0]} (${roof.text}) ${tie ? '' : roof.p == win ? ` Menang \n` : ` Kalah \n`}\n@${roof.p2.split('@')[0]} (${roof.text2}) ${tie ? '' : roof.p2 == win ? ` Menang \n` : ` Kalah \n`}\n\nPemenang Mendapatkan\n*Hadiah :* Uang(3000) & Limit(3)`.trim(), mentions: [roof.p, roof.p2] }, { quoted: m })
				delete suit[roof.id]
			}
		}
		
		// Tebak Bomb
		let pilih = '🌀', bomb = '💣';
		if (m.sender in tebakbom) {
			if (!/^[1-9]|10$/i.test(body) && !isCmd && !isCreator) return !0;
			let index = parseInt(body) - 1;
			if (tebakbom[m.sender].petak[index] === 1 || tebakbom[m.sender].petak[index] === 3) return !0;
			if (tebakbom[m.sender].petak[index] === 2) {
				tebakbom[m.sender].petak[index] = 3;
				tebakbom[m.sender].board[index] = bomb;
				tebakbom[m.sender].pick++;
				m.react('❌')
				tebakbom[m.sender].bomb--;
				tebakbom[m.sender].nyawa.pop();
				let brd = tebakbom[m.sender].board;
				if (tebakbom[m.sender].nyawa.length < 1) {
					await m.reply(`*GAME TELAH BERAKHIR*\nKamu terkena bomb\n\n ${brd.join('')}\n\n*Terpilih :* ${tebakbom[m.sender].pick}\n_Pengurangan Limit : 1_`);
					m.react('😂')
					delete tebakbom[m.sender];
				} else m.reply(`*PILIH ANGKA*\n\nKamu terkena bomb\n ${brd.join('')}\n\nTerpilih: ${tebakbom[m.sender].pick}\nSisa nyawa: ${tebakbom[m.sender].nyawa.join('')}`);
				return !0;
			}
			if (tebakbom[m.sender].petak[index] === 0) {
				tebakbom[m.sender].petak[index] = 1;
				tebakbom[m.sender].board[index] = pilih;
				tebakbom[m.sender].pick++;
				tebakbom[m.sender].lolos--;
				let brd = tebakbom[m.sender].board;
				if (tebakbom[m.sender].lolos < 1) {
					db.users[m.sender].money += 6000
					await m.reply(`*KAMU HEBAT ಠ⁠ᴥ⁠ಠ*\n\n${brd.join('')}\n\n*Terpilih :* ${tebakbom[m.sender].pick}\n*Sisa nyawa :* ${tebakbom[m.sender].nyawa.join('')}\n*Bomb :* ${tebakbom[m.sender].bomb}\nBonus Money 💰 *+6000*`);
					delete tebakbom[m.sender];
				} else m.reply(`*PILIH ANGKA*\n\n${brd.join('')}\n\nTerpilih : ${tebakbom[m.sender].pick}\nSisa nyawa : ${tebakbom[m.sender].nyawa.join('')}\nBomb : ${tebakbom[m.sender].bomb}`)
			}
		}
		
		// Game
		const games = { tebaklirik, tekateki, tebaklagu, tebakkata, kuismath, susunkata, tebakkimia, caklontong, tebakangka, tebaknegara, tebakgambar, tebakbendera }
		for (let gameName in games) {
			let game = games[gameName];
			let id = iGame(game, m.chat);
			if ((!isCmd || isCreator) && m.quoted && id == m.quoted.id) {
				if (game[m.chat + id]?.jawaban) {
					if (gameName == 'kuismath') {
						let jawaban = game[m.chat + id].jawaban
						const difficultyMap = { 'noob': 1, 'easy': 1.5, 'medium': 2.5, 'hard': 4, 'extreme': 5, 'impossible': 6, 'impossible2': 7 };
						let randMoney = difficultyMap[kuismath[m.chat + id].mode]
						if (!isNaN(budy)) {
							if (budy.toLowerCase() == jawaban) {
								db.users[m.sender].money += randMoney * 1000
								await m.reply(`Jawaban Benar 🎉\nBonus Money 💰 *+${randMoney * 1000}*`)
								delete kuismath[m.chat + id]
							} else m.reply('*Jawaban Salah!*')
						}
					} else {
						let jawaban = game[m.chat + id].jawaban
						let jawabBenar = /tekateki|tebaklirik|tebaklagu|tebakkata|tebaknegara|tebakbendera/.test(gameName) ? (similarity(budy.toLowerCase(), jawaban) >= almost) : (budy.toLowerCase() == jawaban)
						let bonus = gameName == 'caklontong' ? 9999 : gameName == 'tebaklirik' ? 4299 : gameName == 'susunkata' ? 2989 : 3499
						if (jawabBenar) {
							db.users[m.sender].money += bonus * 1
							await m.reply(`Jawaban Benar 🎉\nBonus Money 💰 *+${bonus}*`)
							delete game[m.chat + id]
						} else m.reply('*Jawaban Salah!*')
					}
				}
			}
		}
		
		// Family 100
		if (m.chat in family100) {
			if (m.quoted && m.quoted.id == family100[m.chat].id && !isCmd) {
				let room = family100[m.chat]
				let teks = budy.toLowerCase().replace(/[^\w\s\-]+/, '')
				let isSurender = /^((me)?nyerah|surr?ender)$/i.test(teks)
				if (!isSurender) {
					let index = room.jawaban.findIndex(v => v.toLowerCase().replace(/[^\w\s\-]+/, '') === teks)
					if (room.terjawab[index]) return !0
					room.terjawab[index] = m.sender
				}
				let isWin = room.terjawab.length === room.terjawab.filter(v => v).length
				let caption = `Jawablah Pertanyaan Berikut :\n${room.soal}\n\n\nTerdapat ${room.jawaban.length} Jawaban ${room.jawaban.find(v => v.includes(' ')) ? `(beberapa Jawaban Terdapat Spasi)` : ''}\n${isWin ? `Semua Jawaban Terjawab` : isSurender ? 'Menyerah!' : ''}\n${Array.from(room.jawaban, (jawaban, index) => { return isSurender || room.terjawab[index] ? `(${index + 1}) ${jawaban} ${room.terjawab[index] ? '@' + room.terjawab[index].split('@')[0] : ''}`.trim() : false }).filter(v => v).join('\n')}\n${isSurender ? '' : `Perfect Player`}`.trim()
				m.reply(caption)
				if (isWin || isSurender) delete family100[m.chat]
			}
		}
		
		// Chess
		const validPromotions = { 'q': 'q', 'queen': 'q', 'menteri': 'q', 'r': 'r', 'rook': 'r', 'benteng': 'r', 'b': 'b', 'bishop': 'b', 'gajah': 'b', 'mentri': 'b', 'n': 'n', 'knight': 'n', 'kuda': 'n' };
		if ((!isCmd || isCreator) && (m.sender in chess)) {
			if (m.quoted && chess[m.sender].id == m.quoted.id && chess[m.sender].turn == m.sender && chess[m.sender].botMode) {
				if (!(chess[m.sender] instanceof Chess)) {
					const savedData = chess[m.sender];
					chess[m.sender] = new Chess(savedData._fen);
					Object.assign(chess[m.sender], {
						id: savedData.id,
						turn: savedData.turn,
						botMode: savedData.botMode,
						time: savedData.time,
						_fen: savedData._fen
					});
				}
				if (chess[m.sender].isCheckmate() || chess[m.sender].isDraw() || chess[m.sender].isGameOver()) {
					const status = chess[m.sender].isCheckmate() ? 'Checkmate' : chess[m.sender].isDraw() ? 'Draw' : 'Game Over';
					delete chess[m.sender];
					return m.reply(`♟Game ${status}\nPermainan dihentikan`);
				}
				const [from, to, promotion] = budy.toLowerCase().split(' ');
				if (!from || !to || from.length !== 2 || to.length !== 2) return m.reply('Format salah! Gunakan: e2 e4\nAtau: c7 c8 q (untuk promosi)');
				const promo = validPromotions[promotion] || 'q';
				try {
					chess[m.sender].move({ from, to, promotion: promo });
				} catch (e) {
					if (chess[m.sender].isCheck()) {
						return m.reply(`⚠️ Langkah Tidak Valid @${m.sender.split('@')[0]}!\n\nRaja tim kamu sedang di-SKAK! Fokus selamatkan raja dulu.`);
					}
					return m.reply('Langkah Tidak Valid!')
				}
				
				if (chess[m.sender].isGameOver()) {
					delete chess[m.sender];
					return m.reply(`♟Permainan Selesai\nPemenang: @${m.sender.split('@')[0]}`);
				}
				const moves = chess[m.sender].moves({ verbose: true });
				const botMove = moves[Math.floor(Math.random() * moves.length)];
				chess[m.sender].move(botMove);
				chess[m.sender]._fen = chess[m.sender].fen();
				chess[m.sender].time = Date.now();
				
				if (chess[m.sender].isGameOver()) {
					delete chess[m.sender];
					return m.reply(`♟Permainan Selesai\nPemenang: BOT`);
				}
				const encodedFen = encodeURI(chess[m.sender]._fen);
				const boardUrls = [`https://www.chess.com/dynboard?fen=${encodedFen}&size=3&coordinates=inside`,`https://www.chess.com/dynboard?fen=${encodedFen}&board=graffiti&piece=graffiti&size=3&coordinates=inside`,`https://chessboardimage.com/${encodedFen}.png`,`https://backscattering.de/web-boardimage/board.png?fen=${encodedFen}&coordinates=true&size=765`,`https://fen2image.chessvision.ai/${encodedFen}/`];
				for (let url of boardUrls) {
					try {
						const { data } = await axios.get(url, { responseType: 'arraybuffer' });
						let { key } = await m.reply({ image: data, caption: `♟️CHESS GAME (vs BOT)\n\nLangkahmu: ${from} → ${to}\nLangkah bot: ${botMove.from} → ${botMove.to}\n\nGiliranmu berikutnya!\nExample: e2 e4`, mentions: [m.sender] });
						chess[m.sender].id = key.id;
						break;
					} catch (e) {}
				}
			} else if (chess[m.sender].time && (Date.now() - chess[m.sender].time >= 3600000)) {
				delete chess[m.sender];
				return m.reply(`♟Waktu Habis!\nPermainan dihentikan`);
			}
		}
		if (m.isGroup && (!isCmd || isCreator) && (m.chat in chess)) {
			if (m.quoted && chess[m.chat].id == m.quoted.id && [chess[m.chat].player1, chess[m.chat].player2].includes(m.sender)) {
				if (!(chess[m.chat] instanceof Chess)) {
					const savedData = chess[m.sender];
					chess[m.chat] = new Chess(savedData._fen);
					Object.assign(chess[m.chat], {
						id: savedData.id,
						turn: savedData.turn,
						player1: savedData.player1,
						player2: savedData.player2,
						start: savedData.start,
						acc: savedData.acc,
						time: savedData.time,
						_fen: savedData._fen
					});
				}
				if (chess[m.chat].isCheckmate() || chess[m.chat].isDraw() || chess[m.chat].isGameOver()) {
					const status = chess[m.chat].isCheckmate() ? 'Checkmate' : chess[m.chat].isDraw() ? 'Draw' : 'Game Over';
					delete chess[m.chat];
					return m.reply(`♟Game ${status}\nPermainan dihentikan`);
				}
				const [from, to, promotion] = budy.toLowerCase().split(' ');
				if (!from || !to || from.length !== 2 || to.length !== 2) return m.reply('Format salah! Gunakan: e2 e4\nAtau: c7 c8 q (untuk promosi)');
				if ([chess[m.chat].player1, chess[m.chat].player2].includes(m.sender) && chess[m.chat].turn === m.sender) {
					const promo = validPromotions[promotion] || 'q';
					try {
						chess[m.chat].move({ from, to, promotion: promo });
					} catch (e) {
						if (chess[m.chat].isCheck()) {
							return m.reply(`⚠️ Langkah Tidak Valid @${m.sender.split('@')[0]}!\n\nRaja tim kamu sedang di-SKAK! Fokus selamatkan raja dulu.`);
						}
						return m.reply('Langkah Tidak Valid!')
					}
					chess[m.chat].time = Date.now();
					chess[m.chat]._fen = chess[m.chat].fen();
					const isPlayer2 = chess[m.chat].player2 === m.sender
					const nextPlayer = isPlayer2 ? chess[m.chat].player1 : chess[m.chat].player2;
					const encodedFen = encodeURI(chess[m.chat]._fen);
					const boardUrls = [`https://www.chess.com/dynboard?fen=${encodedFen}&size=3&coordinates=inside${!isPlayer2 ? '&flip=true' : ''}`,`https://www.chess.com/dynboard?fen=${encodedFen}&board=graffiti&piece=graffiti&size=3&coordinates=inside${!isPlayer2 ? '&flip=true' : ''}`,`https://chessboardimage.com/${encodedFen}${!isPlayer2 ? '-flip' : ''}.png`,`https://backscattering.de/web-boardimage/board.png?fen=${encodedFen}&coordinates=true&size=765${!isPlayer2 ? '&orientation=black' : ''}`,`https://fen2image.chessvision.ai/${encodedFen}/${!isPlayer2 ? '?pov=black' : ''}`];
					for (let url of boardUrls) {
						try {
							const { data } = await axios.get(url, { responseType: 'arraybuffer' });
							let { key } = await m.reply({ image: data, caption: `♟️CHESS GAME\n\nGiliran: @${nextPlayer.split('@')[0]}\n\nReply Pesan Ini untuk lanjut bermain!\nExample: from to -> b1 c3`, mentions: [nextPlayer] });
							chess[m.chat].turn = nextPlayer
							chess[m.chat].id = key.id;
							break;
						} catch (e) {}
					}
				}
			} else if (chess[m.chat].time && (Date.now() - chess[m.chat].time >= 3600000)) {
				delete chess[m.chat]
				return m.reply(`♟Waktu Habis!\nPermainan dihentikan`)
			}
		}
		
		// Ular Tangga
		if (m.isGroup && (!isCmd || isCreator) && (m.chat in ulartangga)) {
			if (m.quoted && ulartangga[m.chat].id == m.quoted.id) {
				if (!(ulartangga[m.chat] instanceof SnakeLadder)) {
					ulartangga[m.chat] = Object.assign(new SnakeLadder(ulartangga[m.chat]), ulartangga[m.chat]);
				}
				if (/^(roll|kocok)/i.test(budy.toLowerCase())) {
					const player = ulartangga[m.chat].players.findIndex(a => a.id == m.sender)
					if (ulartangga[m.chat].turn !== player) return m.reply('Bukan Giliranmu!')
					const roll = ulartangga[m.chat].rollDice();
					await m.reply(`https://raw.githubusercontent.com/nazedev/database/master/games/images/dice/roll-${roll}.webp`);
					ulartangga[m.chat].nextTurn();
					ulartangga[m.chat].players[player].move += roll
					if (ulartangga[m.chat].players[player].move > 100) ulartangga[m.chat].players[player].move = 100 - (ulartangga[m.chat].players[player].move - 100);
					let teks = `🐍🪜Warna: ${['Merah','Biru Muda','Kuning','Hijau','Ungu','Jingga','Biru Tua','Putih'][player]} -> ${ulartangga[m.chat].players[player].move}\n`;
					if(Object.keys(ulartangga[m.chat].map.move).includes(ulartangga[m.chat].players[player].move.toString())) {
						teks += ulartangga[m.chat].players[player].move > ulartangga[m.chat].map.move[ulartangga[m.chat].players[player].move] ? 'Kamu Termakan Ular!\n' : 'Kamu Naik Tangga\n'
						ulartangga[m.chat].players[player].move = ulartangga[m.chat].map.move[ulartangga[m.chat].players[player].move];
					}
					const newMap = await ulartangga[m.chat].drawBoard(ulartangga[m.chat].map.url, ulartangga[m.chat].players);
					if (ulartangga[m.chat].players[player].move === 100) {
						teks += `@${m.sender.split('@')[0]} Menang\nHadiah:\n- Limit + 50\n- Money + 100.000`;
						addLimit(50, m.sender, db);
						addMoney(100000, m.sender, db);
						delete ulartangga[m.chat];
						return m.reply({ image: newMap, caption: teks, mentions: [m.sender] });
					}
					let { key } = await m.reply({ image: newMap, caption: teks + `Giliran: @${ulartangga[m.chat].players[ulartangga[m.chat].turn].id.split('@')[0]}`, mentions: [m.sender, ulartangga[m.chat].players[ulartangga[m.chat].turn].id] });
					ulartangga[m.chat].id = key.id;
				} else m.reply('Example: roll/kocok')
			} else if (ulartangga[m.chat].time && (Date.now() - ulartangga[m.chat].time >= 7200000)) {
				delete ulartangga[m.chat]
				return m.reply(`🐍🪜Waktu Habis!\nPermainan dihentikan`)
			}
		}
		
		// ACC/TOLAK handler - di Grup Monitor ATAU PM owner
		const isAccTolakPM = !m.isGroup && isCreator && m.quoted && monitorMap[m.quoted.id];
		const isAccTolakGroup = m.isGroup && [set.monitorGroup, db.game?.webMonitorBR, db.game?.webMonitorCS].filter(Boolean).includes(m.chat) && m.quoted && monitorMap[m.quoted.id];
		if (isAccTolakGroup || isAccTolakPM) {
			const teks = (body || '').trim().toLowerCase();
			if (/^(acc|tolak(\s+.+)?)$/i.test(teks)) {
				const data = monitorMap[m.quoted.id];
				const userJid = data.senderJid;
				const isAcc = /^acc$/i.test(teks);
if (isAcc) {
await naze.sendMessage(userJid, { text: `✅ *Pendaftaran Turnamen Diterima!*\nSlot: *${data.pilihan}*\nA.n: *${data.name}*\n\nSelamat bergabung! Pantau info selanjutnya dari admin.` });
const slotAcc = data.pilihan;
const grupsSlotAcc = set.tournamentGroups ? set.tournamentGroups.filter(g => g.slot === slotAcc) : [];
if (grupsSlotAcc.length === 0) {
await m.reply(`✅ @${userJid.split('@')[0]} berhasil di-ACC!\nNamun belum ada grup slot *${slotAcc}* yang terdaftar.\nTambahkan dulu dengan: *.addgrub [nama] ${slotAcc}*`, { mentions: [userJid] });
} else {
let _hasAvailable = false;
let listTeksAcc = `✅ Pendaftaran @${userJid.split('@')[0]} berhasil di-ACC!\nSlot: *${slotAcc}* | A.n: *${data.name}*\n\n*Pilih Grup untuk dimasukkan:*\n\n`;
grupsSlotAcc.forEach((g, i) => {
const _jc = (g.joined || g.participants || []).length;
const _pc = (g.pendingJoin || []).length;
const _tc = _jc + _pc;
const isFull = _tc >= 4;
if (!isFull) _hasAvailable = true;
let slotInfo;
if (_jc >= 4) slotInfo = `${_tc}/4 🔴 FULL`;
else if (isFull && _pc > 0) slotInfo = `${_tc}/4 🟠 FULL (⏳${_pc} pending)`;
else if (_tc === 3) slotInfo = `${_tc}/4 🟡 1 slot tersisa`;
else slotInfo = `${_tc}/4 🟢`;
if (_pc > 0 && !isFull) slotInfo += ` (✅${_jc} ⏳${_pc})`;
listTeksAcc += `*${i + 1}.* ${g.name} — ${slotInfo}${isFull ? ' _(tidak bisa dipilih)_' : ''}\n`;
});
if (!_hasAvailable) {
  listTeksAcc += '\n⚠️ *Semua grup slot ini sudah penuh!*\nTambah grup baru dengan *.addgrub*.';
} else {
  listTeksAcc += '\nReply pesan ini dengan *nomor* grup yang masih tersedia.';
}
const _sentList = await naze.sendMessage(m.chat, { text: listTeksAcc, mentions: [userJid] });
applySession[m.sender] = {
senderJid: userJid,
pilihan: slotAcc,
name: data.name,
grupsSlot: grupsSlotAcc,
chat: m.chat,
listMsgId: _sentList?.key?.id || null,
};
}
				} else {
					const _tolakRaw = body.trim().replace(/^tolak\s*/i, '').trim();
					// Cek apakah ada flag blacklist: "tolak blacklist [alasan]" atau "tolak bl [alasan]"
					const _isBlacklist = /^(blacklist|bl)\b/i.test(_tolakRaw);
					const alasanTolak = _isBlacklist ? _tolakRaw.replace(/^(blacklist|bl)\s*/i, '').trim() : _tolakRaw;
					// Inisialisasi blacklist tournament jika belum ada
					if (!set.tournamentBlacklist) set.tournamentBlacklist = {};
					if (_isBlacklist) {
						set.tournamentBlacklist[userJid] = {
							name: data.name,
							alasan: alasanTolak || 'Tidak ada alasan',
							tanggal: new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })
						};
					}
					const pesanTolak = _isBlacklist
						? `🚫 *Pendaftaran Turnamen Ditolak & Diblacklist*\nSlot: *${data.pilihan}*${alasanTolak ? '\n\nAlasan: ' + alasanTolak : ''}\n\nKamu tidak bisa mendaftar turnamen ini lagi.\nHubungi admin jika ada pertanyaan.`
						: alasanTolak
							? `❌ *Pendaftaran Turnamen Ditolak*\nSlot: *${data.pilihan}*\n\nAlasan: ${alasanTolak}\n\nSilahkan ketik *daftar* lagi dan kirim bukti yang benar.`
							: `❌ *Pendaftaran Turnamen Ditolak*\nSlot: *${data.pilihan}*\n\nBukti transfer tidak valid atau bermasalah.\nSilahkan ketik *daftar* lagi dan kirim bukti yang benar.`;
					await naze.sendMessage(userJid, { text: pesanTolak });
					const _tolakNotif = _isBlacklist
						? `🚫 @${userJid.split('@')[0]} *ditolak & diblacklist*.\nAlasan: ${alasanTolak || '-'}\nUser sudah diberitahu.`
						: `❌ Pendaftaran @${userJid.split('@')[0]} ditolak.\nUser sudah diberitahu.`;
					await m.reply(_tolakNotif, { mentions: [userJid] });
					// Setelah TOLAK → clear active proof dan tampilkan antrian berikutnya
					db.game.activeProof = null;
					if (proofQueue.length > 0) {
						const _nxt = proofQueue.shift();
						db.game.activeProof = { senderJid: _nxt.senderJid, pilihan: _nxt.pilihan, name: _nxt.name };
						const _mJid2 = db.game?.[(_nxt.gameMode || 'BR') === 'CS' ? 'webMonitorCS' : 'webMonitorBR'] || set.monitorGroup;
						if (_mJid2 && _nxt.tmpPath && fs.existsSync(_nxt.tmpPath)) {
							const _nxtBuf = fs.readFileSync(_nxt.tmpPath);
							const _nxtSent = await naze.sendMessage(_mJid2, {
								image: _nxtBuf,
								caption: `*📋 Bukti Transfer Turnamen*\nDari: @${_nxt.senderJid.split('@')[0]}\nNo: ${_nxt.senderJid.split('@')[0]}\nSlot: *${_nxt.pilihan}*\nA.n: *${_nxt.name}*\n\n_Reply pesan ini dengan *acc* atau *tolak*_`,
								mentions: [_nxt.senderJid]
							});
							if (_nxtSent?.key?.id) monitorMap[_nxtSent.key.id] = { senderJid: _nxt.senderJid, pilihan: _nxt.pilihan, name: _nxt.name, gameMode: _nxt.gameMode || 'BR' };
							if (fs.existsSync(_nxt.tmpPath)) fs.unlinkSync(_nxt.tmpPath);
							await naze.sendMessage(_mJid2, { text: `📬 *Bukti antrian berikutnya* (sisa: ${proofQueue.length})\nDari: @${_nxt.senderJid.split('@')[0]} | Slot: *${_nxt.pilihan}* | A.n: *${_nxt.name}*`, mentions: [_nxt.senderJid] });
						}
					}
				}
				delete monitorMap[m.quoted.id];
				return;
			}
		}


		// APPLY handler - owner reply "apply" ke pesan ACC
		const isApplyReply = isCreator && m.isGroup && m.chat === set.monitorGroup && m.quoted && pendingApply[m.sender]?.length > 0 && (body || '').trim().toLowerCase() === 'apply';
		if (isApplyReply) {
			const applyData = pendingApply[m.sender][0];
			const slot = applyData.pilihan;
			const grupsSlot = set.tournamentGroups.filter(g => g.slot === slot);
			if (grupsSlot.length === 0) {
				await m.reply(`Belum ada grup slot *${slot}* yang terdaftar.
Tambahkan dulu dengan: *.addgrub [nama] ${slot}* (jalankan di dalam grup)`);
				return;
			}
			let _applyHasAvail = false;
			let listTeks = `*Pilih Grup untuk Slot ${slot}:*\nPendaftar: @${applyData.senderJid.split('@')[0]} (A.n: ${applyData.name})\n\n`;
			grupsSlot.forEach((g, i) => {
				const _jc = (g.joined || g.participants || []).length;
				const _pc = (g.pendingJoin || []).length;
				const _tc = _jc + _pc;
				const isFull = _tc >= 4;
				if (!isFull) _applyHasAvail = true;
				let slotInfo;
				if (_jc >= 4) slotInfo = `${_tc}/4 🔴 FULL`;
				else if (isFull && _pc > 0) slotInfo = `${_tc}/4 🟠 FULL (⏳${_pc} pending)`;
				else if (_tc === 3) slotInfo = `${_tc}/4 🟡 1 slot tersisa`;
				else slotInfo = `${_tc}/4 🟢`;
				if (_pc > 0 && !isFull) slotInfo += ` (✅${_jc} ⏳${_pc})`;
				listTeks += `*${i + 1}.* ${g.name} — ${slotInfo}${isFull ? ' _(tidak bisa dipilih)_' : ''}\n`;
			});
			if (!_applyHasAvail) {
				listTeks += '\n⚠️ *Semua grup slot ini sudah penuh!*\nTambah grup baru dengan *.addgrub*.';
			} else {
				listTeks += '\nReply pesan ini dengan *nomor* grup yang masih tersedia.';
			}
			const sentList = await naze.sendMessage(m.chat, { text: listTeks, mentions: [applyData.senderJid] });
			applySession[m.sender] = {
				senderJid: applyData.senderJid,
				pilihan: slot,
				name: applyData.name,
				grupsSlot,
				chat: m.chat,
				listMsgId: sentList?.key?.id || null,
				quotedMsgId: m.quoted.id
			};
			pendingApply[m.sender].shift();
			if (!pendingApply[m.sender] || pendingApply[m.sender].length === 0) delete pendingApply[m.sender];
			const sisaAntrian = pendingApply[m.sender]?.length || 0;
			if (sisaAntrian > 0) {
				await m.reply(`ℹ️ Masih ada *${sisaAntrian}* pendaftar lain yang menunggu.\nKetik *apply* lagi untuk proses berikutnya.`);
			}
			return;
		}

		// NUMBER SELECTION handler - owner pilih nomor grup
		// Pilihan grup harus reply ke pesan daftar grup yang dikirim bot
		if (isCreator && m.isGroup && m.chat === set.monitorGroup && applySession[m.sender] && m.quoted && m.quoted.id && applySession[m.sender].listMsgId && m.quoted.id === applySession[m.sender].listMsgId) {
			const sesiApply = applySession[m.sender];
			const num = parseInt((body || '').trim());
			if (!isNaN(num) && num >= 1 && num <= sesiApply.grupsSlot.length) {
				const pilihanGrup = sesiApply.grupsSlot[num - 1];
				// Cari di tournamentGroups asli
				const grupIdx = set.tournamentGroups.findIndex(g => g.jid === pilihanGrup.jid);
				if (grupIdx === -1) {
					await m.reply('Grup tidak ditemukan. Silahkan apply ulang.');
					delete applySession[m.sender];
					return;
				}
				const grup = set.tournamentGroups[grupIdx];
				// Cek total slot (joined + pending)
				const _totalSlot = (grup.joined?.length || 0) + (grup.pendingJoin?.length || 0);
				if (_totalSlot >= 4) {
					const _jc = grup.joined?.length || 0;
					const _pc = grup.pendingJoin?.length || 0;
					await m.reply(`Grup *${grup.name}* sudah penuh! (Joined: ${_jc}/4, Pending: ${_pc})\nPilih grup lain yang masih tersedia.`);
					delete applySession[m.sender];
					return;
				}
				// ── TOURNAMENT GROUP ADD: direct + private invite fallback ──
let _wasAdded = false;
let _wasInvited = false;
try {
	const _addRes = await naze.groupParticipantsUpdate(grup.jid, [sesiApply.senderJid], 'add');
	const _addStat = _addRes?.[0]?.status;
	if (_addStat === 403 || _addStat === '403') {
		throw Object.assign(new Error('Privasi kontak'), { isPrivacy: true });
	}
	_wasAdded = true;
} catch (_eAdd) {
	// Kirim undangan pribadi via kartu groupInviteMessage
	try {
		const _invCode = await naze.groupInviteCode(grup.jid);
		const _grpMeta = await naze.groupMetadata(grup.jid).catch(() => ({ subject: grup.name, id: grup.jid }));
		let _invSent = false;
		// Ambil foto profil grup sebagai Buffer (bukan URL — supaya jpegThumbnail valid)
		let _grpThumb = null;
		try {
			const _thumbUrl = await naze.profilePictureUrl(grup.jid, 'image').catch(() => null);
			if (_thumbUrl) _grpThumb = await getBuffer(_thumbUrl).catch(() => null);
		} catch (_) {}
		// Kirim sebagai kartu undangan grup
		try {
			const _invPayload = {
				inviteCode: _invCode,
				inviteExpiration: Math.floor(Date.now() / 1000) + 1200,
				groupJid: grup.jid,
				groupName: _grpMeta.subject || grup.name,
				caption: `✅ Kamu telah diterima! Klik *Join Group* untuk masuk ke grup turnamen slot *${sesiApply.pilihan}*.\n\n⚠️ Berlaku *20 menit* — segera klik!`
			};
			if (_grpThumb) _invPayload.jpegThumbnail = _grpThumb;
			await naze.sendMessage(sesiApply.senderJid, { groupInviteMessage: _invPayload });
			_invSent = true;
		} catch (_eCard) {
			// Kartu undangan gagal — minta user simpan nomor bot dulu
			const _botNumSv = naze.user?.id?.split(':')[0] || naze.user?.id?.split('@')[0] || 'bot';
			// Inisialisasi pendingSaveBot jika belum ada
			if (!db.game.pendingSaveBot) db.game.pendingSaveBot = {};
			// Hanya buat state baru jika belum ada / sudah habis
			const _psbExist = db.game.pendingSaveBot[sesiApply.senderJid];
			if (!_psbExist || _psbExist.used || Date.now() >= _psbExist.expireAt) {
				const _psbExpire = Date.now() + 5 * 60 * 1000;
				db.game.pendingSaveBot[sesiApply.senderJid] = {
					grupJid: grup.jid,
					grupIdx,
					grupName: grup.name,
					pilihan: sesiApply.pilihan,
					name: sesiApply.name,
					inviteCode: _invCode,
					expireAt: _psbExpire,
					used: false,
					saveMsgId: null
				};
				// Auto-cleanup setelah 5 menit
				setTimeout(() => {
					const _s = db.game.pendingSaveBot?.[sesiApply.senderJid];
					if (_s && Date.now() >= _s.expireAt) delete db.game.pendingSaveBot[sesiApply.senderJid];
				}, 5 * 60 * 1000);
				// Kirim pesan minta save ke user
				const _svMsg = await naze.sendMessage(sesiApply.senderJid, {
					text: `━━━━━━━━━━━━━━━━━━━━━\n🏆 *PENDAFTARAN TURNAMEN*\n━━━━━━━━━━━━━━━━━━━━━\n\n✅ Pendaftaran kamu sudah di-ACC oleh admin!\n\n⚠️ *Satu langkah lagi sebelum masuk grup:*\n\nBot tidak bisa langsung memasukkan kamu karena nomor bot belum disimpan di kontakmu.\n\n📱 *Simpan nomor ini sekarang:*\n*+${_botNumSv}*\n\nSetelah disimpan, *reply pesan ini* dengan:\n*sudah*\n\n⏰ Kamu punya *5 menit* untuk konfirmasi.\nJika tidak dikonfirmasi, hubungi admin untuk proses ulang.\n━━━━━━━━━━━━━━━━━━━━━`
				}).catch(() => null);
				if (_svMsg?.key?.id) db.game.pendingSaveBot[sesiApply.senderJid].saveMsgId = _svMsg.key.id;
				_invSent = true; // slot tetap direservasi
				// Notif ke admin
				await m.reply(`⏳ Kartu undangan gagal dikirim ke @${sesiApply.senderJid.split('@')[0]}.\n\n📱 *Bot sudah minta mereka simpan nomor bot.*\nSlot direservasi *5 menit* sambil menunggu konfirmasi.\n\nGrup: *${grup.name}* | Slot: *${sesiApply.pilihan}*\n_Jika 5 menit tidak konfirmasi, slot otomatis bebas kembali._`, { mentions: [sesiApply.senderJid] });
			} else {
				// Sudah ada state aktif — tidak buat duplikat
				await m.reply(`⚠️ @${sesiApply.senderJid.split('@')[0]} sudah ada permintaan simpan nomor yang aktif.\nMenunggu mereka konfirmasi atau tunggu 5 menit.`, { mentions: [sesiApply.senderJid] });
			}
		}
		if (_invSent) _wasInvited = true;
	} catch (_eInv) {
		// Bahkan groupInviteCode gagal (bot bukan admin grup?)
		await m.reply(`❌ Gagal add & gagal buat undangan.\n*Pastikan bot adalah admin grup ${grup.name}!*\nError: ${_eAdd?.message || _eAdd}\nInvite error: ${_eInv?.message || _eInv}`);
	}
}
// Update data slot
if (_wasAdded) {
	// Direct add berhasil
	if (!set.tournamentGroups[grupIdx].joined) set.tournamentGroups[grupIdx].joined = [...(set.tournamentGroups[grupIdx].participants || [])];
	set.tournamentGroups[grupIdx].joined.push(sesiApply.senderJid);
	if (!set.tournamentGroups[grupIdx].participants) set.tournamentGroups[grupIdx].participants = [];
	set.tournamentGroups[grupIdx].participants.push(sesiApply.senderJid);
	set.tournamentGroups[grupIdx].count = set.tournamentGroups[grupIdx].joined.length + (set.tournamentGroups[grupIdx].pendingJoin?.length || 0);
	const newCount = set.tournamentGroups[grupIdx].count;
	const newJoined = set.tournamentGroups[grupIdx].joined.length;
	let notifFull = '';
	if (newCount >= 4 && newJoined < 4) notifFull = '\n\n⏳ Grup *' + grup.name + '* total 4/4 (ada peserta pending invite, menunggu join).';
	else if (newJoined >= 4) notifFull = '\n\n⛔ Grup *' + grup.name + '* FULL! Semua 4 peserta sudah join.';
	else if (newCount === 3) notifFull = '\n\n⚠️ Grup *' + grup.name + '* tinggal *1 slot* lagi!';
	await m.reply(`✅ @${sesiApply.senderJid.split('@')[0]} berhasil dimasukkan ke grup *${grup.name}*!\nSlot: *${sesiApply.pilihan}* | Joined: ${newJoined}/4 | Total: ${newCount}/4${notifFull}`, { mentions: [sesiApply.senderJid] });
	await naze.sendMessage(sesiApply.senderJid, { text: `✅ Kamu sudah berhasil masuk ke grup turnamen!\nGrup: *${grup.name}*\nSlot: *${sesiApply.pilihan}*\n\nCek grup WhatsApp kamu!` });
	// 3 pesan otomatis HANYA saat joined = 4 (bukan saat ada yg pending)
	if (newJoined >= 4) {
		const peserta = [...(set.tournamentGroups[grupIdx].joined || [])];
		for (let i = peserta.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[peserta[i], peserta[j]] = [peserta[j], peserta[i]];
		}
		const toJid = jid => jid.endsWith('@s.whatsapp.net') ? jid : jid + '@s.whatsapp.net';
		const p1 = toJid(peserta[0] || ''), p2 = toJid(peserta[1] || ''), p3 = toJid(peserta[2] || ''), p4 = toJid(peserta[3] || '');
		const rulesMsg = `*RULES*‼️\n•HTTPS (HAYATO, CAROLIN, KELLY, ALOK)\n•NO SS00 (LVL DIBAWAH 20SS)\n•BOLE N ANIMASI 22/33/44\n•SG2 ONLY\n•NO ATAP (LANTAI 2)\n•NO CHAR CEWE\n•NO BUNDLE BALAP/BENCONG\n•NO SEPATU LONCAT ATAU TERBANG\n•NO DMG TINJU/USP\n•ALL SKIN\n•00 NO VEST GLOWAL\n•11 NO ZONA\n•33/44 BOLEH ZONA\n•BATAS OPR 10MNT!!!\n•NGARET MASUK 15MNT!!!\n *LANGGAR? DISS*`;
		const matchupMsg = `@${p1.split('@')[0]} vs @${p2.split('@')[0]}\n@${p3.split('@')[0]} vs @${p4.split('@')[0]}`;
		const ownerMentions = global.owner.map(o => o + '@s.whatsapp.net');
		const ownerMsg = `Jika ada Kendala Tag owner\n${ownerMentions.map(o => '@' + o.split('@')[0]).join(' ')}`;
		await sleep(1000);
		await naze.sendMessage(grup.jid, { text: rulesMsg });
		await sleep(1000);
		await naze.sendMessage(grup.jid, { text: matchupMsg, mentions: [p1, p2, p3, p4] });
		await sleep(1000);
		await naze.sendMessage(grup.jid, { text: ownerMsg, mentions: ownerMentions });
		if (set.monitorGroup) await naze.sendMessage(set.monitorGroup, { text: `🏆 Grup *${grup.name}* slot *${sesiApply.pilihan}* FULL! Semua 4 peserta sudah join. 3 pesan otomatis telah dikirim.` });
	}
} else if (_wasInvited) {
	// Pending invite - tambah ke pendingJoin
	if (!set.tournamentGroups[grupIdx].pendingJoin) set.tournamentGroups[grupIdx].pendingJoin = [];
	const _expireAt = Date.now() + 20 * 60 * 1000;
	set.tournamentGroups[grupIdx].pendingJoin.push({ senderJid: sesiApply.senderJid, invitedAt: Date.now(), expireAt: _expireAt });
	set.tournamentGroups[grupIdx].count = (set.tournamentGroups[grupIdx].joined?.length || 0) + set.tournamentGroups[grupIdx].pendingJoin.length;
	// Set 20-menit timer: jika tidak join, slot dibuka kembali
	const _tKey = grup.jid + ':' + sesiApply.senderJid;
	if (global.pendingJoinTimers[_tKey]) clearTimeout(global.pendingJoinTimers[_tKey]);
	const _snapSenderJid = sesiApply.senderJid;
	const _snapGrupJid = grup.jid;
	const _snapGrupName = grup.name;
	const _snapMonitor = set.monitorGroup;
	global.pendingJoinTimers[_tKey] = setTimeout(async () => {
		delete global.pendingJoinTimers[_tKey];
		const _gi = set.tournamentGroups?.findIndex(g => g.jid === _snapGrupJid);
		if (_gi >= 0) {
			set.tournamentGroups[_gi].pendingJoin = (set.tournamentGroups[_gi].pendingJoin || []).filter(p => p.senderJid !== _snapSenderJid);
			set.tournamentGroups[_gi].count = (set.tournamentGroups[_gi].joined?.length || 0) + set.tournamentGroups[_gi].pendingJoin.length;
		}
		if (_snapMonitor) await naze.sendMessage(_snapMonitor, { text: `⏰ *Invite expired!* @${_snapSenderJid.split('@')[0]} tidak join grup *${_snapGrupName}* dalam 10 menit.\nSlot otomatis dibuka kembali.`, mentions: [_snapSenderJid] }).catch(() => {});
		await naze.sendMessage(_snapSenderJid, { text: `❌ Undangan grup kamu sudah kadaluarsa (20 menit).\nHubungi admin untuk proses ulang pendaftaran.` }).catch(() => {});
	}, 20 * 60 * 1000);
}
				// Setelah berhasil add → clear active proof dan tampilkan antrian berikutnya
				db.game.activeProof = null;
				if (proofQueue.length > 0) {
					const _nxtA = proofQueue.shift();
					db.game.activeProof = { senderJid: _nxtA.senderJid, pilihan: _nxtA.pilihan, name: _nxtA.name };
					const _mJidA = db.game?.[(_nxtA.gameMode || 'BR') === 'CS' ? 'webMonitorCS' : 'webMonitorBR'] || set.monitorGroup;
					if (_mJidA && _nxtA.tmpPath && fs.existsSync(_nxtA.tmpPath)) {
						const _nxtABuf = fs.readFileSync(_nxtA.tmpPath);
						const _nxtASent = await naze.sendMessage(_mJidA, {
							image: _nxtABuf,
							caption: `*📋 Bukti Transfer Turnamen*\nDari: @${_nxtA.senderJid.split('@')[0]}\nNo: ${_nxtA.senderJid.split('@')[0]}\nSlot: *${_nxtA.pilihan}*\nA.n: *${_nxtA.name}*\n\n_Reply pesan ini dengan *acc* atau *tolak*_`,
							mentions: [_nxtA.senderJid]
						});
						if (_nxtASent?.key?.id) monitorMap[_nxtASent.key.id] = { senderJid: _nxtA.senderJid, pilihan: _nxtA.pilihan, name: _nxtA.name, gameMode: _nxtA.gameMode || 'BR' };
						if (fs.existsSync(_nxtA.tmpPath)) fs.unlinkSync(_nxtA.tmpPath);
						await naze.sendMessage(_mJidA, { text: `📬 *Bukti antrian berikutnya* (sisa: ${proofQueue.length})\nDari: @${_nxtA.senderJid.split('@')[0]} | Slot: *${_nxtA.pilihan}* | A.n: *${_nxtA.name}*`, mentions: [_nxtA.senderJid] });
					}
				}
				delete applySession[m.sender];
				return;
			} else if (!isNaN(num)) {
				await m.reply(`Nomor tidak valid! Pilih antara 1 sampai ${sesiApply.grupsSlot.length}`);
				return;
			}
		}

		// Turnamen Pendaftaran (PM only)
		if (!m.isGroup && !m.key.fromMe && m.key.remoteJid !== 'status@broadcast') {
			const bodyTrim = (body || '').trim();
			const bodyLower = bodyTrim.toLowerCase();
			// Pendaftaran lewat tombol: jadwal, kuota, dan harga diambil dari website.
			try {
				if (await handleProofImage(naze, m)) return;
				if (await handleRegistrationText(naze, m, bodyTrim, prefix, isCmd)) return;
				if (bodyLower === 'daftar' && !m.prefix) {
					const _bl = (set.tournamentBlacklist || {})[m.sender];
					if (_bl) return m.reply(`🚫 *Kamu tidak bisa mendaftar turnamen ini.*\nNomor kamu telah diblacklist oleh admin.${_bl.alasan ? '\nAlasan: ' + _bl.alasan : ''}\n\nHubungi admin jika ada pertanyaan.`);
					return await startRegistration(naze, m, prefix);
				}
			} catch (_eReg) { console.error('[wa-register]', _eReg?.message || _eReg); }
					const isLegacyFlowTrigger = bodyLower === 'daftar' || bodyLower === 'sudah';
				if (bodyTrim && !isCmd && !isLegacyFlowTrigger && !db.game.webMenuSent?.[m.sender]) {
					try {
						await naze.sendListMsg(m.sender, {
					title: 'WARUNGFT TOURNAMENT',
					subtitle: 'Battle Royal & Clash Squad',
					text: 'Halo! Pilih tombol di bawah untuk pendaftaran, FAQ, atau menghubungi panitia. Pembayaran dan status pendaftaran dikelola melalui website resmi.',
					footer: 'WarungFT · Menu bantuan',
					buttons: [
						{ name: 'cta_url', buttonParamsJson: { display_text: 'Daftar BR / CS', url: 'https://warungft.my.id/daftar', merchant_url: 'https://warungft.my.id/daftar' } },
						{ name: 'quick_reply', buttonParamsJson: { display_text: 'FAQ', id: `${prefix}faqwa` } },
						{ name: 'cta_url', buttonParamsJson: { display_text: 'Kontak panitia', url: 'https://warungft.my.id/kontak', merchant_url: 'https://warungft.my.id/kontak' } },
					]
						});
						db.game.webMenuSent = db.game.webMenuSent || {};
						db.game.webMenuSent[m.sender] = Date.now();
						if (typeof global.persistBotData === 'function') await global.persistBotData();
						return;
					} catch (error) {
						console.error('[web-slots] gagal mengirim menu privat:', error?.message || error);
					}
				}

			// ── Handler "sudah" — konfirmasi simpan nomor bot ──
			if (!db.game.pendingSaveBot) db.game.pendingSaveBot = {};
			const _psbState = db.game.pendingSaveBot[m.sender];
			if (
				_psbState &&
				!_psbState.used &&
				Date.now() < _psbState.expireAt &&
				/^sudah$/i.test(bodyLower) &&
				m.quoted?.id && m.quoted.id === _psbState.saveMsgId
			) {
				_psbState.used = true; // 1x percobaan saja, langsung tandai
				try {
					// Retry: coba direct add (groupParticipantsUpdate), bukan kirim undangan lagi
					const _rAddRes = await naze.groupParticipantsUpdate(_psbState.grupJid, [m.sender], 'add');
					const _rStat = _rAddRes?.[0]?.status;
					if (_rStat === 403 || _rStat === '403') {
						throw Object.assign(new Error('Masih 403 - privasi kontak'), { isPrivacy: true });
					}
					// Direct add berhasil!
					const _rGiOk = set.tournamentGroups?.findIndex(g => g.jid === _psbState.grupJid);
					if (_rGiOk >= 0) {
						if (!set.tournamentGroups[_rGiOk].joined) set.tournamentGroups[_rGiOk].joined = [];
						if (!set.tournamentGroups[_rGiOk].joined.includes(m.sender)) {
							set.tournamentGroups[_rGiOk].joined.push(m.sender);
							if (!set.tournamentGroups[_rGiOk].participants) set.tournamentGroups[_rGiOk].participants = [];
							set.tournamentGroups[_rGiOk].participants.push(m.sender);
						}
						// Hapus dari pendingJoin jika ada
						set.tournamentGroups[_rGiOk].pendingJoin = (set.tournamentGroups[_rGiOk].pendingJoin || []).filter(p => p.senderJid !== m.sender);
						set.tournamentGroups[_rGiOk].count = set.tournamentGroups[_rGiOk].joined.length + set.tournamentGroups[_rGiOk].pendingJoin.length;
						const _rJoined = set.tournamentGroups[_rGiOk].joined.length;
						if (set.monitorGroup) {
							await naze.sendMessage(set.monitorGroup, {
								text: `✅ *@${m.sender.split('@')[0]} berhasil dimasukkan ke grup!*\nGrup: *${_psbState.grupName}* | Slot: *${_psbState.pilihan}* | Joined: ${_rJoined}/4`,
								mentions: [m.sender]
							}).catch(() => {});
						}
						await naze.sendMessage(m.sender, {
							text: `✅ Kamu sudah berhasil masuk ke grup turnamen!\nGrup: *${_psbState.grupName}*\nSlot: *${_psbState.pilihan}*\n\nCek grup WhatsApp kamu!`
						}).catch(() => {});
						// 3 pesan otomatis jika sudah 4 joined
						if (_rJoined >= 4) {
							const _rPeserta = [...(set.tournamentGroups[_rGiOk].joined || [])];
							for (let i = _rPeserta.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [_rPeserta[i], _rPeserta[j]] = [_rPeserta[j], _rPeserta[i]]; }
							const toJid = jid => jid.endsWith('@s.whatsapp.net') ? jid : jid + '@s.whatsapp.net';
							const rp1 = toJid(_rPeserta[0]||''), rp2 = toJid(_rPeserta[1]||''), rp3 = toJid(_rPeserta[2]||''), rp4 = toJid(_rPeserta[3]||'');
							const rulesMsg = `*RULES*‼️\n•HTTPS (HAYATO, CAROLIN, KELLY, ALOK)\n•NO SS00 (LVL DIBAWAH 20SS)\n•BOLE N ANIMASI 22/33/44\n•SG2 ONLY\n•NO ATAP (LANTAI 2)\n•NO CHAR CEWE\n•NO BUNDLE BALAP/BENCONG\n•NO SEPATU LONCAT ATAU TERBANG\n•NO DMG TINJU/USP\n•ALL SKIN\n•00 NO VEST GLOWAL\n•11 NO ZONA\n•33/44 BOLEH ZONA\n•BATAS OPR 10MNT!!!\n•NGARET MASUK 15MNT!!!\n *LANGGAR? DISS*`;
							const matchupMsg = `@${rp1.split('@')[0]} vs @${rp2.split('@')[0]}\n@${rp3.split('@')[0]} vs @${rp4.split('@')[0]}`;
							const ownerMentions = global.owner.map(o => o + '@s.whatsapp.net');
							const ownerMsg = `Jika ada Kendala Tag owner\n${ownerMentions.map(o => '@' + o.split('@')[0]).join(' ')}`;
							await sleep(1000); await naze.sendMessage(_psbState.grupJid, { text: rulesMsg });
							await sleep(1000); await naze.sendMessage(_psbState.grupJid, { text: matchupMsg, mentions: [rp1,rp2,rp3,rp4] });
							await sleep(1000); await naze.sendMessage(_psbState.grupJid, { text: ownerMsg, mentions: ownerMentions });
							if (set.monitorGroup) await naze.sendMessage(set.monitorGroup, { text: `🏆 Grup *${_psbState.grupName}* slot *${_psbState.pilihan}* FULL! Semua 4 peserta sudah join.` });
						}
					}
				} catch (_rErr) {
					// Direct add tetap gagal
					await naze.sendMessage(m.sender, {
						text: `❌ Maaf, gagal memasukkan kamu ke grup.\nMohon hubungi admin untuk dimasukkan secara manual.`
					}).catch(() => {});
					if (set.monitorGroup) {
						await naze.sendMessage(set.monitorGroup, {
							text: `❌ Gagal direct-add @${m.sender.split('@')[0]} meski sudah sv nomor.\nGrup: *${_psbState.grupName}* | Slot: *${_psbState.pilihan}*\nError: ${_rErr?.message || _rErr}\nTambahkan manual.`,
							mentions: [m.sender]
						}).catch(() => {});
					}
				}
				delete db.game.pendingSaveBot[m.sender];
				return;
			}
			// Jika reply ke save-msg tapi bukan "sudah" — atau sudah dipakai / expired — abaikan saja
			if (_psbState && m.quoted?.id === _psbState.saveMsgId) return;

			// (Pendaftaran lama 11/33/44 dihapus; kini mengikuti jadwal website.)

			// State: menunggu pilihan 11/33/44
			if (tournament[m.sender]?.state === 'waiting_choice') {
				if (/^(11|33|44)$/.test(bodyTrim)) {
					const pilihan = bodyTrim;
					// Cek apakah slot ini ditutup
					if (set.slotOpen?.[pilihan] === false) {
						delete tournament[m.sender];
						if (global.tournamentTimers[m.sender]) { clearTimeout(global.tournamentTimers[m.sender]); delete global.tournamentTimers[m.sender]; }
						return m.reply(`⛔ *Slot ${pilihan} sedang ditutup sementara.*\nSilahkan pilih slot lain atau hubungi admin.`);
					}
					tournament[m.sender].state = 'waiting_payment';
					tournament[m.sender].pilihan = pilihan;
					tournament[m.sender].imagePath = null;
					tournament[m.sender].name = null;
					tournament[m.sender].time = Date.now();

          // ── Mode Otomatis: checkout redirect iPaymu ─────────────────────────
          if (set.paymentMode === 'auto' && set.paymentGateway === 'ipaymu' && isIpaymuConfigured()) {
            try {
              const _publicUrl = new URL(String(process.env.BOT_PUBLIC_URL || '').trim());
              if (_publicUrl.protocol !== 'https:') throw new Error('BOT_PUBLIC_URL wajib berupa URL HTTPS publik dari Cloudflare Tunnel.');
              const _baseUrl = _publicUrl.origin;
              const _orderId = 'TUR-' + pilihan + '-' + m.sender.split('@')[0] + '-' + Date.now();
              const _amount = set.slotPrice?.[pilihan] || 10000;
              const _ipaymuData = await createIpaymuPayment({
                amount: _amount,
                referenceId: _orderId,
                teamName: m.pushName || m.sender.split('@')[0],
                phone: m.sender.split('@')[0],
                returnUrl: `${_baseUrl}/ipaymu/return`,
                cancelUrl: `${_baseUrl}/ipaymu/return`,
                notifyUrl: `${_baseUrl}/ipaymu/webhook`,
              });
              tournament[m.sender].orderId = _orderId;
              tournament[m.sender].state = 'waiting_auto_pay';
              db.game.autoPayOrders[_orderId] = {
                gateway: 'ipaymu',
                senderJid: m.sender,
                pilihan,
                amount: _amount,
                name: m.pushName || m.sender.split('@')[0],
                ipaymuSessionId: _ipaymuData.sessionId,
                gameMode: String(set.paymentGameMode || 'BR').toUpperCase() === 'CS' ? 'CS' : 'BR',
                createdAt: Date.now(),
                expireAt: Date.now() + 15 * 60 * 1000,
                status: 'pending',
              };
              const _hargaFmt = new Intl.NumberFormat('id-ID').format(_amount);
              await naze.sendMessage(m.chat, {
                text: '🏆 *PEMBAYARAN OTOMATIS IPAYMU*\n\nBuka link aman berikut untuk memilih metode pembayaran dan membayar slot *' + pilihan + '*:\n' + _ipaymuData.url + '\n\n💰 Nominal: *Rp ' + _hargaFmt + '*\n🔖 Order ID: ' + _orderId + '\n⏰ Batas waktu: 15 menit\n\nSetelah pembayaran berhasil, bot akan memproses pendaftaran otomatis. Jangan kirim bukti transfer.',
              });
              if (global.tournamentTimers[m.sender]) clearTimeout(global.tournamentTimers[m.sender]);
              global.tournamentTimers[m.sender] = setTimeout(async () => {
                const _ord = db.game.autoPayOrders?.[_orderId];
                if (_ord && _ord.status === 'pending') {
                  _ord.status = 'expired';
                  _ord.updatedAt = Date.now();
                  if (tournament[m.sender]) delete tournament[m.sender];
                  if (typeof global.persistBotData === 'function') await global.persistBotData();
                  await naze.sendMessage(m.sender, { text: '⏰ Waktu pembayaran iPaymu habis!\nOrder ID: ' + _orderId + '\nSilahkan ketik *daftar* lagi untuk membuat order baru.' }).catch(() => {});
                }
              }, 15 * 60 * 1000);
              if (typeof global.persistBotData === 'function') await global.persistBotData();
              return;
            } catch (_eIpaymu) {
              console.error('[iPaymu] gagal membuat checkout:', _eIpaymu?.message || _eIpaymu);
              if (!manualPaymentAllowed()) {
                delete tournament[m.sender];
                if (global.tournamentTimers[m.sender]) { clearTimeout(global.tournamentTimers[m.sender]); delete global.tournamentTimers[m.sender]; }
                global._ipaymuWarnAt = global._ipaymuWarnAt || 0;
                if (Date.now() - global._ipaymuWarnAt > 30 * 60 * 1000) {
                  global._ipaymuWarnAt = Date.now();
                  for (const _o of global.owner) await naze.sendMessage(_o + '@s.whatsapp.net', { text: '⚠️ Checkout iPaymu gagal dibuat untuk peserta @' + m.sender.split('@')[0] + '.\nError: ' + (_eIpaymu?.message || 'Unknown error') + '\nCek konfigurasi dengan *.setipaymu*.', mentions: [m.sender] }).catch(() => {});
                }
                return m.reply('❌ Link pembayaran belum bisa dibuat. Silakan ketik *daftar* lagi beberapa menit lagi atau hubungi admin.');
              }
              await m.reply('❌ Gagal membuat checkout iPaymu otomatis.\nError: ' + (_eIpaymu?.message || 'Unknown error') + '\nBot beralih ke mode manual sementara.');
            }
          }

          // ── Midtrans dinonaktifkan. Mode manual hanya jika PAYMENT_ALLOW_MANUAL=true ──
          if (!manualPaymentAllowed()) {
            delete tournament[m.sender];
            if (global.tournamentTimers[m.sender]) { clearTimeout(global.tournamentTimers[m.sender]); delete global.tournamentTimers[m.sender]; }
            console.error('[iPaymu] pendaftaran ditolak: credential iPaymu / BOT_PUBLIC_URL belum lengkap.');
            return m.reply('⚠️ Pembayaran otomatis sedang tidak tersedia. Silakan coba lagi nanti atau hubungi admin.');
          }

					// ── Mode Manual: kirim QRIS statis + minta bukti TF ──────────────
					const qrisPath = path.join(__dirname, 'src/media/qris.jpg');
					const contohPath = path.join(__dirname, 'src/media/contoh_tf.jpg');
					await naze.sendMessage(m.chat, { image: fs.readFileSync(qrisPath), caption: `Silahkan transfer ke QRIS di atas untuk slot *${pilihan}*.` });
					await naze.sendMessage(m.chat, { image: fs.readFileSync(contohPath), caption: `*Contoh bukti transfer*\n\nSetelah transfer, kirimkan:\n1. Screenshot bukti transfer\n2. Atas Nama (contoh: *A.n Budi* atau *Budi*)\n\n⏰ *Batas waktu transfer: 5 menit*\nJika lebih dari 5 menit, silahkan ketik *daftar* lagi.` });

					if (global.tournamentTimers[m.sender]) clearTimeout(global.tournamentTimers[m.sender]);
					global.tournamentTimers[m.sender] = setTimeout(async () => {
						if (tournament[m.sender]) {
							// [1] Bersihkan file temp jika ada
							const tmpPath = tournament[m.sender].imagePath;
							if (tmpPath && fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
							delete tournament[m.sender];
							await naze.sendMessage(m.chat, { text: 'Waktu habis! Silahkan ketik *daftar* lagi.' });
						}
					}, 5 * 60 * 1000);
					return;
				} else {
					await m.reply('Pilihan tidak valid!\nKetik *11*, *33*, atau *44*');
					return;
				}
			}

			// State: menunggu bukti transfer
			if (tournament[m.sender]?.state === 'waiting_payment') {
				const sesi = tournament[m.sender];

				// [1] Terima gambar - simpan ke file temp, bukan buffer
				if (m.isMedia && m.mime && /image/.test(m.mime)) {
					const tmpDir = path.join(__dirname, 'database/temp');
					if (!fs.existsSync(tmpDir)) fs.mkdirSync(tmpDir, { recursive: true });
					const tmpPath = path.join(tmpDir, `tournament_${m.sender.split('@')[0]}.jpg`);
					const imgBuf = await naze.downloadMediaMessage(m);
					fs.writeFileSync(tmpPath, imgBuf);
					sesi.imagePath = tmpPath;
					const cap = (m.msg?.caption || '').trim();
					if (cap && /^[a-zA-Z\u00C0-\u024F][a-zA-Z\u00C0-\u024F\s'\.]{0,48}$/.test(cap)) sesi.name = cap.replace(/^a\.?n\.?\s*/i, '').trim();
				}

				// Terima nama dari teks biasa
				if ((m.type === 'conversation' || m.type === 'extendedTextMessage') && !m.isMedia) {
					if (/^[a-zA-Z\u00C0-\u024F][a-zA-Z\u00C0-\u024F\s'\.]{0,48}$/.test(bodyTrim)) sesi.name = bodyTrim.replace(/^a\.?n\.?\s*/i, '').trim();
				}

				// Jika keduanya sudah diterima → forward ke grup monitor (dengan sistem antrian)
				if (sesi.imagePath && sesi.name) {
					if (global.tournamentTimers[m.sender]) clearTimeout(global.tournamentTimers[m.sender]);
					delete global.tournamentTimers[m.sender];

					const _proofMode = String(set.paymentGameMode || 'BR').toUpperCase() === 'CS' ? 'CS' : 'BR';
					const monitorJid = db.game?.[_proofMode === 'CS' ? 'webMonitorCS' : 'webMonitorBR'] || set.monitorGroup;

					// Jika ada bukti aktif yang sedang diproses owner → masukkan ke antrian
					if (db.game.activeProof) {
						proofQueue.push({ senderJid: m.sender, pilihan: sesi.pilihan, name: sesi.name, gameMode: String(set.paymentGameMode || 'BR').toUpperCase() === 'CS' ? 'CS' : 'BR', tmpPath: sesi.imagePath });
						delete tournament[m.sender];
						await m.reply(`✅ Bukti transfer diterima!\nKamu ada di antrian nomor *${proofQueue.length}*. Mohon tunggu, admin sedang memproses pendaftar sebelumnya.`);
						return;
					}

					// Tidak ada bukti aktif → langsung forward ke monitor
					db.game.activeProof = { senderJid: m.sender, pilihan: sesi.pilihan, name: sesi.name, gameMode: _proofMode };

					if (monitorJid) {
						// Baca file temp lalu kirim
						const imgBuf = fs.existsSync(sesi.imagePath) ? fs.readFileSync(sesi.imagePath) : null;
						if (imgBuf) {
							const sent = await naze.sendMessage(monitorJid, {
								image: imgBuf,
								caption: `*📋 Bukti Transfer Turnamen*\nDari: @${m.sender.split('@')[0]}\nNo: ${m.sender.split('@')[0]}\nMode: *${set.paymentGameMode || 'BR'}* | Slot: *${sesi.pilihan}*\nA.n: *${sesi.name}*\n\n_Reply pesan ini dengan *acc* atau *tolak*_`,
								mentions: [m.sender]
							});
							// [7] Simpan mapping messageId → data pendaftar untuk ACC/TOLAK
							if (sent?.key?.id) {
								monitorMap[sent.key.id] = { senderJid: m.sender, pilihan: sesi.pilihan, name: sesi.name, gameMode: _proofMode };
							}
							// Hapus file temp
							if (fs.existsSync(sesi.imagePath)) fs.unlinkSync(sesi.imagePath);
						}
					} else {
						// [2] Monitor group belum diset - kirim langsung ke owner
						for (const ownerNum of ownerNumber) {
							const ownerJid = ownerNum.includes('@') ? ownerNum : ownerNum + '@s.whatsapp.net';
							try {
								const imgBuf = fs.existsSync(sesi.imagePath) ? fs.readFileSync(sesi.imagePath) : null;
								if (imgBuf) {
									const sent = await naze.sendMessage(ownerJid, {
										image: imgBuf,
										caption: `*📋 Bukti Transfer Turnamen*\n⚠️ _Monitor group belum diset! Gunakan .monitor di grup_\n\nDari: @${m.sender.split('@')[0]}\nNo: ${m.sender.split('@')[0]}\nMode: *${set.paymentGameMode || 'BR'}* | Slot: *${sesi.pilihan}*\nA.n: *${sesi.name}*\n\n_Reply pesan ini dengan *acc* atau *tolak*_`,
										mentions: [m.sender]
									});
									if (sent?.key?.id) {
										monitorMap[sent.key.id] = { senderJid: m.sender, pilihan: sesi.pilihan, name: sesi.name, gameMode: _proofMode };
									}
								}
							} catch (e) {}
						}
						if (fs.existsSync(sesi.imagePath)) fs.unlinkSync(sesi.imagePath);
					}

					delete tournament[m.sender];
					await m.reply('✅ Bukti transfer diterima! Pendaftaran kamu sedang diverifikasi oleh admin.');
					return;
				}

				// Hanya gambar, minta nama
				if (sesi.imagePath && !sesi.name) {
					await m.reply('Bukti diterima! Sekarang kirimkan *Atas Nama* kamu.\nContoh: *A.n Budi* atau *Budi*');
					return;
				}

				// Hanya nama, minta gambar
				if (sesi.name && !sesi.imagePath) {
					await m.reply('Nama diterima. Sekarang kirimkan *screenshot bukti transfer* kamu.');
					return;
				}

				return;
			}
		}

		// Menfes & Room Ai
		if (!m.isGroup && (!isCmd || isCreator)) {
			if (menfes[m.sender] && m.key.remoteJid !== 'status@broadcast' && m.msg) {
				m.react('✈');
				if (m.type !== 'conversation') m.msg.contextInfo = { isForwarded: true, forwardingScore: 1, quotedMessage: { conversation: `*Pesan Dari ${menfes[m.sender].nama ? menfes[m.sender].nama : 'Seseorang'}*`}, key: { remoteJid: '0@s.whatsapp.net', fromMe: false, participant: '0@s.whatsapp.net' }}
				const pesan = m.type === 'conversation' ? { extendedTextMessage: { text: m.msg, contextInfo: { isForwarded: true, forwardingScore: 1, quotedMessage: { conversation: `*Pesan Dari ${menfes[m.sender].nama ? menfes[m.sender].nama : 'Seseorang'}*`}, key: { remoteJid: '0@s.whatsapp.net', fromMe: false, participant: '0@s.whatsapp.net' }}}} : { [m.type]: m.msg }
				await naze.relayMessage(menfes[m.sender].tujuan, pesan, {});
			}
			if (chat_ai[m.sender] && m.key.remoteJid !== 'status@broadcast') {
				if (!/^(del((room|c|hat)ai)|>|<$)$/i.test(command) && budy) {
					chat_ai[m.sender].push({ role: 'user', content: budy });
					if (chat_ai[m.sender].length > 20) chat_ai[m.sender].shift();
					let hasil;
					try {
						hasil = await fetchApi('/ai/chat4', {
							messages: chat_ai[m.sender],
							prompt: budy
						}, { method: 'POST' });
					} catch (e) {
						hasil = 'Gagal Mengambil Respon, Website sedang gangguan'
					}
					const response = hasil?.result?.message || 'Maaf, saya tidak mengerti.';
					chat_ai[m.sender].push({ role: 'assistant', content: response });
					if (chat_ai[m.sender].length > 20) chat_ai[m.sender].shift();
					await m.reply(response)
				}
			}
		}
		
		// Afk
		let mentionUser = [...new Set([...(m.mentionedJid || []), ...(m.quoted ? [m.quoted.sender] : [])])]
		for (let jid of mentionUser) {
			let user = db.users[jid]
			if (!user) continue
			let afkTime = user.afkTime
			if (!afkTime || afkTime < 0) continue
			let reason = user.afkReason || ''
			m.reply(`Jangan tag dia!\nDia sedang AFK ${reason ? 'dengan alasan ' + reason : 'tanpa alasan'}\nSelama ${clockString(new Date - afkTime)}`.trim())
		}
		if (db.users[m.sender].afkTime > -1) {
			let user = db.users[m.sender]
			m.reply(`@${m.sender.split('@')[0]} berhenti AFK${user.afkReason ? ' setelah ' + user.afkReason : ''}\nSelama ${clockString(new Date - user.afkTime)}`)
			user.afkTime = -1
			user.afkReason = ''
		}
		
		switch(fileSha256 || command) {
			// Tempat Add Case
			case '19rujxl1e': {
					console.log('.')
					}
					break

					// FAQ peserta dari tombol menu privat
					case 'faqwa': {
						return m.reply('📌 *FAQ Pendaftaran Turnamen*\n\n• Pilih Battle Royal atau Clash Squad di https://warungft.my.id/daftar.\n• Satu pendaftaran mewakili satu tim; isi nick perwakilan dan nomor WhatsApp aktif.\n• BR menampung 12 tim dan memakai hitung poin; CS menampung 4 tim dan tidak masuk hitung poin.\n• BR maupun CS sama-sama berbayar sesuai harga jadwal.\n• Setelah pembayaran diterima, bot mengirim undangan grup sesi atau tautan undangan jika nomor tidak bisa ditambahkan otomatis.\n• Bantuan panitia: https://warungft.my.id/kontak');
					}
					break

					case 'daftar': {
						if (m.isGroup) return m.reply('Pendaftaran hanya bisa dilakukan di chat pribadi bot.');
						return startRegistration(naze, m, prefix);
					}
					break

					case 'regmode': {
						if (m.isGroup) return;
						return showSchedules(naze, m, prefix, args[0]);
					}
					break

					case 'regjadwal': {
						if (m.isGroup) return;
						return chooseSchedule(naze, m, prefix, args[0]);
					}
					break

					case 'regbatal': {
						if (m.isGroup) return;
						return cancelRegistration(m);
					}
					break

					case 'jadwalweb': {
						if (m.isGroup) return m.reply('Demi privasi pendaftaran, gunakan perintah ini di chat pribadi bot.');
						try {
							const data = await listWebsiteSchedules(m.sender.split('@')[0]);
							if (!data.schedules?.length) return m.reply('Belum ada jadwal website yang dibuka.');
							const lines = data.schedules.map((s, i) => `${i + 1}. *${s.code}* (${s.gameMode}) — ${s.slotDate} ${s.slotTime} WIB\n   ${s.remaining > 0 ? `Sisa ${s.remaining}/${s.maxSlots}` : 'PENUH'} · Rp${Number(s.fee).toLocaleString('id-ID')}\n   ID: \`${s.id}\``);
							return m.reply(`📅 *Jadwal dari database website*\n\n${lines.join('\n\n')}\n\nDaftar: *.daftarweb ID_JADWAL | NAMA TIM | NICK PERWAKILAN*\nCek status: *.statusweb*`);
						} catch (error) { return m.reply(`❌ ${error.message}`); }
					}
					break

					case 'daftarweb': {
						if (m.isGroup) return m.reply('Pendaftaran hanya bisa dilakukan di chat pribadi bot.');
						const fields = args.join(' ').split('|').map((v) => v.trim());
						if (fields.length !== 3 || fields.some((v) => !v)) return m.reply('Format: *.daftarweb ID_JADWAL | NAMA TIM | NICK PERWAKILAN*\nLihat jadwal dengan *.jadwalweb*.');
						try {
							const result = await registerWebsiteSlot({ phone: m.sender.split('@')[0], userName: m.pushName || 'WhatsApp', scheduleId: fields[0], teamName: fields[1], representative: fields[2] });
							const r = result.registration;
							const lines = [`✅ Pendaftaran tersimpan di website.`, `Tim: *${r.teamName}*`, `Jadwal: *${r.scheduleCode}* — ${r.slotDate} ${r.slotTime} WIB`, `Biaya: Rp${Number(r.fee).toLocaleString('id-ID')}`, `Kode: *${r.code}*`, `Status bayar: *${r.status}*`, `Batas pembayaran: ${result.holdMinutes} menit`, '', `Setelah transfer, kirim foto bukti dengan caption: *.buktiweb ${r.code}*`, 'Kuota dan status pembayaran dicatat di website.'];
							if (result.merchantName) lines.splice(4, 0, `Merchant: ${result.merchantName}`);
							if (result.qrisImage) {
								const match = /^data:image\/(png|jpeg|jpg|webp);base64,(.+)$/.exec(result.qrisImage);
								if (match) {
									await naze.sendMessage(m.chat, { image: Buffer.from(match[2], 'base64'), caption: lines.join('\n') });
									return;
								}
							}
							return m.reply(`${lines.join('\n')}\n\nQRIS: https://warungft.my.id/daftar`);
						} catch (error) { return m.reply(`❌ ${error.message}`); }
					}
					break

					case 'buktiweb': {
						if (m.isGroup) return m.reply('Kirim bukti hanya di chat pribadi bot.');
						const code = String(args[0] || '').trim().toUpperCase();
						if (!/^[A-HJ-NP-Z2-9]{6}$/.test(code) || m.type !== 'imageMessage') return m.reply('Kirim foto bukti pembayaran sebagai gambar dengan caption *.buktiweb KODE* (kode dari pendaftaran).');
						try {
							const image = await naze.downloadMediaMessage(m);
							const mime = /^image\/(png|jpeg|jpg|webp)$/i.test(m.msg?.mimetype || '') ? m.msg.mimetype : 'image/jpeg';
							const result = await submitWebsiteProof({ phone: m.sender.split('@')[0], code, dataUrl: `data:${mime};base64,${Buffer.from(image).toString('base64')}` });
							return m.reply(`🕐 Bukti pembayaran untuk *${result.registration.teamName}* tersimpan di website. Status: *${result.paymentStatus}*. Admin akan memeriksa pembayaran.`);
						} catch (error) { return m.reply(`❌ ${error.message}`); }
					}
					break

					case 'statusweb': {
						if (m.isGroup) return m.reply('Cek status hanya di chat pribadi bot.');
						try {
							const data = await listWebsiteSchedules(m.sender.split('@')[0]);
							const mine = data.registrations || [];
							return m.reply(mine.length ? `📋 *Pendaftaran WhatsApp*\n\n${mine.map((r) => `• ${r.teamName} — ${r.scheduleCode}: *${r.status}* (kode ${r.code})`).join('\n')}\n\nStatus pembayaran mengikuti database website.` : 'Belum ada pendaftaran dari nomor ini.');
						} catch (error) { return m.reply(`❌ ${error.message}`); }
					}
					break

					case 'webslot': {
					if (!isCreator) return m.reply(global.mess.owner);
					if (!m.isGroup) return m.reply('Jalankan perintah ini di dalam grup sesi yang akan dipakai.');
					if (!m.isBotAdmin) return m.reply('Jadikan bot admin grup terlebih dahulu agar dapat menutup dan membuka grup sesi.');
					let websiteSchedules = [];
					if (!String(args[0] || '').trim()) try { websiteSchedules = (await listWebsiteSchedules()).schedules || []; } catch (error) { return m.reply(`❌ Jadwal website belum bisa dimuat: ${error.message}`); }
					const scheduleId = String(args[0] || '').trim();
					if (!scheduleId) {
						// Tanpa argumen: tampilkan jadwal dari website sebagai tombol pilihan.
						if (!websiteSchedules.length) return m.reply('Belum ada jadwal terbuka di website. Buat jadwal dulu di panel admin web.');
						const _rows = websiteSchedules.slice(0, 10).map((s) => ({ title: `${s.gameMode} · ${s.code} ${s.slotDate} ${s.slotTime}`.slice(0, 24), description: `Kapasitas ${s.maxSlots} tim · sisa ${s.remaining}`.slice(0, 72), id: `${prefix}webslot ${s.id}` }));
						return naze.sendListMsg(m.chat, {
							title: 'HUBUNGKAN GRUP KE JADWAL',
							text: 'Pilih jadwal dari website untuk grup ini. Mode (BR/CS) dan kapasitas ikut jadwal di website.\n\n' + websiteSchedules.slice(0, 10).map((s, i) => `${i + 1}. ${s.gameMode} · *${s.code}* ${s.slotDate} ${s.slotTime} (kapasitas ${s.maxSlots})`).join('\n'),
							footer: 'Grup akan ditutup sampai sesi penuh',
							buttons: [{ name: 'single_select', buttonParamsJson: { title: 'Pilih jadwal', sections: [{ title: 'Jadwal website', rows: _rows }] } }],
						}, { quoted: m });
					}
					try {
							const schedule = await getWebsiteSchedule(scheduleId);
							if (!schedule) return m.reply(`❌ ID jadwal *${scheduleId}* tidak ditemukan di website. Ketik *${prefix}webslot* tanpa tambahan untuk memilih dari daftar.`);
							const _wantMode = String(args[1] || '').toUpperCase();
							if (_wantMode && schedule.gameMode !== _wantMode) return m.reply(`❌ Mode tidak cocok: jadwal website *${schedule.gameMode}*, perintah memakai *${_wantMode}*. Tidak ada perubahan tautan.`);
							const _linked = linkWebSession({ scheduleId, cycleId: schedule.cycleId || null, day: schedule.slotDate, gameMode: schedule.gameMode, capacity: schedule.maxSlots, groupJid: m.chat, label: `${schedule.code} ${schedule.slotDate} ${schedule.slotTime}` });
							if (_linked.alreadyLinked) return m.reply(`ℹ️ Grup ini sudah tertaut ke siklus *${schedule.code}* (${schedule.gameMode}). Tidak ada perubahan; tautan berlaku otomatis setiap hari.`);
							await naze.groupSettingUpdate(m.chat, 'announcement');
							if (typeof global.persistBotData === 'function') await global.persistBotData();
							const _daily = schedule.cycleId ? '\n\n🔁 Jadwal ini berasal dari *siklus harian*: grup ini berlaku otomatis setiap hari. Saat pendaftaran pertama hari baru masuk, peserta hari sebelumnya dikeluarkan dan grup ditutup lagi.' : '';
							return m.reply(`✅ Grup ditautkan ke jadwal *${schedule.code}* (${schedule.gameMode}) — ${schedule.slotDate} ${schedule.slotTime} WIB.\nKapasitas: ${schedule.maxSlots} tim (mengikuti website). Grup ditutup untuk chat peserta sampai sesi penuh.${_daily}`);
					} catch (error) {
						return m.reply(`❌ ${error.message}`);
					}
				}
				break

				case 'webmonitor': {
					if (!isCreator) return m.reply(global.mess.owner);
					if (!m.isGroup) return m.reply('Jalankan perintah ini di grup monitor yang sesuai.');
					const gameMode = String(args[0] || '').toUpperCase();
					if (!['BR', 'CS'].includes(gameMode)) return m.reply('Format: *.webmonitor BR* atau *.webmonitor CS* (jalankan di grup monitor).');
					setWebMonitor(gameMode, m.chat);
					if (typeof global.persistBotData === 'function') await global.persistBotData();
						await m.reply(`✅ Grup ini ditetapkan sebagai monitor *${gameMode}*.`);
						return sendAdminBack(naze, m, prefix);
					}
					break

					case 'brtimer': {
						if (!isCreator) return m.reply(global.mess.owner);
						if (!m.isGroup) return m.reply('Jalankan perintah ini di grup sesi BR yang penuh.');
						const linked = Object.entries(db.game?.webSlotSessions || {}).find(([, session]) => session.groupJid === m.chat && session.gameMode === 'BR');
						if (!linked) return m.reply('Grup ini tidak tertaut ke sesi BR web.');
						try {
							const result = await startBrTimer(naze, linked[0]);
							return m.reply(result.alreadyStarted ? '⏱️ Timer BR sudah berjalan; pesan admin tidak mengatur ulang timer.' : '✅ Pesan OPR/GAS bot sudah dikirim. Grup terbuka otomatis 40 menit setelah pesan GAS.');
						} catch (error) {
							return m.reply(`❌ ${error.message}`);
						}
					}
					break

				// Daftarkan Grup Turnamen
			case 'addgrub': {
				const _webManaged = 'ℹ️ Fitur ini sekarang diatur lewat *website*.\nJadwal, kuota, harga, dan mode BR/CS dibuat di panel admin web (https://warungft.my.id), bot otomatis mengikuti.\n\nUntuk menghubungkan grup ke sebuah jadwal, ketik *' + prefix + 'webslot* di dalam grupnya.';
				return m.reply(_webManaged);
				if (!isCreator) return m.reply(global.mess.owner);
				if (!m.isGroup) return m.reply('Jalankan perintah ini di dalam grup yang ingin didaftarkan!\nContoh: *.addgrub NamaGrup 11*');
				if (!args[0]) return m.reply('Format: *.addgrub [nama] [slot]*\nContoh: .addgrub GrupA 11\nSlot: 11, 33, 44');
				const grubSlot = args[args.length - 1];
				if (!/^(11|33|44)$/.test(grubSlot)) return m.reply('Slot tidak valid! Gunakan: *11*, *33*, atau *44*');
				const grubNama = args.length > 1 ? args.slice(0, -1).join(' ') : args[0];
				if (!set.tournamentGroups) set.tournamentGroups = [];
				const existing = set.tournamentGroups.find(g => g.jid === m.chat);
				if (existing) return m.reply(`Grup ini sudah terdaftar sebagai *${existing.name}* (Slot ${existing.slot})\nJumlah peserta: ${existing.count}/4`);
				set.tournamentGroups.push({ jid: m.chat, name: grubNama, slot: grubSlot, count: 0, participants: [] });
				await m.reply(`✅ Grup *${grubNama}* berhasil didaftarkan untuk slot *${grubSlot}*!\nKapasitas: 0/4 peserta`);
			}
			break

			// Buka/Tutup Slot & Daftar (tutup/buka/close/open)
			case 'tutup':
			case 'buka':
			case 'close':
			case 'open': {
				if (['daftar', '11', '33', '44'].includes(String(args[0] || '').toLowerCase())) return m.reply('ℹ️ Buka/tutup pendaftaran sekarang diatur lewat website: tutup atau buka jadwal di panel admin web (https://warungft.my.id).');
				if (!isCreator) return m.reply(global.mess.owner);
				const _tbCmd = command.toLowerCase();
				const _tbArg = (args[0] || '').trim().toLowerCase();
				// Fix: 'open' dan 'buka' = buka; 'close' dan 'tutup' = tutup
				const _tbOpen = _tbCmd === 'buka' || _tbCmd === 'open';
				const _tbIcon = _tbOpen ? '✅' : '⛔';
				const _tbStatus = _tbOpen ? 'DIBUKA' : 'DITUTUP';
				if (!_tbArg || _tbArg === 'daftar') {
					set.tournamentOpen = _tbOpen;
					await m.reply(`${_tbIcon} *Pendaftaran turnamen ${_tbStatus}.*\n${_tbOpen ? 'Peserta sekarang bisa ketik *daftar* untuk mendaftar.' : 'Tidak ada peserta baru yang bisa mendaftar sampai dibuka kembali.'}`);
				} else if (['11','33','44'].includes(_tbArg)) {
					if (!set.slotOpen) set.slotOpen = { '11': true, '33': true, '44': true };
					set.slotOpen[_tbArg] = _tbOpen;
					await m.reply(`${_tbIcon} *Slot ${_tbArg} ${_tbStatus}.*\n${_tbOpen ? `Peserta bisa memilih slot ${_tbArg} saat mendaftar.` : `Slot ${_tbArg} tidak tersedia untuk pendaftar baru.`}`);
				} else {
					await m.reply(`Format salah!\n\nCara penggunaan:\n• *.close daftar* / *.tutup daftar* — tutup semua pendaftaran\n• *.open daftar* / *.buka daftar* — buka semua pendaftaran\n• *.close 11* / *.tutup 11* — tutup slot 11\n• *.open 33* / *.buka 33* — buka slot 33\n• *.close 44* / *.tutup 44* — tutup slot 44`);
				}
				break;
			}

			case 'listgrub': {
				const _webManaged = 'ℹ️ Fitur ini sekarang diatur lewat *website*.\nJadwal, kuota, harga, dan mode BR/CS dibuat di panel admin web (https://warungft.my.id), bot otomatis mengikuti.\n\nUntuk menghubungkan grup ke sebuah jadwal, ketik *' + prefix + 'webslot* di dalam grupnya.';
				return m.reply(_webManaged);
				if (!isCreator) return m.reply(global.mess.owner);
				if (!set.tournamentGroups || set.tournamentGroups.length === 0) return m.reply('Belum ada grup turnamen yang terdaftar.\nTambahkan dengan: *.addgrub [nama] [slot]*');
				const bySlot = { '11': [], '33': [], '44': [] };
				const _now = Date.now();
				set.tournamentGroups.forEach((g, i) => {
					// Bersihkan pending yang expired sebelum hitung
					if (g.pendingJoin) g.pendingJoin = g.pendingJoin.filter(p => p.expireAt > _now);
					const _joined = (g.joined || g.participants || []).length;
					const _pending = (g.pendingJoin || []).length;
					const _total = _joined + _pending;
					// Sync count field
					g.count = _total;
					let statusLine = '';
					if (_joined >= 4) statusLine = ' 🔴 *[FULL]*';
					else if (_total >= 4 && _pending > 0) statusLine = ' 🟠 *[FULL - pending]*';
					else if (_total === 3) statusLine = ' 🟡 *[1 slot tersisa]*';
					else if (_total === 0) statusLine = ' 🟢 *[Kosong]*';
					else statusLine = ` 🟢 *[${4 - _total} slot tersisa]*`;
					let line = `*${i + 1}.* ${g.name} — ${_total}/4${statusLine}`;
					if (_pending > 0) line += `\n    ✅ Join: ${_joined} | ⏳ Pending invite: ${_pending}`;
					const slotStatus = g.slot in (set.slotOpen || {}) ? (set.slotOpen[g.slot] ? '' : ' ⛔') : '';
					line = line + slotStatus;
					bySlot[g.slot]?.push(line);
				});
				let teks = '╔══════════════════════╗\n║  📋 *DAFTAR GRUP TURNAMEN*  ║\n╚══════════════════════╝\n';
				const slotStatusText = { '11': '', '33': '', '44': '' };
				for (const s of ['11','33','44']) {
					slotStatusText[s] = set.slotOpen?.[s] === false ? ' ⛔ *DITUTUP*' : '';
				}
				for (const slot of ['11', '33', '44']) {
					teks += `\n*[ Slot ${slot}${slotStatusText[slot]} ]*\n`;
					if (bySlot[slot].length > 0) {
						teks += bySlot[slot].join('\n') + '\n';
					} else {
						teks += '_Belum ada grup_\n';
					}
				}
				teks += '\n🟢 = tersedia | 🟡 = hampir penuh | 🟠 = pending | 🔴 = penuh | ⛔ = slot ditutup';
				await m.reply(teks);
			}
			break

				// ── Panel Admin ─────────────────────────────────────────────────────
				case 'adminmenu': case 'menuadmin': {
					if (!isCreator) return m.reply(global.mess.owner);
					await m.reply([
						'━━━━━━━━━━━━━━━━━━━━━',
						'👑 *PANEL ADMIN*',
						'━━━━━━━━━━━━━━━━━━━━━',
						'',
						'Jadwal, kuota, harga, dan mode BR/CS diatur di *website* (panel admin web). Bot otomatis mengikuti.',
						'',
						'🔗 *Hubungkan grup* — pilih jadwal dari website untuk grup sesi',
						'📡 *Monitor* — jadikan grup sebagai grup monitor BR/CS',
						'📖 *Panduan owner* — cara memasang grup dan alur peserta',
						'',
						`Perintah teks: ${prefix}webslot (di dalam grup), ${prefix}adminmonitormenu, ${prefix}panduanowner`,
					].join('\n'));
					await naze.sendListMsg(m.chat, {
						title: 'PANEL ADMIN BOT',
						subtitle: 'Mengikuti website',
						text: 'Tombol ini hanya dapat digunakan owner. Tombol *Hubungkan grup* harus ditekan di dalam grup sesi.',
						footer: 'WarungFT · Admin',
						buttons: [
							{ name: 'quick_reply', buttonParamsJson: { display_text: '🔗 Hubungkan grup (di grup)', id: `${prefix}webslot` } },
							{ name: 'quick_reply', buttonParamsJson: { display_text: '📡 Monitor', id: `${prefix}adminmonitormenu` } },
							{ name: 'quick_reply', buttonParamsJson: { display_text: '📖 Panduan owner', id: `${prefix}panduanowner` } },
						]
					}, { quoted: m });
					break;
				}
				case 'adminmonitormenu': {
					if (!isCreator) return m.reply(global.mess.owner);
					await m.reply([
						'📡 *PANEL MONITOR*',
						'',
						'Grup monitor menerima laporan pembayaran dan info grup penuh.',
						'',
						'*Cara:* masuk ke grup yang ingin dijadikan monitor, kirim *' + prefix + 'adminmonitormenu* di sana, lalu tekan tombolnya.',
						'',
						`• *Monitor BR* — ${prefix}webmonitor BR`,
						`• *Monitor CS* — ${prefix}webmonitor CS`,
						`• *Monitor umum* — ${prefix}monitor`,
					].join('\n'));
					await naze.sendListMsg(m.chat, {
						title: 'PENGATURAN GRUP MONITOR',
						text: 'Tombol di bawah menetapkan *grup tempat panel ini dikirim* sebagai monitor.',
						footer: 'Hanya owner yang dapat mengubah monitor',
						buttons: [
							{ name: 'quick_reply', buttonParamsJson: { display_text: 'Jadikan monitor BR', id: `${prefix}webmonitor BR` } },
							{ name: 'quick_reply', buttonParamsJson: { display_text: 'Jadikan monitor CS', id: `${prefix}webmonitor CS` } },
							{ name: 'quick_reply', buttonParamsJson: { display_text: 'Jadikan monitor umum', id: `${prefix}monitor` } },
							{ name: 'quick_reply', buttonParamsJson: { display_text: '⬅️ Kembali ke Panel Admin', id: `${prefix}adminmenu` } },
						]
					}, { quoted: m });
					break;
				}
				// ── Pembayaran: hanya iPaymu ───────────────────────────────────────
				case 'setmode': {
				const _webManaged = 'ℹ️ Fitur ini sekarang diatur lewat *website*.\nJadwal, kuota, harga, dan mode BR/CS dibuat di panel admin web (https://warungft.my.id), bot otomatis mengikuti.\n\nUntuk menghubungkan grup ke sebuah jadwal, ketik *' + prefix + 'webslot* di dalam grupnya.';
				return m.reply(_webManaged);
					if (!isCreator) return m.reply(global.mess.owner);
					const _mode = (args[0] || '').toLowerCase();
					if (!manualPaymentAllowed()) {
						await m.reply('ℹ️ Pembayaran memakai *iPaymu otomatis*. Mode manual dan Midtrans sudah dinonaktifkan.\nCek konfigurasi dengan *' + prefix + 'setipaymu*.');
						return sendAdminBack(naze, m, prefix);
					}
					if (!['manual', 'auto'].includes(_mode)) return m.reply('Format: *.setmode manual* atau *.setmode auto*');
					if (_mode === 'auto' && (!isIpaymuConfigured() || !String(process.env.BOT_PUBLIC_URL || '').trim().startsWith('https://'))) return m.reply('⚠️ IPAYMU_VA, IPAYMU_API_KEY, dan BOT_PUBLIC_URL HTTPS wajib tersedia. Ketik *.setipaymu* untuk petunjuk.');
					set.paymentMode = _mode;
					await m.reply(`Mode pembayaran diubah ke: ${_mode === 'auto' ? '✅ *OTOMATIS* (iPaymu)' : '🔧 *MANUAL* (PAYMENT_ALLOW_MANUAL aktif)'}`);
					return sendAdminBack(naze, m, prefix);
				}
				case 'setgateway': {
				const _webManaged = 'ℹ️ Fitur ini sekarang diatur lewat *website*.\nJadwal, kuota, harga, dan mode BR/CS dibuat di panel admin web (https://warungft.my.id), bot otomatis mengikuti.\n\nUntuk menghubungkan grup ke sebuah jadwal, ketik *' + prefix + 'webslot* di dalam grupnya.';
				return m.reply(_webManaged);
					if (!isCreator) return m.reply(global.mess.owner);
					await m.reply('ℹ️ Gateway pembayaran dikunci ke *iPaymu*. Midtrans sudah dinonaktifkan.');
					return sendAdminBack(naze, m, prefix);
				}
			// ── Set Harga Slot ────────────────────────────────────────────────────
			case 'setharga': {
				const _webManaged = 'ℹ️ Fitur ini sekarang diatur lewat *website*.\nJadwal, kuota, harga, dan mode BR/CS dibuat di panel admin web (https://warungft.my.id), bot otomatis mengikuti.\n\nUntuk menghubungkan grup ke sebuah jadwal, ketik *' + prefix + 'webslot* di dalam grupnya.';
				return m.reply(_webManaged);
				if (!isCreator) return m.reply(global.mess.owner);
				const _shSlot = args[0];
				const _shNom = parseInt(args[1]);
				if (!['11','33','44'].includes(_shSlot) || isNaN(_shNom) || _shNom < 1000) return m.reply('Format: *.setharga [slot] [nominal]*\nContoh: *.setharga 11 15000*\nMinimal nominal: 1000');
				if (!set.slotPrice) set.slotPrice = { '11': 10000, '33': 10000, '44': 10000 };
				set.slotPrice[_shSlot] = _shNom;
				const _shFmt = new Intl.NumberFormat('id-ID').format(_shNom);
				await m.reply(`✅ Harga Slot *${_shSlot}* diset ke *Rp ${_shFmt}*`);
				await sendAdminBack(naze, m, prefix, [{ name: 'quick_reply', buttonParamsJson: { display_text: 'Lihat status & harga', id: `${prefix}infomode` } }]);
				break;
			}
      // ── Midtrans dinonaktifkan ───────────────────────────────────────────
      case 'setmidtrans': {
				const _webManaged = 'ℹ️ Fitur ini sekarang diatur lewat *website*.\nJadwal, kuota, harga, dan mode BR/CS dibuat di panel admin web (https://warungft.my.id), bot otomatis mengikuti.\n\nUntuk menghubungkan grup ke sebuah jadwal, ketik *' + prefix + 'webslot* di dalam grupnya.';
				return m.reply(_webManaged);
        if (!isCreator) return m.reply(global.mess.owner);
        await m.reply('ℹ️ Midtrans sudah dinonaktifkan. Pembayaran memakai *iPaymu*. Ketik *' + prefix + 'setipaymu* untuk cek konfigurasi.');
        return sendAdminBack(naze, m, prefix);
      }
      case 'setipaymu': {
				const _webManaged = 'ℹ️ Fitur ini sekarang diatur lewat *website*.\nJadwal, kuota, harga, dan mode BR/CS dibuat di panel admin web (https://warungft.my.id), bot otomatis mengikuti.\n\nUntuk menghubungkan grup ke sebuah jadwal, ketik *' + prefix + 'webslot* di dalam grupnya.';
				return m.reply(_webManaged);
        if (!isCreator) return m.reply(global.mess.owner);
        const base = String(process.env.BOT_PUBLIC_URL || '').replace(/\/+$/, '');
        const publicOk = base.startsWith('https://');
        if (isIpaymuConfigured() && publicOk) {
          await m.reply(`✅ iPaymu siap dipakai.\nURL callback yang harus terdaftar di dashboard iPaymu:\n${base}/ipaymu/webhook\n\nPendaftaran WhatsApp otomatis memakai iPaymu. Ketik *${prefix}infomode* untuk melihat harga.`);
        } else {
          await m.reply(`⚠️ Konfigurasi iPaymu belum lengkap.\n• Credential: ${isIpaymuConfigured() ? '✅' : '❌ IPAYMU_VA / IPAYMU_API_KEY'}\n• Alamat publik bot: ${publicOk ? '✅' : '❌ BOT_PUBLIC_URL (harus HTTPS)'}\n\nIsi environment di panel Pterodactyl (jangan kirim secret lewat WhatsApp):\nIPAYMU_VA\nIPAYMU_API_KEY\nIPAYMU_MODE=sandbox atau production\nBOT_PUBLIC_URL=https://alamat-tunnel-bot-anda\n\nDaftarkan URL notifikasi BOT_PUBLIC_URL/ipaymu/webhook di dashboard iPaymu, lalu restart bot.\n\nSelama belum lengkap, pendaftaran WhatsApp menampilkan pesan "pembayaran belum tersedia".`);
        }
        return sendAdminBack(naze, m, prefix);
      }
      case 'setgame': {
				const _webManaged = 'ℹ️ Fitur ini sekarang diatur lewat *website*.\nJadwal, kuota, harga, dan mode BR/CS dibuat di panel admin web (https://warungft.my.id), bot otomatis mengikuti.\n\nUntuk menghubungkan grup ke sebuah jadwal, ketik *' + prefix + 'webslot* di dalam grupnya.';
				return m.reply(_webManaged);
        if (!isCreator) return m.reply(global.mess.owner);
        const mode = String(args[0] || '').toUpperCase();
        if (!['BR', 'CS'].includes(mode)) return m.reply('Format: *.setgame BR* atau *.setgame CS*. Mode ini menentukan grup monitor untuk notifikasi pembayaran otomatis.');
        set.paymentGameMode = mode;
        await m.reply(`✅ Mode pendaftaran WhatsApp diset ke *${mode}*. Notifikasi pembayaran otomatis dikirim ke monitor ${mode} (atau grup monitor umum jika belum diset).`);
        return sendAdminBack(naze, m, prefix);
      }

			// ── Info mode & harga saat ini ───────────────────────────────────────
      case 'infomode': {
				const _webManaged = 'ℹ️ Fitur ini sekarang diatur lewat *website*.\nJadwal, kuota, harga, dan mode BR/CS dibuat di panel admin web (https://warungft.my.id), bot otomatis mengikuti.\n\nUntuk menghubungkan grup ke sebuah jadwal, ketik *' + prefix + 'webslot* di dalam grupnya.';
				return m.reply(_webManaged);
        if (!isCreator) return m.reply(global.mess.owner);
        const _pendingCount = Object.values(db.game.autoPayOrders || {}).filter(o => o.status === 'pending').length;
        await m.reply(buildPaymentInfo(prefix, {
          configured: isIpaymuConfigured(),
          publicUrlOk: String(process.env.BOT_PUBLIC_URL || '').trim().startsWith('https://'),
          prices: { '11': set.slotPrice?.['11'] || 10000, '33': set.slotPrice?.['33'] || 10000, '44': set.slotPrice?.['44'] || 10000 },
          pending: _pendingCount,
        }));
        return sendAdminBack(naze, m, prefix, [{ name: 'quick_reply', buttonParamsJson: { display_text: 'Menu pembayaran', id: `${prefix}adminpaymentmenu` } }]);
      }

			// Daftar Blacklist Turnamen
			case 'listbl': {
				if (!isCreator) return m.reply(global.mess.owner);
				if (!set.tournamentBlacklist || Object.keys(set.tournamentBlacklist).length === 0) {
					return m.reply('✅ Blacklist turnamen masih kosong.');
				}
				let blTeks = '╔══════════════════════╗\n║  🚫 *BLACKLIST TURNAMEN*  ║\n╚══════════════════════╝\n\n';
				Object.entries(set.tournamentBlacklist).forEach(([jid, data], i) => {
					blTeks += `*${i + 1}.* @${jid.split('@')[0]} (${data.name || '-'})\n`;
					blTeks += `   Alasan: ${data.alasan || '-'}\n`;
					blTeks += `   Tanggal: ${data.tanggal || '-'}\n\n`;
				});
				blTeks += `_Total: ${Object.keys(set.tournamentBlacklist).length} nomor_\n_Gunakan *.unbl [nomor]* untuk hapus dari blacklist_`;
				const blMentions = Object.keys(set.tournamentBlacklist);
				await m.reply(blTeks, { mentions: blMentions });
				break;
			}
			// Hapus dari Blacklist Turnamen
			case 'unbl': {
				if (!isCreator) return m.reply(global.mess.owner);
				const _unblNum = (args[0] || '').replace(/[^0-9]/g, '');
				if (!_unblNum) return m.reply('Format: *.unbl [nomor]*\nContoh: *.unbl 628123456789*');
				const _unblJid = _unblNum + '@s.whatsapp.net';
				if (!set.tournamentBlacklist) set.tournamentBlacklist = {};
				if (!set.tournamentBlacklist[_unblJid]) return m.reply(`❌ Nomor *${_unblNum}* tidak ada di blacklist.`);
				const _unblName = set.tournamentBlacklist[_unblJid].name;
				delete set.tournamentBlacklist[_unblJid];
				await m.reply(`✅ @${_unblNum} (${_unblName || '-'}) berhasil dihapus dari blacklist.\nMereka bisa mendaftar kembali.`, { mentions: [_unblJid] });
				break;
			}
			// Hapus grup turnamen
			case 'delgrub': {
				const _webManaged = 'ℹ️ Fitur ini sekarang diatur lewat *website*.\nJadwal, kuota, harga, dan mode BR/CS dibuat di panel admin web (https://warungft.my.id), bot otomatis mengikuti.\n\nUntuk menghubungkan grup ke sebuah jadwal, ketik *' + prefix + 'webslot* di dalam grupnya.';
				return m.reply(_webManaged);
				if (!isCreator) return m.reply(global.mess.owner);
				if (!set.tournamentGroups || set.tournamentGroups.length === 0) return m.reply('Belum ada grup yang terdaftar.');
				if (!args[0]) {
					const listDel = set.tournamentGroups.map((g, i) => `${i + 1}. ${g.name} (Slot ${g.slot}) — ${g.count}/4`).join('\n');
					return m.reply(`Format: *.delgrub [nomor]*\n\nDaftar grup:\n${listDel}`);
				}
				const delIdx = parseInt(args[0]) - 1;
				if (isNaN(delIdx) || delIdx < 0 || delIdx >= set.tournamentGroups.length) return m.reply(`Nomor tidak valid! Pilih 1 - ${set.tournamentGroups.length}`);
				const deleted = set.tournamentGroups.splice(delIdx, 1)[0];
				await m.reply(`🗑️ Grup *${deleted.name}* (Slot ${deleted.slot}) berhasil dihapus dari daftar.`);
			}
			break

			// Cek antrian pendingApply
			case 'pending': {
				if (!isCreator) return m.reply(global.mess.owner);
				const activeNow = db.game.activeProof;
				const queueNow = proofQueue;
				if (!activeNow && queueNow.length === 0) {
					return m.reply('📭 Tidak ada bukti transfer yang sedang diproses atau dalam antrian.');
				}
				let pTeks = `*📋 Status Antrian Bukti Transfer*\n\n`;
				if (activeNow) {
					pTeks += `*🟢 Sedang Diproses:*\n◦ @${activeNow.senderJid.split('@')[0]} | Slot *${activeNow.pilihan}* | A.n: *${activeNow.name}*\n\n`;
				}
				if (queueNow.length > 0) {
					pTeks += `*⏳ Menunggu (${queueNow.length}):*\n`;
					queueNow.forEach((q, i) => {
						pTeks += `${i + 1}. @${q.senderJid.split('@')[0]} | Slot *${q.pilihan}* | A.n: *${q.name}*\n`;
					});
				}
				pTeks += '\n_Bukti berikutnya otomatis muncul setelah yang aktif selesai (acc+masukkan grup / tolak)._';
				const allPendingMentions = [];
				if (activeNow) allPendingMentions.push(activeNow.senderJid);
				queueNow.forEach(q => allPendingMentions.push(q.senderJid));
				await m.reply(pTeks, { mentions: allPendingMentions });
			}
			break

// Reset Grup Turnamen
case 'resettur': {
				const _webManaged = 'ℹ️ Fitur ini sekarang diatur lewat *website*.\nJadwal, kuota, harga, dan mode BR/CS dibuat di panel admin web (https://warungft.my.id), bot otomatis mengikuti.\n\nUntuk menghubungkan grup ke sebuah jadwal, ketik *' + prefix + 'webslot* di dalam grupnya.';
				return m.reply(_webManaged);
if (!isCreator) return m.reply(global.mess.owner);
if (!m.isGroup) return m.reply('Perintah ini hanya bisa digunakan di dalam grup!');
if (!m.isBotAdmin) return m.reply('❌ Bot harus menjadi *admin* di grup ini untuk bisa kick peserta!');
if (!set.tournamentGroups || set.tournamentGroups.length === 0) return m.reply('Grup ini belum terdaftar dalam daftar turnamen.\nTambahkan dulu dengan: *.addgrub [nama] [slot]*');
const grupTerIdx = set.tournamentGroups.findIndex(g => g.jid === m.chat);
if (grupTerIdx === -1) return m.reply('Grup ini tidak terdaftar dalam daftar turnamen.\nTambahkan dulu dengan: *.addgrub [nama] [slot]* (jalankan di dalam grup ini)');
const grupTer = set.tournamentGroups[grupTerIdx];
await m.reply('⏳ Sedang memproses reset grup, mohon tunggu...');
try {
const groupMeta = await naze.groupMetadata(m.chat);
const botJid = naze.decodeJid(naze.user.id);
const toKick = groupMeta.participants.filter(p => {
const jid = naze.decodeJid(p.id);
return !p.admin && jid !== botJid;
}).map(p => naze.decodeJid(p.id));
let kickedCount = 0;
for (const jid of toKick) {
try {
await naze.groupParticipantsUpdate(m.chat, [jid], 'remove');
kickedCount++;
await sleep(700);
} catch (e) {}
}
// Reset SEMUA field slot di db supaya benar-benar 0/4
set.tournamentGroups[grupTerIdx].count = 0;
set.tournamentGroups[grupTerIdx].participants = [];
set.tournamentGroups[grupTerIdx].joined = [];
set.tournamentGroups[grupTerIdx].pendingJoin = [];

// Hapus semua pendingJoinTimers yang terkait grup ini
for (const _tk of Object.keys(global.pendingJoinTimers || {})) {
  if (_tk.startsWith(m.chat + ':')) {
    clearTimeout(global.pendingJoinTimers[_tk]);
    delete global.pendingJoinTimers[_tk];
  }
}

// Hapus semua pendingSaveBot yang terkait grup ini
for (const [_sJid, _sData] of Object.entries(db.game.pendingSaveBot || {})) {
  if (_sData?.grupJid === m.chat) delete db.game.pendingSaveBot[_sJid];
}

await m.reply(`✅ Grup *${grupTer.name}* berhasil direset sepenuhnya!\n${kickedCount} peserta dikick.\nSlot: *0/4* — joined, pending, & timer semua dibersihkan.`);
} catch (e) {
await m.reply('❌ Gagal mereset grup: ' + e.message);
}
}
break

// Help Turnamen (owner, monitor group only)
case 'helptur': {
if (!isCreator) return m.reply(global.mess.owner);
if (!m.isGroup) return m.reply('Perintah ini hanya bisa digunakan di dalam grup!');
if (m.chat !== set.monitorGroup && m.chat !== db.game?.webMonitorBR && m.chat !== db.game?.webMonitorCS) return m.reply('Perintah ini hanya bisa digunakan di grup monitor turnamen.');
const helpText = `╔════════════════════╗\n║   *🏆 HELP TURNAMEN*   ║\n╚════════════════════╝\n\n*📌 Manajemen Grup:*\n✦ *.addgrub [nama] [slot]* — Daftarkan grup turnamen (jalankan di dalam grup)\n❖ *.close daftar* / *.open daftar* (atau *.tutup* / *.buka*) — Tutup/buka pendaftaran turnamen
❖ *.close [11/33/44]* / *.open [11/33/44]* — Tutup/buka slot tertentu
❖ *.listgrub* — Lihat semua grup terdaftar beserta status slot\n✦ *.delgrub [nomor]* — Hapus grup dari daftar\n✦ *.listbl* — Lihat daftar nomor blacklist turnamen\n✦ *.unbl [nomor]* — Hapus nomor dari blacklist\n✦ *.resettur* — Kick peserta biasa & reset slot ke 0/4 (jalankan di grup)\n\n*📌 Manajemen Pendaftaran:*\n✦ *.monitor* — Jadikan grup ini sebagai monitor group\n✦ *.pending* — Lihat status antrian bukti transfer (aktif & menunggu)
✦ _Pilih grup: reply ke pesan daftar grup yang dikirim bot dengan nomor_\n✦ *.setapikey [key]* — Ganti API key bot\n\n*📌 Utilitas:*\n✦ *.helptur* — Tampilkan menu ini (hanya di grup monitor)\n✦ *.testur* — Simulasi grup penuh & kirim 3 pesan tes (jalankan di dalam grup turnamen)\n\n📋 Semua command *khusus owner* & sebagian hanya di grup yang relevan.`;
await m.reply(helpText);
}
break

// Tes Auto Pesan Turnamen (owner, monitor group only)
case 'testur': {
if (!isCreator) return m.reply(global.mess.owner);
if (!m.isGroup) return m.reply('Perintah ini hanya bisa digunakan di dalam grup turnamen!');
if (!set.tournamentGroups || set.tournamentGroups.length === 0) return m.reply('Belum ada grup turnamen yang terdaftar.\nTambahkan dulu dengan: *.addgrub [nama] [slot]*');
const tesGrupIdx = set.tournamentGroups.findIndex(g => g.jid === m.chat);
if (tesGrupIdx === -1) return m.reply('Grup ini tidak terdaftar sebagai grup turnamen.\nDaftarkan dulu dengan: *.addgrub [nama] [slot]* (jalankan di dalam grup ini)');
const tesGrup = set.tournamentGroups[tesGrupIdx];
const botJid = naze.decodeJid(naze.user.id);
const ownerJidsTes = global.owner.map(o => o + '@s.whatsapp.net');
let pesertaTes = [...(tesGrup.participants || [])];
while (pesertaTes.length < 4) pesertaTes.push(ownerJidsTes[pesertaTes.length % ownerJidsTes.length] || botJid);
for (let i = pesertaTes.length - 1; i > 0; i--) {
const j = Math.floor(Math.random() * (i + 1));
[pesertaTes[i], pesertaTes[j]] = [pesertaTes[j], pesertaTes[i]];
}
// Set data ke FULL supaya .listgrub menampilkan 4/4 (FULL)
set.tournamentGroups[tesGrupIdx].count = 4;
set.tournamentGroups[tesGrupIdx].participants = pesertaTes.slice(0, 4);
const toJidT = jid => jid.endsWith('@s.whatsapp.net') ? jid : jid + '@s.whatsapp.net';
const tp1 = toJidT(pesertaTes[0]), tp2 = toJidT(pesertaTes[1]), tp3 = toJidT(pesertaTes[2]), tp4 = toJidT(pesertaTes[3]);
const rulesMsgT = `*RULES*‼️\n•HTTPS (HAYATO, CAROLIN, KELLY, ALOK)\n•NO SS00 (LVL DIBAWAH 20SS)\n•BOLE N ANIMASI 22/33/44\n•SG2 ONLY\n•NO ATAP (LANTAI 2)\n•NO CHAR CEWE\n•NO BUNDLE BALAP/BENCONG\n•NO SEPATU LONCAT ATAU TERBANG\n•NO DMG TINJU/USP\n•ALL SKIN\n•00 NO VEST GLOWAL\n•11 NO ZONA\n•33/44 BOLEH ZONA\n•BATAS OPR 10MNT!!!\n•NGARET MASUK 15MNT!!!\n *LANGGAR? DISS*`;
const matchupMsgT = `@${tp1.split('@')[0]} vs @${tp2.split('@')[0]}\n@${tp3.split('@')[0]} vs @${tp4.split('@')[0]}`;
const ownerMentionsT = ownerJidsTes;
const ownerMsgT = `Jika ada Kendala Tag owner\n${ownerMentionsT.map(o => '@' + o.split('@')[0]).join(' ')}`;
await m.reply(`🧪 *[TES]* Simulasi grup *${tesGrup.name}* — status diset ke 4/4 (FULL)\nMengirim 3 pesan...`);
await sleep(800);
await naze.sendMessage(m.chat, { text: `🧪 *[TES]*\n` + rulesMsgT });
await sleep(800);
await naze.sendMessage(m.chat, { text: `🧪 *[TES]*\n` + matchupMsgT, mentions: [tp1, tp2, tp3, tp4] });
await sleep(800);
await naze.sendMessage(m.chat, { text: `🧪 *[TES]*\n` + ownerMsgT, mentions: ownerMentionsT });
await sleep(500);
await m.reply(`✅ Tes selesai! Cek 3 pesan di atas.\n\nGrup sekarang tercatat *4/4 (FULL)* — cek dengan *.listgrub*\nKetik *.resettur* di sini untuk reset kembali ke 0/4.`);
}
break

			// Monitor Grup Turnamen
			case 'monitor': {
				if (!isCreator) return m.reply(global.mess.owner);
				if (!m.isGroup) return m.reply('Perintah ini hanya bisa digunakan di dalam grup!');
				set.monitorGroup = m.chat;
				await m.reply('Grup ini telah dijadikan *Monitor Group*!\nSemua laporan pembayaran turnamen akan dikirim ke sini.');
				await sendAdminBack(naze, m, prefix);
			}
			break

			// Owner Menu
			case 'shutdown': case 'off': {
				if (!isCreator) return m.reply(global.mess.owner)
				m.reply(`*[BOT] Process Shutdown...*`).then(() => {
					process.exit(0);
				})
			}
			break
			case 'update': case 'upgrade': {
				if (!isCreator) return m.reply(global.mess.owner)
				m.reply(`*[BOT] Process Update And Upgrade...*`).then(() => {
					try {
						runUpdate();
					} catch (e) {
						process.exit(0);
					}
				})
			}
			break
			case 'byq': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (!m.quoted) return m.reply(global.mess.quoted)
				delete m.quoted.chat
				let anya = Object.values(m.quoted.fakeObj())[1]
				m.reply(`const byt = ${JSON.stringify(anya.message, null, 2)}\nnaze.relayMessage(m.chat, byt, {})`)
			}
			break
			case 'setbio': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (!text) return m.reply(global.mess.text)
				naze.setStatus(q)
				m.reply(`*Bio telah di ganti menjadi ${q}*`)
			}
			break
			case 'setppbot': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (!/image/.test(quoted.type)) return m.reply(`Reply Image With Caption ${prefix + command}`)
				let media = await quoted.download();
				let { img } = await generateProfilePicture(media, text.length > 0 ? null : 512)
				await naze.query({
					tag: 'iq',
					attrs: {
						to: '@s.whatsapp.net',
						type: 'set',
						xmlns: 'w:profile:picture'
					},
					content: [{ tag: 'picture', attrs: { type: 'image' }, content: img }]
				});
				m.reply(global.mess.done)
			}
			break
			case 'delppbot': {
				if (!isCreator) return m.reply(global.mess.owner)
				await naze.removeProfilePicture(naze.user.id)
				m.reply(global.mess.done)
			}
			break
			case 'version': case 'versi': case 'v': {
				const pkg = require('./package.json');
				m.reply(`Version : ${pkg.version}`);
			}
			break
			case 'join': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (!text) return m.reply('Masukkan Link Group!')
				if (!isUrl(args[0]) && !args[0].includes('whatsapp.com')) return m.reply('Link Invalid!')
				const result = args[0].match(/chat\.whatsapp\.com\/([0-9A-Za-z]+)/)
				if (!result) return m.reply('Link Invalid❗')
				m.reply(global.mess.wait)
				await naze.groupAcceptInvite(result[1]).catch((res) => {
					if (res.data == 400) return m.reply('Grup Tidak Di Temukan❗');
					if (res.data == 401) return m.reply('Bot Di Kick Dari Grup Tersebut❗');
					if (res.data == 409) return m.reply('Bot Sudah Join Di Grup Tersebut❗');
					if (res.data == 410) return m.reply('Url Grup Telah Di Setel Ulang❗');
					if (res.data == 500) return m.reply('Grup Penuh❗');
				})
			}
			break
			case 'leave': {
				if (!isCreator) return m.reply(global.mess.owner)
				await naze.groupLeave(m.chat).then(() => naze.sendFromOwner(ownerNumber, 'Sukses Keluar Dari Grup', m, { contextInfo: { isForwarded: true }})).catch(e => {});
			}
			break
			case 'clearchat': {
				if (!isCreator) return m.reply(global.mess.owner)
				await naze.chatModify({ delete: true, lastMessages: [{ key: m.key, messageTimestamp: m.timestamp }] }, m.chat).catch((e) => m.reply('Gagal Menghapus Chat!'))
				m.reply(global.mess.done)
			}
			break
			case 'getmsgstore': case 'storemsg': {
				if (!isCreator) return m.reply(global.mess.owner)
				let [teks1, teks2] = text.split`|`
				if (teks1 && teks2) {
					const msgnya = await global.loadMessage(teks1, teks2)
					if (msgnya?.message) await naze.relayMessage(m.chat, msgnya.message, {})
					else m.reply('Pesan Tidak Ditemukan!')
				} else m.reply(`Example: ${prefix + command} 123xxx@g.us|3EB0xxx`)
			}
			break
			case 'blokir': case 'block': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (text || m.quoted) {
					const numbersOnly = m.isGroup ? (text ? text.replace(/\D/g, '') + '@s.whatsapp.net' : m.quoted?.sender) : m.chat
					await naze.updateBlockStatus(numbersOnly, 'block').then((a) => m.reply(global.mess.done)).catch((err) => m.reply(global.mess.fail))
				} else m.reply(`Example: ${prefix + command} 62xxx`)
			}
			break
			case 'listblock': {
				let anu = await naze.fetchBlocklist()
				m.reply(`Total Block : ${anu.length}\n` + anu.map(v => '• ' + v.replace(/@.+/, '')).join`\n`)
			}
			break
			case 'openblokir': case 'unblokir': case 'openblock': case 'unblock': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (text || m.quoted) {
					const numbersOnly = m.isGroup ? (text ? text.replace(/\D/g, '') + '@s.whatsapp.net' : m.quoted?.sender) : m.chat
					await naze.updateBlockStatus(numbersOnly, 'unblock').then((a) => m.reply(global.mess.done)).catch((err) => m.reply(global.mess.fail))
				} else m.reply(`Example: ${prefix + command} 62xxx`)
			}
			break
			case 'ban': case 'banned': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (!text) return m.reply(`Kirim/tag Nomernya!\nExample:\n${prefix + command} 62xxx`)
				const findJid = naze.findJidByLid(text.replace(/[^0-9]/g, '') + '@lid', store);
				const klss = text.replace(/[^0-9]/g, '') + (findJid ? '@lid' :  '@s.whatsapp.net')
				const nmrnya = naze.findJidByLid(klss, store, true)
				if (db.users[nmrnya] && !db.users[nmrnya].ban) {
					db.users[nmrnya].ban = true
					m.reply(global.mess.done)
				} else m.reply('User tidak terdaftar di database!')
			}
			break
			case 'unban': case 'unbanned': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (!text) return m.reply(`Kirim/tag Nomernya!\nExample:\n${prefix + command} 62xxx`)
				const findJid = naze.findJidByLid(text.replace(/[^0-9]/g, '') + '@lid', store);
				const klss = text.replace(/[^0-9]/g, '') + (findJid ? '@lid' :  '@s.whatsapp.net')
				const nmrnya = naze.findJidByLid(klss, store, true)
				if (db.users[nmrnya] && db.users[nmrnya].ban) {
					db.users[nmrnya].ban = false
					m.reply(global.mess.done)
				} else m.reply('User tidak terdaftar di database!')
			}
			break
			case 'mute': case 'unmute': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (!m.isGroup) return m.reply(global.mess.group)
				if (command == 'mute') {
					db.groups[m.chat].mute = true
					m.reply('Bot Telah Di Mute Di Grup Ini!')
				} else if (command == 'unmute') {
					db.groups[m.chat].mute = false
					m.reply(global.mess.done + ' Unmute')
				}
			}
			break
			case 'addowner': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (!text) return m.reply(`Kirim/tag Nomernya!\nExample:\n${prefix + command} 62xxx`)
				const nmrnya = naze.findJidByLid(text.replace(/[^0-9]/g, ''), store, true)
				const onWa = await naze.onWhatsApp(nmrnya)
				if (!onWa.length > 0) return m.reply(global.mess.onWa)
				if (set?.owner) {
					if (set.owner.find(a => nmrnya.includes(a))) return m.reply('Nomer Tersebut Sudah Ada Di Owner!')
					set.owner.push(nmrnya.split('@')[0]);
					await updateSettings({
						filePath: settingsPath,
						owner: set.owner
					});
				}
				m.reply(global.mess.done)
			}
			break
			case 'delowner': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (!text) return m.reply(`Kirim/tag Nomernya!\nExample:\n${prefix + command} 62xxx`)
				const nmrnya = naze.findJidByLid(text.replace(/[^0-9]/g, ''), store, true)
				const onWa = await naze.onWhatsApp(nmrnya)
				if (!onWa.length > 0) return m.reply(global.mess.onWa)
				if (botNumber === nmrnya) return m.reply('Nomer Bot Tidak Boleh dihapus dari owner!')
				let list = set.owner
				const index = list.findIndex(o => o === nmrnya.split('@')[0]);
				if (index === -1) return m.reply('Owner tidak ditemukan di daftar!')
				list.splice(index, 1)
				await updateSettings({
					filePath: settingsPath,
					owner: set.owner
				});
				m.reply(global.mess.done)
			}
			break
			case 'adduang': case 'addmoney': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (!args[0] || !args[1] || isNaN(args[1])) return m.reply(`Kirim/tag Nomernya!\nExample:\n${prefix + command} 62xxx 1000`)
				if (args[1].length > 15) return m.reply('Jumlah Money Maksimal 15 digit angka!')
				const findJid = naze.findJidByLid(args[0].replace(/[^0-9]/g, '') + '@lid', store);
				const klss = args[0].replace(/[^0-9]/g, '') + (findJid ? '@lid' :  '@s.whatsapp.net')
				const nmrnya = naze.findJidByLid(klss, store, true)
				const onWa = await naze.onWhatsApp(nmrnya)
				if (!onWa.length > 0) return m.reply(global.mess.onWa)
				if (db.users[nmrnya] && db.users[nmrnya].money >= 0) {
					addMoney(args[1], nmrnya, db)
					m.reply(global.mess.done)
				} else m.reply('User tidak terdaftar di database!')
			}
			break
			case 'addlimit': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (!args[0] || !args[1] || isNaN(args[1])) return m.reply(`Kirim/tag Nomernya!\nExample:\n${prefix + command} 62xxx 10`)
				if (args[1].length > 10) return m.reply('Jumlah Limit Maksimal 10 digit angka!')
				const findJid = naze.findJidByLid(args[0].replace(/[^0-9]/g, '') + '@lid', store);
				const klss = args[0].replace(/[^0-9]/g, '') + (findJid ? '@lid' :  '@s.whatsapp.net')
				const nmrnya = naze.findJidByLid(klss, store, true)
				const onWa = await naze.onWhatsApp(nmrnya)
				if (!onWa.length > 0) return m.reply(global.mess.onWa)
				if (db.users[nmrnya] && db.users[nmrnya].limit >= 0) {
					addLimit(args[1], nmrnya, db)
					m.reply(global.mess.done)
				} else m.reply('User tidak terdaftar di database!')
			}
			break
			case 'listpc': {
				if (!isCreator) return m.reply(global.mess.owner)
				let anu = Object.keys(store.messages).filter(a => a.endsWith('.net') || a.endsWith('lid'));
				let teks = `● *LIST PERSONAL CHAT*\n\nTotal Chat : ${anu.length} Chat\n\n`
				if (anu.length === 0) return m.reply(teks)
				for (let i of anu) {
					if (store.messages?.[i]?.array?.length) {
						let nama = await naze.getName(i);
						teks += `${setv} *Nama :* ${nama}\n${setv} *User :* @${i.split('@')[0]}\n${setv} *Chat :* https://wa.me/${i.split('@')[0]}\n\n=====================\n\n`
					}
				}
				await m.reply(teks)
			}
			break
			case 'listgc': {
				if (!isCreator) return m.reply(global.mess.owner)
				let anu = Object.keys(store.messages).filter(a => a.endsWith('@g.us'));
				let teks = `● *LIST GROUP CHAT*\n\nTotal Group : ${anu.length} Group\n\n`
				if (anu.length === 0) return m.reply(teks)
				for (let i of anu) {
					let metadata;
					try {
						metadata = store.groupMetadata[i]
					} catch (e) {
						metadata = (store.groupMetadata[i] = await naze.groupMetadata(i).catch(e => ({})))
					}
					teks += metadata?.subject ? `${setv} *Nama :* ${metadata.subject}\n${setv} *Admin :* ${metadata.ownerPn ? `@${metadata.ownerPn.split('@')[0]}` : '-' }\n${setv} *ID :* ${metadata.id}\n${setv} *Dibuat :* ${moment(metadata.creation * 1000).tz(global.timezone).format('DD/MM/YYYY HH:mm:ss')}\n${setv} *Member :* ${metadata.participants.length}\n\n=====================\n\n` : ''
				}
				await m.reply(teks)
			}
			break
			case 'creategc': case 'buatgc': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (!text) return m.reply(`Example:\n${prefix + command} *Nama Gc*`)
				let group = await naze.groupCreate(q, [m.sender])
				let res = await naze.groupInviteCode(group.id)
				await m.reply(`*Link Group :* *https://chat.whatsapp.com/${res}*\n\n*Nama Group :* *${group.subject}*\nSegera Masuk dalam 30 detik\nAgar menjadi Admin`, { detectLink: true })
				await sleep(30000)
				await naze.groupParticipantsUpdate(group.id, [m.sender], 'promote').catch(e => {});
				await naze.sendMessage(group.id, { text: global.mess.done })
			}
			break
			case 'addsewa': case 'sewa': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (!text) return m.reply(`Example:\n${prefix + command} https://chat.whatsapp.com/xxx | waktu\n${prefix + command} https://chat.whatsapp.com/xxx | 30 hari`)
				let [teks1, teks2] = text.split('|')?.map(x => x.trim()) || [];
				if (!isUrl(teks1) && !teks1.includes('chat.whatsapp.com/')) return m.reply('Link Invalid!')
				const urlny = teks1.match(/chat\.whatsapp\.com\/([0-9A-Za-z]+)/)
				if (!urlny) return m.reply('Link Invalid❗')
				try {
					await naze.groupAcceptInvite(urlny[1])
				} catch (e) {
					if (e.data == 400) return m.reply('Grup Tidak Di Temukan❗');
					if (e.data == 401) return m.reply('Bot Di Kick Dari Grup Tersebut❗');
					if (e.data == 410) return m.reply('Url Grup Telah Di Setel Ulang❗');
					if (e.data == 500) return m.reply('Grup Penuh❗');
				}
				await naze.groupGetInviteInfo(urlny[1]).then(a => {
					addExpired({ url: urlny[1], expired: (teks2?.replace(/[^0-9]/g, '') || 30) + 'd', id: a.id }, sewa)
					m.reply('Sukses Menambahkan Sewa Selama ' + (teks2?.replace(/[^0-9]/g, '') || 30) + ' hari\nOtomatis Keluar Saat Waktu Habis!')
				}).catch(e => m.reply('Gagal Menambahkan Sewa!'))
			}
			break
			case 'delsewa': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (!text) return m.reply(`Example:\n${prefix + command} https://chat.whatsapp.com/xxxx\n Or \n${prefix + command} id_group@g.us`)
				let urlny;
				if (text.includes('chat.whatsapp.com/')) {
					urlny = text.match(/chat\.whatsapp\.com\/([0-9A-Za-z]+)/)[1]
				} else if (/@g\.us$/.test(text)) {
					urlny = text.trim()
				} else {
					return m.reply('Format tidak valid❗')
				}
				if (checkStatus(urlny, sewa)) {
					await m.reply(global.mess.done)
					await naze.groupLeave(getStatus(urlny, sewa).id).catch(e => {});
					sewa.splice(getPosition(urlny, sewa), 1);
				} else m.reply(`${text} Tidak Terdaftar Di Database\nExample:\n${prefix + command} https://chat.whatsapp.com/xxxx\n Or \n${prefix + command} id_group@g.us`)
			}
			break
			case 'listsewa': {
				if (!isCreator) return m.reply(global.mess.owner)
				let txt = `*------「 LIST SEWA 」------*\n\n`
				for (let s of sewa) {
					txt += `➸ *ID*: ${s.id}\n➸ *Url*: https://chat.whatsapp.com/${s.url}\n➸ *Expired*: ${formatDate(s.expired)}\n\n`
				}
				m.reply(txt)
			}
			break
			case 'addpr': case 'addprem': case 'addpremium': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (!text) return m.reply(`Example:\n${prefix + command} @tag|waktu\n${prefix + command} @${m.sender.split('@')[0]}|30 hari`)
				let [teks1, teks2] = text.split('|').map(x => x.trim());
				const findJid = naze.findJidByLid(teks1.replace(/[^0-9]/g, '') + '@lid', store);
				const klss = teks1.replace(/[^0-9]/g, '') + (findJid ? '@lid' :  '@s.whatsapp.net')
				const nmrnya = naze.findJidByLid(klss, store, true)
				const onWa = await naze.onWhatsApp(nmrnya)
				if (!onWa.length > 0) return m.reply(global.mess.onWa)
				if (teks2) {
					if (db.users[nmrnya] && db.users[nmrnya].limit >= 0) {
						addExpired({ id: nmrnya, expired: teks2.replace(/[^0-9]/g, '') + 'd' }, premium);
						m.reply(`Sukses ${command} @${nmrnya.split('@')[0]} Selama ${teks2}`)
						db.users[nmrnya].limit += db.users[nmrnya].vip ? global.limit.vip : global.limit.premium
						db.users[nmrnya].money += db.users[nmrnya].vip ? global.money.vip : global.money.premium
					} else m.reply('Nomer tidak terdaftar di BOT !\nPastikan Nomer Pernah Menggunakan BOT!')
				} else m.reply(`Masukkan waktunya!\Example:\n${prefix + command} @tag|waktu\n${prefix + command} @${m.sender.split('@')[0]}|30d\n_d = day_`)
			}
			break
			case 'delpr': case 'delprem': case 'delpremium': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (!text) return m.reply(`Example:\n${prefix + command} @tag`)
				const findJid = naze.findJidByLid(text.replace(/[^0-9]/g, '') + '@lid', store);
				const klss = text.replace(/[^0-9]/g, '') + (findJid ? '@lid' :  '@s.whatsapp.net')
				const nmrnya = naze.findJidByLid(klss, store, true)
				if (db.users[nmrnya] && db.users[nmrnya].limit >= 0) {
					if (checkStatus(nmrnya, premium)) {
						premium.splice(getPosition(nmrnya, premium), 1);
						m.reply(`Sukses ${command} @${nmrnya.split('@')[0]}`)
						db.users[nmrnya].limit += db.users[nmrnya].vip ? global.limit.vip : global.limit.free
						db.users[nmrnya].money += db.users[nmrnya].vip ? global.money.vip : global.money.free
					} else m.reply(`User @${nmrnya.split('@')[0]} Bukan Premium❗`)
				} else m.reply('Nomer tidak terdaftar di BOT !')
			}
			break
			case 'listpr': case 'listprem': case 'listpremium': {
				if (!isCreator) return m.reply(global.mess.owner)
				let txt = `*------「 LIST PREMIUM 」------*\n\n`
				for (let userprem of premium) {
					txt += `➸ *Nomer*: @${userprem.id.split('@')[0]}\n➸ *Limit*: ${db.users[userprem.id].limit}\n➸ *Money*: ${db.users[userprem.id].money.toLocaleString('id-ID')}\n➸ *Expired*: ${formatDate(userprem.expired)}\n\n`
				}
				m.reply(txt)
			}
			break
			case 'upsw': {
				if (!isCreator) return m.reply(global.mess.owner)
				const statusJidList = Object.keys(db.users)
				const backgroundColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
				try {
					if (quoted.isMedia) {
						let media = await naze.downloadAndSaveMediaMessage(qmsg);
						try {
							if (/image|video/.test(quoted.mime)) {
								await naze.sendMessage('status@broadcast', {
									[`${quoted.mime.split('/')[0]}`]: { url: media },
									caption: text || m.quoted?.body || ''
								}, { statusJidList, broadcast: true })
								m.react('✅')
							} else if (/audio/.test(quoted.mime)) {
								await naze.sendMessage('status@broadcast', {
									audio: { url: media },
									mimetype: 'audio/mp4',
									ptt: true
								}, { backgroundColor, statusJidList, broadcast: true })
								m.react('✅')
							} else m.reply('Only Support video/audio/image/text')
						} finally {
							if (fs.existsSync(media)) fs.unlinkSync(media);
						}
					} else if (quoted.text) {
						await naze.sendMessage('status@broadcast', { text: text || m.quoted?.body || '' }, {
							textArgb: 0xffffffff,
							font: Math.floor(Math.random() * 9),
							backgroundColor, statusJidList,
							broadcast: true
						})
						m.react('✅')
					} else m.reply('Only Support video/audio/image/text')
				} catch (e) {
					m.reply(global.mess.fail)
				}
			}
			break
			case 'addcase': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (!text && !text.startsWith('case')) return m.reply('Masukkan Casenya!')
				fs.readFile(__filename, 'utf8', (err, data) => {
					if (err) {
						console.error('Terjadi kesalahan saat membaca file:', err);
						return;
					}
					const posisi = data.indexOf("case '19rujxl1e':");
					if (posisi !== -1) {
						const codeBaru = data.slice(0, posisi) + '\n' + `${text}` + '\n' + data.slice(posisi);
						fs.writeFile(__filename, codeBaru, 'utf8', (err) => {
							if (err) {
								m.reply('Terjadi kesalahan saat menulis file: ', err);
							} else m.reply(global.mess.done);
						});
					} else m.reply(global.mess.fail);
				});
			}
			break
			case 'getcase': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (!text) return m.reply('Masukkan Nama Casenya!')
				try {
					const getCase = (cases) => {
						return "case"+`'${cases}'`+fs.readFileSync(__filename).toString().split('case \''+cases+'\'')[1].split("break")[0]+"break"
					}
					m.reply(`${getCase(text)}`)
				} catch (e) {
					m.reply(`case ${text} tidak ditemukan!`)
				}
			}
			break
			case 'delcase': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (!text) return m.reply('Masukkan Nama Casenya!')
				fs.readFile(__filename, 'utf8', (err, data) => {
					if (err) {
						console.error('Terjadi kesalahan saat membaca file:', err);
						return;
					}
					const regex = new RegExp(`case\\s+'${text.toLowerCase()}':[\\s\\S]*?break`, 'g');
					const modifiedData = data.replace(regex, '');
					fs.writeFile(__filename, modifiedData, 'utf8', (err) => {
						if (err) {
							console.log(err);
							m.reply(global.mess.fail);
						} else m.reply(global.mess.done);
					});
				});
			}
			break
			case 'backup': {
				if (!isCreator) return m.reply(global.mess.owner)
				switch (args[0]) {
					case 'all':
					let bekup = './database/backup_all.tar.gz';
					tarBackup('./', bekup).then(() => {
						return m.reply({
							document: fs.readFileSync(bekup),
							mimetype: 'application/gzip',
							fileName: 'backup_all.tar.gz'
						})
					}).catch(e => m.reply('Gagal backup: ', + e))
					break
					case 'auto':
					if (set.autobackup) return m.reply('Sudah Aktif Sebelumnya!')
					set.autobackup = true
					m.reply('Sukses Mengaktifkan Auto Backup')
					break
					case 'session':
					await m.reply({
						document: fs.readFileSync('./nazedev/creds.json'),
						mimetype: 'application/json',
						fileName: 'creds.json'
					});
					break
					case 'database':
					let tglnya = new Date().toISOString().replace(/[:.]/g, '-');
					let datanya = './database/' + global.tempatDB;
					if (global.tempatDB.startsWith('mongodb')) {
						datanya = './database/backup_database.json';
						fs.writeFileSync(datanya, JSON.stringify(global.db, null, 2), 'utf-8');
					}
					await m.reply({
						document: fs.readFileSync(datanya),
						mimetype: 'application/json',
						fileName: tglnya + '_database.json'
					})
					break
					default:
					m.reply('Gunakan perintah:\n- backup all\n- backup auto\n- backup session\n- backup database');
				}
			}
			break
			case 'getsession': {
				if (!isCreator) return m.reply(global.mess.owner)
				await m.reply({
					document: fs.readFileSync('./nazedev/creds.json'),
					mimetype: 'application/json',
					fileName: 'creds.json'
				});
			}
			break
			case 'deletesession': case 'delsession': {
				if (!isCreator) return m.reply(global.mess.owner)
				fs.readdir('./nazedev', async function (err, files) {
					if (err) {
						console.error('Unable to scan directory: ' + err);
						return m.reply('Unable to scan directory: ' + err);
					}
					let filteredArray = await files.filter(item => ['session-', 'pre-key', 'sender-key', 'app-state'].some(ext => item.startsWith(ext)));					
					let teks = `Terdeteksi ${filteredArray.length} Session file\n\n`
					if(filteredArray.length == 0) return m.reply(teks);
					filteredArray.map(function(e, i) {
						teks += (i+1)+`. ${e}\n`
					})
					if (text && text == 'true') {
						let { key } = await m.reply('Menghapus Session File..')
						await filteredArray.forEach(function (file) {
							fs.unlinkSync('./nazedev/' + file)
						});
						sleep(2000)
						m.reply('Berhasil Menghapus Semua Sampah Session', { edit: key })
					} else m.reply(teks + `\nKetik _${prefix + command} true_\nUntuk Menghapus`)
				});
			}
			break
			case 'deletesampah': case 'delsampah': case 'deletetemp': case 'deltemp': {
				if (!isCreator) return m.reply(global.mess.owner)
				fs.readdir('./database/temp', async function (err, files) {
					if (err) {
						console.error('Unable to scan directory: ' + err);
						return m.reply('Unable to scan directory: ' + err);
					}
					let filteredArray = await files.filter(item => ['gif', 'png', 'bin','mp3', 'mp4', 'jpg', 'webp', 'webm', 'opus', 'jpeg'].some(ext => item.endsWith(ext)));
					let teks = `Terdeteksi ${filteredArray.length} Sampah file\n\n`
					if(filteredArray.length == 0) return m.reply(teks);
					filteredArray.map(function(e, i) {
						teks += (i+1)+`. ${e}\n`
					})
					if (text && text == 'true') {
						let { key } = await m.reply('Menghapus Sampah File..')
						await filteredArray.forEach(function (file) {
							fs.unlinkSync('./database/temp/' + file)
						});
						sleep(2000)
						m.reply('Berhasil Menghapus Semua Sampah', { edit: key })
					} else m.reply(teks + `\nKetik _${prefix + command} true_\nUntuk Menghapus`)
				});
			}
			break
			case 'setmessbot': case 'setbotmessages': {
				if (!isCreator) return m.reply(global.mess.owner)
				const res = await fetchJson('https://raw.githubusercontent.com/nazedev/database/refs/heads/master/bot/lang.json');
				if (res.some(a => a.lang === text)) {
					const selectedLang = res.find(a => a.lang === text);
					await updateSettings({
						filePath: settingsPath,
						newMess: selectedLang.messages
					});
					m.reply(global.mess.done)
				} else m.reply(`Example: ${prefix + command} en\n*List Lang :*\n${res.map(a => '- ' + a.lang).join('\n')}`)
			}
			break
			case 'setlimitbot': case 'setbotlimit': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (['free','premium','vip'].includes(args[0]) && !isNaN(args[1])) {
					await updateSettings({
						filePath: settingsPath,
						setLimitRole: { role: args[0], value: Number(args[1]) }
					});
					m.reply(global.mess.done)
				} else m.reply(`Example: ${prefix + command} premium 10000\n*List Membership :*\n- free ${global.limit.free}\n- premium ${global.limit.premium}\n- vip ${global.limit.vip}`)
			}
			break
			case 'setmoneybot': case 'setbotmoney': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (['free','premium','vip'].includes(args[0]) && !isNaN(args[1])) {
					await updateSettings({
						filePath: settingsPath,
						setMoneyRole: { role: args[0], value: Number(args[1]) }
					});
					m.reply(global.mess.done)
				} else m.reply(`Example: ${prefix + command} premium 10000\n*List Membership :*\n- free ${global.money.free}\n- premium ${global.money.premium}\n- vip ${global.money.vip}`)
			}
			break
			case 'setnamebot': case 'setbotname': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (text || m.quoted) {
					const teksnya = text ? text : m.quoted.text
					await updateSettings({
						filePath: settingsPath,
						botname: teksnya.trim()
					});
					m.reply(global.mess.done)
				} else m.reply(`Example: ${prefix + command} Hitori bot`)
			}
			break
			case 'setpacknamebot': case 'setbotpackname': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (text || m.quoted) {
					const teksnya = text ? text : m.quoted.text
					await updateSettings({
						filePath: settingsPath,
						packname: teksnya.trim()
					});
					m.reply(global.mess.done)
				} else m.reply(`Example: ${prefix + command} By Hitori bot`)
			}
			break
			case 'setauthorbot': case 'setbotauthor': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (text || m.quoted) {
					const teksnya = text ? text : m.quoted.text
					await updateSettings({
						filePath: settingsPath,
						author: teksnya.trim()
					});
					m.reply(global.mess.done)
				} else m.reply(`Example: ${prefix + command} Naze`)
			}
			break
			case 'setlocale': case 'setlocalebot': case 'setbotlocale': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (text || m.quoted) {
					const teksnya = text ? text : m.quoted.text
					if (!locales.includes(teksnya)) return m.reply('Locale List:\n' + locales.map(a => '- ' + a).join('\n'))
					await updateSettings({
						filePath: settingsPath,
						locale: teksnya.trim()
					});
					m.reply(global.mess.done)
				} else m.reply(`Example: ${prefix + command} en`)
			}
			break
			case 'settimezone': case 'settimezonebot': case 'setbottimezone': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (text || m.quoted) {
					const teksnya = text ? text : m.quoted.text
					if (!timez.includes(teksnya)) return m.reply('Timezone List:\n' + timez.map(a => '- ' + a).join('\n'))
					await updateSettings({
						filePath: settingsPath,
						timezone: teksnya.trim()
					});
					m.reply(global.mess.done)
				} else m.reply(`Example: ${prefix + command} Asia/Jakarta`)
			}
			break
			case 'setapikey': case 'setbotapikey': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (!text) return m.reply('Mana apikey nya?')
				if (args[0]?.toLowerCase() == 'neo') {
					if (!args[1]?.startsWith('nsk_')) return m.reply('Apikey Tidak Valid!\nAmbil Apikey di : https://app.neosantara.xyz/api-keys');
					let old_key = global.APIKeys[global.APIs.neosantara];
					await updateSettings({
						filePath: settingsPath,
						neosantara: args[1].trim()
					});
					m.reply(`*Apikey telah di ganti dari ${old_key} menjadi ${q}*`)
				} else {
					if (!text.startsWith('nz-')) return m.reply('Apikey Tidak Valid!\nAmbil Apikey di : https://naze.biz.id/profile');
					let old_key = global.APIKeys[global.APIs.naze];
					await updateSettings({
						filePath: settingsPath,
						apikey: text.trim()
					});
					m.reply(`*Apikey telah di ganti dari ${old_key} menjadi ${q}*`)
				}
			}
			break
			case 'addprefix': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (text || m.quoted) {
					const teksnya = text ? text : m.quoted.text
					await updateSettings({
						filePath: settingsPath,
						addPrefix: teksnya.trim()
					});
					m.reply(global.mess.done)
				} else m.reply(`Example: ${prefix + command} textnya`)
			}
			break
			case 'delprefix': case 'removeprefix': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (text || m.quoted) {
					const teksnya = text ? text : m.quoted.text
					await updateSettings({
						filePath: settingsPath,
						removePrefix: teksnya.trim()
					});
					m.reply(global.mess.done)
				} else m.reply(`Example: ${prefix + command} textnya`)
			}
			break
			case 'addtoxic': case 'addbadword': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (text || m.quoted) {
					const teksnya = text ? text : m.quoted.text
					await updateSettings({
						filePath: settingsPath,
						addBadword: teksnya.trim()
					});
					m.reply(global.mess.done)
				} else m.reply(`Example: ${prefix + command} textnya`)
			}
			break
			case 'deltoxic': case 'delbadword': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (text || m.quoted) {
					const teksnya = text ? text : m.quoted.text
					await updateSettings({
						filePath: settingsPath,
						removeBadword: teksnya.trim()
					});
					m.reply(global.mess.done)
				} else m.reply(`Example: ${prefix + command} textnya`)
			}
			break
			case 'sc': case 'script': {
				await m.reply(`https://github.com/nazedev/hitori\n⬆️ Itu Sc nya cuy`, {
					contextInfo: {
						forwardingScore: 10,
						isForwarded: true,
						forwardedNewsletterMessageInfo: {
							newsletterJid: global.my.ch,
							serverMessageId: null,
							newsletterName: 'Join For More Info'
						},
						externalAdReply: {
							title: author,
							body: 'Subscribe My YouTube',
							thumbnail: global.fake.thumbnail,
							mediaType: 2,
							mediaUrl: global.my.yt,
							sourceUrl: global.my.yt,
						}
					}
				})
			}
			break
			case 'donasi': case 'donate': {
				m.reply('Donasi Dapat Melalui Url Dibawah Ini :\nhttps://saweria.co/naze')
			}
			break
			
			// Group Menu
			case 'add': {
				if (!m.isGroup) return m.reply(global.mess.group)
				if (!m.isAdmin) return m.reply(global.mess.admin)
				if (!m.isBotAdmin) return m.reply(global.mess.botAdmin)
				if (text || m.quoted) {
					const numbersOnly = text ? text.replace(/\D/g, '') + '@s.whatsapp.net' : m.quoted?.sender
					const findJid = naze.findJidByLid(numbersOnly.replace(/[^0-9]/g, '') + '@lid', store);
					const klss = numbersOnly.replace(/[^0-9]/g, '') + (findJid ? '@lid' :  '@s.whatsapp.net')
					const nmrnya = naze.findJidByLid(klss, store, true)
					try {
						await naze.groupParticipantsUpdate(m.chat, [nmrnya], 'add').then(async (res) => {
							for (let i of res) {
								let invv = await naze.groupInviteCode(m.chat)
								const statusMessages = {
									200: `Berhasil menambahkan @${nmrnya.split('@')[0]} ke grup!`,
									401: 'Dia Memblokir Bot!',
									409: 'Dia Sudah Join!',
									500: 'Grup Penuh!'
								};
								if (statusMessages[i.status]) {
									return m.reply(statusMessages[i.status]);
								} else if (i.status == 408) {
									await m.reply(`@${nmrnya.split('@')[0]} Baru-Baru Saja Keluar Dari Grub Ini!\n\nKarena Target Private\n\nUndangan Akan Dikirimkan Ke\n-> wa.me/${nmrnya.replace(/\D/g, '')}\nMelalui Jalur Pribadi`)
									await m.reply(`${'https://chat.whatsapp.com/' + invv}\n------------------------------------------------------\n\nAdmin: @${m.sender.split('@')[0]}\nMengundang anda ke group ini\nSilahkan masuk jika berkehendak🙇`, { detectLink: true, chat: nmrnya, quoted: fkontak }).catch((err) => m.reply('Gagal Mengirim Undangan!'))
								} else if (i.status == 403) {
									let a = i.content.content[0].attrs
									await naze.sendGroupInviteV4(m.chat, nmrnya, a.code, a.expiration, m.metadata.subject, `Admin: @${m.sender.split('@')[0]}\nMengundang anda ke group ini\nSilahkan masuk jika berkehendak🙇`, null, { mentions: [m.sender] })
									await m.reply(`@${nmrnya.split('@')[0]} Tidak Dapat Ditambahkan\n\nKarena Target Private\n\nUndangan Akan Dikirimkan Ke\n-> wa.me/${nmrnya.replace(/\D/g, '')}\nMelalui Jalur Pribadi`)
								} else m.reply('Gagal Add User\nStatus : ' + i.status)
							}
						})
					} catch (e) {
						m.reply(global.mess.fail)
					}
				} else m.reply(`Example: ${prefix + command} 62xxx`)
			}
			break
			case 'kick': case 'dor': {
				if (!m.isGroup) return m.reply(global.mess.group)
				if (!m.isAdmin) return m.reply(global.mess.admin)
				if (!m.isBotAdmin) return m.reply(global.mess.botAdmin)
				if (text || m.quoted) {
					const numbersOnly = text ? text.replace(/\D/g, '') + '@s.whatsapp.net' : m.quoted?.sender
					const findJid = naze.findJidByLid(numbersOnly.replace(/[^0-9]/g, '') + '@lid', store);
					const klss = numbersOnly.replace(/[^0-9]/g, '') + (findJid ? '@lid' :  '@s.whatsapp.net')
					const nmrnya = naze.findJidByLid(klss, store, true)
					await naze.groupParticipantsUpdate(m.chat, [nmrnya], 'remove').catch((err) => m.reply(global.mess.fail))
				} else m.reply(`Example: ${prefix + command} 62xxx`)
			}
			break
			case 'promote': {
				if (!m.isGroup) return m.reply(global.mess.group)
				if (!m.isAdmin) return m.reply(global.mess.admin)
				if (!m.isBotAdmin) return m.reply(global.mess.botAdmin)
				if (text || m.quoted) {
					const numbersOnly = text ? text.replace(/\D/g, '') + '@s.whatsapp.net' : m.quoted?.sender
					const findJid = naze.findJidByLid(numbersOnly.replace(/[^0-9]/g, '') + '@lid', store);
					const klss = numbersOnly.replace(/[^0-9]/g, '') + (findJid ? '@lid' :  '@s.whatsapp.net')
					const nmrnya = naze.findJidByLid(klss, store, true)
					await naze.groupParticipantsUpdate(m.chat, [nmrnya], 'promote').catch((err) => m.reply(global.mess.fail))
				} else m.reply(`Example: ${prefix + command} 62xxx`)
			}
			break
			case 'demote': {
				if (!m.isGroup) return m.reply(global.mess.group)
				if (!m.isAdmin) return m.reply(global.mess.admin)
				if (!m.isBotAdmin) return m.reply(global.mess.botAdmin)
				if (text || m.quoted) {
					const numbersOnly = text ? text.replace(/\D/g, '') + '@s.whatsapp.net' : m.quoted?.sender
					const findJid = naze.findJidByLid(numbersOnly.replace(/[^0-9]/g, '') + '@lid', store);
					const klss = numbersOnly.replace(/[^0-9]/g, '') + (findJid ? '@lid' :  '@s.whatsapp.net')
					const nmrnya = naze.findJidByLid(klss, store, true)
					await naze.groupParticipantsUpdate(m.chat, [nmrnya], 'demote').catch((err) => m.reply(global.mess.fail))
				} else m.reply(`Example: ${prefix + command} 62xxx`)
			}
			break
			case 'warn': case 'warning': {
				if (!m.isGroup) return m.reply(global.mess.group)
				if (!m.isAdmin) return m.reply(global.mess.admin)
				if (!m.isBotAdmin) return m.reply(global.mess.botAdmin)
				if (text || m.quoted) {
					const numbersOnly = text ? text.replace(/\D/g, '') + '@s.whatsapp.net' : m.quoted?.sender
					const findJid = naze.findJidByLid(numbersOnly.replace(/[^0-9]/g, '') + '@lid', store);
					const klss = numbersOnly.replace(/[^0-9]/g, '') + (findJid ? '@lid' :  '@s.whatsapp.net')
					const nmrnya = naze.findJidByLid(klss, store, true)
					if (!db.groups[m.chat].warn[nmrnya]) {
						db.groups[m.chat].warn[nmrnya] = 1
						m.reply('Warning 1/4, akan dikick sewaktu waktu❗')
					} else if (db.groups[m.chat].warn[nmrnya] >= 3) {
						await naze.groupParticipantsUpdate(m.chat, [nmrnya], 'remove').catch((err) => m.reply(global.mess.fail))
						delete db.groups[m.chat].warn[nmrnya]
					} else {
						db.groups[m.chat].warn[nmrnya] += 1
						m.reply(`Warning ${db.groups[m.chat].warn[nmrnya]}/4, akan dikick sewaktu waktu❗`)
					}
				} else m.reply(`Example: ${prefix + command} 62xxx`)
			}
			break
			case 'unwarn': case 'delwarn': case 'unwarning': case 'delwarning': {
				if (!m.isGroup) return m.reply(global.mess.group)
				if (!m.isAdmin) return m.reply(global.mess.admin)
				if (!m.isBotAdmin) return m.reply(global.mess.botAdmin)
				if (text || m.quoted) {
					const numbersOnly = text ? text.replace(/\D/g, '') + '@s.whatsapp.net' : m.quoted?.sender
					const findJid = naze.findJidByLid(numbersOnly.replace(/[^0-9]/g, '') + '@lid', store);
					const klss = numbersOnly.replace(/[^0-9]/g, '') + (findJid ? '@lid' :  '@s.whatsapp.net')
					const nmrnya = naze.findJidByLid(klss, store, true)
					if (db.groups[m.chat]?.warn?.[nmrnya]) {
						delete db.groups[m.chat].warn[nmrnya]
						m.reply('Berhasil Menghapus Warning!')
					}
				} else m.reply(`Example: ${prefix + command} 62xxx`)
			}
			break
			case 'setname': case 'setnamegc': case 'setsubject': case 'setsubjectgc': {
				if (!m.isGroup) return m.reply(global.mess.group)
				if (!m.isAdmin) return m.reply(global.mess.admin)
				if (!m.isBotAdmin) return m.reply(global.mess.botAdmin)
				if (text || m.quoted) {
					const teksnya = text ? text : m.quoted.text
					await naze.groupUpdateSubject(m.chat, teksnya).catch((err) => m.reply(global.mess.fail))
				} else m.reply(`Example: ${prefix + command} textnya`)
			}
			break
			case 'setdesc': case 'setdescgc': case 'setdesk': case 'setdeskgc': {
				if (!m.isGroup) return m.reply(global.mess.group)
				if (!m.isAdmin) return m.reply(global.mess.admin)
				if (!m.isBotAdmin) return m.reply(global.mess.botAdmin)
				if (text || m.quoted) {
					const teksnya = text ? text : m.quoted.text
					await naze.groupUpdateDescription(m.chat, teksnya).catch((err) => m.reply(global.mess.fail))
				} else m.reply(`Example: ${prefix + command} textnya`)
			}
			break
			case 'setppgroups': case 'setppgrup': case 'setppgc': {
				if (!m.isGroup) return m.reply(global.mess.group)
				if (!m.isAdmin) return m.reply(global.mess.admin)
				if (!m.isBotAdmin) return m.reply(global.mess.botAdmin)
				if (!m.quoted) return m.reply('Reply Gambar yang mau dipasang di Profile Bot')
				if (!/image/.test(quoted.type)) return m.reply(`Reply Image Dengan Caption ${prefix + command}`)
				let media = await quoted.download();
				let { img } = await generateProfilePicture(media, text.length > 0 ? null : 512)
				await naze.query({
					tag: 'iq',
					attrs: {
						target: m.chat,
						to: '@s.whatsapp.net',
						type: 'set',
						xmlns: 'w:profile:picture'
					},
					content: [{ tag: 'picture', attrs: { type: 'image' }, content: img }]
				});
				m.reply(global.mess.done)
			}
			break
			case 'delete': case 'del': case 'd': {
				if (!m.quoted) return m.reply(global.mess.quoted)
				await naze.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: m.isBotAdmin ? false : true, id: m.quoted.id, participant: m.quoted.sender }})
			}
			break
			case 'pin': case 'unpin': {
				if (!m.isGroup) return m.reply(global.mess.group)
				if (!m.isAdmin) return m.reply(global.mess.admin)
				if (!m.isBotAdmin) return m.reply(global.mess.botAdmin)
				await naze.sendMessage(m.chat, { pin: { type: command == 'pin' ? 1 : 0, time: 2592000, key: m.quoted ? m.quoted.key : m.key }})
			}
			break
			case 'linkgroup': case 'linkgrup': case 'linkgc': case 'urlgroup': case 'urlgrup': case 'urlgc': {
				if (!m.isGroup) return m.reply(global.mess.group)
				if (!m.isAdmin) return m.reply(global.mess.admin)
				if (!m.isBotAdmin) return m.reply(global.mess.botAdmin)
				let response = await naze.groupInviteCode(m.chat)
				await m.reply(`https://chat.whatsapp.com/${response}\n\nLink Group : ${(store.groupMetadata[m.chat] ? store.groupMetadata[m.chat] : (store.groupMetadata[m.chat] = await naze.groupMetadata(m.chat))).subject}`, { detectLink: true })
			}
			break
			case 'revoke': case 'newlink': case 'newurl': {
				if (!m.isGroup) return m.reply(global.mess.group)
				if (!m.isAdmin) return m.reply(global.mess.admin)
				if (!m.isBotAdmin) return m.reply(global.mess.botAdmin)
				await naze.groupRevokeInvite(m.chat).then((a) => {
					m.reply(`Sukses Menyetel Ulang, Tautan Undangan Grup ${m.metadata.subject}`)
				}).catch((err) => m.reply(global.mess.fail))
			}
			break
			case 'group': case 'grup': case 'gc': {
				if (!m.isGroup) return m.reply(global.mess.group)
				if (!m.isAdmin) return m.reply(global.mess.admin)
				if (!m.isBotAdmin) return m.reply(global.mess.botAdmin)
				let set = db.groups[m.chat]
				switch (args[0]?.toLowerCase()) {
					case 'close': case 'open':
					await naze.groupSettingUpdate(m.chat, args[0] == 'close' ? 'announcement' : 'not_announcement').then(a => m.reply(`*Sukses ${args[0] == 'open' ? 'Membuka' : 'Menutup'} Group*`))
					break
					case 'join':
					const _list = await naze.groupRequestParticipantsList(m.chat).then(a => a.map(b => b.jid))
					if (/(a(p|pp|cc)|(ept|rove))|true|ok/i.test(args[1]) && _list.length > 0) {
						await naze.groupRequestParticipantsUpdate(m.chat, _list, 'approve').catch(e => m.react('❌'))
					} else if (/reject|false|no/i.test(args[1]) && _list.length > 0) {
						await naze.groupRequestParticipantsUpdate(m.chat, _list, 'reject').catch(e => m.react('❌'))
					} else m.reply(`List Request Join :\n${_list.length > 0 ? '- @' + _list.join('\n- @').split('@')[0] : '*Nothing*'}\nExample : ${prefix + command} join acc/reject`)
					break
					case 'pesansementara': case 'disappearing':
					if (/90|7|1|24|on/i.test(args[1])) {
						naze.sendMessage(m.chat, { disappearingMessagesInChat: /90/i.test(args[1]) ? 7776000 : /7/i.test(args[1]) ? 604800 : 86400 })
					} else if (/0|off|false/i.test(args[1])) {
						naze.sendMessage(m.chat, { disappearingMessagesInChat: 0 })
					} else m.reply('Silahkan Pilih :\n90 hari, 7 hari, 1 hari, off')
					break
					case 'antilink': case 'antivirtex': case 'antidelete': case 'welcome': case 'antitoxic': case 'waktusholat': case 'nsfw': case 'antihidetag': case 'setinfo': case 'antitagsw': case 'leave': case 'promote': case 'demote':
					if (/on|true/i.test(args[1])) {
						if (set[args[0]]) return m.reply('*Sudah Aktif Sebelumnya*')
						set[args[0]] = true
						m.reply('*Sukses Change To On*')
					} else if (/off|false/i.test(args[1])) {
						set[args[0]] = false
						m.reply('*Sukses Change To Off*')
					} else m.reply(`❗${args[0].charAt(0).toUpperCase() + args[0].slice(1)} on/off`)
					break
					case 'setwelcome': case 'setleave': case 'setpromote': case 'setdemote':
					if (args[1]) {
						set.text[args[0]] = args.slice(1).join(' ');
						m.reply(`Sukses Mengubah ${args[0].split('set')[1]} Menjadi:\n${set.text[args[0]]}`)
					} else m.reply(`Example:\n${prefix + command} ${args[0]} Isi Pesannya\n\nMisal Dengan tag:\n${prefix + command} ${args[0]} Kepada @\nMaka akan Menjadi:\nKepada @0\n\nMisal dengan Tag admin:\n${prefix + command} ${args[0]} Dari @admin untuk @\nMaka akan Menjadi:\nDari @${m.sender.split('@')[0]} untuk @0\n\nMisal dengan Nama grup:\n${prefix + command} ${args[0]} Dari @admin untuk @ di @subject\nMaka akan Menjadi:\nDari @${m.sender.split('@')[0]} untuk @0 di ${m.metadata.subject}`, { mentions: ['0@s.whatsapp.net'] })
					break
					default:
					m.reply(`Settings Group ${m.metadata.subject}\n- open\n- close\n- join acc/reject\n- disappearing 90/7/1/off\n- antilink on/off ${set.antilink ? '🟢' : '🔴'}\n- antivirtex on/off ${set.antivirtex ? '🟢' : '🔴'}\n- antidelete on/off ${set.antidelete ? '🟢' : '🔴'}\n- welcome on/off ${set.welcome ? '🟢' : '🔴'}\n- leave on/off ${set.leave ? '🟢' : '🔴'}\n- promote on/off ${set.promote ? '🟢' : '🔴'}\n- demote on/off ${set.demote ? '🟢' : '🔴'}\n- setinfo on/off ${set.setinfo ? '🟢' : '🔴'}\n- nsfw on/off ${set.nsfw ? '🟢' : '🔴'}\n- waktusholat on/off ${set.waktusholat ? '🟢' : '🔴'}\n- antihidetag on/off ${set.antihidetag ? '🟢' : '🔴'}\n- antitoxic on/off ${set.antitoxic ? '🟢' : '🔴'}\n- antitagsw on/off ${set.antitagsw ? '🟢' : '🔴'}\n\n- setwelcome _textnya_\n- setleave _textnya_\n- setpromote _textnya_\n- setdemote _textnya_\n\nExample:\n${prefix + command} antilink off`)
				}
			}
			break
			case 'tagall': {
				if (!m.isGroup) return m.reply(global.mess.group)
				if (!m.isAdmin) return m.reply(global.mess.admin)
				if (!m.isBotAdmin) return m.reply(global.mess.botAdmin)
				let setv = pickRandom(global.listv)
				let teks = `*Tag All*\n\n*Pesan :* ${q ? q : ''}\n\n`
				for (let mem of m.metadata.participants) {
					teks += `${setv} @${mem.phoneNumber.split('@')[0]}\n`
				}
				await m.reply(teks, { mentions: m.metadata.participants.map(a => a.phoneNumber) })
			}
			break
			case 'hidetag': case 'h': {
				if (!m.isGroup) return m.reply(global.mess.group)
				if (!m.isAdmin) return m.reply(global.mess.admin)
				if (!m.isBotAdmin) return m.reply(global.mess.botAdmin)
				await m.reply(q ? q : '', { mentions: m.metadata.participants.map(a => a.phoneNumber) })
			}
			break
			case 'totag': {
				if (!m.isGroup) return m.reply(global.mess.group)
				if (!m.isAdmin) return m.reply(global.mess.admin)
				if (!m.isBotAdmin) return m.reply(global.mess.botAdmin)
				if (!m.quoted) return m.reply(global.mess.quoted)
				delete m.quoted.chat
				await naze.sendMessage(m.chat, { forward: m.quoted.fakeObj(), mentions: m.metadata.participants.map(a => a.phoneNumber) })
			}
			break
			case 'listonline': case 'liston': {
				if (!m.isGroup) return m.reply(global.mess.group)
				if (!m.isBotAdmin) return m.reply(global.mess.botAdmin)
				let id = args && /\d+\-\d+@g.us/.test(args[0]) ? args[0] : m.chat
				if (!store.presences || !store.presences[id]) return m.reply('Sedang Tidak ada yang online!')
				const groupPresences = store.presences[id];
				const metadata = store.groupMetadata[id];
				let list_online = [];
				if (metadata && metadata.participants) {
					for (const p of metadata.participants) {
						if (groupPresences[p.id]) {
							list_online.push(p.phoneNumber);
						}
					}
				}
				if (!list_online.includes(botNumber)) {
					list_online.push(botNumber);
				}
				if (list_online.length === 0) return m.reply('Sedang tidak ada yang online!'); 
				let textReply = '*List Online:*\n\n' + list_online.map(v => setv + ' @' + v.split('@')[0]).join('\n');
				await m.reply(textReply, { mentions: list_online }).catch(() => m.reply('Gagal menampilkan list online..'));
			}
			break
			case 'totalpesan': case 'totalchat': {
				if (!m.isGroup) return m.reply(global.mess.group)
				if (!m.isAdmin) return m.reply(global.mess.admin)
				if (!m.isBotAdmin) return m.reply(global.mess.botAdmin)
				let messageCount = {};
				let messages = store?.messages[m.chat]?.array || [];
				let participants = (m?.metadata?.participants?.map(p => p.phoneNumber) || store?.messages[m.chat]?.array?.map(p => p.key.participantAlt) || []).filter(p => p);
				messages.forEach(mes => {
					if (mes.key?.participantAlt && mes.message) {
						messageCount[mes.key.participantAlt] = (messageCount[mes.key.participantAlt] || 0) + 1;
					}
				});
				let totalMessages = Object.values(messageCount).reduce((a, b) => a + b, 0);
				let date = new Date().toLocaleDateString('id-ID');
				let zeroMessageUsers = participants.filter(user => !messageCount[user]).map(user => `- @${user.replace(/[^0-9]/g, '')}`);
				let messageList = Object.entries(messageCount).map(([sender, count], index) => `${index + 1}. @${sender.replace(/[^0-9]/g, '')}: ${count} Pesan`);
				let result = `Total Pesan ${totalMessages} dari ${participants.length} anggota\nPada tanggal ${date}:\n${messageList.join('\n')}\n\nNote: ${text.length > 0 ? `\n${zeroMessageUsers.length > 0 ? `Sisa Anggota yang tidak mengirim pesan (Sider):\n${zeroMessageUsers.join('\n')}` : 'Semua anggota sudah mengirim pesan!'}` : `\nCek Sider? ${prefix + command} --sider`}`;
				m.reply(result)
			}
			break
			
			// Bot Menu
			case 'owner': case 'listowner': {
				await naze.sendContact(m.chat, ownerNumber, m);
			}
			break
			case 'profile': case 'cek': {
				const user = Object.keys(db.users)
				const infoUser = db.users[m.sender]
				await m.reply(`*👤Profile @${m.sender.split('@')[0]}* :\n🐋User Bot : ${user.includes(m.sender) ? 'True' : 'False'}\n🔥User : ${isVip ? 'VIP' : isPremium ? 'PREMIUM' : 'FREE'}${isPremium ? `\n⏳Expired : ${checkStatus(m.sender, premium) ? formatDate(getExpired(m.sender, db.premium)) : '-'}` : ''}\n🎫Limit : ${infoUser.limit}\n💰Uang : ${infoUser ? infoUser.money.toLocaleString('id-ID') : '0'}`)
			}
			break
			case 'leaderboard': {
				const entries = Object.entries(db.users).sort((a, b) => b[1].money - a[1].money).slice(0, 10).map(entry => entry[0]);
				let teksnya = '╭──❍「 *LEADERBOARD* 」❍\n'
				for (let i = 0; i < entries.length; i++) {
					teksnya += `│• ${i + 1}. @${entries[i].split('@')[0]}\n│• Balance : ${db.users[entries[i]].money.toLocaleString('id-ID')}\n│\n`
				}
				m.reply(teksnya + '╰──────❍');
			}
			break
			case 'req': case 'request': {
				if (!text) return m.reply('Mau Request apa ke Owner?')
				await m.reply(`*Request Telah Terkirim Ke Owner*\n_Terima Kasih🙏_`)
				await naze.sendFromOwner(ownerNumber, `Pesan Dari : @${m.sender.split('@')[0]}\nUntuk Owner\n\nRequest ${text}`, m, { contextInfo: { mentionedJid: [m.sender], isForwarded: true }})
			}
			break
			case 'totalfitur': {
				const total = ((fs.readFileSync(__filename).toString()).match(/case '/g) || []).length
				m.reply(`Total Fitur : ${total}`);
			}
			break
			case 'daily': case 'claim': {
				daily(m, db)
			}
			break
			case 'transfer': case 'tf': {
				transfer(m, args, db)
			}
			break
			case 'buy': {
				buy(m, args, db)
			}
			break
			case 'react': {
				naze.sendMessage(m.chat, { react: { text: args[0], key: m.quoted ? m.quoted.key : m.key }})
			}
			break
			case 'tagme': {
				m.reply(`@${m.sender.split('@')[0]}`, { mentions: [m.sender] })
			}
			break
			case 'runtime': case 'tes': case 'bot': {
				if (!args[0] && !args[1]) return m.reply(`*Bot Telah Online Selama*\n*${runtime(process.uptime())}*`);
				switch(args[0]) {
					case 'mode': case 'public': case 'self':
					if (!isCreator) return m.reply(global.mess.owner)
					if (args[1] == 'public' || args[1] == 'all') {
						if (naze.public && set.grouponly && set.privateonly) return m.reply('*Sudah Aktif Sebelumnya*')
						naze.public = set.public = true
						set.grouponly = true
						set.privateonly = true
						m.reply('*Sukses Change To Public Usage*')
					} else if (args[1] == 'self') {
						set.grouponly = false
						set.privateonly = false
						naze.public = set.public = false
						m.reply('*Sukses Change To Self Usage*')
					} else if (args[1] == 'group') {
						set.grouponly = true
						set.privateonly = false
						m.reply('*Sukses Change To Group Only*')
					} else if (args[1] == 'private') {
						set.grouponly = false
						set.privateonly = true
						m.reply('*Sukses Change To Private Only*')
					} else m.reply('Mode self/public/group/private/all')
					break
					case 'log': case 'anticall': case 'autobio': case 'autoread': case 'autotyping': case 'readsw': case 'multiprefix': case 'antispam': case 'didyoumean':
					if (!isCreator) return m.reply(global.mess.owner)
					if (args[1] == 'on') {
						if (set[args[0]]) return m.reply('*Sudah Aktif Sebelumnya*')
						set[args[0]] = true
						m.reply('*Sukses Change To On*')
					} else if (args[1] == 'off') {
						set[args[0]] = false
						m.reply('*Sukses Change To Off*')
					} else m.reply(`${args[0].charAt(0).toUpperCase() + args[0].slice(1)} on/off`)
					break
					case 'set': case 'settings':
					let settingsBot = Object.entries(set).map(([key, value]) => {
						let list = key == 'status' ? new Date(value).toLocaleString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : (typeof value === 'boolean') ? (value ? 'on🟢' : 'off🔴') : (typeof value === 'object') ? `\n${value.map(a => '- ' + a).join('\n')}` : value;
						return `- ${key.charAt(0).toUpperCase() + key.slice(1)} : ${list}`;
					}).join('\n');
					m.reply(`Settings Bot @${botNumber.split('@')[0]}\n${settingsBot}\n\nExample: ${prefix + command} mode`);
					break
					case 'author': case 'authorprefix':
					if (!isCreator) return m.reply(global.mess.owner)
					if (args[1] == 'on') {
						set.authorPrefix = '.';
						m.reply(global.mess.done)
					} else if (args[1] == 'off') {
						set.authorPrefix = '';
						m.reply(global.mess.done)
					} else m.reply(`${args[0].charAt(0).toUpperCase() + args[0].slice(1)} on/off`)
					break
					default: {
						let menuList = `*⚙️ SETTINGS BOT ⚙️*
					
Select Bot Settings:

*👥 Mode Penggunaan:*
- Mode Bot : *${prefix + command} mode [public/self/group/private]*

*🎛️ Fitur Otomatis (on/off):*
- Anti Call : *${prefix + command} anticall [on/off]*
- Anti Spam : *${prefix + command} antispam [on/off]*
- Auto Bio : *${prefix + command} autobio [on/off]*
- Auto Read : *${prefix + command} autoread [on/off]*
- Auto Typing : *${prefix + command} autotyping [on/off]*
- Read Status/SW : *${prefix + command} readsw [on/off]*

*🛠️ System Settings:*
- Multi Prefix : *${prefix + command} multiprefix [on/off]*
- Did You Mean : *${prefix + command} didyoumean [on/off]*
- Log Console : *${prefix + command} log [on/off]*
- Author Prefix : *${prefix + command} author [on/off]*

*📊 Info & Status:*
- Cek Semua Setting : *${prefix + command} set*
- Cek Runtime Bot : *${prefix + command}*`;
						if (args[0] || args[1]) m.reply(menuList);
					}
				}
			}
			break
			case 'ping': case 'botstatus': case 'statusbot': {
				const used = process.memoryUsage()
				const cpus = os.cpus().map(cpu => {
					cpu.total = Object.keys(cpu.times).reduce((last, type) => last + cpu.times[type], 0)
					return cpu
				})
				const cpu = cpus.reduce((last, cpu, _, { length }) => {
					last.total += cpu.total
					last.speed += cpu.speed / length
					last.times.user += cpu.times.user
					last.times.nice += cpu.times.nice
					last.times.sys += cpu.times.sys
					last.times.idle += cpu.times.idle
					last.times.irq += cpu.times.irq
					return last
				}, {
					speed: 0,
					total: 0,
					times: {
						user: 0,
						nice: 0,
						sys: 0,
						idle: 0,
						irq: 0
					}
				})
				let timestamp = speed()
				let latensi = speed() - timestamp
				let neww = performance.now()
				let oldd = performance.now()
				let respon = `Kecepatan Respon ${latensi.toFixed(4)} _Second_ \n ${oldd - neww} _miliseconds_\n\nRuntime : ${runtime(process.uptime())}\n\n💻 Info Server\nRAM: ${formatp(os.totalmem() - os.freemem())} / ${formatp(os.totalmem())}\n\n_NodeJS Memory Usaage_\n${Object.keys(used).map((key, _, arr) => `${key.padEnd(Math.max(...arr.map(v=>v.length)),' ')}: ${formatp(used[key])}`).join('\n')}\n\n${cpus[0] ? `_Total CPU Usage_\n${cpus[0].model.trim()} (${cpu.speed} MHZ)\n${Object.keys(cpu.times).map(type => `- *${(type + '*').padEnd(6)}: ${(100 * cpu.times[type] / cpu.total).toFixed(2)}%`).join('\n')}\n_CPU Core(s) Usage (${cpus.length} Core CPU)_\n${cpus.map((cpu, i) => `${i + 1}. ${cpu.model.trim()} (${cpu.speed} MHZ)\n${Object.keys(cpu.times).map(type => `- *${(type + '*').padEnd(6)}: ${(100 * cpu.times[type] / cpu.total).toFixed(2)}%`).join('\n')}`).join('\n\n')}` : ''}`.trim()
				m.reply(respon)
			}
			break
			case 'speedtest': case 'speed': {
				m.reply('Testing Speed...')
				let cp = require('child_process')
				let { promisify } = require('util')
				let exec = promisify(cp.exec).bind(cp)
				let o
				try {
					o = await exec('python3 speed.py --share')
				} catch (e) {
					o = e
				} finally {
					let { stdout, stderr } = o
					if (stdout.trim()) m.reply(stdout)
					if (stderr.trim()) m.reply(stderr)
				}
			}
			break
			case 'afk': {
				let user = db.users[m.sender]
				user.afkTime = + new Date
				user.afkReason = text
				m.reply(`@${m.sender.split('@')[0]} Telah Afk${text ? ': ' + text : ''}`)
			}
			break
			case 'readviewonce': case 'readviewone': case 'rvo': {
				if (!m.quoted) return m.reply(global.mess.quoted)
				try {
					if (m.quoted.msg.viewOnce) {
						delete m.quoted.chat
						m.quoted.msg.viewOnce = false
						await m.reply({ forward: m.quoted })
					} else m.reply(`Reply view once message\nExample: ${prefix + command}`)
				} catch (e) {
					m.reply('Media Tidak Valid!')
				}
			}
			break
			case 'inspect': {
				if (!text) return m.reply('Masukkan Link Grup atau Saluran!')
				let _grup = /chat.whatsapp.com\/([\w\d]*)/;
				let _saluran = /whatsapp\.com\/channel\/([\w\d]*)/;
				if (_grup.test(text)) {
					await naze.groupGetInviteInfo(text.match(_grup)[1]).then((_g) => {
						let teks = `*[ INFORMATION GROUP ]*\n\nName Group: ${_g.subject}\nGroup ID: ${_g.id}\nCreate At: ${new Date(_g.creation * 1000).toLocaleString()}${_g.owner ? ('\nCreate By: ' + _g.owner) : '' }\nLinked Parent: ${_g.linkedParent}\nRestrict: ${_g.restrict}\nAnnounce: ${_g.announce}\nIs Community: ${_g.isCommunity}\nCommunity Announce:${_g.isCommunityAnnounce}\nJoin Approval: ${_g.joinApprovalMode}\nMember Add Mode: ${_g.memberAddMode}\nDescription ID: ${'`' + _g.descId + '`'}\nDescription: ${_g.desc}\nParticipants:\n`
						_g.participants.forEach((a) => {
							teks += a.admin ? `- Admin: @${a.id.split('@')[0]} [${a.admin}]\n` : ''
						})
						m.reply(teks)
					}).catch((e) => {
						if ([400, 406].includes(e.data)) return m.reply('Grup Tidak Di Temukan❗');
						if (e.data == 401) return m.reply('Bot Di Kick Dari Grup Tersebut❗');
						if (e.data == 410) return m.reply('Url Grup Telah Di Setel Ulang❗');
					});
				} else if (_saluran.test(text) || text.endsWith('@newsletter') || !isNaN(text)) {
					await naze.newsletterMsg(text.match(_saluran)[1]).then((n) => {
						m.reply(`*[ INFORMATION CHANNEL ]*\n\nID: ${n.id}\nState: ${n.state.type}\nName: ${n.thread_metadata.name.text}\nCreate At: ${new Date(n.thread_metadata.creation_time * 1000).toLocaleString()}\nSubscriber: ${n.thread_metadata.subscribers_count}\nVerification: ${n.thread_metadata.verification}\nDescription: ${n.thread_metadata.description.text}\n`)
					}).catch((e) => m.reply('Saluran Tidak Di Temukan❗'))
				} else m.reply('Hanya Support Url Grup atau Saluran!')
			}
			break
			case 'addmsg': {
				if (!m.quoted) return m.reply('Reply Pesan Yang Ingin Disave Di Database')
				if (!text) return m.reply(`Example : ${prefix + command} file name`)
				let msgs = db.database
				if (text.toLowerCase() in msgs) return m.reply(`'${text}' telah terdaftar di list pesan`)
				msgs[text.toLowerCase()] = m.quoted
				delete msgs[text.toLowerCase()].chat
				m.reply(`Berhasil menambahkan pesan di list pesan sebagai '${text}'\nAkses dengan ${prefix}getmsg ${text}\nLihat list Pesan Dengan ${prefix}listmsg`)
			}
			break
			case 'delmsg': case 'deletemsg': {
				if (!text) return m.reply('Nama msg yg mau di delete?')
				let msgs = db.database
				if (text == 'allmsg') {
					db.database = {}
					m.reply('Berhasil menghapus seluruh msg dari list pesan')
				} else {
					if (!(text.toLowerCase() in msgs)) return m.reply(`'${text}' tidak terdaftar didalam list pesan`)
					delete msgs[text.toLowerCase()]
					m.reply(`Berhasil menghapus '${text}' dari list pesan`)
				}
			}
			break
			case 'getmsg': {
				if (!text) return m.reply(`Example : ${prefix + command} file name\n\nLihat list pesan dengan ${prefix}listmsg`)
				let msgs = db.database
				if (!(text.toLowerCase() in msgs)) return m.reply(`'${text}' tidak terdaftar di list pesan`)
				await naze.relayMessage(m.chat, msgs[text.toLowerCase()], {})
			}
			break
			case 'listmsg': {
				let seplit = Object.entries(db.database).map(([nama, isi]) => { return { nama, message: getContentType(isi) }})
				let teks = '「 LIST DATABASE 」\n\n'
				for (let i of seplit) {
					teks += `${setv} *Name :* ${i.nama}\n${setv} *Type :* ${i.message?.replace(/Message/i, '')}\n───────────────\n`
				}
				m.reply(teks)
			}
			break
			case 'setcmd': case 'addcmd': {
				if (!m.quoted) return m.reply(global.mess.quoted)
				if (!m.quoted.fileSha256) return m.reply('SHA256 Hash Missing!')
				if (!text) return m.reply(`Example : ${prefix + command} CMD Name`)
				let hash = m.quoted.fileSha256.toString('base64')
				if (global.db.cmd[hash] && global.db.cmd[hash].locked) return m.reply('You have no permission to change this sticker command')
				global.db.cmd[hash] = {
					creator: m.sender,
					locked: false,
					at: + new Date,
					text
				}
				m.reply(global.mess.done)
			}
			break
			case 'delcmd': {
				if (!m.quoted) return m.reply(global.mess.quoted)
				if (!m.quoted.fileSha256) return m.reply('SHA256 Hash Missing!')
				let hash = m.quoted.fileSha256.toString('base64')
				if (global.db.cmd[hash] && global.db.cmd[hash].locked) return m.reply('You have no permission to change this sticker command')
				delete global.db.cmd[hash];
				m.reply(global.mess.done)
			}
			break
			case 'listcmd': {
				let teks = `*List Hash*\nInfo: *bold* hash is Locked\n${Object.entries(global.db.cmd).map(([key, value], index) => `${index + 1}. ${value.locked ? `*${key}*` : key} : ${value.text}`).join('\n')}`.trim()
				naze.sendText(m.chat, teks, m);
			}
			break
			case 'lockcmd': case 'unlockcmd': {
				if (!isCreator) return m.reply(global.mess.owner)
				if (!m.quoted) return m.reply(global.mess.quoted)
				if (!m.quoted.fileSha256) return m.reply('SHA256 Hash Missing!')
				let hash = m.quoted.fileSha256.toString('base64')
				if (!(hash in global.db.cmd)) return m.reply('You have no permission to change this sticker command')
				global.db.cmd[hash].locked = !/^un/i.test(command)
			}
			break
			case 'q': case 'quoted': {
				if (!m.quoted) return m.reply(global.mess.quoted)
				if (text) {
					delete m.quoted.chat
					await m.reply({ forward: m.quoted })
				} else {
					try {
						const anu = await m.getQuotedObj()
						if (!anu) return m.reply('Format Tidak Tersedia!')
						if (!anu.quoted) return m.reply('Pesan Yang Anda Reply Tidak Mengandung Reply')
						await naze.relayMessage(m.chat, { [anu.quoted.type]: anu.quoted.msg }, {})
					} catch (e) {
						return m.reply('Format Tidak Tersedia!')
					}
				}
			}
			break
			case 'confes': case 'confess': case 'menfes': case 'menfess': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (m.isGroup) return m.reply(global.mess.private)
				if (menfes[m.sender]) return m.reply(`Kamu Sedang Berada Di Sesi ${command}!`)
				if (!text) return m.reply(`Example : ${prefix + command} 62xxxx|Nama Samaran`)
				let [teks1, teks2] = text.split`|`
				if (teks1) {
					const tujuan = teks1.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
					const onWa = await naze.onWhatsApp(tujuan)
					if (!onWa.length > 0) return m.reply(global.mess.onWa)
					menfes[m.sender] = {
						tujuan: tujuan,
						nama: teks2 ? teks2 : 'Orang'
					};
					menfes[tujuan] = {
						tujuan: m.sender,
						nama: 'Penerima',
					};
					const timeout = setTimeout(() => {
						if (menfes[m.sender]) {
							m.reply(`_Waktu ${command} habis_`);
							delete menfes[m.sender];
						}
						if (menfes[tujuan]) {
							naze.sendMessage(tujuan, { text: `_Waktu ${command} habis_` });
							delete menfes[tujuan];
						}
						menfesTimeouts.delete(m.sender);
						menfesTimeouts.delete(tujuan);
					}, 600000);
					menfesTimeouts.set(m.sender, timeout);
					menfesTimeouts.set(tujuan, timeout);
					naze.sendMessage(tujuan, { text: `_${command} connected_\n*Note :* jika ingin mengakhiri ketik _*${prefix}del${command}*_` });
					m.reply(`_Memulai ${command}..._\n*Silahkan Mulai kirim pesan/media*\n*Durasi ${command} hanya selama 10 menit*\n*Note :* jika ingin mengakhiri ketik _*${prefix}del${command}*_`)
					setLimit(m, db)
				} else m.reply(`Masukkan Nomernya!\nExample : ${prefix + command} 62xxxx|Nama Samaran`)
			}
			break
			case 'delconfes': case 'delconfess': case 'delmenfes': case 'delmenfess': {
				if (!menfes[m.sender]) return m.reply(`Kamu Tidak Sedang Berada Di Sesi ${command.split('del')[1]}!`)
				let anu = menfes[m.sender]
				if (menfesTimeouts.has(m.sender)) {
					clearTimeout(menfesTimeouts.get(m.sender));
					menfesTimeouts.delete(m.sender);
				}
				if (menfesTimeouts.has(anu.tujuan)) {
					clearTimeout(menfesTimeouts.get(anu.tujuan));
					menfesTimeouts.delete(anu.tujuan);
				}
				naze.sendMessage(anu.tujuan, { text: `Chat Di Akhiri Oleh ${anu.nama ? anu.nama : 'Seseorang'}` })
				m.reply(`Sukses Mengakhiri Sesi ${command.split('del')[1]}!`)
				delete menfes[anu.tujuan];
				delete menfes[m.sender];
			}
			break
			case 'cai': case 'roomai': case 'chatai': case 'autoai': {
				if (m.isGroup) return m.reply(global.mess.private)
				if (chat_ai[m.sender]) return m.reply(`Kamu Sedang Berada Di Sesi ${command}!`)
				if (!text) return m.reply(`Example: ${prefix + command} halo ngab\nWith Prompt: ${prefix + command} halo ngab|Kamu adalah assisten yang siap membantu dalam hal apapun yang ku minta.\n\nUntuk Menghapus room: ${prefix + 'del' + command}`)
				let [teks1, teks2] = text.split`|`
				chat_ai[m.sender] = [{ role: 'system', content: teks2 || '' }, { role: 'user', content: text.split`|` ? teks1 : text || '' }]
				let hasil = await fetchApi('/ai/chat4', {
					messages: chat_ai[m.sender],
					prompt: budy
				}, { method: 'POST' });
				const response = hasil?.result?.message || 'Maaf, saya tidak mengerti.';
				chat_ai[m.sender].push({ role: 'assistant', content: response });
				await m.reply(response)
			}
			break
			case 'delcai': case 'delroomai': case 'delchatai': case 'delautoai': {
				if (!chat_ai[m.sender]) return m.reply(`Kamu Tidak Sedang Berada Di Sesi ${command.split('del')[1]}!`)
				m.reply(`Sukses Mengakhiri Sesi ${command.split('del')[1]}!`)
				delete chat_ai[m.sender];
			}
			break
			case 'jadibot': {
				if (!isPremium) return m.reply(global.mess.prem)
				if (!isLimit) return m.reply(global.mess.limit)
				const nmrnya = text ? text.replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.sender
				const onWa = await naze.onWhatsApp(nmrnya)
				if (!onWa.length > 0) return m.reply(global.mess.onWa)
				await JadiBot(naze, nmrnya, m, store)
				m.reply(`Gunakan ${prefix}stopjadibot\nUntuk Berhenti`)
				setLimit(m, db)
			}
			break
			case 'stopjadibot': case 'deljadibot': {
				const nmrnya = text ? text.replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.sender
				const onWa = await naze.onWhatsApp(nmrnya)
				if (!onWa.length > 0) return m.reply(global.mess.onWa)
				await StopJadiBot(naze, nmrnya, m)
			}
			break
			case 'listjadibot': {
				ListJadiBot(naze, m)
			}
			break
			
			// Tools Menu
			case 'fetch': case 'get': {
				if (!isPremium) return m.reply(global.mess.prem)
				if (!isLimit) return m.reply(global.mess.limit)
				if (!/^https?:\/\//.test(text)) return m.reply('Awali dengan http:// atau https://');
				try {
					const res = await axios.get(isUrl(text) ? isUrl(text)[0] : text)
					if (!/text|json|html|plain/.test(res.headers['content-type'])) {
						await m.reply(text)
					} else m.reply(util.format(res.data))
					setLimit(m, db)
				} catch (e) {
					m.reply(String(e))
				}
			}
			break
			case 'toaud': case 'toaudio': {
				if (!/video|audio/.test(mime)) return m.reply(`Kirim/Reply Video/Audio Yang Ingin Dijadikan Audio Dengan Caption ${prefix + command}`)
				m.react('⏳')
				let media = await naze.downloadAndSaveMediaMessage(qmsg)
				try {
					let audio = await toAudio(media, 'mp4')
					await m.reply({ audio: { url: audio }, mimetype: 'audio/mpeg'})
					if (fs.existsSync(audio)) fs.unlinkSync(audio)
				} finally {
					if (fs.existsSync(media)) fs.unlinkSync(media)
				}
			}
			break
			case 'tomp3': {
				if (!/video|audio/.test(mime)) return m.reply(`Kirim/Reply Video/Audio Yang Ingin Dijadikan Audio Dengan Caption ${prefix + command}`)
				m.react('⏳')
				let media = await naze.downloadAndSaveMediaMessage(qmsg)
				try {
					let audio = await toAudio(media, 'mp4')
					await m.reply({ document: { url: audio }, mimetype: 'audio/mpeg', fileName: `Convert By Naze Bot.mp3`})
					if (fs.existsSync(audio)) fs.unlinkSync(audio)
				} finally {
					if (fs.existsSync(media)) fs.unlinkSync(media)
				}
			}
			break
			case 'tovn': case 'toptt': case 'tovoice': {
				if (!/video|audio/.test(mime)) return m.reply(`Kirim/Reply Video/Audio Yang Ingin Dijadikan Audio Dengan Caption ${prefix + command}`)
				m.react('⏳')
				let media = await naze.downloadAndSaveMediaMessage(qmsg)
				try {
					let audioBuffer = await toPTT(media, 'mp4')
					await m.reply({ audio: audioBuffer, mimetype: 'audio/ogg; codecs=opus', ptt: true });
				} finally {
					if (fs.existsSync(media)) fs.unlinkSync(media)
				}
			}
			break
			case 'togif': {
				if (!/webp|video/.test(mime)) return m.reply(`Reply Video/Stiker dengan caption *${prefix + command}*`)
				m.react('⏳')
				let media = await naze.downloadAndSaveMediaMessage(qmsg)
				let ran = `./database/temp/${getRandom('.mp4')}`;
				exec(`ffmpeg -y -i "${media}" -an -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" -pix_fmt yuv420p -c:v libx264 -preset veryfast "${ran}"`, async (err) => {
					try {
						if (err) return m.reply(global.mess.fail);
						await m.reply({ video: { url: ran }, gifPlayback: true, caption: global.mess.done, gifAttribution: pickRandom(['TENOR','GIPHY']) })
					} finally {
						if (fs.existsSync(media)) fs.unlinkSync(media)
						if (fs.existsSync(ran)) fs.unlinkSync(ran)
					}
				})
			}
			break
			case 'toimage': case 'toimg': {
				if (!/webp|video|image/.test(mime)) return m.reply(`Reply Video/Stiker dengan caption *${prefix + command}*`)
				m.react('⏳')
				let media = await naze.downloadAndSaveMediaMessage(qmsg)
				let ran = `./database/temp/${getRandom('.png')}`;
				exec(`ffmpeg -y -i "${media}" -vframes 1 "${ran}"`, async (err) => {
					try {
						if (err) return m.reply(global.mess.fail);
						await m.reply({ image: { url: ran }, caption: global.mess.done })
					} finally {
						if (fs.existsSync(media)) fs.unlinkSync(media)
						if (fs.existsSync(ran)) fs.unlinkSync(ran)
					}
				})
			}
			break
			case 'toptv': {
				if (!/video/.test(mime)) return m.reply(`Kirim/Reply Video Yang Ingin Dijadikan PTV Message Dengan Caption ${prefix + command}`)
				if ((m.quoted ? m.quoted.type : m.type) === 'videoMessage') {
					m.react('⏳')
					let media = await naze.downloadAndSaveMediaMessage(qmsg);
					try {
						const message = await generateWAMessageContent({ video: { url: media } }, { upload: naze.waUploadToServer })
						await naze.relayMessage(m.chat, { ptvMessage: message.videoMessage }, {})
					} finally {
						if (fs.existsSync(media)) fs.unlinkSync(media)
					}
				} else m.reply('Reply Video Yang Mau Di Ubah Ke PTV Message!')
			}
			break
			case 'tourl': {
				if (/webp|video|sticker|audio|jpg|jpeg|png/.test(mime)) {
					m.react('⏳')
					let media = await naze.downloadAndSaveMediaMessage(qmsg);
					try {
						let anu = await UguuSe(media);
						m.reply('Url : ' + anu.url)
					} finally {
						if (fs.existsSync(media)) fs.unlinkSync(media)
					}
				} else m.reply(global.mess.media)
			}
			break
			case 'texttospech': case 'tts': case 'tospech': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text) return m.reply('Mana text yg mau diubah menjadi audio?')
				let anu
				try {
					anu = await fetchApi('/tools/tts', { text }, { stream: true });
					m.reply({ audio: { url: anu }, ptt: true, mimetype: 'audio/mpeg' });
					setLimit(m, db)
				} finally {
					if (anu && fs.existsSync(anu)) fs.unlinkSync(anu);
				}
			}
			break
			case 'translate': case 'tr': {
				if (text && text == 'list') {
					let list_tr = `╭──❍「 *Kode Bahasa* 」❍\n│• af : Afrikaans\n│• ar : Arab\n│• zh : Chinese\n│• en : English\n│• en-us : English (United States)\n│• fr : French\n│• de : German\n│• hi : Hindi\n│• hu : Hungarian\n│• is : Icelandic\n│• id : Indonesian\n│• it : Italian\n│• ja : Japanese\n│• ko : Korean\n│• la : Latin\n│• no : Norwegian\n│• pt : Portuguese\n│• pt : Portuguese\n│• pt-br : Portuguese (Brazil)\n│• ro : Romanian\n│• ru : Russian\n│• sr : Serbian\n│• es : Spanish\n│• sv : Swedish\n│• ta : Tamil\n│• th : Thai\n│• tr : Turkish\n│• vi : Vietnamese\n╰──────❍`;
					m.reply(list_tr)
				} else {
					if (!m.quoted && (!text|| !args[1])) return m.reply(`Kirim/reply text dengan caption ${prefix + command}`)
					let lang = args[0] ? args[0] : global.locale
					let teks = args[1] ? args.slice(1).join(' ') : m.quoted.text
					try {
						let hasil = await fetchApi('/tools/translate', { text: teks, lang });
						m.reply(`To : ${lang}\n${hasil.result.translate}`)
					} catch (e) {
						m.reply(`Lang *${lang}* Tidak Di temukan!\nSilahkan lihat list, ${prefix + command} list`)
					}
				}
			}
			break
			case 'toqr': case 'qr': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text) return m.reply(`Ubah Text ke Qr dengan *${prefix + command}* textnya`)
				m.react('⏳')
				let anu;
				try {
					anu = await fetchApi('/tools/to-qr', { data: text }, { stream: true });
					await m.reply({ image: { url: anu }, caption: 'Nih Bro' });
					setLimit(m, db)
				} finally {
					if (anu && fs.existsSync(anu)) fs.unlinkSync(anu);
				}
			}
			break
			case 'tohd': case 'remini': case 'hd': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (/image/.test(mime)) {
					m.react('⏳')
					let hasil;
					let media = await naze.downloadAndSaveMediaMessage(qmsg);
					try {
						const form = new FormData();
						form.append('buffer', fs.createReadStream(media), {
							filename: 'image.jpg',
							contentType: 'image/jpeg'
						});
						hasil = await fetchApi('/tools/remini', form, { stream: true });
						await m.reply({ image: { url: hasil }, caption: global.mess.done })
						setLimit(m, db)
						if (media && fs.existsSync(media)) fs.unlinkSync(media);
						if (hasil && fs.existsSync(hasil)) fs.unlinkSync(hasil);
					} catch (e) {
						if (hasil && fs.existsSync(hasil)) fs.unlinkSync(hasil);
						let ran = `./database/temp/${getRandom('.jpg')}`;
						const scaleFactor = isNaN(parseInt(text)) ? 4 : parseInt(text) < 10 ? parseInt(text) : 4;
						exec(`ffmpeg -i "${media}" -vf "scale=iw*${scaleFactor}:ih*${scaleFactor}:flags=lanczos" -q:v 1 "${ran}"`, async (err, stderr, stdout) => {
							try {
								if (err) return m.reply(global.mess.fail)
								await naze.sendMessage(m.chat, { image: { url: ran }, caption: global.mess.done }, { quoted: m });
								setLimit(m, db)
							} catch (e) {
								console.log(e);
							} finally {
								if (ran && fs.existsSync(ran)) fs.unlinkSync(ran)
								if (media && fs.existsSync(media)) fs.unlinkSync(media) 
							}
						});
					}
				} else m.reply(`Kirim/Reply Gambar dengan format\nExample: ${prefix + command}`)
			}
			break
			case 'dehaze': case 'colorize': case 'colorfull': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (/image/.test(mime)) {
					let hasil;
					let media = await naze.downloadAndSaveMediaMessage(qmsg);
					try {
						const form = new FormData();
						form.append('buffer', fs.createReadStream(media), {
							filename: 'image.jpg',
							contentType: 'image/jpeg'
						});
						hasil = await fetchApi('/tools/recolor', form, { stream: true });
						await m.reply({ image: { url: hasil }, caption: global.mess.done });
						setLimit(m, db)
					} finally {
						if (hasil && fs.existsSync(hasil)) fs.unlinkSync(hasil);
						if (media && fs.existsSync(media)) fs.unlinkSync(media);
					}
				} else m.reply(`Kirim/Reply Gambar dengan format\nExample: ${prefix + command}`)
			}
			break
			case 'hitamkan': case 'toblack': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (/image/.test(mime)) {
					let hasil;
					let media = await naze.downloadAndSaveMediaMessage(qmsg);
					try {
						const form = new FormData();
						form.append('style', 'superblack');
					    form.append('buffer', fs.createReadStream(media), {
							filename: 'image.jpg',
							contentType: 'image/jpeg'
						});
						hasil = await fetchApi('/create/skin-tone', form, { stream: true });
						await m.reply({ image: { url: hasil }, caption: global.mess.done });
						setLimit(m, db)
					} finally {
						if (hasil && fs.existsSync(hasil)) fs.unlinkSync(hasil);
						if (media && fs.existsSync(media)) fs.unlinkSync(media)
					}
				} else m.reply(`Kirim/Reply Gambar dengan format\nExample: ${prefix + command}`)
			}
			break
			case 'ssweb': {
				if (!isPremium) return m.reply(global.mess.prem)
				if (!text) return m.reply(`Example: ${prefix + command} https://github.com/nazedev/naze-md`)
				let anu = 'https://' + text.replace(/^https?:\/\//, '')
				let hasil;
				try {
					hasil = await fetchApi('/tools/ss', { url: anu }, { stream: true });
					await m.reply({ image: { url: hasil }, caption: global.mess.done });
					setLimit(m, db)
				} finally {
					if (hasil && fs.existsSync(hasil)) fs.unlinkSync(hasil);
				}
			}
			break
			case 'readmore': {
				let teks1 = text.split`|`[0] ? text.split`|`[0] : ''
				let teks2 = text.split`|`[1] ? text.split`|`[1] : ''
				m.reply(teks1 + readmore + teks2)
			}
			break
			case 'getexif': {
				if (!m.quoted) return m.reply(`Reply sticker\nDengan caption ${prefix + command}`)
				if (!/sticker|webp/.test(quoted.type)) return m.reply(`Reply sticker\nDengan caption ${prefix + command}`)
				const img = new webp.Image()
				await img.load(await m.quoted.download())
				if (!img.exif) return m.reply('Stiker ini tidak memiliki metadata/EXIF sama sekali.');
				try {
					const exifData = JSON.parse(img.exif.slice(22).toString());
					m.reply(util.format(exifData))
				} catch (e) {
					m.reply(`Stiker memiliki EXIF, tapi formatnya bukan JSON yang valid:\n\n${img.exif.toString()}`);
				}
			}
			break
			case 'cuaca': case 'weather': {
				if (!text) return m.reply(`Example: ${prefix + command} jakarta`)
				try {
					let { result: data } = await fetchApi('/tools/cuaca', { city: text });
					m.reply(`*🏙 Cuaca Kota ${data.name}*\n\n*🌤️ Cuaca :* ${data.weather[0].main}\n*📝 Deskripsi :* ${data.weather[0].description}\n*🌡️ Suhu Rata-rata :* ${data.main.temp} °C\n*🤔 Terasa Seperti :* ${data.main.feels_like} °C\n*🌬️ Tekanan :* ${data.main.pressure} hPa\n*💧 Kelembapan :* ${data.main.humidity}%\n*🌪️ Kecepatan Angin :* ${data.wind.speed} Km/h\n*📍Lokasi :*\n- *Bujur :* ${data.coord.lat}\n- *Lintang :* ${data.coord.lon}\n*🌏 Negara :* ${data.sys.country}`)
				} catch (e) {
					m.reply('Kota Tidak Di Temukan!')
				}
			}
			break
			case 'sticker': case 'stiker': case 's': case 'stickergif': case 'stikergif': case 'sgif': case 'stickerwm': case 'swm': case 'curi': case 'colong': case 'take': case 'stickergifwm': case 'sgifwm': {
				if (!/image|video|sticker/.test(quoted.type)) return m.reply(`Kirim/reply gambar/video/gif dengan caption ${prefix + command}\nDurasi Image/Video/Gif 1-9 Detik`)
				let media = await naze.downloadAndSaveMediaMessage(qmsg);
				let teks1 = text.split`|`[0] ? text.split`|`[0] : packname
				let teks2 = text.split`|`[1] ? text.split`|`[1] : author
				if (/image|webp/.test(mime)) {
					m.react('⏳')
					await naze.sendAsSticker(m.chat, media, m, { packname: teks1, author: teks2 })
				} else if (/video/.test(mime)) {
					if ((qmsg).seconds > 11) return m.reply('Maksimal 10 detik!')
					m.react('⏳')
					await naze.sendAsSticker(m.chat, media, m, { packname: teks1, author: teks2 })
				} else m.reply(`Kirim/reply gambar/video/gif dengan caption ${prefix + command}\nDurasi Video/Gif 1-9 Detik`)
			}
			break
			case 'smeme': case 'stickmeme': case 'stikmeme': case 'stickermeme': case 'stikermeme': {
				//if (!isPremium) return m.reply(global.mess.prem)
				if (!isLimit) return m.reply(global.mess.limit)
				if (!/image|webp/.test(mime)) return m.reply(`Kirim/reply image/sticker\nDengan caption ${prefix + command} atas|bawah`)
				if (!text) return m.reply(`Kirim/reply image/sticker dengan caption ${prefix + command} atas|bawah`)
				m.react('⏳')
				let atas = text.split`|`[0] ? text.split`|`[0] : '-'
				let bawah = text.split`|`[1] ? text.split`|`[1] : '-'
				let media = await naze.downloadAndSaveMediaMessage(qmsg)
				try {
					let mem = await UguuSe(media);
					let smeme = await fetchApi('/create/meme2', { url: mem.url, text: atas, text2: bawah }, { stream: true });
					await naze.sendAsSticker(m.chat, smeme, m, { packname, author })
					setLimit(m, db)
				} catch (e) {
					console.log(e)
					m.reply(global.mess.fail)
				} finally {
					if (media && fs.existsSync(media)) fs.unlinkSync(media)
				}
			}
			break
			case 'emojimix': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} 😅+🤔`)
				let [emoji1, emoji2] = text.split`+`
				if (!emoji1 && !emoji2) return m.reply(`Example: ${prefix + command} 😅+🤔`)
				let { result } = await fetchApi('/tools/emojimix', { emoji1, emoji2 });
				if (result.length < 1) return m.reply(`Mix Emoji ${text} Tidak Ditemukan!`)
				for (let res of result) {
					await naze.sendAsSticker(m.chat, res.url, m, { packname, author })
				}
				setLimit(m, db)
			}
			break
			case 'iqc': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text && (!m.quoted || !m.quoted.text)) return m.reply(`Kirim/reply pesan *${prefix + command}* Teksnya`)
				m.react('⏳')
				let queryText = text ? text : m.quoted.text;
				if (queryText.length >= 200) return m.reply('Max 200 Length!')
				let res;
				try {
					res = await fetchApi('/create/iqc', { text: queryText }, { stream: true });
					await m.reply({ image: { url: res }, caption: global.mess.done })
					setLimit(m, db)
				} finally {
					if (res && fs.existsSync(res)) fs.unlinkSync(res);
				}
			}
			break
			case 'qc':
			case 'quote':
			case 'fakechat': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text && !m.quoted) return m.reply(`Kirim / reply pesan untuk *${prefix + command}*`)
				try {
					let medianya;
					let quotedMedianya;
					let mediaPath;
					let quotedMediaPath;
					let ppUrl = await naze.profilePictureUrl(m.sender, 'image').catch(() => 'https://i.pinimg.com/564x/8a/e9/e9/8ae9e92fa4e69967aa61bf2bda967b7b.jpg');
					const senderName = m.pushName || store.contacts?.[m.sender]?.name || '+' + m.sender.split('@')[0]
					const quotedName = store.contacts?.[m.quoted?.sender]?.name || '+' + (m.quoted?.sender || '').split('@')[0]
					try {
						if (m.isMedia) {
							mediaPath = await naze.downloadAndSaveMediaMessage(m);
							medianya = await UguuSe(mediaPath); 
						}
						if (m.quoted?.isMedia) {
							quotedMediaPath = await naze.downloadAndSaveMediaMessage(m.quoted);
							quotedMedianya = await UguuSe(quotedMediaPath);
						}
						const payload = {
							type: 'quote',
							format: 'png',
							backgroundColor: '#FFFFFF',
							width: 512,
							height: 768,
							scale: 2,
							messages: [{
								entities: [],
								...(medianya?.url ? { media: { url: medianya.url }} : {}),
								avatar: true,
								from: {
									id: 1,
									name: senderName,
									photo: {
										url: ppUrl
									}
								},
								text,
								replyMessage: m.quoted ? {
									name: quotedName || '',
									text: m.quoted.text || '',
									...(quotedMedianya?.url ? { media: { url: quotedMedianya.url }} : {}),
									chatId: Math.floor(Math.random() * 9999999)
								} : {},
							}]
						};
						let res = await fetchApi('/create/qc', payload, { method: 'POST', buffer: true });
						await naze.sendAsSticker(m.chat, Buffer.from(res, 'base64'), m, { packname, author });
						setLimit(m, db);
					} finally {
						if (mediaPath && fs.existsSync(mediaPath)) fs.unlinkSync(mediaPath);
						if (quotedMediaPath && fs.existsSync(quotedMediaPath)) fs.unlinkSync(quotedMediaPath);
					}
				} catch (e) {
					console.log(e)
					m.reply(global.mess.fail)
				}
			}
			break
			case 'brat': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text && (!m.quoted || !m.quoted.text)) return m.reply(`Kirim/reply pesan *${prefix + command}* Teksnya`)
				let queryText = text ? text : m.quoted.text;
				if (queryText.length >= 200) return m.reply('Max 200 Length!')
				try {
					let res = await fetchApi('/create/brat', { text: queryText }, { stream: true });
					await naze.sendAsSticker(m.chat, res, m)
					setLimit(m, db)
				} catch (e) {
					try {
						let res = await fetchApi('/create/brat3', { text: queryText }, { stream: true });
						await naze.sendAsSticker(m.chat, res, m)
						setLimit(m, db)
					} catch (e) {
						console.log(e)
						m.reply(global.mess.fail)
					}
				}
			}
			break
			case 'bratvid': case 'bratvideo': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text && (!m.quoted || !m.quoted.text)) return m.reply(`Kirim/reply pesan *${prefix + command}* Teksnya`)
				m.react('⏳')
				const teks = (m.quoted ? m.quoted.text : text).split(' ');
				if (teks.length >= 200) return m.reply('Max 200 Length!')
				const tempDir = path.join(process.cwd(), 'database/temp');
				const framePaths = []; 
				const fileListPath = path.join(tempDir, `${time + '-' + m.sender}.txt`);
				const outputVideoPath = path.join(tempDir, `${time + '-' + m.sender}-output.mp4`);
				try {
					for (let i = 0; i < teks.length; i++) {
						const currentText = teks.slice(0, i + 1).join(' ');
						const framePath = path.join(tempDir, `${time + '-' + m.sender + i}.mp4`);
						try {
							let res = await fetchApi('/create/brat2', { text: currentText }, { stream: framePath });
							framePaths.push(res);
						} catch (e) {
							let res = await fetchApi('/create/brat4', { text: currentText }, { stream: framePath });
							framePaths.push(res);
						}
					}
					let fileListContent = '';
					for (let i = 0; i < framePaths.length; i++) {
						fileListContent += `file '${framePaths[i]}'\n`;
						fileListContent += `duration 0.5\n`;
					}
					fileListContent += `file '${framePaths[framePaths.length - 1]}'\n`;
					fileListContent += `duration 3\n`;
					fs.writeFileSync(fileListPath, fileListContent);
					execSync(`ffmpeg -y -f concat -safe 0 -i "${fileListPath}" -vf 'fps=30' -c:v libx264 -preset veryfast -pix_fmt yuv420p -t 00:00:10 "${outputVideoPath}"`);
					await naze.sendAsSticker(m.chat, outputVideoPath, m, { packname, author });
					setLimit(m, db)
				} catch (e) {
					console.log(e)
					m.reply(global.mess.fail)
				} finally {
					framePaths.forEach((filePath) => {
						if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
					});
					if (fs.existsSync(fileListPath)) fs.unlinkSync(fileListPath);
					if (fs.existsSync(outputVideoPath)) fs.unlinkSync(outputVideoPath);
				}
			}
			break
			case 'wasted': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (/jpg|jpeg|png/.test(mime)) {
					m.react('⏳')
					let hasil;
					let media = await naze.downloadAndSaveMediaMessage(qmsg);
					try {
						const form = new FormData();
					    form.append('buffer', fs.createReadStream(media), {
							filename: 'image.jpg',
							contentType: 'image/jpeg'
						});
						hasil = await fetchApi('/create/wasted', form, { stream: true });
						await naze.sendMedia(m.chat, hasil, '', 'Nih Bro', m);
						setLimit(m, db)
					} finally {
						if (hasil && fs.existsSync(hasil)) fs.unlinkSync(hasil);
						if (media && fs.existsSync(media)) fs.unlinkSync(media);
					}
				} else m.reply(global.mess.media)
			}
			break
			case 'trigger': case 'triggered': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (/jpg|jpeg|png/.test(mime)) {
					m.react('⏳')
					let hasil;
					let media = await naze.downloadAndSaveMediaMessage(qmsg);
					try {
						const form = new FormData();
					    form.append('buffer', fs.createReadStream(media), {
							filename: 'image.jpg',
							contentType: 'image/jpeg'
						});
						hasil = await fetchApi('/create/triggered', form, { stream: true });
						await naze.sendMedia(m.chat, hasil, '', global.mess.done, m);
						setLimit(m, db)
					} finally {
						if (hasil && fs.existsSync(hasil)) fs.unlinkSync(hasil);
						if (media && fs.existsSync(media)) fs.unlinkSync(media);
					}
				} else m.reply(global.mess.media)
			}
			break
			case 'nulis': {
				m.reply(`*Example*\n${prefix}nuliskiri\n${prefix}nuliskanan\n${prefix}foliokiri\n${prefix}foliokanan`)
			}
			break
			case 'nuliskanan': case 'nuliskiri': case 'foliokanan': case 'foliokiri': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text) return m.reply(`Kirim perintah *${prefix + command}* Teksnya`)
				m.react('⏳')
				const splitText = text.replace(/(\S+\s*){1,9}/g, '$&\n')
				const fixHeight = splitText.split('\n').slice(0, 31).join('\n')
				let hasil;
				try {
					hasil = await fetchApi('/create/nulis/' + command, { text: fixHeight }, { stream: true });
					await m.reply({ image: { url: hasil }, caption: 'Jangan Malas Lord. Jadilah siswa yang rajin ರ_ರ' });
					setLimit(m, db)
				} finally {
					if (hasil && fs.existsSync(hasil)) fs.unlinkSync(hasil);
				}
			}
			break
			case 'bass': case 'blown': case 'deep': case 'earrape': case 'fast': case 'fat': case 'nightcore': case 'reverse': case 'robot': case 'slow': case 'smooth': case 'tupai': {
				try {
					let set;
					if (/bass/.test(command)) set = '-af equalizer=f=54:width_type=o:width=2:g=20'
					if (/blown/.test(command)) set = '-af acrusher=.1:1:64:0:log'
					if (/deep/.test(command)) set = '-af atempo=4/4,asetrate=44500*2/3'
					if (/earrape/.test(command)) set = '-af volume=12'
					if (/fast/.test(command)) set = '-filter:a "atempo=1.63,asetrate=44100"'
					if (/fat/.test(command)) set = '-filter:a "atempo=1.6,asetrate=22100"'
					if (/nightcore/.test(command)) set = '-filter:a atempo=1.06,asetrate=44100*1.25'
					if (/reverse/.test(command)) set = '-filter_complex "areverse"'
					if (/robot/.test(command)) set = '-filter_complex "afftfilt=real=\'hypot(re,im)*sin(0)\':imag=\'hypot(re,im)*cos(0)\':win_size=512:overlap=0.75"'
					if (/slow/.test(command)) set = '-filter:a "atempo=0.7,asetrate=44100"'
					if (/smooth/.test(command)) set = '-filter:v "minterpolate=\'mi_mode=mci:mc_mode=aobmc:vsbmc=1:fps=120\'"'
					if (/tupai/.test(command)) set = '-filter:a "atempo=0.5,asetrate=65100"'
					if (/audio/.test(mime)) {
						m.react('⏳')
						let media = await naze.downloadAndSaveMediaMessage(qmsg)
						let ran = `./database/temp/${getRandom('.mp3')}`;
						exec(`ffmpeg -i "${media}" ${set} "${ran}"`, async (err, stderr, stdout) => {
			                try {
			                    if (err) return m.reply(global.mess.fail)
			                    await m.reply({ audio: { url: ran }, mimetype: 'audio/mpeg' });
			                } finally {
			                    if (fs.existsSync(media)) fs.unlinkSync(media);
			                    if (fs.existsSync(ran)) fs.unlinkSync(ran);
			                }
			            });
					} else m.reply(`Balas audio yang ingin diubah dengan caption *${prefix + command}*`)
				} catch (e) {
					m.reply(global.mess.fail)
				}
			}
			break
			case 'tinyurl': case 'shorturl': case 'shortlink': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text || !isUrl(text)) return m.reply(`Example: ${prefix + command} https://github.com/nazedev/hitori`)
				let hasil = await fetchApi('/other/tinyurl', { url: text });
				m.reply('Url : ' + hasil.result)
				setLimit(m, db)
			}
			break
			case 'git': case 'gitclone': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!args[0]) return m.reply(`Example: ${prefix + command} https://github.com/nazedev/hitori`)
				if (!isUrl(args[0]) && !args[0].includes('github.com')) return m.reply('Gunakan Url Github!')
				let [, user, repo] = args[0].match(/(?:https|git)(?::\/\/|@)github\.com[\/:]([^\/:]+)\/(.+)/i) || []
				try {
					m.reply({ document: { url: `https://api.github.com/repos/${user}/${repo}/zipball` }, fileName: repo + '.zip', mimetype: 'application/zip' }).catch((e) => m.reply(global.mess.error))
					setLimit(m, db)
				} catch (e) {
					m.reply(global.mess.fail)
				}
			}
			break
			
			// Ai Menu
			case 'ai': case 'google': case 'bard': case 'gemini': {
				if (!text) return m.reply(`Example: ${prefix + command} query`)
				try {
					let hasil = await fetchApi('/ai/gemini-flash-lite', { query: text });
					m.reply(hasil.result.text)
				} catch (e) {
					m.reply(pickRandom(['Fitur Ai sedang bermasalah!','Tidak dapat terhubung ke ai!','Sistem Ai sedang sibuk sekarang!','Fitur sedang tidak dapat digunakan!']))
				}
			}
			break
			case 'archipelago': case 'grok': case 'glm': case 'claude': {
				if (global.APIKeys[global.APIs.neosantara] === 'API_KEY_NEOSANTARA_AI') return m.reply('Silahkan Ganti Apikey Neosantara Ai!\nDi file settings.js. Example: .setapikey neo key_nya');
				if (!text) return m.reply('Halo! Ada yang bisa dibantu hari ini?')
				try {
					let model;
					if (command == 'glm') model = 'glm-4.7-flash'
					if (command == 'claude') model = 'claude-3-haiku'
					if (command == 'archipelago') model = 'archipelago-70b'
					if (command == 'grok') model = 'grok-4.1-fast-non-reasoning'
					
					const response = await fetchApi('/chat/completions', {
						model, messages: [{ role: 'user', content: text }]
					}, {
						api: 2, method: 'POST',
						headers: {
							'Authorization': `Bearer ${global.APIKeys[global.APIs.neosantara]}`
						}
					});
					await m.reply(response.choices[0].message.content);
				} catch (e) {
					m.reply('Waduh, ada kendala pas nanya ke Neosantara nih.');
				}
			}
			break
			case 'deepseek': case 'r1': {
				if (global.APIKeys[global.APIs.neosantara] === 'API_KEY_NEOSANTARA_AI') return m.reply('Silahkan Ganti Apikey Neosantara Ai!\nDi file settings.js. Example: .setapikey neo key_nya');
				if (!text) return m.reply('Halo! Ada yang bisa dibantu hari ini?');
				m.reply('Tunggu bentar, lagi mikir... 🧠');
				try {
					const response = await fetchApi('/chat/completions', {
						model: 'deepseek-r1',
						messages: [{ role: 'user', content: text }],
						thinking: { type: 'enabled', budget_tokens: 2048 }
					}, {
						api: 2, method: 'POST',
						headers: {
							'Authorization': `Bearer ${global.APIKeys[global.APIs.neosantara]}`
						}
					});
					const result = response.choices[0].message;
					const thought = result.reasoning_content ? `*Proses Mikir:*\n_${result.reasoning_content}_` : '';
					await m.reply(thought + result.content);
				} catch (e) {
					console.log(e);
					m.reply('Waduh, ada kendala pas nanya ke Neosantara nih.');
				}
			}
			break
			
			// Search Menu
			case 'gimage': case 'bingimg': {
				if (!text) return m.reply(`Example: ${prefix + command} query`)
				try {
					let anu = await fetchApi('/search/google', { query: text });
					let una = pickRandom(anu.result)
					await m.reply({ image: { url: una.pagemap?.cse_thumbnail?.[0]?.src || una.pagemap?.cse_image?.[0].src || una.pagemap?.metatags?.[0]?.["og:image"] }, caption: 'Hasil Pencarian ' + text + '\nTitle: ' + una.title + '\nSnippet: ' + una.snippet + '\nSource: ' + una.link || una.formattedUrl })
					setLimit(m, db)
				} catch (e) {
					m.reply('Pencarian Tidak Ditemukan!')
				}
			}
			break
			case 'play': case 'ytplay': case 'yts': case 'ytsearch': case 'youtubesearch': {
				if (!text) return m.reply(`Example: ${prefix + command} dj komang`)
				m.react('⏳')
				try {
					const res = await yts.search(text);
					const hasil = pickRandom(res.all)
					const teksnya = `*📍Title:* ${hasil.title || 'Tidak tersedia'}\n*✏Description:* ${hasil.description || 'Tidak tersedia'}\n*🌟Channel:* ${hasil.author?.name || 'Tidak tersedia'}\n*⏳Duration:* ${hasil.seconds || 'Tidak tersedia'} second (${hasil.timestamp || 'Tidak tersedia'})\n*🔎Source:* ${hasil.url || 'Tidak tersedia'}\n\n_note : jika ingin mendownload silahkan_\n_pilih ${prefix}ytmp3 url_video atau ${prefix}ytmp4 url_video_`;
					await m.reply({ image: { url: hasil.thumbnail }, caption: teksnya })
				} catch (e) {
					try {
						const res = await fetchApi('/search/youtube', { query: text });
						const hasil = pickRandom(res.result.items)
						const teksnya = `*📍Title:* ${hasil.snippet.title || 'Tidak tersedia'}\n*✏Description:* ${hasil.snippet.description || 'Tidak tersedia'}\n*🌟Channel:* ${hasil.snippet.channelTitle || 'Tidak tersedia'}\n*⏳Duration:* ${hasil.duration || 'Tidak tersedia'}\n*🔎Source:* https://youtu.be/${hasil.id.videoId || 'Tidak tersedia'}\n\n_note : jika ingin mendownload silahkan_\n_pilih ${prefix}ytmp3 url_video atau ${prefix}ytmp4 url_video_`;
						await m.reply({ image: { url: hasil.snippet.thumbnails.medium.url }, caption: teksnya })
					} catch (e) {
						m.reply('Post not available!')
					}
				}
			}
			break
			case 'pixiv': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} hu tao`)
				try {
					m.react('⏳')
					const res = await fetchApi('/search/pixiv', { query: text });
					let hasil = pickRandom(res.result.body.illusts);
					const response = await fetch(hasil.url, { headers: { 'referer': 'https://www.pixiv.net' }});
					const image = await response.buffer();
					m.reply({ image, caption: `Title: ${hasil.title}\nDescription: ${hasil.alt}\nTags:\n${hasil.tags.map(a => '- ' + a).join('\n')}` });
					setLimit(m, db)
				} catch (e) {
					console.log(e)
					m.reply('Post not available!')
				}
			}
			break
			case 'pinterest': case 'pint': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} hu tao`)
				try {
					const res = await fetchApi('/search/pinterest', { query: text });
					const hasil = pickRandom(res.result)
					const image = await getBuffer(hasil);
					await m.reply({ image, caption: 'Hasil dari: ' + text })
					setLimit(m, db)
				} catch (e) {
					m.reply('Pencarian tidak ditemukan!');
				}
			}
			break
			case 'wallpaper': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} hu tao`)
				try {
					let anu = await fetchApi('/search/pinterest', { query: text });
					if (anu.length < 1) {
						m.reply('Post not available!');
					} else {
						let result = pickRandom(anu.result)
						await m.reply({ image: { url: result.urls.original }, caption: `*Media Url :* ${result.pin}${result.description ? '\n*Description :* ' + result.description : ''}` })
						setLimit(m, db)
					}
				} catch (e) {
					m.reply('Server wallpaper sedang offline!')
				}
			}
			break
			case 'ringtone': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} black rover`)
				try {
					let anu = await fetchApi('/search/meloboom', { query: text });
					let result = pickRandom(anu.result.data)
					await m.reply({ audio: { url: anu.result.populated.media[result.media.audio[0]].url }, fileName: result.slug + '.mp3', mimetype: 'audio/mpeg' })
					setLimit(m, db)
				} catch (e) {
					m.reply('Audio tidak ditemukan!')
				}
			}
			break
			case 'npm': case 'npmjs': {
				if (!text) return m.reply(`Example: ${prefix + command} axios`)
				try {
					let anu = await fetchApi('/search/npm', { query: text });
					if (anu.result.objects.length > 1) return m.reply('Pencarian Tidak di temukan')
					let txt = anu.result.objects.map(({ package: pkg }) => {
						return `*${pkg.name}* (v${pkg.version})\n_${pkg.links.npm}_\n_${pkg.description}_`
					}).join`\n\n`
					m.reply(txt)
				} catch (e) {
					m.reply('Pencarian Tidak di temukan')
				}
			}
			break
			case 'style': {
				if (!text) return m.reply(`Example: ${prefix + command} Naze`)
				let anu = await fetchApi('/tools/styletext', { text });
				let txt = anu.result.map(a => `*${a.name}*\n${a.result}`).join`\n\n`
				m.reply(txt)
			}
			break
			case 'spotify': case 'spotifysearch': {
				if (!text) return m.reply(`Example: ${prefix + command} alan walker alone`)
				try {
					let hasil = await fetchApi('/search/spotify', { query: text });
					let txt = hasil.result.map(a => {
						return `*Title : ${a.title}*\n- Artist : ${a.artist}\n- Url : ${a.url}`
					}).join`\n\n`
					m.reply(txt)
				} catch (e) {
					m.reply('Hasil Tidak Ditemukan!')
				}
			}
			break
			case 'tenor': {
				if (!text) return m.reply(`Example: ${prefix + command} alone`)
				try {
					const anu = await fetchApi('/search/tenor', { query: text });
					const hasil = pickRandom(anu.result)
					await m.reply({ video: { url: hasil.media[0].mp4.url }, caption: `👀 *Media:* ${hasil.url}\n📋 *Description:* ${hasil.content_description}\n🔛 *Url:* ${hasil.itemurl}`, gifPlayback: true, gifAttribution: 2 })
				} catch (e) {
					m.reply('Hasil Tidak Ditemukan!')
				}
			}
			break
			case 'urban': {
				if (!text) return m.reply(`Example: ${prefix + command} alone`)
				try {
					const anu = await fetchJson('https://api.urbandictionary.com/v0/define?term=' + text)
					const hasil = pickRandom(anu.list)
					await m.reply(`${hasil.definition}\n\nSumber: ${hasil.permalink}`)
				} catch (e) {
					m.reply('Hasil Tidak Ditemukan!')
				}
			}
			break
			
			// Stalker Menu
			case 'wastalk': case 'whatsappstalk': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} @tag / 628xxx`)
				try {
					let num = m.quoted?.sender || m.mentionedJid?.[0] || text
					if (!num) return m.reply(`Example : ${prefix + command} @tag / 628xxx`)
					num = num.replace(/\D/g, '') + '@s.whatsapp.net'
					if (!(await naze.onWhatsApp(num))[0]?.exists) return m.reply('Nomer tidak terdaftar di WhatsApp!')
					let img = await naze.profilePictureUrl(num, 'image').catch(_ => 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png?q=60')
					let bio = await naze.fetchStatus(num).catch(_ => { })
					let name = await naze.getName(num)
					let business = await naze.getBusinessProfile(num)
					let format = PhoneNum(`+${num.split('@')[0]}`)
					let regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
					let country = regionNames.of(format.getRegionCode('international'));
					let wea = `WhatsApp Stalk\n\n*° Country :* ${country.toUpperCase()}\n*° Name :* ${name ? name : '-'}\n*° Format Number :* ${format.getNumber('international')}\n*° Url Api :* wa.me/${num.split('@')[0]}\n*° Mentions :* @${num.split('@')[0]}\n*° Status :* ${bio?.status || '-'}\n*° Date Status :* ${bio?.setAt ? moment(bio.setAt.toDateString()).locale(global.locale).format('LL') : '-'}\n\n${business ? `*WhatsApp Business Stalk*\n\n*° BusinessId :* ${business.wid}\n*° Website :* ${business.website ? business.website : '-'}\n*° Email :* ${business.email ? business.email : '-'}\n*° Category :* ${business.category}\n*° Address :* ${business.address ? business.address : '-'}\n*° Timeone :* ${business.business_hours.timezone ? business.business_hours.timezone : '-'}\n*° Description* : ${business.description ? business.description : '-'}` : '*Standard WhatsApp Account*'}`
					img ? await naze.sendMessage(m.chat, { image: { url: img }, caption: wea, mentions: [num] }, { quoted: m }) : m.reply(wea)
				} catch (e) {
					m.reply('Nomer Tidak ditemukan!')
				}
			}
			break
			case 'ghstalk': case 'githubstalk': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} usernamenya`)
				try {
					const res = await fetchJson('https://api.github.com/users/' + text)
					m.reply({ image: { url: res.avatar_url }, caption: `*Username :* ${res.login}\n*Nickname :* ${res.name || 'Tidak ada'}\n*Bio :* ${res.bio || 'Tidak ada'}\n*ID :* ${res.id}\n*Node ID :* ${res.node_id}\n*Type :* ${res.type}\n*Admin :* ${res.admin ? 'Ya' : 'Tidak'}\n*Company :* ${res.company || 'Tidak ada'}\n*Blog :* ${res.blog || 'Tidak ada'}\n*Location :* ${res.location || 'Tidak ada'}\n*Email :* ${res.email || 'Tidak ada'}\n*Public Repo :* ${res.public_repos}\n*Public Gists :* ${res.public_gists}\n*Followers :* ${res.followers}\n*Following :* ${res.following}\n*Created At :* ${res.created_at} *Updated At :* ${res.updated_at}` })
				} catch (e) {
					m.reply('Username Tidak ditemukan!')
				}
			}
			break
			
			// Downloader Menu
			case 'ytmp3': case 'ytaudio': case 'ytplayaudio': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} url_youtube`)
				if (!text.includes('youtu')) return m.reply('Url Tidak Mengandung Result Dari Youtube!')
				m.react('⏳')
				try {
					const hasil = await ytMp3(text);
					await m.reply({
						audio: { url: hasil.result },
						mimetype: 'audio/mpeg',
						contextInfo: {
							externalAdReply: {
								title: hasil.title,
								body: hasil.channel,
								previewType: 'PHOTO',
								thumbnailUrl: hasil.thumb,
								mediaType: 1,
								renderLargerThumbnail: true,
								sourceUrl: text
							}
						}
					})
					setLimit(m, db)
				} catch (e) {
					try {
						const { result: hasil } = await fetchApi('/download/youtube', { url: text });
						await m.reply({
							audio: { url: hasil.download },
							mimetype: 'audio/mpeg',
							contextInfo: {
								externalAdReply: {
									title: hasil.title,
									body: hasil.quality,
									previewType: 'PHOTO',
									thumbnailUrl: hasil.thumbnail,
									mediaType: 1,
									renderLargerThumbnail: true,
									sourceUrl: text
								}
							}
						})
						setLimit(m, db)
					} catch (e) {
						m.reply(global.mess.fail);
					}
				}
			}
			break
			case 'ytmp4': case 'ytvideo': case 'ytplayvideo': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} url_youtube`)
				if (!text.includes('youtu')) return m.reply('Url Tidak Mengandung Result Dari Youtube!')
				m.react('⏳')
				let videoPath = null;
				try {
					const hasil = await ytMp4(text);
					videoPath = hasil.result;
					await m.reply({ video: { url: videoPath }, caption: `*📍Title:* ${hasil.title}\n*✏Description:* ${hasil.desc ? hasil.desc : ''}\n*🚀Channel:* ${hasil.channel}\n*🗓Upload at:* ${hasil.uploadDate}`});
					setLimit(m, db)
				} catch (e) {
					try {
						const { result: hasil } = await fetchApi('/download/youtube', { url: text, format: '360' });
						await m.reply({ video: { url: hasil.download }, caption: `*📍Title:* ${hasil.title}\n*✏Quality:* ${hasil.quality ? hasil.quality : ''}\n*⏳Duration:* ${hasil.duration}` })
						setLimit(m, db)
					} catch (e) {
						m.reply(global.mess.fail);
					}
				} finally {
					if (videoPath && fs.existsSync(videoPath)) {
						try {
							fs.unlinkSync(videoPath);
						} catch (e) {
							console.error(e);
						}
					}
				}
			}
			break
			case 'ig': case 'instagram': case 'instadl': case 'igdown': case 'igdl': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} url_instagram`)
				if (!text.includes('instagram.com')) return m.reply('Url Tidak Mengandung Result Dari Instagram!')
				m.react('⏳')
				try {
					let hasil = await fetchApi('/download/instagram2', { url: text })
					if(hasil.result?.urls?.length > 1) {
						await naze.sendAlbumMessage(m.chat, {
							album: hasil.result.urls.map(a => (a.is_video ? { video: { url: a.url }} : { image: { url: a.url }})),
							caption: hasil.result.caption
						}, { quoted: m });
					} else if(hasil.result?.urls?.length == 1) {
						m.reply({ image: { url: hasil.result.urls[0].url }, caption: hasil.result.caption });
					} else m.reply('Postingan Tidak Tersedia atau Privat!')
					setLimit(m, db)
				} catch (e) {
					console.log(e)
					m.reply(global.mess.fail)
				}
			}
			break
			case 'tiktok': case 'tiktokdown': case 'ttdown': case 'ttdl': case 'tt': case 'ttmp4': case 'ttvideo': case 'tiktokmp4': case 'tiktokvideo': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} url_tiktok`)
				if (!text.includes('tiktok.com')) return m.reply('Url Tidak Mengandung Result Dari Tiktok!')
				try {
					const hasil = await fetchApi('/download/tiktok', { url: text })
					m.react('⏳')
					if (hasil.result.download.type == "video") {
						await m.reply({ video: { url: hasil.result.download?.video?.nowm_hd || hasil.result.download?.video?.nowm }, caption: `*📍Title:* ${hasil.result.desc || '-'}\n*🕓Create At:* ${hasil.result.create_time}\n*🎃Author:* ${hasil.result.author.nickname} (@${hasil.result.author.unique_id})` });
					} else if (hasil.result.download.type == "images") {
						await naze.sendAlbumMessage(m.chat, {
							album: hasil.result.download.images.map(a => ({ image: { url: a.url }})),
							caption: `*📍Title:* ${hasil.result.desc || '-'}\n*🕓Create At:* ${hasil.result.create_time}\n*🎃Author:* ${hasil.result.author.nickname} (@${hasil.result.author.unique_id})`
						}, { quoted: m });
					} else {
						return m.reply('Url Tidak Valid!')
					}
					setLimit(m, db)
				} catch (e) {
					console.log(e)
					m.reply(global.mess.fail)
				}
			}
			break
			case 'ttmp3': case 'tiktokmp3': case 'ttaudio': case 'tiktokaudio': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} url_tiktok`)
				if (!text.includes('tiktok.com')) return m.reply('Url Tidak Mengandung Result Dari Tiktok!')
				try {
					const hasil = await fetchApi('/download/tiktok', { url: text });
					m.react('⏳')
					await m.reply({
						audio: { url: hasil.result.download.music },
						mimetype: 'audio/mpeg',
						contextInfo: {
							externalAdReply: {
								title: 'TikTok • ' + hasil.result.author.nickname,
								body: hasil.result.statistics.like + ' suka, ' + hasil.result.statistics.command + ' komentar. ' + hasil.result.desc,
								previewType: 'PHOTO',
								thumbnailUrl: hasil.result.download?.music_info?.cover_hd || hasil.result.download.music_info.cover_medium,
								mediaType: 1,
								renderLargerThumbnail: true,
								sourceUrl: text
							}
						}
					})
					setLimit(m, db)
				} catch (e) {
					m.reply(global.mess.fail)
				}
			}
			break
			case 'fb': case 'fbdl': case 'fbdown': case 'facebook': case 'facebookdl': case 'facebookdown': case 'fbdownload': case 'fbmp4': case 'fbvideo': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} url_facebook`)
				if (!text.includes('facebook.com')) return m.reply('Url Tidak Mengandung Result Dari Facebook!')
				try {
					const hasil = await fetchApi('/download/facebook', { url: text });
					if (!hasil.result.hd && !hasil.result.sd) {
						m.reply('Video Tidak ditemukan!')
					} else {
						m.react('⏳')
						await naze.sendFileUrl(m.chat, hasil.result.hd || hasil.result.sd, `*🎐Title:* ${hasil.result.title}`, m);
					}
					setLimit(m, db)
				} catch (e) {
					m.reply(global.mess.fail)
				}
			}
			break
			case 'mediafire': case 'mf': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} https://www.mediafire.com/file/xxxxxxxxx/xxxxx.zip/file`)
				if (!isUrl(args[0]) && !args[0].includes('mediafire.com')) return m.reply('Url Invalid!')
				try {
					let { result: res } = await fetchApi('/download/mediafire', { url: text })
					await naze.sendMedia(m.chat, res.link, res.filename, `*MEDIAFIRE DOWNLOADER*\n\n*${setv} Name* : ${res.filename}\n*${setv} Size* : ${res.size}`, m)
					setLimit(m, db)
				} catch (e) {
					m.reply(global.mess.fail)
				}
			}
			break
			case 'spotifydl': {
				if (!isLimit) return m.reply(global.mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} https://open.spotify.com/track/0JiVRyTJcJnmlwCZ854K4p`)
				if (!isUrl(args[0]) && !args[0].includes('open.spotify.com/track')) return m.reply('Url Invalid!')
				try {
					const { result: hasil } = await fetchApi('/download/spotify', { url: text });
					m.react('⏳')
					await m.reply({
						audio: { url: hasil.url },
						mimetype: 'audio/mpeg',
						contextInfo: {
							externalAdReply: {
								title: hasil.metadata.artists[0].name + ' • ' + hasil.metadata.name,
								body: clockString(hasil.metadata.duration_ms),
								previewType: 'PHOTO',
								thumbnailUrl: hasil.metadata.album.images[0].url,
								mediaType: 1,
								renderLargerThumbnail: true,
								sourceUrl: text
							}
						}
					})
					setLimit(m, db)
				} catch (e) {
					console.log(e)
					m.reply(global.mess.fail)
				}
			}
			break
			
			// Quotes Menu
			case 'motivasi': {
				const hasil = await fetchApi('/random/motivasi');
				m.reply(hasil.result)
			}
			break
			case 'bijak': {
				const hasil = await fetchApi('/random/bijak');
				m.reply(hasil.result)
			}
			break
			case 'dare': {
				const hasil = await fetchApi('/random/dare');
				m.reply(hasil.result)
			}
			break
			case 'quotes': {
				const { result: hasil } = await fetchApi('/random/quotes');
				m.reply(`_${hasil.quotes}_\n\n*- ${hasil.author}*`)
			}
			break
			case 'truth': {
				const hasil = await fetchApi('/random/truth');
				m.reply(`_${hasil.result}_`)
			}
			break
			case 'renungan': {
				const hasil = await fetchApi('/random/renungan');
				m.reply('', {
					contextInfo: {
						forwardingScore: 10,
						isForwarded: true,
						externalAdReply: {
							title: (m.pushName || 'Anonim'),
							thumbnailUrl: hasil.result,
							mediaType: 1,
							previewType: 'PHOTO',
							renderLargerThumbnail: true,
						}
					}
				});
			}
			break
			case 'bucin': {
				const hasil = await fetchApi('/random/bucin');
				m.reply(hasil.result)
			}
			break
			
			// Random Menu
			case 'coffe': case 'kopi': {
				try {
					await naze.sendFileUrl(m.chat, 'https://coffee.alexflipnote.dev/random', '☕ Random Coffe', m)
				} catch (e) {
					try {
						const anu = await fetchJson('https://api.sampleapis.com/coffee/hot')
						await naze.sendFileUrl(m.chat, pickRandom(anu).image, '☕ Random Coffe', m)
					} catch (e) {
						m.reply('Server Sedang Offline!')
					}
				}
			}
			break
			
			// Anime Menu
			case 'waifu': case 'neko': {
				try {
					if (!isNsfw && text === 'nsfw') return m.reply('Filter Nsfw Sedang Aktif!')
					const res = await fetchJson('https://api.waifu.pics/' + (text === 'nsfw' ? 'nsfw' : 'sfw') + '/' + command)
					await naze.sendFileUrl(m.chat, res.url, 'Random Waifu', m)
					setLimit(m, db)
				} catch (e) {
					m.reply('Server sedang offline!')
				}
			}
			break
			
			// Fun Menu
			case 'dadu': {
				let ddsa = [{ url: 'https://telegra.ph/file/9f60e4cdbeb79fc6aff7a.png', no: 1 },{ url: 'https://telegra.ph/file/797f86e444755282374ef.png', no: 2 },{ url: 'https://telegra.ph/file/970d2a7656ada7c579b69.png', no: 3 },{ url: 'https://telegra.ph/file/0470d295e00ebe789fb4d.png', no: 4 },{ url: 'https://telegra.ph/file/a9d7332e7ba1d1d26a2be.png', no: 5 },{ url: 'https://telegra.ph/file/99dcd999991a79f9ba0c0.png', no: 6 }]
				let media = pickRandom(ddsa)
				try {
					await naze.sendAsSticker(m.chat, media.url, m, { packname, author, isAvatar: 1 })
				} catch (e) {
					let anu = await fetch(media.url)
					let una = await anu.buffer()
					await naze.sendAsSticker(m.chat, una, m, { packname, author, isAvatar: 1 })
				}
			}
			break
			case 'halah': case 'hilih': case 'huluh': case 'heleh': case 'holoh': {
				if (!m.quoted && !text) return m.reply(`Kirim/reply text dengan caption ${prefix + command}`)
				let ter = command[1].toLowerCase()
				let tex = m.quoted ? m.quoted.text ? m.quoted.text : q ? q : m.text : q ? q : m.text
				m.reply(tex.replace(/[aiueo]/g, ter).replace(/[AIUEO]/g, ter.toUpperCase()))
			}
			break
			case 'bisakah': {
				if (!text) return m.reply(`Example : ${prefix + command} saya menang?`)
				let bisa = ['Bisa','Coba Saja','Pasti Bisa','Mungkin Saja','Tidak Bisa','Tidak Mungkin','Coba Ulangi','Ngimpi kah?','yakin bisa?']
				let keh = bisa[Math.floor(Math.random() * bisa.length)]
				m.reply(`*Bisakah ${text}*\nJawab : ${keh}`)
			}
			break
			case 'apakah': {
				if (!text) return m.reply(`Example : ${prefix + command} saya bisa menang?`)
				let apa = ['Iya','Tidak','Bisa Jadi','Coba Ulangi','Mungkin Saja','Mungkin Tidak','Mungkin Iya','Ntahlah']
				let kah = apa[Math.floor(Math.random() * apa.length)]
				m.reply(`*${command} ${text}*\nJawab : ${kah}`)
			}
			break
			case 'kapan': case 'kapankah': {
				if (!text) return m.reply(`Example : ${prefix + command} saya menang?`)
				let kapan = ['Besok','Lusa','Nanti','4 Hari Lagi','5 Hari Lagi','6 Hari Lagi','1 Minggu Lagi','2 Minggu Lagi','3 Minggu Lagi','1 Bulan Lagi','2 Bulan Lagi','3 Bulan Lagi','4 Bulan Lagi','5 Bulan Lagi','6 Bulan Lagi','1 Tahun Lagi','2 Tahun Lagi','3 Tahun Lagi','4 Tahun Lagi','5 Tahun Lagi','6 Tahun Lagi','1 Abad lagi','3 Hari Lagi','Bulan Depan','Ntahlah','Tidak Akan Pernah']
				let koh = kapan[Math.floor(Math.random() * kapan.length)]
				m.reply(`*${command} ${text}*\nJawab : ${koh}`)
			}
			break
			case 'siapa': case 'siapakah': {
				if (!m.isGroup) return m.reply(global.mess.group)
				if (!text) return m.reply(`Example : ${prefix + command} jawa?`)
				let member = (store.groupMetadata[m.chat] ? store.groupMetadata[m.chat].participants : m.metadata.participants).map(a => a.phoneNumber)
				let siapakh = pickRandom(member)
				m.reply(`@${siapakh.split('@')[0]}`);
			}
			break
			case 'tanyakerang': case 'kerangajaib': case 'kerang': {
				if (!text) return m.reply(`Example : ${prefix + command} boleh pinjam 100?`)
				let krng = ['Mungkin suatu hari', 'Tidak juga', 'Tidak keduanya', 'Kurasa tidak', 'Ya', 'Tidak', 'Coba tanya lagi', 'Tidak ada']
				let jwb = pickRandom(krng)
				m.reply(`*Pertanyaan : ${text}*\n*Jawab : ${jwb}*`)
			}
			break
			case 'cekmati': {
				if (!text) return m.reply(`Example : ${prefix + command} nama lu`)
				let teksnya = encodeToLetters(text);
				let data = await axios.get(`https://api.agify.io/?name=${teksnya}`).then(res => res.data).catch(e => ({ age: null }));
				let consistentAge = 0
				for (let i = 0; i < teksnya.length; i++) consistentAge += teksnya.charCodeAt(i)
				let finalAge = data.age == null ? (consistentAge % 90) + 20 : data.age
				let nameDisplay = m.mentionedJid && m.mentionedJid.length > 0 ? `@${m.mentionedJid[0].split('@')[0]}` : text
				m.reply(`Nama : ${nameDisplay}\n*Mati Pada Umur :* ${finalAge} Tahun.\n\n_Cepet Cepet Tobat Bro_\n_Soalnya Mati ga ada yang tau_`)
			}
			break
			case 'ceksifat': {
				let sifat_a = ['Bijak','Sabar','Kreatif','Humoris','Mudah bergaul','Mandiri','Setia','Jujur','Dermawan','Idealis','Adil','Sopan','Tekun','Rajin','Pemaaf','Murah hati','Ceria','Percaya diri','Penyayang','Disiplin','Optimis','Berani','Bersyukur','Bertanggung jawab','Bisa diandalkan','Tenang','Kalem','Logis']
				let sifat_b = ['Sombong','Minder','Pendendam','Sensitif','Perfeksionis','Caper','Pelit','Egois','Pesimis','Penyendiri','Manipulatif','Labil','Penakut','Vulgar','Tidak setia','Pemalas','Kasar','Rumit','Boros','Keras kepala','Tidak bijak','Pembelot','Serakah','Tamak','Penggosip','Rasis','Ceroboh','Intoleran']
				let teks = `╭──❍「 *Cek Sifat* 」❍\n│• Sifat ${text && m.mentionedJid ? text : '@' + m.sender.split('@')[0]}${(text && m.mentionedJid ? '' : (`\n│• Nama : *${text ? text : m.pushName}*` || '\n│• Nama : *Tanpa Nama*'))}\n│• Orang yang : *${pickRandom(sifat_a)}*\n│• Kekurangan : *${pickRandom(sifat_b)}*\n│• Keberanian : *${Math.floor(Math.random() * 100)}%*\n│• Kepedulian : *${Math.floor(Math.random() * 100)}%*\n│• Kecemasan : *${Math.floor(Math.random() * 100)}%*\n│• Ketakutan : *${Math.floor(Math.random() * 100)}%*\n│• Akhlak Baik : *${Math.floor(Math.random() * 100)}%*\n│• Akhlak Buruk : *${Math.floor(Math.random() * 100)}%*\n╰──────❍`
				m.reply(teks)
			}
			break
			case 'cekkhodam': {
				if (!text) return m.reply(`Example : ${prefix + command} nama lu`)
				try {
					const { result: hasil } = await fetchApi('/primbon/cekkhodam');
					m.reply(`Khodam dari *${text}* adalah *${hasil.nama}*\n_${hasil.deskripsi}_`)
				} catch (e) {
					m.reply(pickRandom(['Dokter Indosiar','Sigit Rendang','Ustadz Sinetron','Bocil epep']))
				}
			}
			break
			case 'rate': case 'nilai': {
				m.reply(`Rate Bot : *${Math.floor(Math.random() * 100)}%*`)
			}
			break
			case 'jodohku': {
				if (!m.isGroup) return m.reply(global.mess.group)
				let member = (store.groupMetadata?.[m.chat]?.participants || m.metadata?.participants || []).map(a => a.phoneNumber)
				let jodoh = pickRandom(member)
				m.reply(`👫Jodoh mu adalah\n@${m.sender.split('@')[0]} ❤ @${jodoh ? jodoh.split('@')[0] : '0'}`);
			}
			break
			case 'jadian': {
				if (!m.isGroup) return m.reply(global.mess.group)
				let member = (store.groupMetadata?.[m.chat]?.participants || m.metadata?.participants || []).map(a => a.phoneNumber)
				let jadian1 = pickRandom(member)
				let jadian2 = pickRandom(member)
				m.reply(`Ciee yang Jadian💖 Jangan lupa Donasi🗿\n@${jadian1.split('@')[0]} ❤ @${jadian2.split('@')[0]}`);
			}
			break
			case 'fitnah': {
				let [teks1, teks2, teks3] = text.split`|`
				if (!teks1 || !teks2 || !teks3) return m.reply(`Example : ${prefix + command} pesan target|pesan mu|nomer/tag target`)
				let ftelo = { key: { fromMe: false, participant: teks3.replace(/[^0-9]/g, '') + '@s.whatsapp.net', ...(m.isGroup ? { remoteJid: m.chat } : { remoteJid: teks3.replace(/[^0-9]/g, '') + '@s.whatsapp.net'})}, message: { conversation: teks1 }}
				naze.sendMessage(m.chat, { text: teks2 }, { quoted: ftelo });
			}
			break
			case 'coba': {
				let anu = ['Aku Monyet','Aku Kera','Aku Tolol','Aku Kaya','Aku Dewa','Aku Anjing','Aku Dongo','Aku Raja','Aku Sultan','Aku Baik','Aku Hitam','Aku Suki']
				await naze.sendButtonMsg(m.chat, {
					text: 'Semoga Hoki😹',
					buttons: [{
						buttonId: 'teshoki',
						buttonText: { displayText: '\n' + pickRandom(anu)},
						type: 1
					},{
						buttonId: 'cobacoba',
						buttonText: { displayText: '\n' + pickRandom(anu)},
						type: 1
					}]
				})
			}
			break
			
			// Game Menu
			case 'slot': {
				await gameSlot(naze, m, db)
			}
			break
			case 'casino': {
				await gameCasinoSolo(naze, m, prefix, db)
			}
			break
			case 'samgong': case 'kartu': {
				await gameSamgongSolo(naze, m, db)
			}
			break
			case 'rampok': case 'merampok': {
				await gameMerampok(m, db)
			}
			break
			case 'begal': {
				await gameBegal(naze, m, db)
			}
			break
			case 'suitpvp': case 'suit': {
				if (Object.values(suit).find(roof => roof.id.startsWith('suit') && [roof.p, roof.p2].includes(m.sender))) return m.reply(`Selesaikan suit mu yang sebelumnya`)
				if (m.mentionedJid[0] === m.sender) return m.reply(`Tidak bisa bermain dengan diri sendiri !`)
				if (!m.mentionedJid[0]) return m.reply(`_Siapa yang ingin kamu tantang?_\nTag orangnya..\n\nExample : ${prefix}suit @${ownerNumber[0]}`, m.chat, { mentions: [ownerNumber[0] + '@s.whatsapp.net'] })
				if (Object.values(suit).find(roof => roof.id.startsWith('suit') && [roof.p, roof.p2].includes(m.mentionedJid[0]))) return m.reply(`Orang yang kamu tantang sedang bermain suit bersama orang lain :(`)
				let caption = `_*SUIT PvP*_\n\n@${m.sender.split('@')[0]} menantang @${m.mentionedJid[0].split('@')[0]} untuk bermain suit\n\nSilahkan @${m.mentionedJid[0].split('@')[0]} untuk ketik terima/tolak`
				let id = 'suit_' + Date.now();
				suit[id] = {
					chat: caption,
					id: id,
					p: m.sender,
					p2: m.mentionedJid[0],
					status: 'wait',
					poin: 10,
					poin_lose: 10,
					timeout: 3 * 60 * 1000
				}
				m.reply(caption)
				await sleep(3 * 60 * 1000)
				if (suit[id]) {
					m.reply(`_Waktu suit habis_`)
					delete suit[id]
				}
			}
			break
			case 'delsuit': case 'deletesuit': {
				let roomnya = Object.values(suit).find(roof => roof.id.startsWith('suit') && [roof.p, roof.p2].includes(m.sender))
				if (!roomnya) return m.reply(`Kamu sedang tidak berada di room suit !`)
				delete suit[roomnya.id]
				m.reply(`Berhasil delete session room suit !`)
			}
			break
			case 'ttc': case 'ttt': case 'tictactoe': {
				if (Object.values(tictactoe).find(room => room.id.startsWith('tictactoe') && [room.game.playerX, room.game.playerO].includes(m.sender))) return m.reply(`Kamu masih didalam game!\nKetik *${prefix}del${command}* Jika Ingin Mengakhiri sesi`);
				let room = Object.values(tictactoe).find(room => room.state === 'WAITING' && (text ? room.name === text : true))
				if (room) {
					m.reply('Partner ditemukan!')
					room.o = m.chat
					room.game.playerO = m.sender
					room.state = 'PLAYING'
					if (!(room.game instanceof TicTacToe)) {
						room.game = Object.assign(new TicTacToe(room.game.playerX, room.game.playerO), room.game)
					}
					let arr = room.game.render().map(v => {
						return {X: '❌',O: '⭕',1: '1️⃣',2: '2️⃣',3: '3️⃣',4: '4️⃣',5: '5️⃣',6: '6️⃣',7: '7️⃣',8: '8️⃣',9: '9️⃣'}[v]
					})
					let str = `Room ID: ${room.id}\n\n${arr.slice(0, 3).join('')}\n${arr.slice(3, 6).join('')}\n${arr.slice(6).join('')}\n\nMenunggu @${room.game.currentTurn.split('@')[0]}\n\nKetik *nyerah* untuk menyerah dan mengakui kekalahan`
					if (room.x !== room.o) await naze.sendMessage(room.x, { text: str, mentions: parseMention(str) }, { quoted: m })
					await naze.sendMessage(room.o, { text: str, mentions: parseMention(str) }, { quoted: m })
				} else {
					room = {
						id: 'tictactoe-' + (+new Date),
						x: m.chat,
						o: '',
						game: new TicTacToe(m.sender, 'o'),
						state: 'WAITING',
					}
					if (text) room.name = text
					naze.sendMessage(m.chat, { text: 'Menunggu partner' + (text ? ` mengetik command dibawah ini ${prefix}${command} ${text}` : ''), mentions: m.mentionedJid }, { quoted: m })
					tictactoe[room.id] = room
					await sleep(300000)
					if (tictactoe[room.id]) {
						m.reply(`_Waktu ${command} habis_`)
						delete tictactoe[room.id]
					}
				}
			}
			break
			case 'delttc': case 'delttt': {
				let roomnya = Object.values(tictactoe).find(room => room.id.startsWith('tictactoe') && [room.game.playerX, room.game.playerO].includes(m.sender))
				if (!roomnya) return m.reply(`Kamu sedang tidak berada di room tictactoe !`)
				delete tictactoe[roomnya.id]
				m.reply(`Berhasil delete session room tictactoe !`)
			}
			break
			case 'tebakbom': {
				if (tebakbom[m.sender]) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				tebakbom[m.sender] = {
					petak: [0, 0, 0, 2, 0, 2, 0, 2, 0, 0].sort(() => Math.random() - 0.5),
					board: ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'],
					bomb: 3,
					lolos: 7,
					pick: 0,
					nyawa: ['❤️', '❤️', '❤️'],
				}
				await m.reply(`*TEBAK BOM*\n\n${tebakbom[m.sender].board.join("")}\n\nPilih lah nomor tersebut! dan jangan sampai terkena Bom!\nBomb : ${tebakbom[m.sender].bomb}\nNyawa : ${tebakbom[m.sender].nyawa.join("")}`);
				await sleep(120000)
				if (tebakbom[m.sender]) {
					m.reply(`_Waktu ${command} habis_`)
					delete tebakbom[m.sender];
				}
			}
			break
			case 'tekateki': {
				if (iGame(tekateki, m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				const { result: hasil } = await fetchApi('/games/tekateki');
				let { key } = await m.reply(`🎮 Teka Teki Berikut :\n\n${hasil.soal}\n\nWaktu : 60s\nHadiah *+3499*`)
				tekateki[m.chat + key.id] = {
					jawaban: hasil.jawaban.toLowerCase(),
					id: key.id
				}
				await sleep(60000)
				if (rdGame(tekateki, m.chat, key.id)) {
					m.reply('Waktu Habis\nJawaban: ' + tekateki[m.chat + key.id].jawaban)
					delete tekateki[m.chat + key.id]
				}
			}
			break
			case 'tebaklirik': {
				if (iGame(tebaklirik, m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				const { result: hasil } = await fetchApi('/games/tebaklirik');
				let { key } = await m.reply(`🎮 Tebak Lirik Berikut :\n\n${hasil.soal}\n\nWaktu : 90s\nHadiah *+4299*`)
				tebaklirik[m.chat + key.id] = {
					jawaban: hasil.jawaban.toLowerCase(),
					id: key.id
				}
				await sleep(90000)
				if (rdGame(tebaklirik, m.chat, key.id)) {
					m.reply('Waktu Habis\nJawaban: ' + tebaklirik[m.chat + key.id].jawaban)
					delete tebaklirik[m.chat + key.id]
				}
			}
			break
			case 'tebakkata': {
				if (iGame(tebakkata, m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				const { result: hasil } = await fetchApi('/games/tebakkata');
				let { key } = await m.reply(`🎮 Tebak Kata Berikut :\n\n${hasil.soal}\n\nWaktu : 60s\nHadiah *+3499*`)
				tebakkata[m.chat + key.id] = {
					jawaban: hasil.jawaban.toLowerCase(),
					id: key.id
				}
				await sleep(60000)
				if (rdGame(tebakkata, m.chat, key.id)) {
					m.reply('Waktu Habis\nJawaban: ' + tebakkata[m.chat + key.id].jawaban)
					delete tebakkata[m.chat + key.id]
				}
			}
			break
			case 'family100': {
				if (family100.hasOwnProperty(m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				const { result: hasil } = await fetchApi('/games/family100');
				let { key } = await m.reply(`🎮 Tebak Kata Berikut :\n\n${hasil.soal}\n\nWaktu : 5m\nHadiah *+3499*`)
				family100[m.chat] = {
					soal: hasil.soal,
					jawaban: hasil.jawaban,
					terjawab: Array.from(hasil.jawaban, () => false),
					id: key.id
				}
				await sleep(300000)
				if (family100.hasOwnProperty(m.chat)) {
					m.reply('Waktu Habis\nJawaban:\n- ' + family100[m.chat].jawaban.join('\n- '))
					delete family100[m.chat]
				}
			}
			break
			case 'susunkata': {
				if (iGame(susunkata, m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				const { result: hasil } = await fetchApi('/games/susunkata');
				let { key } = await m.reply(`🎮 Susun Kata Berikut :\n\n${hasil.soal}\nTipe : ${hasil.tipe}\n\nWaktu : 60s\nHadiah *+2989*`)
				susunkata[m.chat + key.id] = {
					jawaban: hasil.jawaban.toLowerCase(),
					id: key.id
				}
				await sleep(60000)
				if (rdGame(susunkata, m.chat, key.id)) {
					m.reply('Waktu Habis\nJawaban: ' + susunkata[m.chat + key.id].jawaban)
					delete susunkata[m.chat + key.id]
				}
			}
			break
			case 'tebakkimia': {
				if (iGame(tebakkimia, m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				const { result: hasil } = await fetchApi('/games/tebakkimia');
				let { key } = await m.reply(`🎮 Tebak Kimia Berikut :\n\n${hasil.unsur}\n\nWaktu : 60s\nHadiah *+3499*`)
				tebakkimia[m.chat + key.id] = {
					jawaban: hasil.lambang.toLowerCase(),
					id: key.id
				}
				await sleep(60000)
				if (rdGame(tebakkimia, m.chat, key.id)) {
					m.reply('Waktu Habis\nJawaban: ' + tebakkimia[m.chat + key.id].jawaban)
					delete tebakkimia[m.chat + key.id]
				}
			}
			break
			case 'caklontong': {
				if (iGame(caklontong, m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				const { result: hasil } = await fetchApi('/games/caklontong');
				let { key } = await m.reply(`🎮 Jawab Pertanyaan Berikut :\n\n${hasil.soal}\n\nWaktu : 60s\nHadiah *+9999*`)
				caklontong[m.chat + key.id] = {
					...hasil,
					jawaban: hasil.jawaban.toLowerCase(),
					id: key.id
				}
				await sleep(60000)
				if (rdGame(caklontong, m.chat, key.id)) {
					m.reply(`Waktu Habis\nJawaban: ${caklontong[m.chat + key.id].jawaban}\n"${caklontong[m.chat + key.id].deskripsi}"`)
					delete caklontong[m.chat + key.id]
				}
			}
			break
			case 'tebaknegara': {
				if (iGame(tebaknegara, m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				const { result: hasil } = await fetchApi('/games/tebaknegara');
				let { key } = await m.reply(`🎮 Tebak Negara Dari Tempat Berikut :\n\n*Tempat : ${hasil.tempat}*\n\nWaktu : 60s\nHadiah *+3499*`)
				tebaknegara[m.chat + key.id] = {
					jawaban: hasil.negara.toLowerCase(),
					id: key.id
				}
				await sleep(60000)
				if (rdGame(tebaknegara, m.chat, key.id)) {
					m.reply('Waktu Habis\nJawaban: ' + tebaknegara[m.chat + key.id].jawaban)
					delete tebaknegara[m.chat + key.id]
				}
			}
			break
			case 'tebakgambar': {
				if (iGame(tebakgambar, m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				const { result: hasil } = await fetchApi('/games/tebakgambar');
				let { key } = await naze.sendFileUrl(m.chat, hasil.img, `🎮 Tebak Gambar Berikut :\n\n${hasil.deskripsi}\n\nWaktu : 60s\nHadiah *+3499*`, m)
				tebakgambar[m.chat + key.id] = {
					jawaban: hasil.jawaban.toLowerCase(),
					id: key.id
				}
				await sleep(60000)
				if (rdGame(tebakgambar, m.chat, key.id)) {
					m.reply('Waktu Habis\nJawaban: ' + tebakgambar[m.chat + key.id].jawaban)
					delete tebakgambar[m.chat + key.id]
				}
			}
			break
			case 'tebakbendera': {
				if (iGame(tebakbendera, m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				const { result: hasil } = await fetchApi('/games/tebakbendera');
				let { key } = await m.reply(`🎮 Tebak Bendera Berikut :\n\n*Bendera : ${hasil.bendera}*\n\nWaktu : 60s\nHadiah *+3499*`)
				tebakbendera[m.chat + key.id] = {
					jawaban: hasil.negara.toLowerCase(),
					id: key.id
				}
				await sleep(60000)
				if (rdGame(tebakbendera, m.chat, key.id)) {
					m.reply('Waktu Habis\nJawaban: ' + tebakbendera[m.chat + key.id].jawaban)
					delete tebakbendera[m.chat + key.id]
				}
			}
			break
			case 'tebakangka': case 'butawarna': case 'colorblind': {
				if (iGame(tebakangka, m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				const { result: hasil } = await fetchApi('/random/color-blind');
				let { key } = await m.reply({
					text: `Pilih Jawaban Yang Benar!\nPilihan: ${[hasil.number, ...hasil.similar].sort(() => Math.random() - 0.5).join(', ')}`,
					contextInfo: {
						externalAdReply: {
							renderLargerThumbnail: true,
							thumbnailUrl: hasil.color_blind[0],
							body: `Level : ${hasil.lv}`,
							previewType: 0,
							mediaType: 1,
						}
					}
				});
				tebakangka[m.chat + key.id] = {
					jawaban: hasil.number,
					id: key.id
				}
				await sleep(60000)
				if (rdGame(tebakangka, m.chat, key.id)) {
					m.reply('Waktu Habis\nJawaban: ' + tebakangka[m.chat + key.id].jawaban)
					delete tebakangka[m.chat + key.id]
				}
			}
			break
			case 'kuismath': case 'math': {
				const { genMath, modes } = await import('./lib/math.js');
				const inputMode = ['noob', 'easy', 'medium', 'hard','extreme','impossible','impossible2'];
				if (iGame(kuismath, m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				if (!text) return m.reply(`Mode: ${Object.keys(modes).join(' | ')}\nExample penggunaan: ${prefix}math medium`)
				if (!inputMode.includes(text.toLowerCase())) return m.reply('Mode tidak ditemukan!')
				let result = await genMath(text.toLowerCase())
				let { key } = await m.reply(`*Berapa hasil dari: ${result.soal.toLowerCase()}*?\n\nWaktu : ${(result.waktu / 1000).toFixed(2)} detik`)
				kuismath[m.chat + key.id] = {
					jawaban: result.jawaban,
					mode: text.toLowerCase(),
					id: key.id
				}
				await sleep(kuismath, result.waktu)
				if (rdGame(m.chat + key.id)) {
					m.reply('Waktu Habis\nJawaban: ' + kuismath[m.chat + key.id].jawaban)
					delete kuismath[m.chat + key.id]
				}
			}
			break
			case 'ulartangga': case 'snakeladder': case 'ut': {
				if (!m.isGroup) return m.reply(global.mess.group)
				if (ulartangga[m.chat] && !(ulartangga[m.chat] instanceof SnakeLadder)) {
					ulartangga[m.chat] = Object.assign(new SnakeLadder(ulartangga[m.chat]), ulartangga[m.chat]);
				}
				switch(args[0]) {
					case 'create': case 'join':
					if (ulartangga[m.chat]) {
						if (Object.keys(ulartangga[m.chat].players).length > 8) return m.reply(`Jumlah Pemain Sudah Maksimal\nSilahkan Memulai Permainan\n${prefix + command} start`);
						if (ulartangga[m.chat].players.some(a => a.id == m.sender)) return m.reply('Kamu Sudah Bergabung!')
						ulartangga[m.chat].players.push({ id: m.sender, move: 0 });
						m.reply('Sukses Join Sesi Game')
					} else {
						ulartangga[m.chat] = new SnakeLadder({ id: m.chat, host: m.sender });
						ulartangga[m.chat].players.push({ id: m.sender, move: 0 });
						ulartangga[m.chat].time = Date.now();
						m.reply('Sukses Membuat Sesi Game')
					}
					break
					case 'start':
					if (!ulartangga[m.chat]) return m.reply('Tidak Ada Sesi Yang Sedang Berlangsung!')
					if (ulartangga[m.chat].players.length < 2) return m.reply('Jumlah Pemain Kurang!\nMinimal 2 Pemain!')
					if (ulartangga[m.chat].start) return m.reply('Sesi Sudah dimulai Sejak Awal!')
					if (ulartangga[m.chat].host !== m.sender) return m.reply(`Hanya Pembuat Room @${ulartangga[m.chat].host.split('@')[0]} yang bisa Memulai Sessi!`)
					let { key } = await m.reply({ image: { url: ulartangga[m.chat].map.url }, caption: `🐍🪜GAME ULAR TANGGA\n\n${ulartangga[m.chat].players.map((p, i) => `- @${p.id.split('@')[0]} (Pion ${['Merah', 'Biru Muda', 'Kuning', 'Hijau', 'Ungu', 'Jingga', 'Biru Tua', 'Putih'][i]})`).join('\n')}\n\nGiliran: @${m.sender.split('@')[0]}\n\nReply Pesan Ini untuk lanjut bermain!\nExample: roll/kocok`, mentions: ulartangga[m.chat].players.map(p => p.id)});
					ulartangga[m.chat].id = key.id
					ulartangga[m.chat].start = true
					break
					case 'leave':
					if (!ulartangga[m.chat]) return m.reply('Tidak Ada Sesi Yang Sedang Berlangsung!')
					if (!ulartangga[m.chat].players.some(a => a.id == m.sender)) return m.reply('Kamu Bukan Pemain!')
					const player = ulartangga[m.chat].players.findIndex(a => a.id == m.sender)
					if (ulartangga[m.chat].start) return m.reply('Game Sudah dimulai!\nTidak Bisa Keluar Sekarang')
					if (ulartangga[m.chat].players.length < 1 || ulartangga[m.chat].host === m.sender) {
						m.reply(ulartangga[m.chat].host === m.sender ? 'Host Meninggalkan Permainan\nPermainan dihentikan!' : 'Pemain Kurang Dari 1, Permainan dihentikan!');
						delete ulartangga[m.chat];
						break;
					}
					ulartangga[m.chat].players.splice(player, 1);
					m.reply('Sukses Meninggalkan Permainan');
					break
					case 'end':
					if (!ulartangga[m.chat]) return m.reply('Tidak Ada Sesi Yang Sedang Berlangsung!')
					if (ulartangga[m.chat]?.host !== m.sender) return m.reply(`Hanya Pembuat Room @${ulartangga[m.chat].host.split('@')[0]} yang bisa Menghapus Sessi!`)
					delete ulartangga[m.chat]
					m.reply('Berhasil Menghapus Sesi Game')
					break
					default:
					m.reply(`🐍🪜GAME ULARTANGGA\nCommand: ${prefix + command} <command>\n- create\n- join\n- start\n- leave\n- end`)
				}
			}
			break
			case 'chess': case 'catur': case 'ct': {
				const { DEFAUT_POSITION } = await import('chess.js').then(m => m.Chess);
				if (!m.isGroup) return m.reply(global.mess.group)
				if (chess[m.chat] && !(chess[m.chat] instanceof Chess)) {
					chess[m.chat] = Object.assign(new Chess(chess[m.chat].fen), chess[m.chat]);
				}
				switch(args[0]) {
					case 'start':
					if (!chess[m.chat]) return m.reply('Tidak Ada Sesi Yang Sedang Berlangsung!')
					if (!chess[m.chat].acc) return m.reply('Pemain Tidak Lengkap!')
					if (chess[m.chat].player1 !== m.sender) return m.reply('Hanya Pemain Utama Yang bisa Memulai!')
					if (chess[m.chat].turn !== m.sender && !chess[m.chat].start) {
						const encodedFen = encodeURI(chess[m.chat]._fen);
						let boardUrls = [`https://www.chess.com/dynboard?fen=${encodedFen}&size=3&coordinates=inside`,`https://www.chess.com/dynboard?fen=${encodedFen}&board=graffiti&piece=graffiti&size=3&coordinates=inside`,`https://chessboardimage.com/${encodedFen}.png`,`https://backscattering.de/web-boardimage/board.png?fen=${encodedFen}`,`https://fen2image.chessvision.ai/${encodedFen}`];
						for (let url of boardUrls) {
							try {
								const { data } = await axios.get(url, { responseType: 'arraybuffer' });
								let { key } = await m.reply({ image: data, caption: `♟️${command.toUpperCase()} GAME\n\nGiliran: @${m.sender.split('@')[0]}\n\nReply Pesan Ini untuk lanjut bermain!\nExample: from to -> b1 c3`, mentions: [m.sender] });
								chess[m.chat].start = true
								chess[m.chat].turn = m.sender
								chess[m.chat].id = key.id;
								return;
							} catch (e) {}
						}
						if (!chess[m.chat].key) {
							m.reply(`Gagal Memulai Permainan!\nGagal Mengirim Papan Permainan!`)
						}
					} else if ([chess[m.chat].player1, chess[m.chat].player2].includes(m.sender)) {
						const isPlayer2 = chess[m.chat].player2 === m.sender
						const nextPlayer = isPlayer2 ? chess[m.chat].player1 : chess[m.chat].player2;
						const encodedFen = encodeURI(chess[m.chat]._fen);
						const boardUrls = [`https://www.chess.com/dynboard?fen=${encodedFen}&size=3&coordinates=inside${!isPlayer2 ? '&flip=true' : ''}`,`https://www.chess.com/dynboard?fen=${encodedFen}&board=graffiti&piece=graffiti&size=3&coordinates=inside${!isPlayer2 ? '&flip=true' : ''}`,`https://chessboardimage.com/${encodedFen}${!isPlayer2 ? '-flip' : ''}.png`,`https://backscattering.de/web-boardimage/board.png?fen=${encodedFen}&coordinates=true&size=765${!isPlayer2 ? '&orientation=black' : ''}`,`https://fen2image.chessvision.ai/${encodedFen}/${!isPlayer2 ? '?pov=black' : ''}`];
						for (let url of boardUrls) {
							try {
								chess[m.chat].turn = chess[m.chat].turn === m.sender ? m.sender : nextPlayer;
								const { data } = await axios.get(url, { responseType: 'arraybuffer' });
								let { key } = await m.reply({ image: data, caption: `♟️CHESS GAME\n\nGiliran: @${chess[m.chat].turn.split('@')[0]}\n\nReply Pesan Ini untuk lanjut bermain!\nExample: from to -> b1 c3`, mentions: [chess[m.chat].turn] });
								chess[m.chat].id = key.id;
								break;
							} catch (e) {}
						}
					}
					break
					case 'join':
					if (chess[m.chat]) {
						if (chess[m.chat].player1 !== m.sender) {
							if (chess[m.chat].acc) return m.reply(`Pemain Sudah Terisi\nSilahkan Coba Lagi Nanti`)
							let teks = chess[m.chat].player2 === m.sender ? 'TerimaKasih Sudah Mau Bergabung' : `Karena @${chess[m.chat].player2.split('@')[0]} Tidak Merespon\nAkan digantikan Oleh @${m.sender.split('@')[0]}`
							chess[m.chat].player2 = m.sender
							chess[m.chat].acc = true
							m.reply(`${teks}\nSilahkan @${chess[m.chat].player1.split('@')[0]} Untuk Memulai Game (${prefix + command} start)`)
						} else m.reply(`Kamu Sudah Bergabung\nBiarkan Orang Lain Menjadi Lawanmu!`)
					} else m.reply('Tidak Ada Sesi Yang Sedang Berlangsung!')
					break
					case 'end': case 'leave':
					if (chess[m.chat]) {
						if (![chess[m.chat].player1, chess[m.chat].player2].includes(m.sender)) return m.reply('Hanya Pemain yang Bisa Menghentikan Permainan!')
						delete chess[m.chat]
						m.reply('Sukses Menghapus Sesi Game')
					} else m.reply('Tidak Ada Sesi Yang Sedang Berlangsung!')
					break
					case 'bot': case 'computer':
					if (chess[m.sender]) {
						delete chess[m.sender];
						return m.reply('Sukses Menghapus Sesi vs BOT')
					} else {
						const { DEFAUT_POSITION } = await import('chess.js').then(m => m.Chess);
						chess[m.sender] = new Chess(DEFAUT_POSITION);
						chess[m.sender]._fen = chess[m.sender].fen();
						chess[m.sender].turn = m.sender;
						chess[m.sender].botMode = true;
						chess[m.sender].time = Date.now();
						const encodedFen = encodeURI(chess[m.sender]._fen);
						const boardUrls = [`https://www.chess.com/dynboard?fen=${encodedFen}&size=3&coordinates=inside`,`https://www.chess.com/dynboard?fen=${encodedFen}&board=graffiti&piece=graffiti&size=3&coordinates=inside`,`https://chessboardimage.com/${encodedFen}.png`,`https://backscattering.de/web-boardimage/board.png?fen=${encodedFen}&coordinates=true&size=765`,`https://fen2image.chessvision.ai/${encodedFen}/`];
						for (let url of boardUrls) {
							try {
								const { data } = await axios.get(url, { responseType: 'arraybuffer' });
								let { key } = await m.reply({ image: data, caption: `♟️CHESS GAME\n\nGiliran: @${chess[m.sender].turn.split('@')[0]}\n\nReply Pesan Ini untuk lanjut bermain!\nExample: from to -> b1 c3`, mentions: [chess[m.sender].turn] });
								chess[m.sender].id = key.id;
								break;
							} catch (e) {}
						}
					}
					break
					default:
					if (/^@?\d+$/.test(args[0])) {
						const { DEFAUT_POSITION } = await import('chess.js').then(m => m.Chess);
						if (chess[m.chat]) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
						if (m.mentionedJid.length < 1) return m.reply('Tag Orang yang Mau diajak Bermain!')
						chess[m.chat] = new Chess(DEFAUT_POSITION);
						chess[m.chat]._fen = chess[m.chat].fen();
						chess[m.chat].player1 = m.sender
						chess[m.chat].player2 = m.mentionedJid ? m.mentionedJid[0] : null
						chess[m.chat].time = Date.now();
						chess[m.chat].turn = null
						chess[m.chat].acc = false
						m.reply(`♟️${command.toUpperCase()} GAME\n\n@${m.sender.split('@')[0]} Menantang @${m.mentionedJid[0].split('@')[0]}\nUntuk Bergabung ${prefix + command} join`)
					} else {
						m.reply(`♟️${command.toUpperCase()} GAME\n\nExample: ${prefix + command} @tag/number\n- start\n- leave\n- join\n- computer\n- end`)
					}
				}
				
			}
			break
			case 'blackjack': case 'bj': {
				let session = null;
				for (let id in blackjack) {
					if (blackjack[id].players.find(p => p.id === m.sender)) {
						session = blackjack[id];
						break;
					}
				}
				if (session && !(session instanceof Blackjack)) {
					session = Object.assign(new Blackjack(session), session)
				}
				if (blackjack[m.chat] && !(blackjack[m.chat] instanceof Blackjack)) {
					blackjack[m.chat] = Object.assign(new Blackjack(blackjack[m.chat]), blackjack[m.chat])
				}
				switch(args[0]) {
					case 'create': case 'join':
					if (!m.isGroup) return m.reply(mess.group)
					if (blackjack[m.chat] || session) {
						if (blackjack[m.chat]?.players?.some(a => a.id === m.sender)) return m.reply('Kamu Sudah Bergabung!')
						if (session) return m.reply('Kamu sudah bergabung di sesi Grup lain! Keluar dulu sebelum bergabung di sesi baru.');
						if (blackjack[m.chat].players.length > 10) return m.reply(`Jumlah Pemain Sudah Maksimal\nSilahkan Memulai Permainan\n${prefix + command} start`);
						blackjack[m.chat].players.push({ id: m.sender, cards: [] });
						m.reply('Sukses Join Game Blackjack')
					} else {
						blackjack[m.chat] = new Blackjack({ id: m.chat, host: m.sender });
						blackjack[m.chat].players.push({ id: m.sender, cards: [] });
						m.reply('Sukses Create Game Blackjack')
					}
					break
					case 'start':
					if (!m.isGroup) return m.reply(mess.group)
					if (!blackjack[m.chat]) return m.reply('Tidak Ada Sesi Game Blackjack yang Sedang Berjalan!')
					if (blackjack[m.chat]?.host !== m.sender) return m.reply(`Hanya Pembuat Room @${blackjack[m.chat].host.split('@')[0]} yang bisa Memulai Sessi!`)
					if (blackjack[m.chat].players.length < 2) return m.reply('Minimal 2 Pemain Untuk Memulai Permainan!');
					if (blackjack[m.chat].started) return m.reply('Game Sudah Dimulai Sejak Awal!')
					blackjack[m.chat].distributeCards();
					m.reply(`🃏GAME BLACKJACK♦️\nStart Card: ${blackjack[m.chat].startCard.rank + blackjack[m.chat].startCard.suit}\nDeck Count: ${blackjack[m.chat].deck.length}\n${blackjack[m.chat].players.map(a => `- @${a.id.split('@')[0]} : (${a.cards.length} kartu)`).join('\n')}\n\nCek Private Chat\nwa.me/${botNumber.split('@')[0]}`);
					for (let p of blackjack[m.chat].players) {
						const startCard = blackjack[m.chat].startCard;
						let buttons = p.cards.map(a => ({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: `${a.rank}${a.suit}`, id: `.${command} play ${a.rank}${a.suit}` })}));
						if (!blackjack[m.chat].hasMatching(p.id)) buttons.push({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: 'Minum', id: `.${command} minum` }) });
						await naze.sendListMsg(p.id, { text: `Start Card: ${startCard.rank + startCard.suit}`, footer: `${p.cards.map(c => c.rank + c.suit).join(', ')}`, buttons }, { quoted: m });
					}
					break
					case 'hit': case 'minum': {
						if (!session) return m.reply('Tidak Ada Sesi Game Blackjack yang Sedang Berjalan!')
						if (!session.started) return m.reply('Game Belum Di Mulai!')
						if (session.players.length < 2) return m.reply('Minimal 2 Pemain Untuk Memulai Permainan!');
						if (!session.players?.some(a => a.id === m.sender)) return m.reply('Kamu belum bergabung!');
						if (!args[0]) return m.reply(`Gunakan format:\n${prefix + command} play <kartu>\nExample: ${prefix + command} hit`);
						const player = session.players.find(p => p.id === m.sender);
						const hitIndex = player.cards.findIndex(c => (c.rank + c.suit) === (session.startCard.rank + session.startCard.suit));
						if (session.submitCard.some(s => s.id === m.sender) || session.skip.includes(m.sender)) {
							return m.reply('Kamu sudah bermain di ronde ini!');
						}
						if (!session.hasMatching(m.sender)) {
							if (session.deck.length) {
								const newCard = session.deck.shift();
								player.cards.push(newCard);
								await sleep(1000);
								let buttons = player.cards.map(a => ({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: `${a.rank}${a.suit}`, id: `.${command} play ${a.rank}${a.suit}` })}));
								if (!session.hasMatching(player.id)) buttons.push({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: 'Minum', id: `.${command} minum` }) });
								await naze.sendListMsg(player.id, { text: `Start Card: ${session.startCard.rank + session.startCard.suit}`, footer: `${player.cards.map(c => c.rank + c.suit).join(', ')}`, buttons }, { quoted: m });
							} else {
								let reuse = session.reuseSubmitCardsForDrinking()
								await m.reply(reuse.msg)
								if (!session.skip.find(a => a.id === player.id)) session.skip.push({ id: player.id });
								await m.reply('Deck sudah habis, kamu tidak bisa mengambil kartu. Dilewati.');
								await naze.sendText(session.id, `@${m.sender.split('@')[0]} dilewati karena deck habis.`, m);
								if ((session.submitCard.length + session.skip.length) === session.players.length) {
									const result = session.resolveRound();
									if (result) {
										await naze.sendText(session.id, result, m);
										if (session.players.length === 1) {
											await naze.sendText(session.id, `Pemain Tersisa 1 (@${session.players[0].id.split('@')[0]}), sesi Blackjack selesai.`, m);
											delete blackjack[session.id];
											return;
										}
										const leaderCards = session.players.find(a => a.id === session.leader);
										let buttons = leaderCards.cards.map(c => ({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: `${c.rank}${c.suit}`, id: `.${command} play ${c.rank}${c.suit}` })}));
										await naze.sendListMsg(session.leader, { text: 'Pilih kartu untuk memulai ronde baru', footer: leaderCards.cards.map(c => c.rank + c.suit).join(', '), buttons }, { quoted: m });
									}
								}
							}
						} else m.reply(`Kamu masih punya kartu dengan suit ${session.startCard.suit}, mainkan dulu sebelum minum!`);
						if ((session.submitCard.length + session.skip.length) === session.players.length) {
							const result = session.resolveRound();
							if (result) {
								await naze.sendText(session.id, result, m);
								if (session.players.length === 1) {
									await naze.sendText(session.id, `Pemain Tersisa 1 (@${session.players[0].id.split('@')[0]}), sesi Blackjack selesai.`, m);
									delete blackjack[session.id];
									return;
								}
								const leaderCards = session.players.find(a => a.id === session.leader);
								let buttons = leaderCards.cards.map(c => ({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: `${c.rank}${c.suit}`, id: `.${command} play ${c.rank}${c.suit}` })}));
								await naze.sendListMsg(session.leader, { text: 'Pilih kartu untuk memulai ronde baru', footer: leaderCards.cards.map(c => c.rank + c.suit).join(', '), buttons }, { quoted: m });
							}
						}
					}
					break
					case 'play': {
						if (!session) return m.reply('Tidak Ada Sesi Game Blackjack yang Sedang Berjalan!')
						if (!session.started) return m.reply('Game Belum Di Mulai!')
						if (session.players.length < 2) return m.reply('Minimal 2 Pemain Untuk Memulai Permainan!');
						if (!session.players?.some(a => a.id === m.sender)) return m.reply('Kamu belum bergabung!');
						if (!args[1]) return m.reply(`Gunakan format:\n${prefix + command} play <kartu>\nExample: ${prefix + command} play 3♥️`);
						const player = session.players.find(p => p.id === m.sender);
						const idx = player.cards.findIndex(c => normalize(c.rank + c.suit) === normalize(args[1]));
						if (idx === -1) return m.reply('Kartu tidak valid!');
						if (session.submitCard.some(s => s.id === m.sender) || session.skip.includes(m.sender)) return m.reply('Kamu sudah bermain di ronde ini!');
						const card = player.cards[idx];
						if (Object.keys(session.startCard).length) {
							if (card.suit !== session.startCard.suit) return m.reply(`Kartu tidak sesuai! Harus suit ${session.startCard.suit}`);
						} else if (m.sender !== session.leader) return m.reply('Hanya pemimpin ronde yang boleh memulai!');
						player.cards.splice(idx, 1);
						session.secondDeck.push(card);
						session.submitCard.push({ id: m.sender, card: card });
						await sleep(1000);
						if (player.cards.length === 0) {
							session.winner.push({ id: player.id });
							session.leader = '';
							session.submitCard = [];
							session.players = session.players.filter(p => p.id !== player.id);
							await naze.sendText(session.id, `@${m.sender.split('@')[0]} memenangkan permainan!\nSisa Kartu: 0`, m);
							if (session.players.length === 1) {
								await naze.sendText(session.id, `Pemain Tersisa 1 (@${session.players[0].id.split('@')[0]}), sesi Blackjack selesai.`, m);
								delete blackjack[session.id];
								return;
							}
						}
						if (Object.keys(session.startCard).length === 0) {
							session.startCard = card;
							await naze.sendText(session.id, `@${m.sender.split('@')[0]} memulai putaran dengan ${card.rank}${card.suit}`, m);
							for (let s of session.players) {
								if (s.id === session.leader) continue;
								const startCard = session.startCard;
								let buttons = s.cards.map(a => ({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: `${a.rank}${a.suit}`, id: `.${command} play ${a.rank}${a.suit}` })}));
								if (!session.hasMatching(s.id)) buttons.push({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: 'Minum', id: `.${command} minum` }) });
								await naze.sendListMsg(s.id, { text: `Start Card: ${startCard.rank + startCard.suit}`, footer: `${s.cards.map(c => c.rank + c.suit).join(', ')}`, buttons }, { quoted: m });
							}
							return;
						}
						if ((session.submitCard.length + session.skip.length) === session.players.length) {
							const result = session.resolveRound();
							if (result) {
								await naze.sendText(session.id, result, m);
								if (session.players.length === 1) {
									await naze.sendText(session.id, `Pemain Tersisa 1 (@${session.players[0].id.split('@')[0]}), sesi Blackjack selesai.`, m);
									delete blackjack[session.id];
									return;
								}
								const leaderCards = session.players.find(a => a.id === session.leader);
								let buttons = leaderCards.cards.map(c => ({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: `${c.rank}${c.suit}`, id: `.${command} play ${c.rank}${c.suit}` })}));
								await naze.sendListMsg(session.leader, { text: 'Pilih kartu untuk memulai ronde baru', footer: leaderCards.cards.map(c => c.rank + c.suit).join(', '), buttons }, { quoted: m });
							}
						}
						await m.reply(`Kamu memainkan ${card.rank}${card.suit}`);
						await naze.sendText(session.id, `@${m.sender.split('@')[0]} memainkan ${card.rank}${card.suit}`, m);
					}
					break
					case 'info':
					if (!session) return m.reply('Tidak Ada Sesi Game Blackjack yang Sedang Berjalan!')
					if (!session.players?.some(a => a.id === m.sender)) return m.reply('Kamu belum bergabung!');
					const players = session.players.map((p, i) => `${i + 1}. @${p.id.split('@')[0]} ${p.id === session.host ? '(HOST) ' : p.id === session.leader ? '(Leader)' : ''}`).join('\n');
					if (m.isGroup) {
						m.reply(`🃏INFO GAME BLACKJACK ♦️\n*Jumlah Pemain:* ${session.players.length}\n*Host:* @${session.host.split('@')[0]}\n*Status:* ${session.started ? 'Dimulai' : 'Belum Mulai'}${Object.keys(session.startCard).length > 1 ? `\n*Start Card:* ${session.startCard.rank + session.startCard.suit}` : ''}\n*Sisa Kartu Deck:* ${session.deck.length}\n\n*Daftar Pemain:*\n${players}${session.secondDeck.length ? `\n\n*Riwayat Kartu:* ${session.secondDeck.map(c => `${c.rank}${c.suit}`).join(', ')}` : ''}`)
					} else {
						const player = session.players.find(p => p.id === m.sender);
						const cards = player.cards?.map(c => `${c.rank}${c.suit}`).join(', ') || 'Belum ada kartu';
						m.reply(`🃏INFO GAME BLACKJACK ♦️\n*Jumlah Pemain:* ${session.players.length}\n*Host:* @${session.host.split('@')[0]}\n*Status:* ${session.started ? 'Dimulai' : 'Belum Mulai'}${Object.keys(session.startCard).length > 1 ? `\n*Start Card:* ${session.startCard.rank + session.startCard.suit}` : ''}\n*Sisa Kartu Deck:* ${session.deck.length}\n\n*Daftar Pemain:*\n${players}\n\n*Kartu Kamu:*\n${cards}${session.secondDeck.length ? `\n\n*Riwayat Kartu:* ${session.secondDeck.map(c => `${c.rank}${c.suit}`).join(', ')}` : ''}`)
					}
					break
					case 'end':
					if (!m.isGroup) return m.reply(mess.group)
					if (!blackjack[m.chat]) return m.reply('Tidak Ada Sesi Game Blackjack yang Sedang Berjalan!')
					if (blackjack[m.chat]?.host !== m.sender) return m.reply(`Hanya Pembuat Room @${blackjack[m.chat].host.split('@')[0]} yang bisa Menghapus Sessi!`)
					delete blackjack[m.chat]
					m.reply('Berhasil Menghapus Sesi Game Blackjack')
					break
					default:
					m.reply(`🃏GAME BLACKJACK♦️\nCommand: ${prefix + command} <command>\n- create\n- join\n- start\n- info\n- hit\n- deck\n- end`)
				}
			}
			break
			
			// Menu
			case 'panduan': case 'caradaftar': case 'guide': {
				return m.reply(buildParticipantGuide(prefix));
			}
			break
			case 'panduanowner': case 'ownerguide': {
				if (!isCreator) return m.reply(global.mess.owner);
				await m.reply(buildOwnerGuide(prefix));
				return sendAdminBack(naze, m, prefix);
			}
			break
			case 'menu': {
				if (args[0] !== 'set') return m.reply(buildMainMenu(prefix));
				if (args[0] == 'set') {
					if (!isCreator) return m.reply(mess.owner)
					if (['1','2','3'].includes(args[1])) {
						set.template = parseInt(Number(args[1]))
						m.reply('Sukses Mengubah Template Menu')
					} else m.reply(`Template Menu:\n- 1 (Button Menu)\n- 2 (List Menu)\n- 3 (Document Menu)\n\nExample: ${prefix + command} set 1`)
				} else await templateMenu(naze, set.template, m, prefix, setv, db, { locale_day, date, date_time, botNumber, author, packname, isVip, isPremium, ucapanWaktu })
			}
			break
			case 'allmenu': {
				let profile
				try {
					profile = await naze.profilePictureUrl(m.sender, 'image');
				} catch (e) {
					profile = fake.anonim
				}
				const menunya = `
╭──❍「 *USER INFO* 」❍
├ *Nama* : ${m.pushName ? m.pushName : 'Tanpa Nama'}
├ *Id* : @${m.sender.split('@')[0]}
├ *User* : ${isVip ? 'VIP' : isPremium ? 'PREMIUM' : 'FREE'}
├ *Limit* : ${isVip ? 'VIP' : db.users[m.sender].limit }
├ *Money* : ${db.users[m.sender] ? db.users[m.sender].money.toLocaleString('id-ID') : '0'}
╰─┬────❍
╭─┴─❍「 *BOT INFO* 」❍
├ *Nama Bot* : ${set?.botname || 'Naze Bot'}
├ *Powered* : @${'0@s.whatsapp.net'.split('@')[0]}
├ *Owner* : @${ownerNumber[0].split('@')[0]}
├ *Mode* : ${naze.public ? 'Public' : 'Self'}
├ *Prefix* :${set.multiprefix ? '「 MULTI-PREFIX 」' : ' *'+prefix+'*' }
├ *Premium Feature* : 🔸️
╰─┬────❍
╭─┴─❍「 *ABOUT* 」❍
├ *Date* : ${date}
├ *Day* : ${locale_day}
├ *Time* : ${date_time}
╰──────❍
╭──❍「 *BOT* 」❍
│${setv} ${prefix}profile
│${setv} ${prefix}claim
│${setv} ${prefix}buy [item] (nominal)
│${setv} ${prefix}transfer
│${setv} ${prefix}leaderboard
│${setv} ${prefix}request (text)
│${setv} ${prefix}react (emoji)
│${setv} ${prefix}tagme
│${setv} ${prefix}runtime
│${setv} ${prefix}totalfitur
│${setv} ${prefix}speed
│${setv} ${prefix}ping
│${setv} ${prefix}afk
│${setv} ${prefix}rvo (reply pesan viewone)
│${setv} ${prefix}inspect (url gc)
│${setv} ${prefix}addmsg
│${setv} ${prefix}delmsg
│${setv} ${prefix}getmsg
│${setv} ${prefix}listmsg
│${setv} ${prefix}setcmd
│${setv} ${prefix}delcmd
│${setv} ${prefix}listcmd
│${setv} ${prefix}lockcmd
│${setv} ${prefix}q (reply pesan)
│${setv} ${prefix}menfes (62xxx|fake name)
│${setv} ${prefix}confes (62xxx|fake name)
│${setv} ${prefix}roomai
│${setv} ${prefix}jadibot 🔸️
│${setv} ${prefix}stopjadibot
│${setv} ${prefix}listjadibot
│${setv} ${prefix}donasi
│${setv} ${prefix}addsewa
│${setv} ${prefix}delsewa
│${setv} ${prefix}listsewa
╰─┬────❍
╭─┴❍「 *GROUP* 」❍
│${setv} ${prefix}add (62xxx)
│${setv} ${prefix}kick (@tag/62xxx)
│${setv} ${prefix}promote (@tag/62xxx)
│${setv} ${prefix}demote (@tag/62xxx)
│${setv} ${prefix}warn (@tag/62xxx)
│${setv} ${prefix}unwarn (@tag/62xxx)
│${setv} ${prefix}setname (nama baru gc)
│${setv} ${prefix}setdesc (desk)
│${setv} ${prefix}setppgc (reply imgnya)
│${setv} ${prefix}delete (reply pesan)
│${setv} ${prefix}linkgrup
│${setv} ${prefix}revoke
│${setv} ${prefix}tagall
│${setv} ${prefix}pin
│${setv} ${prefix}unpin
│${setv} ${prefix}hidetag
│${setv} ${prefix}totag (reply pesan)
│${setv} ${prefix}listonline
│${setv} ${prefix}group set
│${setv} ${prefix}group (khusus admin)
╰─┬────❍
╭─┴❍「 *SEARCH* 」❍
│${setv} ${prefix}ytsearch (query)
│${setv} ${prefix}spotify (query)
│${setv} ${prefix}pixiv (query)
│${setv} ${prefix}pinterest (query)
│${setv} ${prefix}wallpaper (query)
│${setv} ${prefix}ringtone (query)
│${setv} ${prefix}google (query)
│${setv} ${prefix}gimage (query)
│${setv} ${prefix}npm (query)
│${setv} ${prefix}style (query)
│${setv} ${prefix}cuaca (kota)
│${setv} ${prefix}tenor (query)
│${setv} ${prefix}urban (query)
╰─┬────❍
╭─┴❍「 *DOWNLOAD* 」❍
│${setv} ${prefix}ytmp3 (url)
│${setv} ${prefix}ytmp4 (url)
│${setv} ${prefix}instagram (url)
│${setv} ${prefix}tiktok (url)
│${setv} ${prefix}tiktokmp3 (url)
│${setv} ${prefix}facebook (url)
│${setv} ${prefix}spotifydl (url)
│${setv} ${prefix}mediafire (url)
╰─┬────❍
╭─┴❍「 *QUOTES* 」❍
│${setv} ${prefix}motivasi
│${setv} ${prefix}quotes
│${setv} ${prefix}truth
│${setv} ${prefix}bijak
│${setv} ${prefix}dare
│${setv} ${prefix}bucin
│${setv} ${prefix}renungan
╰─┬────❍
╭─┴❍「 *TOOLS* 」❍
│${setv} ${prefix}get (url) 🔸️
│${setv} ${prefix}hd (reply pesan)
│${setv} ${prefix}toaudio (reply pesan)
│${setv} ${prefix}tomp3 (reply pesan)
│${setv} ${prefix}tovn (reply pesan)
│${setv} ${prefix}toimage (reply pesan)
│${setv} ${prefix}toptv (reply pesan)
│${setv} ${prefix}tourl (reply pesan)
│${setv} ${prefix}tts (textnya)
│${setv} ${prefix}toqr (textnya)
│${setv} ${prefix}brat (textnya)
│${setv} ${prefix}bratvid (textnya)
│${setv} ${prefix}ssweb (url) 🔸️
│${setv} ${prefix}sticker (send/reply img)
│${setv} ${prefix}colong (reply stiker)
│${setv} ${prefix}smeme (send/reply img)
│${setv} ${prefix}dehaze (send/reply img)
│${setv} ${prefix}colorize (send/reply img)
│${setv} ${prefix}hitamkan (send/reply img)
│${setv} ${prefix}emojimix 🙃+💀
│${setv} ${prefix}nulis
│${setv} ${prefix}readmore text1|text2
│${setv} ${prefix}qc (pesannya)
│${setv} ${prefix}translate
│${setv} ${prefix}wasted (send/reply img)
│${setv} ${prefix}triggered (send/reply img)
│${setv} ${prefix}shorturl (urlnya)
│${setv} ${prefix}gitclone (urlnya)
│${setv} ${prefix}fat (reply audio)
│${setv} ${prefix}fast (reply audio)
│${setv} ${prefix}bass (reply audio)
│${setv} ${prefix}slow (reply audio)
│${setv} ${prefix}tupai (reply audio)
│${setv} ${prefix}deep (reply audio)
│${setv} ${prefix}robot (reply audio)
│${setv} ${prefix}blown (reply audio)
│${setv} ${prefix}reverse (reply audio)
│${setv} ${prefix}smooth (reply audio)
│${setv} ${prefix}earrape (reply audio)
│${setv} ${prefix}nightcore (reply audio)
│${setv} ${prefix}getexif (reply sticker)
╰─┬────❍
╭─┴❍「 *AI* 」❍
│${setv} ${prefix}ai (query)
│${setv} ${prefix}gemini (query)
│${setv} ${prefix}glm (query)
│${setv} ${prefix}grok (query)
│${setv} ${prefix}claude (query)
│${setv} ${prefix}archipelago (query)
│${setv} ${prefix}deepseek (query)
│${setv} ${prefix}txt2img (query)
╰─┬────❍
╭─┴❍「 *ANIME* 」❍
│${setv} ${prefix}waifu
│${setv} ${prefix}neko
╰─┬────❍
╭─┴❍「 *GAME* 」❍
│${setv} ${prefix}tictactoe
│${setv} ${prefix}suit
│${setv} ${prefix}slot
│${setv} ${prefix}math (level)
│${setv} ${prefix}begal
│${setv} ${prefix}ulartangga
│${setv} ${prefix}blackjack
│${setv} ${prefix}catur
│${setv} ${prefix}casino (nominal)
│${setv} ${prefix}samgong (nominal)
│${setv} ${prefix}rampok (@tag)
│${setv} ${prefix}tekateki
│${setv} ${prefix}tebaklirik
│${setv} ${prefix}tebakkata
│${setv} ${prefix}tebakbom
│${setv} ${prefix}susunkata
│${setv} ${prefix}colorblind
│${setv} ${prefix}tebakkimia
│${setv} ${prefix}caklontong
│${setv} ${prefix}tebakangka
│${setv} ${prefix}tebaknegara
│${setv} ${prefix}tebakgambar
│${setv} ${prefix}tebakbendera
╰─┬────❍
╭─┴❍「 *FUN* 」❍
│${setv} ${prefix}coba
│${setv} ${prefix}dadu
│${setv} ${prefix}bisakah (text)
│${setv} ${prefix}apakah (text)
│${setv} ${prefix}kapan (text)
│${setv} ${prefix}siapa (text)
│${setv} ${prefix}kerangajaib (text)
│${setv} ${prefix}cekmati (nama lu)
│${setv} ${prefix}ceksifat
│${setv} ${prefix}cekkhodam (nama lu)
│${setv} ${prefix}rate (reply pesan)
│${setv} ${prefix}jodohku
│${setv} ${prefix}jadian
│${setv} ${prefix}fitnah
│${setv} ${prefix}halah (text)
│${setv} ${prefix}hilih (text)
│${setv} ${prefix}huluh (text)
│${setv} ${prefix}heleh (text)
│${setv} ${prefix}holoh (text)
╰─┬────❍
╭─┴❍「 *RANDOM* 」❍
│${setv} ${prefix}coffe
╰─┬────❍
╭─┴❍「 *STALKER* 」❍
│${setv} ${prefix}wastalk
│${setv} ${prefix}githubstalk
╰─┬────❍
╭─┴❍「 *OWNER* 」❍
│${setv} ${prefix}bot [set]
│${setv} ${prefix}setbio
│${setv} ${prefix}setppbot
│${setv} ${prefix}join
│${setv} ${prefix}leave
│${setv} ${prefix}block
│${setv} ${prefix}listblock
│${setv} ${prefix}openblock
│${setv} ${prefix}listpc
│${setv} ${prefix}listgc
│${setv} ${prefix}ban
│${setv} ${prefix}unban
│${setv} ${prefix}mute
│${setv} ${prefix}unmute
│${setv} ${prefix}creategc
│${setv} ${prefix}clearchat
│${setv} ${prefix}addprem
│${setv} ${prefix}delprem
│${setv} ${prefix}listprem
│${setv} ${prefix}addlimit
│${setv} ${prefix}adduang
│${setv} ${prefix}setbotmessages
│${setv} ${prefix}setbotauthor
│${setv} ${prefix}setbotname
│${setv} ${prefix}setbotpackname
│${setv} ${prefix}setapikey
│${setv} ${prefix}setbotlimit
│${setv} ${prefix}setbotmoney
│${setv} ${prefix}setlocale
│${setv} ${prefix}settimezone
│${setv} ${prefix}addprefix
│${setv} ${prefix}delprefix
│${setv} ${prefix}addbadword
│${setv} ${prefix}delbadword
│${setv} ${prefix}addowner
│${setv} ${prefix}delowner
│${setv} ${prefix}getmsgstore
│${setv} ${prefix}bot --settings
│${setv} ${prefix}bot settings
│${setv} ${prefix}getsession
│${setv} ${prefix}delsession
│${setv} ${prefix}delsampah
│${setv} ${prefix}upsw
│${setv} ${prefix}backup
│${setv} $
│${setv} >
│${setv} <
╰──────❍`
				await m.reply({
					document: fake.docs,
					fileName: ucapanWaktu,
					mimetype: pickRandom(fake.listfakedocs),
					fileLength: '100000000000000',
					pageCount: '999',
					caption: menunya,
					contextInfo: {
						mentionedJid: [m.sender, '0@s.whatsapp.net', ownerNumber[0] + '@s.whatsapp.net'],
						forwardingScore: 10,
						isForwarded: true,
						forwardedNewsletterMessageInfo: {
							newsletterJid: my.ch,
							serverMessageId: null,
							newsletterName: 'Join For More Info'
						},
						externalAdReply: {
							title: author,
							body: packname,
							showAdAttribution: false,
							thumbnailUrl: profile,
							mediaType: 1,
							previewType: 0,
							renderLargerThumbnail: true,
							mediaUrl: my.gh,
							sourceUrl: my.gh,
						}
					}
				})
			}
			break
			case 'botmenu': {
				m.reply(`
╭──❍「 *BOT* 」❍
│${setv} ${prefix}profile
│${setv} ${prefix}claim
│${setv} ${prefix}buy [item] (nominal)
│${setv} ${prefix}transfer
│${setv} ${prefix}leaderboard
│${setv} ${prefix}request (text)
│${setv} ${prefix}react (emoji)
│${setv} ${prefix}tagme
│${setv} ${prefix}runtime
│${setv} ${prefix}totalfitur
│${setv} ${prefix}speed
│${setv} ${prefix}ping
│${setv} ${prefix}afk
│${setv} ${prefix}rvo (reply pesan viewone)
│${setv} ${prefix}inspect (url gc)
│${setv} ${prefix}addmsg
│${setv} ${prefix}delmsg
│${setv} ${prefix}getmsg
│${setv} ${prefix}listmsg
│${setv} ${prefix}setcmd
│${setv} ${prefix}delcmd
│${setv} ${prefix}listcmd
│${setv} ${prefix}lockcmd
│${setv} ${prefix}q (reply pesan)
│${setv} ${prefix}menfes (62xxx|fake name)
│${setv} ${prefix}confes (62xxx|fake name)
│${setv} ${prefix}roomai
│${setv} ${prefix}jadibot 🔸️
│${setv} ${prefix}stopjadibot
│${setv} ${prefix}listjadibot
│${setv} ${prefix}donasi
│${setv} ${prefix}addsewa
│${setv} ${prefix}delsewa
│${setv} ${prefix}listsewa
╰──────❍`)
			}
			break
			case 'groupmenu': {
				m.reply(`
╭──❍「 *GROUP* 」❍
│${setv} ${prefix}add (62xxx)
│${setv} ${prefix}kick (@tag/62xxx)
│${setv} ${prefix}promote (@tag/62xxx)
│${setv} ${prefix}demote (@tag/62xxx)
│${setv} ${prefix}warn (@tag/62xxx)
│${setv} ${prefix}unwarn (@tag/62xxx)
│${setv} ${prefix}setname (nama baru gc)
│${setv} ${prefix}setdesc (desk)
│${setv} ${prefix}setppgc (reply imgnya)
│${setv} ${prefix}delete (reply pesan)
│${setv} ${prefix}linkgrup
│${setv} ${prefix}revoke
│${setv} ${prefix}tagall
│${setv} ${prefix}pin
│${setv} ${prefix}unpin
│${setv} ${prefix}hidetag
│${setv} ${prefix}totag (reply pesan)
│${setv} ${prefix}listonline
│${setv} ${prefix}group set
│${setv} ${prefix}group (khusus admin)
╰──────❍`)
			}
			break
			case 'searchmenu': {
				m.reply(`
╭──❍「 *SEARCH* 」❍
│${setv} ${prefix}ytsearch (query)
│${setv} ${prefix}spotify (query)
│${setv} ${prefix}pixiv (query)
│${setv} ${prefix}pinterest (query)
│${setv} ${prefix}wallpaper (query)
│${setv} ${prefix}ringtone (query)
│${setv} ${prefix}google (query)
│${setv} ${prefix}gimage (query)
│${setv} ${prefix}npm (query)
│${setv} ${prefix}style (query)
│${setv} ${prefix}cuaca (kota)
│${setv} ${prefix}tenor (query)
│${setv} ${prefix}urban (query)
╰──────❍`)
			}
			break
			case 'downloadmenu': {
				m.reply(`
╭──❍「 *DOWNLOAD* 」❍
│${setv} ${prefix}ytmp3 (url)
│${setv} ${prefix}ytmp4 (url)
│${setv} ${prefix}instagram (url)
│${setv} ${prefix}tiktok (url)
│${setv} ${prefix}tiktokmp3 (url)
│${setv} ${prefix}facebook (url)
│${setv} ${prefix}spotifydl (url)
│${setv} ${prefix}mediafire (url)
╰──────❍`)
			}
			break
			case 'quotesmenu': {
				m.reply(`
╭──❍「 *QUOTES* 」❍
│${setv} ${prefix}motivasi
│${setv} ${prefix}quotes
│${setv} ${prefix}truth
│${setv} ${prefix}bijak
│${setv} ${prefix}dare
│${setv} ${prefix}bucin
│${setv} ${prefix}renungan
╰──────❍`)
			}
			break
			case 'toolsmenu': {
				m.reply(`
╭──❍「 *TOOLS* 」❍
│${setv} ${prefix}get (url) 🔸️
│${setv} ${prefix}hd (reply pesan)
│${setv} ${prefix}toaudio (reply pesan)
│${setv} ${prefix}tomp3 (reply pesan)
│${setv} ${prefix}tovn (reply pesan)
│${setv} ${prefix}toimage (reply pesan)
│${setv} ${prefix}toptv (reply pesan)
│${setv} ${prefix}tourl (reply pesan)
│${setv} ${prefix}tts (textnya)
│${setv} ${prefix}toqr (textnya)
│${setv} ${prefix}brat (textnya)
│${setv} ${prefix}bratvid (textnya)
│${setv} ${prefix}ssweb (url) 🔸️
│${setv} ${prefix}sticker (send/reply img)
│${setv} ${prefix}colong (reply stiker)
│${setv} ${prefix}smeme (send/reply img)
│${setv} ${prefix}dehaze (send/reply img)
│${setv} ${prefix}colorize (send/reply img)
│${setv} ${prefix}hitamkan (send/reply img)
│${setv} ${prefix}emojimix 🙃+💀
│${setv} ${prefix}nulis
│${setv} ${prefix}readmore text1|text2
│${setv} ${prefix}qc (pesannya)
│${setv} ${prefix}translate
│${setv} ${prefix}wasted (send/reply img)
│${setv} ${prefix}triggered (send/reply img)
│${setv} ${prefix}shorturl (urlnya)
│${setv} ${prefix}gitclone (urlnya)
│${setv} ${prefix}fat (reply audio)
│${setv} ${prefix}fast (reply audio)
│${setv} ${prefix}bass (reply audio)
│${setv} ${prefix}slow (reply audio)
│${setv} ${prefix}tupai (reply audio)
│${setv} ${prefix}deep (reply audio)
│${setv} ${prefix}robot (reply audio)
│${setv} ${prefix}blown (reply audio)
│${setv} ${prefix}reverse (reply audio)
│${setv} ${prefix}smooth (reply audio)
│${setv} ${prefix}earrape (reply audio)
│${setv} ${prefix}nightcore (reply audio)
│${setv} ${prefix}getexif (reply sticker)
╰──────❍`)
			}
			break
			case 'aimenu': {
				m.reply(`
╭──❍「 *AI* 」❍
│${setv} ${prefix}ai (query)
│${setv} ${prefix}gemini (query)
│${setv} ${prefix}glm (query)
│${setv} ${prefix}grok (query)
│${setv} ${prefix}claude (query)
│${setv} ${prefix}archipelago (query)
│${setv} ${prefix}deepseek (query)
│${setv} ${prefix}txt2img (query)
╰──────❍`)
			}
			break
			case 'randommenu': {
				m.reply(`
╭──❍「 *RANDOM* 」❍
│${setv} ${prefix}coffe
╰──────❍`)
			}
			break
			case 'stalkermenu': {
				m.reply(`
╭──❍「 *STALKER* 」❍
│${setv} ${prefix}wastalk
│${setv} ${prefix}githubstalk
╰──────❍`)
			}
			break
			case 'animemenu': {
				m.reply(`
╭──❍「 *ANIME* 」❍
│${setv} ${prefix}waifu
│${setv} ${prefix}neko
╰──────❍`)
			}
			break
			case 'gamemenu': {
				m.reply(`
╭──❍「 *GAME* 」❍
│${setv} ${prefix}tictactoe
│${setv} ${prefix}suit
│${setv} ${prefix}slot
│${setv} ${prefix}math (level)
│${setv} ${prefix}begal
│${setv} ${prefix}ulartangga
│${setv} ${prefix}blackjack
│${setv} ${prefix}catur
│${setv} ${prefix}casino (nominal)
│${setv} ${prefix}samgong (nominal)
│${setv} ${prefix}rampok (@tag)
│${setv} ${prefix}tekateki
│${setv} ${prefix}tebaklirik
│${setv} ${prefix}tebakkata
│${setv} ${prefix}tebakbom
│${setv} ${prefix}susunkata
│${setv} ${prefix}colorblind
│${setv} ${prefix}tebakkimia
│${setv} ${prefix}caklontong
│${setv} ${prefix}tebakangka
│${setv} ${prefix}tebaknegara
│${setv} ${prefix}tebakgambar
│${setv} ${prefix}tebakbendera
╰──────❍`)
			}
			break
			case 'funmenu': {
				m.reply(`
╭──❍「 *FUN* 」❍
│${setv} ${prefix}coba
│${setv} ${prefix}dadu
│${setv} ${prefix}bisakah (text)
│${setv} ${prefix}apakah (text)
│${setv} ${prefix}kapan (text)
│${setv} ${prefix}siapa (text)
│${setv} ${prefix}kerangajaib (text)
│${setv} ${prefix}cekmati (nama lu)
│${setv} ${prefix}ceksifat
│${setv} ${prefix}cekkhodam (nama lu)
│${setv} ${prefix}rate (reply pesan)
│${setv} ${prefix}jodohku
│${setv} ${prefix}jadian
│${setv} ${prefix}fitnah
│${setv} ${prefix}halah (text)
│${setv} ${prefix}hilih (text)
│${setv} ${prefix}huluh (text)
│${setv} ${prefix}heleh (text)
│${setv} ${prefix}holoh (text)
╰──────❍`)
			}
			break
			case 'ownermenu': {
				m.reply(`
╭──❍「 *OWNER* 」❍
│${setv} ${prefix}bot [set]
│${setv} ${prefix}setbio
│${setv} ${prefix}setppbot
│${setv} ${prefix}join
│${setv} ${prefix}leave
│${setv} ${prefix}block
│${setv} ${prefix}listblock
│${setv} ${prefix}openblock
│${setv} ${prefix}listpc
│${setv} ${prefix}listgc
│${setv} ${prefix}ban
│${setv} ${prefix}unban
│${setv} ${prefix}mute
│${setv} ${prefix}unmute
│${setv} ${prefix}creategc
│${setv} ${prefix}clearchat
│${setv} ${prefix}addprem
│${setv} ${prefix}delprem
│${setv} ${prefix}listprem
│${setv} ${prefix}addlimit
│${setv} ${prefix}adduang
│${setv} ${prefix}setbotmessages
│${setv} ${prefix}setbotauthor
│${setv} ${prefix}setbotname
│${setv} ${prefix}setbotpackname
│${setv} ${prefix}setapikey
│${setv} ${prefix}setbotlimit
│${setv} ${prefix}setbotmoney
│${setv} ${prefix}setlocale
│${setv} ${prefix}settimezone
│${setv} ${prefix}addprefix
│${setv} ${prefix}delprefix
│${setv} ${prefix}addbadword
│${setv} ${prefix}delbadword
│${setv} ${prefix}addowner
│${setv} ${prefix}delowner
│${setv} ${prefix}getmsgstore
│${setv} ${prefix}bot --settings
│${setv} ${prefix}bot settings
│${setv} ${prefix}getsession
│${setv} ${prefix}delsession
│${setv} ${prefix}delsampah
│${setv} ${prefix}upsw
│${setv} ${prefix}backup
│${setv} $
│${setv} >
│${setv} <
╰──────❍`)
			}
			break

			default:
			if (budy.startsWith('>')) {
				if (!isCreator) return
				try {
					let evaled = await eval(budy.slice(2))
					if (typeof evaled !== 'string') evaled = util.inspect(evaled)
					await m.reply(evaled)
				} catch (err) {
					await m.reply(String(err))
				}
			}
			if (budy.startsWith('<')) {
				if (!isCreator) return
				try {
					let evaled = await eval(`(async () => { ${budy.slice(2)} })()`)
					if (typeof evaled !== 'string') evaled = util.inspect(evaled)
					await m.reply(evaled)
				} catch (err) {
					await m.reply(String(err))
				}
			}
			if (budy.startsWith('$')) {
				if (!isCreator) return
				if (!text) return
				exec(budy.slice(2), (err, stdout) => {
					if (err) return m.reply(`${err}`)
					if (stdout) return m.reply(stdout)
				})
			}
			if ((!isCmd || isCreator) && budy.toLowerCase() != undefined) {
				if (m.chat.endsWith('broadcast')) return
				if (!(budy.toLowerCase() in db.database)) return
				await naze.relayMessage(m.chat, db.database[budy.toLowerCase()], {})
			}
		}
	} catch (e) {
		console.log(e);
		if (e?.message?.includes('No sessions') || e?.message?.includes('ffmpeg exited with code') || e?.code === 'ERR_FR_MAX_BODY_LENGTH_EXCEEDED' || e?.message?.includes('maxBodyLength limit') || e?.message?.includes('rate-overlimit')) return;
		const errorKey = e?.code || e?.name || e?.message?.slice(0, 100) || 'unknown_error';
		const now = Date.now();
		if (!errorCache[errorKey]) errorCache[errorKey] = [];
		errorCache[errorKey] = errorCache[errorKey].filter(ts => now - ts < 600000);
		if (errorCache[errorKey].length >= 3) return;
		errorCache[errorKey].push(now);
		const isAxiosError = e?.isAxiosError || !!e?.response; 
		const statusCode = e?.response?.status || e?.statusCode || e?.data;
		const errorUrl = e?.config?.url || e?.request?.host || '';
		if (statusCode === 500) {
			m.reply('Server API Error: Terjadi gangguan pada server tujuan.');
		} else if (statusCode === 429) {
			if (errorUrl.includes('api.naze.biz.id')) {
				return m.reply('Limit Reached: ' + mess.key);
			} else m.reply('Limit Reached (Sistem/WA): Terlalu banyak permintaan.\nLog Error Telah dikirim ke Owner');
		} else if (statusCode === 403) {
			if (isAxiosError) {
				if (errorUrl.includes('api.naze.biz.id')) {
					return m.reply('Akses Khusus Premium!');
				} else m.reply('API Error: Akses ke server API ditolak (403 Forbidden).');
			} else console.log(chalk.yellowBright('[SYSTEM] Akses grup ditolak (Baileys 403 / Forbidden).'));
		} else if (statusCode === 401) {
			if (isAxiosError) {
				if (errorUrl.includes('api.naze.biz.id')) {
					return m.reply('Invalid Apikey!');
				} else m.reply('API Error: Akses ke server API ditolak (401 Unauthorized).');
			} else console.log(chalk.yellowBright('[SYSTEM] Akses ditolak (401 Unauthorized).'));
		} else m.reply('Error: ' + (e?.name || e?.code || e?.message || 'Terjadi kesalahan tidak diketahui') + '\nLog Error Telah dikirim ke Owner\n\n');
		return naze.sendFromOwner(ownerNumber, `Halo sayang, sepertinya ada yang error nih, jangan lupa diperbaiki ya\n\nVersion : *${require('./package.json').version}*\nType : *${m.type || errorKey}*\n\n*Log error:*\n\n` + util.format(e), m, { contextInfo: { isForwarded: true }})
	}
}

// ── Auto-pay helper: pilihkan grup terbaik (paling banyak isi, belum full) ──
export async function autoPayGetBestGroup(set, slot) {
  const now = Date.now();
  const grupsSlot = (set.tournamentGroups || []).filter(g => g.slot === slot);
  if (!grupsSlot.length) return null;
  // Bersihkan pending expired
  for (const g of grupsSlot) {
    if (g.pendingJoin) g.pendingJoin = g.pendingJoin.filter(p => p.expireAt > now);
  }
  // Filter yang belum full
  const available = grupsSlot.filter(g => {
    const total = (g.joined?.length || 0) + (g.pendingJoin?.length || 0);
    return total < 4;
  });
  if (!available.length) return null;
  // Pilih yang paling banyak isinya (greedy fill)
  available.sort((a, b) => {
    const ta = (a.joined?.length || 0) + (a.pendingJoin?.length || 0);
    const tb = (b.joined?.length || 0) + (b.pendingJoin?.length || 0);
    return tb - ta;
  });
  return available[0];
}

// ── Auto-pay: proses peserta masuk grup setelah pembayaran terkonfirmasi ───
export async function autoPayProcessJoin({ naze, set, senderJid, senderName, slot, orderId }) {
  const grup = await autoPayGetBestGroup(set, slot);
  if (!grup) return { ok: false, reason: 'Tidak ada grup tersedia untuk slot ' + slot };
  const grupIdx = set.tournamentGroups.findIndex(g => g.jid === grup.jid);

  // Step 1: Direct add
  let wasAdded = false;
  try {
    const addRes = await naze.groupParticipantsUpdate(grup.jid, [senderJid], 'add');
    const stat = addRes?.[0]?.status;
    if (stat !== 403 && stat !== '403') wasAdded = true;
  } catch (_) {}

  if (wasAdded) {
    // Update db
    if (!set.tournamentGroups[grupIdx].joined) set.tournamentGroups[grupIdx].joined = [];
    if (!set.tournamentGroups[grupIdx].joined.includes(senderJid)) {
      set.tournamentGroups[grupIdx].joined.push(senderJid);
      if (!set.tournamentGroups[grupIdx].participants) set.tournamentGroups[grupIdx].participants = [];
      set.tournamentGroups[grupIdx].participants.push(senderJid);
    }
    set.tournamentGroups[grupIdx].pendingJoin = (set.tournamentGroups[grupIdx].pendingJoin || []).filter(p => p.senderJid !== senderJid);
    set.tournamentGroups[grupIdx].count = set.tournamentGroups[grupIdx].joined.length + (set.tournamentGroups[grupIdx].pendingJoin?.length || 0);
    return { ok: true, method: 'direct', grup };
  }

  // Step 2: Kirim kartu undangan
  try {
    const invCode = await naze.groupInviteCode(grup.jid);
    const grpMeta = await naze.groupMetadata(grup.jid).catch(() => ({ subject: grup.name }));
    let thumb = null;
    try {
      const thumbUrl = await naze.profilePictureUrl(grup.jid, 'image').catch(() => null);
      if (thumbUrl) thumb = await getBuffer(thumbUrl).catch(() => null);
    } catch (_) {}
    const payload = {
      inviteCode,
      inviteExpiration: Math.floor(Date.now() / 1000) + 1200,
      groupJid: grup.jid,
      groupName: grpMeta.subject || grup.name,
      caption: `✅ Pembayaran *Slot ${slot}* terkonfirmasi!\nKlik *Join Group* untuk masuk ke grup turnamen.\n\n⚠️ Berlaku *20 menit* — segera klik!`
    };
    if (thumb) payload.jpegThumbnail = thumb;
    await naze.sendMessage(senderJid, { groupInviteMessage: payload });
    // Reserve slot
    if (!set.tournamentGroups[grupIdx].pendingJoin) set.tournamentGroups[grupIdx].pendingJoin = [];
    const expireAt = Date.now() + 20 * 60 * 1000;
    set.tournamentGroups[grupIdx].pendingJoin.push({ senderJid, invitedAt: Date.now(), expireAt });
    set.tournamentGroups[grupIdx].count = (set.tournamentGroups[grupIdx].joined?.length || 0) + set.tournamentGroups[grupIdx].pendingJoin.length;
    return { ok: true, method: 'invite', grup };
  } catch (_eInv) {
    return { ok: false, reason: 'Gagal kirim undangan: ' + (_eInv?.message || _eInv) };
  }
}

export default naze;
