// Tahmin ligi sunucusu (Vercel). Veriler Upstash Redis'te durur.
import { createHash } from 'node:crypto'
import { GIZLI } from '../src/data.js'
import { ALL_TEAMS } from '../src/logic.js'
import { EN_COK_GOL, adaylar, gecerli, maclar, oyAcik, puan, tahminAcik } from '../src/tahmin.js'

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL
const ANAHTAR = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN
// Önizleme sürümündeki denemeler gerçek lige karışmasın
const ON = (process.env.VERCEL_ENV === 'production' ? '' : 'deneme:') + 'fut26:'
const OYUNCU = ON + 'oyuncu', AD = ON + 'ad', TAHMIN = ON + 'tahmin', OY = ON + 'oy'

async function redis(...komutlar) {
  const r = await fetch(`${URL_}/pipeline`, {
    method: 'POST', headers: { Authorization: `Bearer ${ANAHTAR}` }, body: JSON.stringify(komutlar),
  })
  if (!r.ok) throw new Error('redis ' + r.status)
  return (await r.json()).map(x => { if (x.error) throw new Error(x.error); return x.result })
}
const ciftler = (dizi, f) => { const l = []; for (let i = 0; i < (dizi || []).length; i += 2) l.push(f(dizi[i], dizi[i + 1])); return l }
const ayir = alan => [alan.slice(0, 36), alan.slice(37)] // "kimlik|maç"
const kucuk = s => s.toLocaleLowerCase('tr')

class Hata extends Error { constructor(kod, mesaj) { super(mesaj); this.kod = kod } }

async function durum(id) {
  const [o, t, v] = await redis(['HGETALL', OYUNCU], ['HGETALL', TAHMIN], ['HGETALL', OY])
  const oyuncular = Object.fromEntries(ciftler(o, (k, x) => [k, { ...JSON.parse(x), p: 0, tam: 0, n: 0 }]))
  const tum = maclar(), by = Object.fromEntries(tum.map(m => [m.k, m]))
  const tahminler = {}, oylar = {}, dagilim = {}, adam = {}

  for (const [alan, [a, b, zaman]] of ciftler(t, (k, x) => [k, JSON.parse(x)])) {
    const [kim, k] = ayir(alan), m = by[k], kisi = oyuncular[kim]
    if (!m || !kisi) continue
    const say = gecerli(m, zaman)
    if (kim === id) tahminler[k] = { s: [a, b], gec: !say }
    if (!say) continue
    const d = (dagilim[k] ||= { n: 0, ev: 0, ber: 0, dep: 0 })
    d.n++; d[a > b ? 'ev' : a < b ? 'dep' : 'ber']++
    if (!m.s) continue
    const p = puan([a, b], m.s)
    kisi.n++; kisi.p += p; if (p === 5) kisi.tam++
    if (kim === id) tahminler[k].p = p
  }
  for (const [alan, ad] of ciftler(v, (k, x) => [k, x])) {
    const [kim, k] = ayir(alan)
    if (!by[k] || !oyuncular[kim]) continue
    if (kim === id) oylar[k] = ad
    const d = (adam[k] ||= { n: 0, oy: {} })
    d.n++; d.oy[ad] = (d.oy[ad] || 0) + 1
  }
  // Oranlar kimseyi etkilemesin: önce kendi tahminini/oyunu ver, sonra gör
  for (const k in dagilim) if (!tahminler[k] && tahminAcik(by[k])) dagilim[k] = { n: dagilim[k].n }
  for (const k in adam) if (!oylar[k] && oyAcik(by[k])) adam[k] = { n: adam[k].n }

  const gizli = new Set(GIZLI.map(kucuk))
  const liste = Object.entries(oyuncular).filter(([k, x]) => x.n && (k === id || !gizli.has(kucuk(x.ad))))
    .sort(([, a], [, b]) => b.p - a.p || b.tam - a.tam || a.ad.localeCompare(b.ad, 'tr'))
    .map(([k, x]) => ({ ad: x.ad, takim: x.takim, p: x.p, tam: x.tam, ...(k === id && { ben: true }) }))
  liste.forEach((x, i) => { const y = liste[i - 1]; x.sira = y && y.p === x.p && y.tam === x.tam ? y.sira : i + 1 })
  // Kalabalık takım haksız avantaj almasın: en iyi 5 taraftarın toplamı
  const takimlar = ALL_TEAMS.map(ad => {
    const l = liste.filter(x => x.takim === ad)
    return { ad, n: l.length, p: l.slice(0, 5).reduce((s, x) => s + x.p, 0) }
  }).filter(x => x.n).sort((a, b) => b.p - a.p || a.ad.localeCompare(b.ad, 'tr'))
  const ben = oyuncular[id]
  return {
    ben: ben ? { ad: ben.ad, takim: ben.takim } : null, kisi: Object.keys(oyuncular).length,
    tahminler, oylar, dagilim, adam, takimlar, sira: liste.filter((x, i) => i < 50 || x.ben),
  }
}

