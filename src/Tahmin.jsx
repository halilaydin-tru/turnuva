import React, { useCallback, useEffect, useState } from 'react'
import { ALL_TEAMS, longDate } from './logic.js'
import { EN_COK_GOL, OY_GUN, adaylar, maclar, oyAcik, oylanir, tahminAcik } from './tahmin.js'
import './tahmin.css'

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/
let bellek // tarayıcı kayda izin vermezse oturum boyunca burada kalır
const yaz = id => { bellek = id; try { localStorage.setItem('oyuncu', id) } catch { /* yok */ } return id }
function kimlik() {
  if (bellek) return bellek
  try { const k = localStorage.getItem('oyuncu'); if (UUID.test(k)) return (bellek = k) } catch { /* yok */ }
  return yaz(crypto.randomUUID())
}

async function istek(govde) {
  let r, j
  try {
    r = await fetch('./api/oyun', {
      method: govde ? 'POST' : 'GET', cache: 'no-store',
      headers: { 'x-oyuncu': kimlik(), ...(govde && { 'Content-Type': 'application/json' }) },
      body: govde && JSON.stringify(govde),
    })
    j = await r.json()
  } catch { throw new Error(navigator.onLine ? 'Sunucuya ulaşılamadı, tekrar dene.' : 'İnternet yok.') }
  if (!r.ok) throw new Error(j.hata)
  return j
}

const yuzde = (x, n) => Math.round((100 * (x || 0)) / n)

function Kayit({ gonder, mesgul, tasi }) {
  const [ad, setAd] = useState(''), [takim, setTakim] = useState(''), [kod, setKod] = useState(null)
  if (kod !== null) return (
    <form className="th-k glass" onSubmit={e => { e.preventDefault(); tasi(kod.trim().toLowerCase()) }}>
      <h3>Hesabını taşı</h3>
      <label>Hesap kodun<input value={kod} onChange={e => setKod(e.target.value)} autoComplete="off" autoCapitalize="off" spellCheck="false" /></label>
      <button className="th-b" disabled={!UUID.test(kod.trim().toLowerCase())}>Hesabımı aç</button>
      <button type="button" className="th-l" onClick={() => setKod(null)}>Geri dön</button>
    </form>
  )
  return (
    <form className="th-k glass" onSubmit={e => { e.preventDefault(); gonder({ is: 'kayit', ad, takim }) }}>
      <h3>Lige katıl</h3>
      <label>Takma ad<input value={ad} onChange={e => setAd(e.target.value)} minLength={2} maxLength={16} required autoComplete="off" /></label>
      <label>Tuttuğun takım
        <select value={takim} onChange={e => setTakim(e.target.value)} required>
          <option value="" disabled>Takım seç</option>
          {ALL_TEAMS.map(t => <option key={t}>{t}</option>)}
        </select>
      </label>
      <p>Takma adın ve takımın sıralamada herkese görünür. İkisi de sonradan değişmez.</p>
      <button className="th-b" disabled={mesgul}>Katıl</button>
      <button type="button" className="th-l" onClick={() => setKod('')}>Hesap kodum var</button>
    </form>
  )
}

function Sayi({ ad, v, set, kapali }) {
  const sinirla = x => set(Math.min(EN_COK_GOL, Math.max(0, x)))
  return (
    <div className="th-s">
      <button type="button" disabled={kapali || v <= 0} onClick={() => sinirla(v - 1)} aria-label={`${ad} gol azalt`}>−</button>
      <input className="num" inputMode="numeric" value={v} disabled={kapali} aria-label={`${ad} gol`}
        onFocus={e => e.target.select()} onChange={e => sinirla(+e.target.value.replace(/\D/g, '').slice(-2) || 0)} />
      <button type="button" disabled={kapali || v >= EN_COK_GOL} onClick={() => sinirla(v + 1)} aria-label={`${ad} gol artır`}>+</button>
    </div>
  )
}

