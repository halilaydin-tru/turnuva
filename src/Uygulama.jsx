import React, { useEffect, useState } from 'react'
import './uygulama.css'

const SEKMELER = [
  ['', 'Ana sayfa', 'M3 11 12 4l9 7M5 10v10h5v-6h4v6h5V10'],
  ['tahmin', 'Tahmin', 'M4 20h16M6 16l9.5-9.5 3 3L9 19H6ZM13 9l3 3'],
  ['puan', 'Puan', 'M4 6h16M4 12h16M4 18h16M9 6v12'],
  ['fikstur', 'Fikstür', 'M4 6h16v14H4ZM4 11h16M8 3v5M16 3v5'],
  ['eleme', 'Eleme', 'M7 4h10v5a5 5 0 0 1-10 0ZM7 6H4c0 3 1 5 4 5M17 6h3c0 3-1 5-4 5M12 14v6M8 20h8'],
  ['gol', 'Gol', 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 8l4 3-1.5 4.5h-5L8 11Z'],
]
const oku = () => {
  const h = window.location.hash.slice(1)
  return SEKMELER.some(s => s[0] === h) ? h : ''
}

function AltMenu() {
  const [aktif, setAktif] = useState(oku)
  useEffect(() => {
    const f = () => setAktif(oku())
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])
  return (
    <nav className="altmenu" aria-label="Alt menü">
      {SEKMELER.map(([id, ad, yol]) => (
        <a key={id} href={`#${id}`} aria-current={aktif === id ? 'page' : undefined}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={yol} /></svg>
          <span>{ad}</span>
        </a>
      ))}
    </nav>
  )
}

const kurulu = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true
const ua = navigator.userAgent
const iPhone = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
const uygulamaIci = /Instagram|FBAN|FBAV/.test(ua) // Instagram içinden ana ekrana eklenemez

function KurDaveti() {
  const [istek, setIstek] = useState(null)
  const [kapali, setKapali] = useState(() => {
    try { return localStorage.getItem('kur-kapali') === '1' } catch { return false }
  })
  useEffect(() => {
    const f = e => { e.preventDefault(); setIstek(e) }
    window.addEventListener('beforeinstallprompt', f)
    return () => window.removeEventListener('beforeinstallprompt', f)
  }, [])
  if (kapali || kurulu() || (!iPhone && !istek)) return null
  const kapat = () => { setKapali(true); try { localStorage.setItem('kur-kapali', '1') } catch { /* yok */ } }
  const kur = async () => { istek.prompt(); await istek.userChoice; setIstek(null) }
  return (
    <aside className="kur" aria-label="Uygulamayı ekle">
      <img src="ikon-192.png" alt="" width="44" height="44" />
      <div>
        <b>Uygulama olarak ekle</b>
        {istek ? <button type="button" className="kur-ekle" onClick={kur}>Ana ekrana ekle</button>
          : uygulamaIci ? <p>Önce bu sayfayı Safari'de aç, sonra ana ekranına ekle.</p>
            : <p>Safari'de Paylaş'a, sonra "Ana Ekrana Ekle"ye dokun. Paylaş görünmüyorsa ••• menüsündedir.</p>}
      </div>
      <button type="button" className="kur-kapat" onClick={kapat} aria-label="Kapat">×</button>
    </aside>
  )
}

// Uygulama arka plandan dönünce yeni skor yayınlanmış mı diye bakar, varsa yeniler
function useGuncelleme() {
  useEffect(() => {
    if (!import.meta.env.PROD) return
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {})
    const bak = async () => {
      if (document.visibilityState !== 'visible') return
      try {
        const r = await fetch('./', { cache: 'no-store' })
        if (!r.ok) return
        const yeni = (await r.text()).match(/assets\/index-[\w-]+\.js/)?.[0]
        const eski = document.querySelector('script[type="module"][src]')?.src
        if (yeni && eski && !eski.endsWith(yeni)) window.location.reload()
      } catch { /* internet yok */ }
    }
    document.addEventListener('visibilitychange', bak)
    return () => document.removeEventListener('visibilitychange', bak)
  }, [])
}

function Cevrimdisi() {
  const [yok, setYok] = useState(!navigator.onLine)
  useEffect(() => {
    const f = () => setYok(!navigator.onLine)
    window.addEventListener('online', f); window.addEventListener('offline', f)
    return () => { window.removeEventListener('online', f); window.removeEventListener('offline', f) }
  }, [])
  return yok ? <p className="cevrimdisi" role="status">İnternet yok · son kaydedilen skorlar</p> : null
}

export default function Uygulama() {
  useGuncelleme()
  return <><Cevrimdisi /><KurDaveti /><AltMenu /></>
}
