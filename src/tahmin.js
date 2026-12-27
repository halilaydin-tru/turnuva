// Tahmin ligi ve maçın adamı kuralları. Hem site hem sunucu (api/oyun.js) bunu kullanır.
import { KADROLAR, MATCHES } from './data.js'
import { knockout, matchLabel } from './logic.js'

export const OY_GUN = 5 // maçın adamı oylaması maçtan sonra kaç gün açık kalır
export const EN_COK_GOL = 30

export const maclar = () => [
  ...MATCHES.map(m => ({ ...m, k: 'G' + m.n, lab: matchLabel(m) })),
  ...knockout().map(m => ({ ...m, k: m.id || m.lab })),
].filter(m => m.h && m.a)

// Maç saati Türkiye saatidir; sunucu başka saat diliminde çalışsa da şaşmasın
const an = (d, t) => new Date(`${d}T${t}:00+03:00`).getTime()
export const baslama = m => (m.d && m.t ? an(m.d, m.t) : null)

export const tahminAcik = (m, simdi = Date.now()) => !m.s && (!baslama(m) || simdi < baslama(m))
// Saat sonradan girilse bile maç başladıktan sonra yapılan tahmin sayılmaz
export const gecerli = (m, zaman) => !baslama(m) || zaman < baslama(m)

export const oyBitis = m => (m.d ? an(m.d, m.t || '23:59') + OY_GUN * 864e5 : null)
// Hükmen biten maçta (golcü yok) oylama olmaz
export const oylanir = m => !!m.s && !!m.sc?.length
export const oyAcik = (m, simdi = Date.now()) => oylanir(m) && (!oyBitis(m) || simdi < oyBitis(m))

export const adaylar = m => [m.h, m.a].map(t => ({
  t,
  oyuncular: [...new Set([
    ...(KADROLAR[t] || []).map(x => x.ad || x),
    ...(m.sc || []).filter(x => x[1] === t && x[2] !== 'kk').map(x => x[0]),
  ])],
}))

// Tam skor 5 · doğru sonuç ve gol farkı 3 · doğru sonuç 2. Penaltılar sayılmaz.
export function puan([a, b], [x, y]) {
  if (a === x && b === y) return 5
  if (Math.sign(a - b) !== Math.sign(x - y)) return 0
  return a - b === x - y ? 3 : 2
}