function TahminKarti({ m, d, gonder, mesgul, Crest }) {
  const benim = d.tahminler[m.k], acik = tahminAcik(m), dag = d.dagilim[m.k]
  const [s, setS] = useState(benim?.s || [0, 0])
  const degisti = !benim || benim.s[0] !== s[0] || benim.s[1] !== s[1]
  return (
    <article className="th-c glass">
      <div className="th-u"><b>{m.lab}</b><span>{m.d ? `${longDate(m.d)}${m.t ? ` · ${m.t}` : ''}` : 'Tarih açıklanacak'}</span></div>
      <div className="th-r">
        {[m.h, m.a].map((t, i) => (
          <div key={t}>
            <Crest name={t} /><b>{t}</b>
            {acik && <Sayi ad={t} v={s[i]} kapali={!d.ben} set={x => setS(i ? [s[0], x] : [x, s[1]])} />}
          </div>
        ))}
      </div>
      {m.s && <p className="th-o">Maç sonucu <b className="num">{m.s[0]} – {m.s[1]}</b></p>}
      {!acik && <p className="th-o">{benim ? <>Tahminin <b className="num">{benim.s[0]} – {benim.s[1]}</b> {benim.gec ? 'maç başladıktan sonra yapıldığı için sayılmadı' : m.s ? `${benim.p} puan` : ''}</> : 'Tahminler kapandı.'}</p>}
      {acik && d.ben && <button type="button" className="th-b" disabled={mesgul || !degisti} onClick={() => gonder({ is: 'tahmin', mac: m.k, s })}>{!benim ? 'Tahmini kaydet' : degisti ? 'Tahmini değiştir' : 'Tahminin kaydedildi'}</button>}
      {acik && <p className="th-n">{m.d && m.t ? 'Maç başlayana kadar değiştirebilirsin.' : 'Tarih belli olunca maç saatinde kapanır.'}</p>}
      {dag?.n > 0 && (dag.ev === undefined ? <p className="th-n">{dag.n} kişi tahmin yaptı. Oranları görmek için sen de yap.</p> : (
        <div className="th-d">
          {[['ev', m.h], ['ber', 'Beraberlik'], ['dep', m.a]].map(([k, l]) => <div key={k}><span>{l}</span><i><u style={{ width: yuzde(dag[k], dag.n) + '%' }} /></i><b>%{yuzde(dag[k], dag.n)}</b></div>)}
          <p className="th-n">{dag.n} kişinin tahmini</p>
        </div>
      ))}
    </article>
  )
}

function AdamKarti({ m, d, gonder, mesgul }) {
  const benim = d.oylar[m.k], acik = oyAcik(m), a = d.adam[m.k]
  const [sec, setSec] = useState(benim || '')
  const ilk = a?.oy ? Object.entries(a.oy).sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0], 'tr')).slice(0, 3) : []
  return (
    <article className="th-c glass">
      <div className="th-u"><b>{m.lab}</b><span>{acik ? 'Oylama açık' : 'Oylama bitti'}</span></div>
      <p className="th-m">{m.h} <b className="num">{m.s[0]} – {m.s[1]}</b> {m.a}</p>
      {ilk.length > 0 && <div className="th-d">
        {ilk.map(([ad, n]) => <div key={ad}><span>{ad}</span><i><u style={{ width: yuzde(n, a.n) + '%' }} /></i><b>%{yuzde(n, a.n)}</b></div>)}
        <p className="th-n">{a.n} oy{benim ? ` · Senin oyun: ${benim}` : ''}</p>
      </div>}
      {acik && !ilk.length && a?.n > 0 && <p className="th-n">{a.n} oy verildi. Sonucu görmek için sen de oy ver.</p>}
      {acik && d.ben && <>
        <label className="th-sec">Maçın adamı
          <select value={sec} onChange={e => setSec(e.target.value)}>
            <option value="" disabled>Oyuncu seç</option>
            {adaylar(m).map(t => <optgroup key={t.t} label={t.t}>{t.oyuncular.map(o => <option key={o}>{o}</option>)}</optgroup>)}
          </select>
        </label>
        <button type="button" className="th-b" disabled={mesgul || !sec || sec === benim} onClick={() => gonder({ is: 'oy', mac: m.k, oyuncu: sec })}>{!benim ? 'Oy ver' : sec === benim ? 'Oyun kaydedildi' : 'Oyumu değiştir'}</button>
      </>}
    </article>
  )
}

function Siralama({ d, Crest }) {
  const [takim, setTakim] = useState(false)
  return (
    <>
      <div className="th-h"><h3>Sıralama</h3>
        <div className="flt glass" role="group" aria-label="Sıralama türü">
          {[[false, 'Kişiler'], [true, 'Takımlar']].map(([k, l]) => <button key={l} type="button" aria-pressed={takim === k} onClick={() => setTakim(k)}>{takim === k && <span className="pill" />}{l}</button>)}
        </div>
      </div>
      {!d.sira.length ? <p className="empty-note glass">Tahmin yapılan ilk maç bitince sıralama burada açılır. Şu an {d.kisi} kişi ligde.</p> : (
        <ol className="th-l1 glass">
          {(takim ? d.takimlar : d.sira).map((x, i) => (
            <li key={x.ad} className={x.ben ? 'ben' : ''}>
              <span className="num">{takim ? i + 1 : x.sira}</span><Crest name={takim ? x.ad : x.takim} />
              <span className="th-a"><b>{x.ad}{x.ben && ' (sen)'}</b><small>{takim ? `${x.n} taraftar` : `${x.tam} tam skor`}</small></span>
              <b className="num">{x.p}</b>
            </li>
          ))}
        </ol>
      )}
      {takim && !!d.sira.length && <p className="th-n">Takım puanı, en iyi 5 taraftarın puanlarının toplamıdır.</p>}
    </>
  )
}