async function kayit(id, { ad, takim }, req) {
  ad = String(ad || '').normalize('NFC').trim().replace(/\s+/g, ' ')
  if (!/^[\p{L}\p{N} ._-]{2,16}$/u.test(ad)) throw new Hata(400, 'Takma ad 2-16 karakter olsun; harf ve rakam kullan.')
  if (!ALL_TEAMS.includes(takim)) throw new Hata(400, 'Tuttuğun takımı seç.')
  // Aynı bağlantıdan seri hesap açılmasın. Kampüs Wi-Fi'ı ortak olduğu için sınır geniş.
  const ip = createHash('sha256').update(String(req.headers['x-forwarded-for'] || '').split(',')[0]).digest('hex').slice(0, 16)
  const sayac = `${ON}ip:${ip}`
  const [n] = await redis(['INCR', sayac], ['EXPIRE', sayac, 3600])
  if (n > 80) throw new Hata(429, 'Bu bağlantıdan çok fazla kayıt oldu. Bir saat sonra dene.')
  const [aldi, sahibi] = await redis(['HSETNX', AD, kucuk(ad), id], ['HGET', AD, kucuk(ad)])
  if (!aldi && sahibi !== id) throw new Hata(409, 'Bu takma ad alınmış, başka bir tane dene.')
  await redis(['HSETNX', OYUNCU, id, JSON.stringify({ ad, takim })])
}

async function isle(id, g, req) {
  const [var_] = await redis(['HEXISTS', OYUNCU, id])
  if (g.is === 'kayit') { if (!var_) await kayit(id, g, req); return }
  if (!var_) throw new Hata(401, 'Önce takma ad seç.')
  const m = maclar().find(x => x.k === g.mac)
  if (!m) throw new Hata(404, 'Maç bulunamadı.')
  if (g.is === 'tahmin') {
    if (!tahminAcik(m)) throw new Hata(409, 'Bu maçın tahminleri kapandı.')
    const s = g.s
    if (!Array.isArray(s) || s.length !== 2 || !s.every(x => Number.isInteger(x) && x >= 0 && x <= EN_COK_GOL)) throw new Hata(400, `Skor 0 ile ${EN_COK_GOL} arasında olmalı.`)
    await redis(['HSET', TAHMIN, `${id}|${m.k}`, JSON.stringify([...s, Date.now()])])
  } else if (g.is === 'oy') {
    if (!oyAcik(m)) throw new Hata(409, 'Bu maçın oylaması kapandı.')
    if (!adaylar(m).some(t => t.oyuncular.includes(g.oyuncu))) throw new Hata(400, 'Oyuncu bulunamadı.')
    await redis(['HSET', OY, `${id}|${m.k}`, g.oyuncu])
  } else throw new Hata(400, 'Geçersiz istek.')
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  if (!URL_ || !ANAHTAR) return res.status(503).json({ hata: 'kurulmadi' })
  try {
    const id = String(req.headers['x-oyuncu'] || '')
    if (!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(id)) throw new Hata(400, 'Geçersiz kimlik.')
    if (req.method === 'POST') await isle(id, req.body || {}, req)
    else if (req.method !== 'GET') throw new Hata(405, 'Geçersiz istek.')
    return res.status(200).json(await durum(id))
  } catch (e) {
    if (e instanceof Hata) return res.status(e.kod).json({ hata: e.message })
    console.error(e)
    return res.status(500).json({ hata: 'Bir sorun oldu, birazdan tekrar dene.' })
  }
}
