// ================== TURNUVA VERİSİ ==================
// Skor girmek için ilgili maçın s alanını [ev, deplasman] yap.
// Golcüler: sc: [["İsim", "Takım"], ...]
// Kendi kalesine gol: ["İsim (k.k.)", "golü kazanan takım", "kk"] (gol krallığına sayılmaz)
// Tarihi belli olmayan maçlarda d ve t null kalır; saha bulununca doldur.

export const VENUE = 'Üst saha'
export const TOTAL_TEAMS = 12

// Tahmin liginde sıralamadan gizlenecek takma adlar (uygunsuz isimler için): ['isim1', 'isim2']
export const GIZLI = []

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
  { n: 1, g: 3, d: '2026-12-08', t: '21:00', h: 'Körfez Spor', a: 'AI Madrid', s: [5, 13],
    sc: [['Mert Dedeoğlu', 'Körfez Spor'], ['Mahamat Goni', 'Körfez Spor'], ['Mahamat Goni', 'Körfez Spor'], ['Mahamat Goni', 'Körfez Spor'], ['Mahamat Goni', 'Körfez Spor'], ['Berat Yılmaz', 'AI Madrid'], ['Berat Yılmaz', 'AI Madrid'], ['Berat Yılmaz', 'AI Madrid'], ['Berat Yılmaz', 'AI Madrid'], ['Berat Yılmaz', 'AI Madrid'], ['Berat Yılmaz', 'AI Madrid'], ['Berat Yılmaz', 'AI Madrid'], ['Melih Kaymakçı', 'AI Madrid'], ['Melih Kaymakçı', 'AI Madrid'], ['Melih Kaymakçı', 'AI Madrid'], ['Melih Kaymakçı', 'AI Madrid'], ['Arda Şen', 'AI Madrid'], ['Mustafa Akyazıcı', 'AI Madrid']] },
  { n: 2, g: 2, d: '2026-12-09', t: '21:00', h: 'Mathcelona', a: 'Alkolik Bilbao', s: [10, 10],
    sc: [['Utku Enes Demirer', 'Mathcelona'], ['Utku Enes Demirer', 'Mathcelona'], ['Utku Enes Demirer', 'Mathcelona'], ['Utku Enes Demirer', 'Mathcelona'], ['İsmail Adıyaman', 'Mathcelona'], ['İsmail Adıyaman', 'Mathcelona'], ['Batuhan Turupçu', 'Mathcelona'], ['Batuhan Turupçu', 'Mathcelona'], ['Batuhan Turupçu', 'Mathcelona'], ['Arhan Topaloğlu', 'Mathcelona'], ['Ege Değerli', 'Alkolik Bilbao'], ['Ege Değerli', 'Alkolik Bilbao'], ['Ege Değerli', 'Alkolik Bilbao'], ['Ege Değerli', 'Alkolik Bilbao'], ['Hasan Efe Bostan', 'Alkolik Bilbao'], ['Hasan Efe Bostan', 'Alkolik Bilbao'], ['Hasan Efe Bostan', 'Alkolik Bilbao'], ['Hasan Efe Bostan', 'Alkolik Bilbao'], ['Hasan Efe Bostan', 'Alkolik Bilbao'], ['Hasan Efe Bostan', 'Alkolik Bilbao']] },
  { n: 3, g: 2, d: '2026-12-10', t: '18:00', h: 'Alkolik Bilbao', a: 'Gökbörü', s: [10, 5],
    sc: [['Ege Değerli', 'Alkolik Bilbao'], ['Ege Değerli', 'Alkolik Bilbao'], ['Ege Değerli', 'Alkolik Bilbao'], ['Ege Değerli', 'Alkolik Bilbao'], ['Ege Değerli', 'Alkolik Bilbao'], ['Ege Değerli', 'Alkolik Bilbao'], ['Hasan Efe Bostan', 'Alkolik Bilbao'], ['Hasan Efe Bostan', 'Alkolik Bilbao'], ['Hasan Efe Bostan', 'Alkolik Bilbao'], ['Akın Alp Kandemir', 'Alkolik Bilbao'], ['Samed Sevinç', 'Gökbörü'], ['Mert Karaman', 'Gökbörü'], ['Mert Karaman', 'Gökbörü'], ['Mert Karaman', 'Gökbörü'], ['Efe Yılmaz', 'Gökbörü']] },
  { n: 4, g: 3, d: '2026-12-10', t: '19:00', h: 'Ottoman', a: 'Gama Spor', s: [4, 4],
    sc: [['Ebubekir Burak', 'Ottoman'], ['Vedat Karakuyu', 'Ottoman'], ['Vedat Karakuyu', 'Ottoman'], ['Emre Uzunhaliloğlu', 'Ottoman'], ['Miraç Köroğlu', 'Gama Spor'], ['Miraç Köroğlu', 'Gama Spor'], ['Miraç Köroğlu', 'Gama Spor'], ['Mustafa Hazar Aydın', 'Gama Spor']] },
  { n: 5, g: 1, d: '2026-12-10', t: '20:00', h: 'Hacılar United', a: 'Lojistiko Madrid', s: [7, 10],
    sc: [['Muhammet Emir Pinal', 'Hacılar United'], ['Muhammet Emir Pinal', 'Hacılar United'], ['Ahmet Eren Yazıcı', 'Hacılar United'], ['Ahmet Eren Yazıcı', 'Hacılar United'], ['Ahmet Eren Yazıcı', 'Hacılar United'], ['Ahmet Eren Yazıcı', 'Hacılar United'], ['Taha Çakır', 'Hacılar United'], ['Kaan Tekin', 'Lojistiko Madrid'], ['Kaan Tekin', 'Lojistiko Madrid'], ['Kaan Tekin', 'Lojistiko Madrid'], ['Kaan Tekin', 'Lojistiko Madrid'], ['Kaan Tekin', 'Lojistiko Madrid'], ['Kaan Tekin', 'Lojistiko Madrid'], ['Muhammed Gözel', 'Lojistiko Madrid'], ['Muhammed Gözel', 'Lojistiko Madrid'], ['Volkan Yeşilyurt', 'Lojistiko Madrid'], ['Volkan Yeşilyurt', 'Lojistiko Madrid']] },
  { n: 6, g: 2, d: '2026-12-11', t: '21:00', h: 'Haramboll FC', a: 'Mathcelona', s: [5, 11],
    sc: [['Metehan Bulut', 'Haramboll FC'], ['Metehan Bulut', 'Haramboll FC'], ['Şerafettin Muhammet Hacıibrahimoğlu', 'Haramboll FC'], ['Mahmut Mert Balek', 'Haramboll FC'], ['Mustafa Kaya', 'Haramboll FC'], ['İsmail Adıyaman', 'Mathcelona'], ['İsmail Adıyaman', 'Mathcelona'], ['İsmail Adıyaman', 'Mathcelona'], ['Utku Enes Demirer', 'Mathcelona'], ['Utku Enes Demirer', 'Mathcelona'], ['Utku Enes Demirer', 'Mathcelona'], ['Ahmet Furkan Kasap', 'Mathcelona'], ['Ahmet Furkan Kasap', 'Mathcelona'], ['Batuhan Turupçu', 'Mathcelona'], ['Batuhan Turupçu', 'Mathcelona'], ['Mahmut Mert Balek (k.k.)', 'Mathcelona', 'kk']] },
  { n: 7, g: 3, d: '2026-12-12', t: '18:00', h: 'Gama Spor', a: 'Körfez Spor', s: [14, 3],
    sc: [['Muhammet Furkan Ak', 'Gama Spor'], ['Tunahan Kobal', 'Gama Spor'], ['Tunahan Kobal', 'Gama Spor'], ['Tunahan Kobal', 'Gama Spor'], ['Tunahan Kobal', 'Gama Spor'], ['Tunahan Kobal', 'Gama Spor'], ['Tunahan Kobal', 'Gama Spor'], ['Tunahan Kobal', 'Gama Spor'], ['Mustafa Hazar Aydın', 'Gama Spor'], ['Mustafa Hazar Aydın', 'Gama Spor'], ['Mustafa Hazar Aydın', 'Gama Spor'], ['Kutluhan Miraç Balkaya', 'Gama Spor'], ['Kutluhan Miraç Balkaya', 'Gama Spor'], ['Rüstem Bektaş', 'Gama Spor'], ['Tolgahan Keskin', 'Körfez Spor'], ['Tolgahan Keskin', 'Körfez Spor'], ['Kaan Karataş', 'Körfez Spor']] },
  { n: 8, g: 1, d: '2026-12-12', t: '19:00', h: 'Turizm 61 FK', a: 'Lojistiko Madrid', s: [7, 6],
    sc: [['İsmail Hayal', 'Turizm 61 FK'], ['İsmail Hayal', 'Turizm 61 FK'], ['Enes Birinci', 'Turizm 61 FK'], ['Enes Birinci', 'Turizm 61 FK'], ['Göktan Akyüz', 'Turizm 61 FK'], ['Muhammed Gözel', 'Lojistiko Madrid'], ['Muhammed Gözel', 'Lojistiko Madrid'], ['Kaan Tekin', 'Lojistiko Madrid'], ['Kaan Tekin', 'Lojistiko Madrid'], ['Kaan Tekin', 'Lojistiko Madrid'], ['Can Teker', 'Lojistiko Madrid'], ['Can Teker (k.k.)', 'Turizm 61 FK', 'kk'], ['Berke Küçük (k.k.)', 'Turizm 61 FK', 'kk']] },
  { n: 9, g: 1, d: '2026-12-12', t: '20:00', h: 'Hacılar United', a: 'Texas', s: [2, 14],
    sc: [['Muhammed İbiş', 'Hacılar United'], ['Ahmet Eren Yazıcı', 'Hacılar United'], ['Özgür Türkmen', 'Texas'], ['Özgür Türkmen', 'Texas'], ['Özgür Türkmen', 'Texas'], ['Özgür Türkmen', 'Texas'], ['Özgür Türkmen', 'Texas'], ['Özgür Türkmen', 'Texas'], ['Özgür Türkmen', 'Texas'], ['Emir Adem Akın', 'Texas'], ['Emir Adem Akın', 'Texas'], ['Emir Adem Akın', 'Texas'], ['Emir Adem Akın', 'Texas'], ['Ozan Uçar', 'Texas'], ['Gökdeniz Çubukçu', 'Texas'], ['Gökdeniz Çubukçu', 'Texas']] },
  { n: 10, g: 2, d: '2026-12-13', t: '17:00', h: 'Gökbörü', a: 'Haramboll FC', s: [3, 7],
    sc: [['Eren Tümkaya', 'Gökbörü'], ['Mert Karaman', 'Gökbörü'], ['Samed Sevinç', 'Gökbörü'], ['Metehan Bulut', 'Haramboll FC'], ['Metehan Bulut', 'Haramboll FC'], ['Metehan Bulut', 'Haramboll FC'], ['Şerafettin Muhammet Hacıibrahimoğlu', 'Haramboll FC'], ['Şerafettin Muhammet Hacıibrahimoğlu', 'Haramboll FC'], ['Mustafa Kaya', 'Haramboll FC'], ['Mustafa Kaya', 'Haramboll FC']] },
  { n: 11, g: 3, d: '2026-12-13', t: '18:00', h: 'AI Madrid', a: 'Ottoman', s: [10, 6],
    sc: [['Melih Kaymakçı', 'AI Madrid'], ['Berat Yılmaz', 'AI Madrid'], ['Berat Yılmaz', 'AI Madrid'], ['Berat Yılmaz', 'AI Madrid'], ['Berat Yılmaz', 'AI Madrid'], ['Berat Yılmaz', 'AI Madrid'], ['Berat Yılmaz', 'AI Madrid'], ['Mustafa Akyazıcı', 'AI Madrid'], ['Mustafa Akyazıcı', 'AI Madrid'], ['Mustafa Akyazıcı', 'AI Madrid'], ['Ebubekir Burak', 'Ottoman'], ['Ebubekir Burak', 'Ottoman'], ['Ebubekir Burak', 'Ottoman'], ['Ebubekir Burak', 'Ottoman'], ['Ömer Ocak', 'Ottoman'], ['Vedat Karakuyu', 'Ottoman']] },
  { n: 12, g: 1, d: '2026-12-14', t: '21:00', h: 'Turizm 61 FK', a: 'Texas', s: [5, 7],
    sc: [['Enes Birinci', 'Turizm 61 FK'], ['Enes Birinci', 'Turizm 61 FK'], ['Enes Birinci', 'Turizm 61 FK'], ['Halit Karadeniz', 'Turizm 61 FK'], ['Halit Karadeniz', 'Turizm 61 FK'], ['Özgür Türkmen', 'Texas'], ['Özgür Türkmen', 'Texas'], ['Özgür Türkmen', 'Texas'], ['Emir Adem Akın', 'Texas'], ['Emir Adem Akın', 'Texas'], ['Emir Adem Akın', 'Texas'], ['Baran Kılıf (k.k.)', 'Texas', 'kk']] },
  { n: 13, g: 3, d: '2026-12-15', t: '18:00', h: 'Körfez Spor', a: 'Ottoman', s: [0, 3], sc: [] }, // Körfez maça çıkmadı, hükmen 0-3
  { n: 14, g: 2, d: '2026-12-15', t: '19:00', h: 'Gökbörü', a: 'Mathcelona', s: [8, 10],
    sc: [['Mert Karaman', 'Gökbörü'], ['Mert Karaman', 'Gökbörü'], ['Mert Karaman', 'Gökbörü'], ['Mert Karaman', 'Gökbörü'], ['Efe Yılmaz', 'Gökbörü'], ['Efe Yılmaz', 'Gökbörü'], ['Eren Tümkaya', 'Gökbörü'], ['Eren Tümkaya', 'Gökbörü'], ['İsmail Adıyaman', 'Mathcelona'], ['İsmail Adıyaman', 'Mathcelona'], ['Ahmet Furkan Kasap', 'Mathcelona'], ['Ahmet Furkan Kasap', 'Mathcelona'], ['Utku Enes Demirer', 'Mathcelona'], ['Utku Enes Demirer', 'Mathcelona'], ['Utku Enes Demirer', 'Mathcelona'], ['Utku Enes Demirer', 'Mathcelona'], ['Batuhan Turupçu', 'Mathcelona'], ['Efe Yılmaz (k.k.)', 'Mathcelona', 'kk']] },
  { n: 15, g: 2, d: '2026-12-15', t: '20:00', h: 'Alkolik Bilbao', a: 'Haramboll FC', s: [15, 3],
    sc: [['Akın Alp Kandemir', 'Alkolik Bilbao'], ['Ege Değerli', 'Alkolik Bilbao'], ['Ege Değerli', 'Alkolik Bilbao'], ['Ege Değerli', 'Alkolik Bilbao'], ['Ege Değerli', 'Alkolik Bilbao'], ['Ege Değerli', 'Alkolik Bilbao'], ['Ege Değerli', 'Alkolik Bilbao'], ['Ege Değerli', 'Alkolik Bilbao'], ['Ege Değerli', 'Alkolik Bilbao'], ['Ege Değerli', 'Alkolik Bilbao'], ['Ege Değerli', 'Alkolik Bilbao'], ['Hasan Efe Bostan', 'Alkolik Bilbao'], ['Hasan Efe Bostan', 'Alkolik Bilbao'], ['Hasan Efe Bostan', 'Alkolik Bilbao'], ['Ahmet Emir Küçükmustafa', 'Alkolik Bilbao'], ['Mustafa Kaya', 'Haramboll FC'], ['Şerafettin Muhammet Hacıibrahimoğlu', 'Haramboll FC'], ['Fatih Sultan Yeşilyurt', 'Haramboll FC']] },
  { n: 16, g: 3, d: '2026-12-16', t: '18:00', h: 'AI Madrid', a: 'Gama Spor', s: [6, 8],
    sc: [['Melih Kaymakçı', 'AI Madrid'], ['Berat Yılmaz', 'AI Madrid'], ['Arda Şen', 'AI Madrid'], ['Arda Şen', 'AI Madrid'], ['Arda Şen', 'AI Madrid'], ['Metehan Soylu', 'AI Madrid'], ['Miraç Köroğlu', 'Gama Spor'], ['Miraç Köroğlu', 'Gama Spor'], ['Miraç Köroğlu', 'Gama Spor'], ['Miraç Köroğlu', 'Gama Spor'], ['Tunahan Kobal', 'Gama Spor'], ['Tunahan Kobal', 'Gama Spor'], ['Tunahan Kobal', 'Gama Spor'], ['Kutluhan Miraç Balkaya', 'Gama Spor']] },
  { n: 17, g: 1, d: '2026-12-16', t: '19:00', h: 'Turizm 61 FK', a: 'Hacılar United', s: [17, 2],
    sc: [['Okay Samet Güner', 'Turizm 61 FK'], ['Enes Birinci', 'Turizm 61 FK'], ['Enes Birinci', 'Turizm 61 FK'], ['Enes Birinci', 'Turizm 61 FK'], ['Enes Birinci', 'Turizm 61 FK'], ['Enes Birinci', 'Turizm 61 FK'], ['Enes Birinci', 'Turizm 61 FK'], ['Enes Birinci', 'Turizm 61 FK'], ['Enes Birinci', 'Turizm 61 FK'], ['Halit Karadeniz', 'Turizm 61 FK'], ['Halit Karadeniz', 'Turizm 61 FK'], ['Halit Karadeniz', 'Turizm 61 FK'], ['Halit Karadeniz', 'Turizm 61 FK'], ['Halit Karadeniz', 'Turizm 61 FK'], ['Halit Karadeniz', 'Turizm 61 FK'], ['Halit Karadeniz', 'Turizm 61 FK'], ['Halit Karadeniz', 'Turizm 61 FK'], ['Muhammet Emir Pinal', 'Hacılar United'], ['Muhammet Emir Pinal', 'Hacılar United']] },
  { n: 18, g: 1, d: '2026-12-16', t: '20:00', h: 'Lojistiko Madrid', a: 'Texas', s: [9, 7],
    sc: [['Osman Emir Kuş', 'Lojistiko Madrid'], ['Kaan Tekin', 'Lojistiko Madrid'], ['Kaan Tekin', 'Lojistiko Madrid'], ['Kaan Tekin', 'Lojistiko Madrid'], ['Kaan Tekin', 'Lojistiko Madrid'], ['Kaan Tekin', 'Lojistiko Madrid'], ['Volkan Yeşilyurt', 'Lojistiko Madrid'], ['Volkan Yeşilyurt', 'Lojistiko Madrid'], ['Muhammed Gözel', 'Lojistiko Madrid'], ['Gökdeniz Çubukçu', 'Texas'], ['Gökdeniz Çubukçu', 'Texas'], ['Özgür Türkmen', 'Texas'], ['Özgür Türkmen', 'Texas'], ['Ozan Uçar', 'Texas'], ['Ozan Uçar', 'Texas'], ['Ozan Uçar', 'Texas']] },
]

