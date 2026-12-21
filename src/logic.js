import { KADROLAR, TEAMS, POOL, MATCHES, KO } from './data.js'
import { LOGOS } from './logos.js'

export const INFO = {}
POOL.forEach(([n, c, logo]) => (INFO[n] = { g: null, c, logo: logo ? (LOGOS[logo] || logo) : undefined }))
Object.entries(TEAMS).forEach(([g, list]) => list.forEach(([n, c, logo]) => (INFO[n] = { g, c: c || INFO[n]?.c, logo: logo || INFO[n]?.logo })))
export const ALL_TEAMS = [...new Set([...POOL.map(t => t[0]), ...Object.values(TEAMS).flat().map(t => t[0])])]
export const drawDone = Object.values(TEAMS).some(l => l.length)

const DAYS = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi']
const MON = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara']
export const toDate = (s, t = '00:00') => {
  const [y, m, d] = s.split('-').map(Number), [h, mi] = t.split(':').map(Number)
  return new Date(y, m - 1, d, h, mi)
}
export const longDate = s => { if (!s) return 'Tarih açıklanacak'; const x = toDate(s); return `${x.getDate()} ${MON[x.getMonth()]} ${DAYS[x.getDay()]}` }
export const shortDate = s => { if (!s) return 'Tarih açıklanacak'; const x = toDate(s); return `${x.getDate()} ${MON[x.getMonth()]}` }
export const key = m => (m.d || '9999-99-99') + (m.t || '99:99') + String(m.n || 0).padStart(3, '0')
export const gl = g => `${g}. Grup`
export const matchLabel = m => m.lab || `${gl(m.g)} · ${m.n}. maç`
export function table(g) {
  const rows = TEAMS[g].map(([n]) => ({ n, o: 0, w: 0, dr: 0, l: 0, f: 0, a: 0, form: [] }))
  const by = Object.fromEntries(rows.map(r => [r.n, r]))
  MATCHES.filter(m => m.g == g && m.s).sort((x, y) => key(x).localeCompare(key(y))).forEach(m => {
    const H = by[m.h], A = by[m.a]
    if (!H || !A) return
    const [x, y] = m.s
    H.o++; A.o++; H.f += x; H.a += y; A.f += y; A.a += x
    if (x > y) { H.w++; A.l++; H.form.push('G'); A.form.push('M') }
    else if (x < y) { A.w++; H.l++; A.form.push('G'); H.form.push('M') }
    else { H.dr++; A.dr++; H.form.push('B'); A.form.push('B') }
  })
  rows.forEach(r => { r.p = r.w * 3 + r.dr; r.av = r.f - r.a })
  return rows.sort((x, y) => y.p - x.p || y.av - x.av || y.f - x.f || x.n.localeCompare(y.n, 'tr'))
}

export const groupDone = g => { const ms = MATCHES.filter(m => m.g == g); return ms.length > 0 && ms.every(m => m.s) }
// Eleme: berabere biten maçta p: [ev, deplasman] penaltı skoruyla kazanan belirlenir
export const winner = k => {
  if (!k || !k.s || !k.h || !k.a) return null
  const [x, y] = k.s
  if (x !== y) return x > y ? k.h : k.a
  if (k.p && k.p[0] !== k.p[1]) return k.p[0] > k.p[1] ? k.h : k.a
  return null
}
export const loser = k => { const w = winner(k); return w ? (w === k.h ? k.a : k.h) : null }
// from: ['ÇF1', 'ÇF2'] olan maçlara önceki turların galibi (loser: true ise mağlubu) otomatik yazılır
export function knockout() {
  const by = {}
  return KO.map(k => {
    const m = { ...k }
    if (k.from) {
      const src = k.from.map(id => by[id])
      const pick = x => (x ? (k.loser ? loser(x) : winner(x)) : null)
      const tag = (x, id) => `${x?.lab || id} ${k.loser ? 'mağlubu' : 'galibi'}`
      m.h = m.h || pick(src[0]); m.a = m.a || pick(src[1])
      m.lh = m.lh || tag(src[0], k.from[0]); m.la = m.la || tag(src[1], k.from[1])
    }
    if (k.id) by[k.id] = m
    return m
  })
}
const allMatches = () => [...MATCHES.map(m => ({ ...m, lab: matchLabel(m) })), ...knockout().filter(k => k.h && k.a)]

