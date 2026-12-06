// TEST DOSYASI - denemeden sonra asıl data.js'yi geri yükle
// ================== TURNUVA VERİSİ ==================
// Skor girmek için ilgili maçın s alanını [ev, deplasman] yap.
// Golcüler: sc: [["İsim", "Takım"], ...]
// Tarihi belli olmayan maçlarda d ve t null kalır; saha bulununca doldur.

export const VENUE = 'Üst saha'
export const TOTAL_TEAMS = 12

// [takım adı, renk, logo]
export const POOL = [
  ['Körfez Spor', '#1f9d4f', 'logos/korfez-spor.png'],
  ['AI Madrid', '#1f4fa0', 'logos/ai-madrid-v2.png'],
  ['Gama Spor', '#b8892e', 'logos/gama-spor-v2.png'],
  ['Mathcelona', '#a50044', 'logos/mathcelona.png'],
  ['Ottoman', '#a3151f', 'logos/ottoman.png'],
  ['Lojistiko Madrid', '#1f3f8f', 'logos/lojistiko-madrid-v2.png'],
  ['Alkolik Bilbao', '#7b1f3a', 'logos/alkolik-bilbao-v2.png'],
  ['Texas', '#1b7a2e', 'logos/texas.png'],
  ['Haramboll FC', '#1f3a6b', 'logos/haramboll.png'],
  ['Turizm 61 FK', '#7a1f2b', 'logos/turizm-61.png'],
  ['Gökbörü', '#2f5d50', 'logos/gokboru.png'],
  ['Hacılar United', '#23407e', 'logos/hacilar-united.png'],
]

// Gruplar (renk ve logo POOL'dan gelir)
export const TEAMS = {
  1: [['Hacılar United'], ['Lojistiko Madrid'], ['Texas'], ['Turizm 61 FK']],
  2: [['Alkolik Bilbao'], ['Haramboll FC'], ['Mathcelona'], ['Gökbörü']],
  3: [['Gama Spor'], ['Ottoman'], ['AI Madrid'], ['Körfez Spor']],
}

// n: maç numarası · g: grup · d: tarih · t: saat · s: skor (null = oynanmadı)
export const MATCHES = [
  { n: 1, g: 3, d: '2026-12-09', t: '21:00', h: 'Gama Spor', a: 'Körfez Spor', s: [2, 1], sc: [['Test Oyuncu', 'Gama Spor'], ['Test Oyuncu', 'Gama Spor'], ['Deneme Oyuncu', 'Körfez Spor']] },
  { n: 2, g: 1, d: '2026-12-10', t: '18:00', h: 'Hacılar United', a: 'Texas', s: null },
  { n: 3, g: 1, d: '2026-12-10', t: '19:00', h: 'Turizm 61 FK', a: 'Lojistiko Madrid', s: null },
  { n: 4, g: 2, d: '2026-12-10', t: '20:00', h: 'Alkolik Bilbao', a: 'Gökbörü', s: null },
  { n: 5, g: 3, d: '2026-12-11', t: '21:00', h: 'AI Madrid', a: 'Ottoman', s: null },
  { n: 6, g: 1, d: '2026-12-12', t: '18:00', h: 'Turizm 61 FK', a: 'Texas', s: null },
  { n: 7, g: 2, d: '2026-12-12', t: '19:00', h: 'Gökbörü', a: 'Haramboll FC', s: null },
  { n: 8, g: 2, d: '2026-12-12', t: '20:00', h: 'Mathcelona', a: 'Alkolik Bilbao', s: null },
  { n: 9, g: 1, d: '2026-12-12', t: '21:00', h: 'Hacılar United', a: 'Lojistiko Madrid', s: null },
  { n: 10, g: 2, d: '2026-12-13', t: '18:00', h: 'Haramboll FC', a: 'Mathcelona', s: null },
  { n: 11, g: 3, d: '2026-12-13', t: '19:00', h: 'AI Madrid', a: 'Gama Spor', s: null },
  { n: 12, g: 3, d: '2026-12-13', t: '20:00', h: 'Körfez Spor', a: 'Ottoman', s: null },
  { n: 13, g: 1, d: '2026-12-13', t: '21:00', h: 'Turizm 61 FK', a: 'Hacılar United', s: null },
  // Saha bulundukça bu sırayla oynanacak
  { n: 14, g: 2, d: null, t: null, h: 'Alkolik Bilbao', a: 'Haramboll FC', s: null },
  { n: 15, g: 1, d: null, t: null, h: 'Lojistiko Madrid', a: 'Texas', s: null },
  { n: 16, g: 3, d: null, t: null, h: 'Ottoman', a: 'Gama Spor', s: null },
  { n: 17, g: 2, d: null, t: null, h: 'Gökbörü', a: 'Mathcelona', s: null },
  { n: 18, g: 3, d: null, t: null, h: 'Körfez Spor', a: 'AI Madrid', s: null },
]

// Eleme maçları: format açıklanınca buraya ekle. Örnek:
// { lab: 'Çeyrek final 1', d: '2026-12-20', t: '18:00', h: 'Texas', a: 'Ottoman', s: null, sc: [] },
export const KO = []