function HesapKodu() {
  const [acik, setAcik] = useState(false), [ok, setOk] = useState(false)
  if (!acik) return <button type="button" className="th-l" onClick={() => setAcik(true)}>Hesabımı başka cihazda aç</button>
  const kopyala = async () => { try { await navigator.clipboard.writeText(kimlik()); setOk(true) } catch { /* elle seçilir */ } }
  return (
    <div className="th-kod glass">
      <p>Bu kodu yeni cihazda "Hesap kodum var" bölümüne yapıştır. Kodu bilen senin adına tahmin yapabilir, kimseyle paylaşma.</p>
      <code>{kimlik()}</code>
      <button type="button" className="th-b" onClick={kopyala}>{ok ? 'Kopyalandı' : 'Kodu kopyala'}</button>
    </div>
  )
}

export default function Tahmin({ Head, Crest }) {
  const [d, setD] = useState(null), [hata, setHata] = useState(''), [mesgul, setMesgul] = useState(false)
  const cagir = useCallback(async govde => {
    setMesgul(true)
    try { setD(await istek(govde)); setHata('') } catch (e) { setHata(e.message) } finally { setMesgul(false) }
  }, [])
  useEffect(() => {
    cagir()
    const f = () => { if (document.visibilityState === 'visible') cagir() }
    document.addEventListener('visibilitychange', f)
    return () => document.removeEventListener('visibilitychange', f)
  }, [cagir])
  const tasi = kod => { yaz(kod); cagir() }

  const tum = maclar().reverse()
  const acik = tum.filter(m => tahminAcik(m)).reverse()
  const biten = d ? tum.filter(m => !tahminAcik(m) && (d.tahminler[m.k] || !m.s)) : []
  const oy = d ? tum.filter(m => oyAcik(m) || (oylanir(m) && d.adam[m.k]?.n)) : []
  const kart = m => <TahminKarti key={m.k + (d.ben?.ad || '')} m={m} d={d} gonder={cagir} mesgul={mesgul} Crest={Crest} />
  return (
    <section id="tahmin" className="band"><div className="wrap">
      <Head k="Tahmin ligi" title="Skoru bil, sıralamaya gir" note="Tam skor 5, doğru sonuç ve gol farkı 3, doğru sonuç 2 puan. Penaltılar sayılmaz. Para ve ödül yok." />
      {hata && hata !== 'kurulmadi' && <p className="th-e" role="alert">{hata} {!d && <button type="button" className="th-l" onClick={() => cagir()}>Tekrar dene</button>}</p>}
      {!d && (hata === 'kurulmadi' ? <p className="empty-note glass">Tahmin ligi çok yakında açılıyor.</p> : !hata && <p className="empty-note glass">Yükleniyor…</p>)}
      {d && <>
        {d.ben ? <p className="th-ben"><Crest name={d.ben.takim} /><b>{d.ben.ad}</b>{d.sira.find(x => x.ben) && <span>{d.sira.find(x => x.ben).sira}. sıra · {d.sira.find(x => x.ben).p} puan</span>}</p>
          : <Kayit gonder={cagir} mesgul={mesgul} tasi={tasi} />}
        <div className="th-h"><h3>Maç tahminleri</h3></div>
        {!acik.length && <p className="empty-note glass">Şu an tahmine açık maç yok.</p>}
        <div className="cards">{acik.map(kart)}{biten.map(kart)}</div>
        {!!oy.length && <>
          <div className="th-h"><h3>Maçın adamı</h3><p>Oylama maçtan sonra {OY_GUN} gün açık kalır.</p></div>
          <div className="cards">{oy.map(m => <AdamKarti key={m.k + (d.ben?.ad || '')} m={m} d={d} gonder={cagir} mesgul={mesgul} />)}</div>
        </>}
        <Siralama d={d} Crest={Crest} />
        {d.ben && <HesapKodu />}
      </>}
    </div></section>
  )
}