export function scorers() {
  const c = {}
  MATCHES.concat(KO).forEach(m => (m.sc || []).filter(x => x[2] !== 'kk').forEach(([n, t]) => { const k = n + '|' + t; c[k] = (c[k] || 0) + 1 }))
  return Object.entries(c).map(([k, g]) => { const [n, t] = k.split('|'); return { n, t, g } })
    .sort((x, y) => y.g - x.g || x.n.localeCompare(y.n, 'tr'))
}

export function boardMatch() {
  const all = allMatches()
  const next = all.filter(m => !m.s && m.d).sort((x, y) => key(x).localeCompare(key(y)))[0]
  const last = all.filter(m => m.s).sort((x, y) => key(y).localeCompare(key(x)))[0]
  return { m: next || last, isNext: !!next }
}

export function stats() {
  const ko = knockout()
  const pl = [...MATCHES, ...ko].filter(m => m.s)
  const goals = pl.reduce((s, m) => s + m.s[0] + m.s[1], 0)
  // Çeyrek finalde 8 takım; çeyrek, yarı final ve finalde elenenler düşülür
  const left = 8 - ko.filter(k => ['cf', 'yf', 'f'].includes(k.r) && loser(k)).length
  const stage = !MATCHES.every(m => m.s) ? 'Grup aşaması' : (ko.find(k => k.r !== '3' && !k.s)?.stage || 'Turnuva tamamlandı')
  return {
    teams: ALL_TEAMS.length, played: pl.length, total: MATCHES.length + ko.length, goals, stage,
    left,
    avg: pl.length ? (goals / pl.length).toFixed(1).replace('.', ',') : '0',
  }
}

// Bir takımın tüm maçları, istatistikleri ve golcüleri
// poz yazılmadıysa oyuncular rastgele (takıma göre sabit) dizilir: kaleci, 2 defans, 2 orta saha, 1 forvet; kalanlar yedek
const DEF_POZ = ['K', 'D', 'D', 'O', 'O', 'F']
export function lineup(squad) {
  const rows = { K: [], D: [], O: [], F: [] }, bench = []
  const manual = squad.some(p => p.poz)
  if (!manual) {
    // Mevki verilmediyse rastgele diz; takıma göre sabit kalsın diye isimlerden tohum üret
    let h = 0; squad.forEach(p => { for (const c of p.ad) h = (h * 31 + c.charCodeAt(0)) >>> 0 })
    const rnd = () => ((h = (h * 1664525 + 1013904223) >>> 0) / 4294967296)
    squad = [...squad]
    for (let i = squad.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [squad[i], squad[j]] = [squad[j], squad[i]] }
    // Kaptan kaleye ya da yedeğe düşmesin: sahada orta sahaya al
    const ci = squad.findIndex(p => p.k)
    if (ci === 0 || ci >= 6) { const t = Math.min(3 + Math.floor(rnd() * 2), squad.length - 1); [squad[ci], squad[t]] = [squad[t], squad[ci]] }
  }
  squad.forEach((p, i) => {
    const z = manual ? p.poz : DEF_POZ[i]
    if (z && rows[z]) rows[z].push(p); else bench.push(p)
  })
  return { rows, bench }
}

export function teamReport(n) {
  const all = allMatches().filter(m => m.h === n || m.a === n)
  const played = all.filter(m => m.s).sort((x, y) => key(y).localeCompare(key(x)))
  const upcoming = all.filter(m => !m.s).sort((x, y) => key(x).localeCompare(key(y)))
  const st = { o: 0, w: 0, d: 0, l: 0, f: 0, a: 0 }
  const goals = {}
  played.forEach(m => {
    const home = m.h === n, us = home ? m.s[0] : m.s[1], them = home ? m.s[1] : m.s[0]
    st.o++; st.f += us; st.a += them
    if (us > them) st.w++; else if (us < them) st.l++; else st.d++
    ;(m.sc || []).filter(x => x[1] === n && x[2] !== 'kk').forEach(([p]) => (goals[p] = (goals[p] || 0) + 1))
  })
  const g = INFO[n]?.g
  let pos = null
  if (g && TEAMS[g]?.length) { const t = table(g); const i = t.findIndex(r => r.n === n); if (i >= 0) pos = { g, i: i + 1, p: t[i].p } }
  const scorers = Object.entries(goals).map(([p, c]) => ({ p, c })).sort((a, b) => b.c - a.c || a.p.localeCompare(b.p, 'tr'))
  const squad = (KADROLAR[n] || []).map(x => typeof x === 'string' ? { ad: x } : x)
    .map(x => ({ ...x, gol: goals[x.ad] || 0 }))
  return { played, upcoming, st, scorers, pos, group: g, squad }
}