// Eleme maçları. Kura çekilince çeyrek finallerin h (ev) ve a (deplasman) alanlarını doldur.
// Tarih belli olunca d ve t'yi yaz. Skor: s: [ev, deplasman]. Berabere biterse penaltı: p: [ev, deplasman]
// Yarı final, final ve 3.lük maçı önceki maçların galibini/mağlubunu kendisi yazar.
export const KO = [
  // Play-off: en iyi 3. (Lojistiko) – en iyi 4. (Gökbörü), diğer iki 3. birbiriyle
  { lab: 'Play-off 1', r: 'po', stage: 'Play-off', d: '2026-12-20', t: null, h: 'Lojistiko Madrid', a: 'Gökbörü', s: [10, 6],
    sc: [['Kaan Tekin', 'Lojistiko Madrid'], ['Kaan Tekin', 'Lojistiko Madrid'], ['Kaan Tekin', 'Lojistiko Madrid'], ['Volkan Yeşilyurt', 'Lojistiko Madrid'], ['Volkan Yeşilyurt', 'Lojistiko Madrid'], ['Muhammed Gözel', 'Lojistiko Madrid'], ['Muhammed Gözel', 'Lojistiko Madrid'], ['Muhammed Gözel', 'Lojistiko Madrid'], ['Muhammed Gözel', 'Lojistiko Madrid'], ['Osman Emir Kuş', 'Lojistiko Madrid'], ['Mert Karaman', 'Gökbörü'], ['Mert Karaman', 'Gökbörü'], ['Eren Tümkaya', 'Gökbörü'], ['Eren Tümkaya', 'Gökbörü'], ['Sadık Öksüz', 'Gökbörü'], ['Berke Küçük (k.k.)', 'Gökbörü', 'kk']] },
  { lab: 'Play-off 2', r: 'po', stage: 'Play-off', d: '2026-12-20', t: null, h: 'Ottoman', a: 'Haramboll FC', s: [13, 4],
    sc: [['Ömer Ocak', 'Ottoman'], ['Vedat Karakuyu', 'Ottoman'], ['Vedat Karakuyu', 'Ottoman'], ['Vedat Karakuyu', 'Ottoman'], ['Vedat Karakuyu', 'Ottoman'], ['Vedat Karakuyu', 'Ottoman'], ['Vedat Karakuyu', 'Ottoman'], ['Zekeriya Enbiya Demir', 'Ottoman'], ['Ebubekir Burak', 'Ottoman'], ['Ebubekir Burak', 'Ottoman'], ['Ebubekir Burak', 'Ottoman'], ['Ebubekir Burak', 'Ottoman'], ['Ebubekir Burak', 'Ottoman'], ['Mustafa Kaya', 'Haramboll FC'], ['Mustafa Kaya', 'Haramboll FC'], ['Mustafa Kaya', 'Haramboll FC'], ['Buğra Ebiçoğlu', 'Haramboll FC']] },
  { id: 'ÇF1', r: 'cf', stage: 'Çeyrek final', lab: 'Çeyrek final 1', d: '2026-12-23', t: '19:00', h: 'Gama Spor', a: 'Texas', s: [9, 5],
    sc: [['Miraç Köroğlu', 'Gama Spor'], ['Miraç Köroğlu', 'Gama Spor'], ['Tunahan Kobal', 'Gama Spor'], ['Tunahan Kobal', 'Gama Spor'], ['Tunahan Kobal', 'Gama Spor'], ['Kutluhan Miraç Balkaya', 'Gama Spor'], ['Kutluhan Miraç Balkaya', 'Gama Spor'], ['Ayhan Tokat', 'Gama Spor'], ['Ayhan Tokat', 'Gama Spor'], ['Emir Adem Akın', 'Texas'], ['Emir Adem Akın', 'Texas'], ['Emir Adem Akın', 'Texas'], ['Gökdeniz Çubukçu', 'Texas'], ['Gökdeniz Çubukçu', 'Texas']] },
  { id: 'ÇF2', r: 'cf', stage: 'Çeyrek final', lab: 'Çeyrek final 2', d: '2026-12-23', t: '20:00', h: 'Alkolik Bilbao', a: 'AI Madrid', s: [4, 4], p: [4, 3], // penaltılar: Alkolik 4/4 (Hasan Efe, Akın Alp, Ege, Enes Kurt) · AI 3/4 (Berat, Melih, Musab; Mustafa Akyazıcı kaçırdı)
    sc: [['Ege Değerli', 'Alkolik Bilbao'], ['Ege Değerli', 'Alkolik Bilbao'], ['Hasan Efe Bostan', 'Alkolik Bilbao'], ['Akın Alp Kandemir', 'Alkolik Bilbao'], ['Mustafa Akyazıcı', 'AI Madrid'], ['Melih Kaymakçı', 'AI Madrid'], ['Arda Şen', 'AI Madrid'], ['Berat Yılmaz', 'AI Madrid']] },
  { id: 'ÇF3', r: 'cf', stage: 'Çeyrek final', lab: 'Çeyrek final 3', d: '2026-12-24', t: '19:00', h: 'Turizm 61 FK', a: 'Ottoman', s: [5, 2],
    sc: [['Halit Karadeniz', 'Turizm 61 FK'], ['Halit Karadeniz', 'Turizm 61 FK'], ['Halit Karadeniz', 'Turizm 61 FK'], ['Halit Karadeniz', 'Turizm 61 FK'], ['Enes Birinci', 'Turizm 61 FK'], ['Ebubekir Burak', 'Ottoman'], ['Ebubekir Burak', 'Ottoman']] },
  { id: 'ÇF4', r: 'cf', stage: 'Çeyrek final', lab: 'Çeyrek final 4', d: '2026-12-24', t: '20:00', h: 'Mathcelona', a: 'Lojistiko Madrid', s: [9, 4],
    sc: [['Utku Enes Demirer', 'Mathcelona'], ['Utku Enes Demirer', 'Mathcelona'], ['Utku Enes Demirer', 'Mathcelona'], ['Utku Enes Demirer', 'Mathcelona'], ['Utku Enes Demirer', 'Mathcelona'], ['İsmail Adıyaman', 'Mathcelona'], ['İsmail Adıyaman', 'Mathcelona'], ['Batuhan Turupçu', 'Mathcelona'], ['Batuhan Turupçu', 'Mathcelona'], ['Muhammed Gözel', 'Lojistiko Madrid'], ['Osman Emir Kuş', 'Lojistiko Madrid'], ['Volkan Yeşilyurt', 'Lojistiko Madrid'], ['Kaan Tekin', 'Lojistiko Madrid']] },
  { id: 'YF1', r: 'yf', stage: 'Yarı final', lab: 'Yarı final 1', from: ['ÇF1', 'ÇF2'], d: '2026-12-30', t: '20:00', s: [14, 7],
    sc: [['Miraç Köroğlu', 'Gama Spor'], ['Miraç Köroğlu', 'Gama Spor'], ['Miraç Köroğlu', 'Gama Spor'], ['Miraç Köroğlu', 'Gama Spor'], ['Miraç Köroğlu', 'Gama Spor'], ['Miraç Köroğlu', 'Gama Spor'], ['Tunahan Kobal', 'Gama Spor'], ['Tunahan Kobal', 'Gama Spor'], ['Mustafa Hazar Aydın', 'Gama Spor'], ['Mustafa Hazar Aydın', 'Gama Spor'], ['Mustafa Hazar Aydın', 'Gama Spor'], ['Kutluhan Miraç Balkaya', 'Gama Spor'], ['Kutluhan Miraç Balkaya', 'Gama Spor'], ['Enes Kurt (k.k.)', 'Gama Spor', 'kk'], ['Ege Değerli', 'Alkolik Bilbao'], ['Ege Değerli', 'Alkolik Bilbao'], ['Ege Değerli', 'Alkolik Bilbao'], ['Ege Değerli', 'Alkolik Bilbao'], ['Enes Kurt', 'Alkolik Bilbao'], ['Akın Alp Kandemir', 'Alkolik Bilbao'], ['Hasan Efe Bostan', 'Alkolik Bilbao']] },
  { id: 'YF2', r: 'yf', stage: 'Yarı final', lab: 'Yarı final 2', from: ['ÇF3', 'ÇF4'], d: '2026-12-30', t: '19:00', s: [4, 8],
    sc: [['Muhammet Enes Uçan', 'Turizm 61 FK'], ['Halit Karadeniz', 'Turizm 61 FK'], ['Halit Karadeniz', 'Turizm 61 FK'], ['Okay Samet Güner', 'Turizm 61 FK'], ['Utku Enes Demirer', 'Mathcelona'], ['Utku Enes Demirer', 'Mathcelona'], ['Utku Enes Demirer', 'Mathcelona'], ['Utku Enes Demirer', 'Mathcelona'], ['Utku Enes Demirer', 'Mathcelona'], ['İsmail Adıyaman', 'Mathcelona'], ['İsmail Adıyaman', 'Mathcelona'], ['Batuhan Turupçu', 'Mathcelona']] },
  { id: '3', r: '3', stage: 'Üçüncülük maçı', lab: 'Üçüncülük maçı', from: ['YF1', 'YF2'], loser: true, d: '2027-01-02', t: '19:00', s: null, sc: [] },
  { id: 'F', r: 'f', stage: 'Final', lab: 'Final', from: ['YF1', 'YF2'], d: '2027-01-02', t: null, s: null, sc: [] },
]

