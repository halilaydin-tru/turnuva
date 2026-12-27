# Bölümler Arası Futbol Turnuvası

React + Vite ile yapılmış turnuva sitesi: puan durumu, fikstür, eleme ve gol krallığı.

## Skor girmek
`src/data.js` dosyasında ilgili maçın `s: null` alanını `s: [ev, deplasman]` yap, golleri `sc` alanına ekle:

```js
{ n: 1, g: 3, d: '2026-12-09', t: '21:00', h: 'Gama Spor', a: 'Körfez Spor', s: [2, 1], sc: [['Ali', 'Gama Spor'], ['Ali', 'Gama Spor'], ['Veli', 'Körfez Spor']] },
```

Puan durumu ve gol krallığı otomatik hesaplanır.

## Tahmin ligi ve maçın adamı
Kurallar `src/tahmin.js`, sunucu `api/oyun.js` içinde. Çalışması için Vercel projesine **Storage > Upstash for Redis** bağlanıp site yeniden yayınlanmalı. Bağlı değilse sayfada "çok yakında" yazar.

- Maçtan **önce** `d` ve `t` alanlarını doldur: tahminler o saatte kapanır.
- Skoru girince puanlar kendiliğinden hesaplanır, maçın adamı oylaması açılır.
- Uygunsuz takma adı `src/data.js` içindeki `GIZLI` listesine ekle.

## Çalıştırmak
```
npm install
npm run dev
```
