# Bölümler Arası Futbol Turnuvası

React + Vite ile yapılmış turnuva sitesi: puan durumu, fikstür, eleme ve gol krallığı.

## Skor girmek
`src/data.js` dosyasında ilgili maçın `s: null` alanını `s: [ev, deplasman]` yap, golleri `sc` alanına ekle:

```js
{ n: 1, g: 3, d: '2026-12-09', t: '21:00', h: 'Gama Spor', a: 'Körfez Spor', s: [2, 1], sc: [['Ali', 'Gama Spor'], ['Ali', 'Gama Spor'], ['Veli', 'Körfez Spor']] },
```

Puan durumu ve gol krallığı otomatik hesaplanır.

## Çalıştırmak
```
npm install
npm run dev
```