// Kadrolar: takım adı → oyuncular. no (forma no), k (kaptan) isteğe bağlı.
// Sahaya ilk 6 oyuncu dizilir: 1. kaleci, 2-3 defans, 4-5 orta saha, 6 forvet. Kalanlar yedek.
// İstersen poz ile elle ver: 'K' kaleci, 'D' defans, 'O' orta saha, 'F' forvet (poz'u olmayan yedek olur).
// Örnek: 'Gama Spor': [{ ad: 'Ali Yılmaz', no: 1 }, { ad: 'Veli Kaya', no: 10, k: true }, ...],
export const KADROLAR = {
  'AI Madrid': [
    { ad: 'Berat Yılmaz' },
    { ad: 'Arda Şen' },
    { ad: 'Melih Kaymakçı' },
    { ad: 'Mustafa Akyazıcı' },
    { ad: 'Metehan Soylu' },
    { ad: 'Musab Işın' },
    { ad: 'Kayra Bir' },
  ],
  'Haramboll FC': [
    { ad: 'Mustafa Kaya' },
    { ad: 'Metehan Bulut' },
    { ad: 'Şerafettin Muhammet Hacıibrahimoğlu' },
    { ad: 'Buğra Ebiçoğlu', k: true },
    { ad: 'Fatih Sultan Yeşilyurt' },
    { ad: 'Mahmut Mert Balek' },
    { ad: 'Murathan Mısır' },
    { ad: 'Keremcan Keskin' },
  ],
  'Mathcelona': [
    { ad: 'Utku Enes Demirer', k: true },
    { ad: 'Arhan Topaloğlu' },
    { ad: 'Batuhan Turupçu' },
    { ad: 'İsmail Adıyaman' },
    { ad: 'Ahmet Furkan Kasap' },
    { ad: 'Abdurrahim Akdeniz' },
    { ad: 'Ahmet Yılmaz Öztürk' },
  ],
  'Gökbörü': [
    { ad: 'Eren Tümkaya', k: true },
    { ad: 'Ali Ablak' },
    { ad: 'Sadık Öksüz' },
    { ad: 'Mehmet Fatih Diken' },
    { ad: 'Mahmut Rıza Tiryaki' },
    { ad: 'Efe Yılmaz' },
    { ad: 'Mert Karaman' },
    { ad: 'Samed Sevinç' },
  ],
  'Turizm 61 FK': [
    { ad: 'Baran Kılıf', poz: 'K' },
    { ad: 'Muhammet Enes Uçan', poz: 'D' },
    { ad: 'Halit Karadeniz', poz: 'D' },
    { ad: 'Göktan Akyüz', poz: 'O' },
    { ad: 'Mehmet Güner', k: true, poz: 'O' },
    { ad: 'Okay Samet Güner', poz: 'F' },
    { ad: 'İsmail Hayal' },
    { ad: 'Ahmet Eren Alpşanlı' },
    { ad: 'Enes Birinci' },
  ],
  'Körfez Spor': [
    { ad: 'Kaan Karataş', k: true },
    { ad: 'Tamer Yiğit Seymenoğlu' },
    { ad: 'Mert Dedeoğlu' },
    { ad: 'Mustafa Hasanbaşoğlu' },
    { ad: 'Mahamat Goni' },
    { ad: 'Yaşar Karcıoğlu' },
    { ad: 'Tolgahan Keskin' },
  ],
  'Gama Spor': [
    { ad: 'Miraç Köroğlu' },
    { ad: 'Mustafa Hazar Aydın' },
    { ad: 'Muhammet Furkan Ak' },
    { ad: 'Oğuzhan Uslu' },
    { ad: 'Rüstem Bektaş', k: true },
    { ad: 'Ayhan Tokat' },
    { ad: 'Kutluhan Miraç Balkaya' },
    { ad: 'Serkan Kılınç' },
    { ad: 'Tunahan Kobal' },
  ],
  'Ottoman': [
    { ad: 'Mehmet Gündoğdu' },
    { ad: 'Vedat Karakuyu' },
    { ad: 'Ahmet Sadi Baş' },
    { ad: 'Emre Uzunhaliloğlu' },
    { ad: 'Ömer Ocak' },
    { ad: 'Gökhan Özeker' },
    { ad: 'Ebubekir Burak', k: true },
    { ad: 'Emre Gosgoroğlu' },
    { ad: 'Zekeriya Enbiya Demir' },
  ],
  'Texas': [
    { ad: 'Emir Adem Akın' },
    { ad: 'Semih Kaan Kutlu' },
    { ad: 'Raşit Aktaş' },
    { ad: 'Özgür Türkmen', k: true },
    { ad: 'Burak Taş' },
    { ad: 'Efe Uslu' },
    { ad: 'Ayhan Varol' },
    { ad: 'Ozan Uçar' },
    { ad: 'Gökdeniz Çubukçu' },
  ],
  'Lojistiko Madrid': [
    { ad: 'Kaan Tekin', k: true },
    { ad: 'Can Teker' },
    { ad: 'Berke Küçük' },
    { ad: 'Deniz Genç' },
    { ad: 'Volkan Yeşilyurt' },
    { ad: 'Muhammed Gözel' },
    { ad: 'Osman Emir Kuş' },
  ],
  'Hacılar United': [
    { ad: 'Muhammet Emir Pinal', k: true },
    { ad: 'Melih Subaş' },
    { ad: 'Ahmet Eren Yazıcı' },
    { ad: 'Kazım Öztürk' },
    { ad: 'Arda Topal' },
    { ad: 'Yunus Emre Atmış' },
    { ad: 'Abdülkadir Ceylan' },
    { ad: 'Akın Yaşan' },
    { ad: 'Egemen Aydın' },
    { ad: 'Taha Çakır' },
    { ad: 'Muhammed İbiş' },
  ],
  'Alkolik Bilbao': [
    { ad: 'Ege Değerli', k: true },
    { ad: 'Ali Kaan Korkmaz' },
    { ad: 'Akın Alp Kandemir' },
    { ad: 'Hasan Efe Bostan' },
    { ad: 'Enes Kurt' },
    { ad: 'Ahmet Emir Küçükmustafa' },
  ],
}