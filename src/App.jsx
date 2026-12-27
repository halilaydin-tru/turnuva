import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, LayoutGroup, useReducedMotion } from 'framer-motion'
import { TEAMS, MATCHES, VENUE, TOTAL_TEAMS } from './data.js'
import Tahmin from './Tahmin.jsx'
import { BorderBeam, NumberTicker, Marquee, ShineBorder, ScrollProgress, GlassCard } from './magic.jsx'
import { lineup, INFO, ALL_TEAMS, drawDone, teamReport, table, knockout, winner, loser, gl, matchLabel, scorers, boardMatch, stats, longDate, shortDate, key, toDate } from './logic.js'

const FC = { G: '#22a565', B: '#6d6a63', M: '#e3261c' }
const FN = { G: 'Galibiyet', B: 'Beraberlik', M: 'Mağlubiyet' }
const ease = [0.22, 1, 0.36, 1]
const up = { hidden: { opacity: 0, y: 28, filter: 'blur(6px)' }, show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: .8, ease } } }

function Crest({ name }) {
  const c = INFO[name]?.c || '#555'
  const ws = name ? name.trim().split(/\s+/) : []
  const ini = (ws.length > 1 ? ws.map(w => w[0]).join('') : (ws[0] || '?')).slice(0, 2).toLocaleUpperCase('tr')
  const id = 'cg' + ini + c.slice(1)
  const logo = INFO[name]?.logo
  if (logo) return (
    <svg viewBox="0 0 40 46" aria-hidden="true">
      <image href={logo} x="0" y="1" width="40" height="44" preserveAspectRatio="xMidYMid meet" />
    </svg>
  )
  return (
    <svg viewBox="0 0 40 46" aria-hidden="true">
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} /><stop offset="1" stopColor={c} stopOpacity=".65" /></linearGradient></defs>
      <path d="M20 2 37 8v14c0 11-7.5 18.5-17 22C10.5 40.5 3 33 3 22V8Z" fill={`url(#${id})`} stroke="rgba(255,255,255,.85)" strokeWidth="1.6" />
      <path d="M20 2 37 8v14c0 11-7.5 18.5-17 22Z" fill="#000" opacity=".2" />
      <path d="M7 10 20 5l13 5" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1.2" />
      <text x="20" y="29" textAnchor="middle" fontFamily="Big Shoulders Display,Impact,sans-serif" fontWeight="900" fontSize="16" fill="#fff">{ini}</text>
    </svg>
  )
}

const TeamCtx = createContext(() => {})
function TeamLink({ name, className = '', children, as = 'button' }) {
  const open = useContext(TeamCtx)
  if (!name) return <span className={className}>{children}</span>
  const T = as
  return React.createElement(T, { type: 'button', className: `tlink ${className}`, onClick: e => { e.stopPropagation(); open(name) }, 'aria-label': `${name} takım sayfası` }, children)
}

function Ball() {
  const pent = (cx, cy, r, rot = -90) => Array.from({ length: 5 }, (_, k) => { const a = (rot + 72 * k) * Math.PI / 180; return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}` }).join(' ')
  const C = 100, outer = Array.from({ length: 5 }, (_, k) => { const a = (-90 + 72 * k) * Math.PI / 180; return [C + 84 * Math.cos(a), C + 84 * Math.sin(a), -90 + 72 * k + 180] })
  const reduce = useReducedMotion()
  return (
    <motion.svg className="ball" viewBox="0 0 200 200" aria-hidden="true"
      animate={reduce ? undefined : { y: [0, -14, 0], rotate: [0, 8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
      <defs>
        <radialGradient id="bshade" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#fff" /><stop offset=".55" stopColor="#e8e6e1" /><stop offset="1" stopColor="#8d8a84" /></radialGradient>
        <radialGradient id="bpatch" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#2b2b30" /><stop offset="1" stopColor="#050507" /></radialGradient>
        <clipPath id="bclip"><circle cx="100" cy="100" r="94" /></clipPath>
      </defs>
      <circle cx="100" cy="100" r="94" fill="url(#bshade)" />
      <g clipPath="url(#bclip)">
        <polygon points={pent(C, C, 30)} fill="url(#bpatch)" />
        {outer.map(([x, y, r], i) => <polygon key={i} points={pent(x, y, 28, r)} fill="url(#bpatch)" />)}
        <g stroke="#3a3a40" strokeWidth="2" strokeOpacity=".5" fill="none">
          {Array.from({ length: 5 }, (_, k) => { const a = (-90 + 72 * k) * Math.PI / 180; return <line key={k} x1={C + 30 * Math.cos(a)} y1={C + 30 * Math.sin(a)} x2={C + 58 * Math.cos(a)} y2={C + 58 * Math.sin(a)} /> })}
        </g>
      </g>
      <ellipse cx="72" cy="58" rx="30" ry="16" fill="#fff" opacity=".55" transform="rotate(-30 72 58)" />
      <circle cx="100" cy="100" r="94" fill="none" stroke="rgba(0,0,0,.25)" strokeWidth="2" />
    </motion.svg>
  )
}

/* ---------------- Hero ---------------- */
function Digit({ v }) {
  const reduce = useReducedMotion()
  return (
    <b className="num">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={v} style={{ display: 'block', lineHeight: 1 }}
          initial={reduce ? false : { y: '-100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={reduce ? undefined : { y: '100%', opacity: 0 }}
          transition={{ duration: .35, ease }}>{v}</motion.span>
      </AnimatePresence>
    </b>
  )
}

function Countdown({ at }) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id) }, [])
  const s = Math.max(0, Math.floor((at - now) / 1000))
  if (!s) return <p className="bf" style={{ color: 'var(--red2)', fontWeight: 800 }}>Maç başladı!</p>
  const v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60].map(n => String(n).padStart(2, '0'))
  return (
    <div className="cd" aria-label="Maça kalan süre">
      {['gün', 'saat', 'dakika', 'saniye'].map((l, i) => <div key={l}><Digit v={v[i]} /><span>{l}</span></div>)}
    </div>
  )
}

function StageCard() {
  const ko = knockout(), st = stats()
  const stage = ko.find(k => k.r !== '3' && !k.s)?.stage
  const list = ko.filter(k => k.stage === stage)
  return (
    <div className="wait nx">
      <span className="tag">Sıradaki aşama</span>
      <h3>{stage}</h3>
      <div className="nx-list">
        {list.map(k => (
          <div className="nx-m" key={k.lab}>
            <TeamLink name={k.h} className="nx-t">{k.h ? <Crest name={k.h} /> : <span className="slot">?</span>}<span>{k.h || k.lh}</span></TeamLink>
            <em>vs</em>
            <TeamLink name={k.a} className="nx-t r">{k.a ? <Crest name={k.a} /> : <span className="slot">?</span>}<span>{k.a || k.la}</span></TeamLink>
          </div>
        ))}
      </div>
      <p className="bf">{list.some(k => !k.h) && stage === 'Çeyrek final' ? 'Eşleşmeler kurayla belirlenecek · ' : ''}{st.left} takım kupa için yarışıyor · Tarihler yakında</p>
      {list.some(k => !k.h) && stage === 'Çeyrek final' && <a className="nx-btn" href="kura.html">Kura çarkını aç</a>}
      {list.some(k => k.h && k.a) && <a className="nx-btn" href="#tahmin">Skoru tahmin et</a>}
    </div>
  )
}

function Board() {
  const { m: bm, isNext } = boardMatch()
  const pendingKO = knockout().some(k => k.r !== '3' && !k.s)
  const m = isNext || !pendingKO ? bm : null
  if (!m && pendingKO && drawDone) return (
    <motion.div className="stage" initial={{ opacity: 0, y: 30, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1, delay: .25, ease }}>
      <GlassCard className="board" tilt={6} size={420}>
        <StageCard />
        <BorderBeam size={140} duration={8} colorFrom="#e8c27a" colorTo="#ff5246" borderWidth={1.5} />
        <BorderBeam size={140} duration={8} delay={4} colorFrom="#ffffff" colorTo="#e3261c" borderWidth={1.5} />
      </GlassCard>
    </motion.div>
  )
  return (
    <motion.div className="stage" initial={{ opacity: 0, y: 30, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1, delay: .25, ease }}>

      <GlassCard className="board" tilt={6} size={420} aria-live="polite">
        {!m ? <div className="wait"><span className="tag">Kura çekimi yakında</span><h3>{ALL_TEAMS.length} takım hazır</h3><div className="crests">{ALL_TEAMS.map(n => <TeamLink key={n} name={n} className="cr"><Crest name={n} /></TeamLink>)}{Array.from({ length: Math.max(0, TOTAL_TEAMS - ALL_TEAMS.length) }, (_, i) => <span key={i} className="slot">?</span>)}</div><p className="bf">Gruplar ve fikstür kuradan sonra burada açıklanacak.</p></div> : <>
          <div className="bt"><span className="tag">{isNext ? 'Sıradaki maç' : 'Son maç'}</span><span>{m.lab}</span></div>
          <div className="vs">
            <TeamLink name={m.h} className="tm"><Crest name={m.h} /><span>{m.h}</span></TeamLink>
            <div className="mid num">{m.s ? `${m.s[0]} – ${m.s[1]}` : m.t}</div>
            <TeamLink name={m.a} className="tm"><Crest name={m.a} /><span>{m.a}</span></TeamLink>
          </div>
          {isNext && <Countdown at={toDate(m.d, m.t).getTime()} />}
          <div className="bf">{longDate(m.d)} · {m.t} · {VENUE}</div>
          {isNext && <p className="bf"><a className="nx-btn" href="#tahmin">Skoru tahmin et</a></p>}
        </>}
        <BorderBeam size={140} duration={8} colorFrom="#e8c27a" colorTo="#ff5246" borderWidth={1.5} />
        <BorderBeam size={140} duration={8} delay={4} colorFrom="#ffffff" colorTo="#e3261c" borderWidth={1.5} />
      </GlassCard>
    </motion.div>
  )
}

function Hero() {
  const st = stats(), avg = st.played ? st.goals / st.played : 0
  const facts = !MATCHES.length ? [[<><NumberTicker value={st.teams} />/{TOTAL_TEAMS}</>, 'takım kayıtlı'], [<NumberTicker value={Math.max(0, TOTAL_TEAMS - st.teams)} />, 'kontenjan kaldı'], [<NumberTicker value={2} />, 'grup'], [<NumberTicker value={6} />, 'kişilik takımlar']] : [[<NumberTicker value={st.left} />, 'takım kaldı'], [<NumberTicker value={st.played} />, 'maç oynandı'], [<NumberTicker value={st.goals} />, 'gol'], [<NumberTicker value={avg} decimals={1} />, 'maç başı gol']]
  return (
    <header className="hero band" id="top">
      <div className="wrap">
        <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: .1 } } }}>
          <motion.span className="chip glass" variants={up}><i /> 2026 · {MATCHES.length && MATCHES.every(m => m.s) ? st.stage : 'Bağımsız öğrenci turnuvası'}</motion.span>
          <h1>
            <motion.span className="metal" variants={up}>Bölümler Arası</motion.span>
            <motion.span className="shiny" variants={up}>Futbol</motion.span>
            <motion.span className="metal" variants={up}>Turnuvası</motion.span>
          </h1>
          <motion.p className="lead" variants={up}>Puan durumu, fikstür, sonuçlar ve gol krallığı tek yerde. Her maçtan sonra güncellenir.</motion.p>
          <motion.div className="facts" variants={up}>
            {facts.map(([b, s]) => <div key={s} className="glass"><b className="num">{b}</b><span>{s}</span></div>)}
          </motion.div>
        </motion.div>
        <Board />
      </div>
    </header>
  )
}

function Ticker() {
  return (
    <div className="ticker">
      <Marquee duration={45} repeat={3}>
        {ALL_TEAMS.map(n => <span className="it" key={n}><Crest name={n} />{n}<span className="sep">✦</span></span>)}
      </Marquee>
    </div>
  )
}

/* ---------------- Nav ---------------- */
const LINKS = [['tahmin', 'Tahmin'], ['puan', 'Puan durumu'], ['fikstur', 'Fikstür'], ['eleme', 'Eleme'], ['gol', 'Gol krallığı']]
const ROUTES = ['tahmin', 'puan', 'fikstur', 'eleme', 'gol']
function useRoute() {
  const read = () => { const h = window.location.hash.slice(1); return ROUTES.includes(h) ? h : 'home' }
  const [r, setR] = useState(read)
  useEffect(() => { const f = () => { setR(read()); window.scrollTo({ top: 0, behavior: 'instant' }) }; window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f) }, [])
  return r
}

function Nav({ on }) {
  return (
    <motion.nav className="nav glass" aria-label="Sayfalar" initial={{ y: -40, opacity: 0, x: '-50%' }} animate={{ y: 0, opacity: 1, x: '-50%' }} transition={{ duration: .8, ease }}>
      <div className="nav-in">
        <a className={`brand${on === 'home' ? ' on-brand' : ''}`} href="#" onClick={e => { e.preventDefault(); history.pushState(null, '', window.location.pathname + window.location.search); window.dispatchEvent(new HashChangeEvent('hashchange')) }} aria-current={on === 'home' ? 'page' : undefined}>BA Cup</a>
        {LINKS.map(([id, l]) => (
          <a key={id} href={`#${id}`} className={on === id ? 'on' : ''} aria-current={on === id ? 'page' : undefined}>
            {on === id && <motion.span layoutId="navpill" className="pill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}{l}
          </a>
        ))}
      </div>
    </motion.nav>
  )
}

const PAGE_INFO = {
  tahmin: ['Tahmin ligi', 'Skoru tahmin et, maçın adamını seç'],
  puan: ['Puan durumu', 'Gruplar, sıralama ve averaj'],
  fikstur: ['Fikstür', 'Tüm maçlar ve sonuçlar'],
  eleme: ['Eleme', 'Eleme aşaması ve kupa'],
  gol: ['Gol krallığı', 'En çok gol atan oyuncular'],
}
function QuickLinks() {
  return (
    <section className="band quick"><div className="wrap">
      <div className="qgrid">
        {ROUTES.map((id, i) => (
          <motion.a key={id} href={`#${id}`} className={`qcard glass q-${id}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3 + i * .08, duration: .6, ease }} whileHover={{ y: -4 }}>
            <b>{PAGE_INFO[id][0]}</b>
            <span className="qd">{PAGE_INFO[id][1]}</span>
            <svg className="qa" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </motion.a>
        ))}
      </div>
    </div></section>
  )
}

const Head = ({ k, title, note, children }) => (
  <motion.div className="sh" initial="hidden" animate="show" variants={up}>
    <div><span className="kicker">{k}</span><h2>{title}</h2></div>
    {note && <p>{note}</p>}{children}
  </motion.div>
)

/* ---------------- Standings ---------------- */
function GroupTable({ g }) {
  const rows = table(g), left = MATCHES.filter(m => m.g == g && !m.s).length, played = MATCHES.filter(m => m.g == g && m.s).length
  return (
    <GlassCard className="gt" size={420}>
      <div className="hd">
        <h3 aria-label={gl(g)}><b>{g}</b>Grup</h3>
        <span>{left ? `${played}/${played + left} maç oynandı` : 'Grup tamamlandı'}</span>
      </div>
      <div className="lt" role="table" aria-label={`${gl(g)} puan durumu`}>
        <div className="lr lh" role="row">
          <span role="columnheader">#</span><span role="columnheader" className="lname">Takım</span>
          <span role="columnheader" title="Oynanan">O</span><span role="columnheader" title="Galibiyet" className="hs">G</span><span role="columnheader" title="Beraberlik" className="hs">B</span><span role="columnheader" title="Mağlubiyet" className="hs">M</span>
          <span role="columnheader" title="Atılan gol" className="hs2">AG</span><span role="columnheader" title="Yenilen gol" className="hs2">YG</span><span role="columnheader" title="Averaj">Av</span><span role="columnheader" title="Son maçlar" className="hs2">Form</span><span role="columnheader">P</span>
        </div>
        <LayoutGroup>
          {rows.map((r, i) => (
            <motion.div layout key={r.n} role="row" className={`lr ${['qf', 'qf', 'po', 'po4'][i] || ''}`} transition={{ type: 'spring', stiffness: 400, damping: 34 }}>
              <span className="pos" title={['Çeyrek final', 'Çeyrek final', 'Play-off', 'En iyi 4. ise play-off'][i]}>{i + 1}</span>
              <TeamLink name={r.n} className="lname tn"><Crest name={r.n} /><span>{r.n}</span></TeamLink>
              <span className="num">{r.o}</span><span className="num hs">{r.w}</span><span className="num hs">{r.dr}</span><span className="num hs">{r.l}</span>
              <span className="num hs2">{r.f}</span><span className="num hs2">{r.a}</span>
              <span className="num">{r.av > 0 ? '+' : ''}{r.av}</span>
              <span className="fm hs2">{r.form.length ? r.form.slice(-3).map((f, j) => <i key={j} style={{ background: FC[f] }} title={FN[f]}>{f}</i>) : <em>–</em>}</span>
              <span className="pt">{r.p}</span>
            </motion.div>
          ))}
        </LayoutGroup>
      </div>
    </GlassCard>
  )
}

function Standings() {
  return (
    <section id="puan" className="band"><div className="wrap">
      <Head k="Gruplar" title={drawDone ? 'Puan durumu' : 'Katılan takımlar'} note={drawDone ? null : `${ALL_TEAMS.length}/${TOTAL_TEAMS} takım kayıtlı. Kura çekilince takımlar iki gruba ayrılacak ve puan durumu burada görünecek.`} />
      {drawDone ? <div className="groups">{Object.keys(TEAMS).map(g => <GroupTable key={g} g={g} />)}</div> : <div className="teamgrid">
        {ALL_TEAMS.map((n, i) => <GlassCard key={n} className="tcard" size={220}><TeamLink name={n} className="tfill"><Crest name={n} /><b>{n}</b><span>{i + 1}. kayıt · Detaylar</span></TeamLink></GlassCard>)}
        {Array.from({ length: Math.max(0, TOTAL_TEAMS - ALL_TEAMS.length) }, (_, i) => <div key={'e' + i} className="tcard empty"><span className="slot">?</span><b>Yer açık</b><span>Takım bekleniyor</span></div>)}
      </div>}
      {drawDone && <div className="lg">
        <span><i className="dot qf" />1. ve 2.: Çeyrek final</span>
        <span><i className="dot po" />3.: Play-off</span>
        <span><i className="dot po4" />4.: Gruplar arası en iyi 4. play-off oynar</span>
        <span>Galibiyet 3, beraberlik 1 puan · Sıralama: puan, averaj, atılan gol</span>
      </div>}
    </div></section>
  )
}

/* ---------------- Fixtures ---------------- */
function MatchCard({ m }) {
  const p = !!m.s, hw = p && m.s[0] > m.s[1], aw = p && m.s[1] > m.s[0], dr = p && !hw && !aw
  const cls = w => (p ? (w || dr ? ' w' : ' l') : '')
  const goals = p && m.sc?.length ? [...new Set(m.sc.map(x => x[0]))].map(n => { const c = m.sc.filter(x => x[0] === n).length; return n + (c > 1 ? ` (${c})` : '') }).join(', ') : ''
  return (
    <motion.div layout className="tilt" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .96 }} transition={{ duration: .4, ease }}>
      <GlassCard as="article" className="mc" tilt={10} size={260}>
        <div className="top"><b>{gl(m.g)} · {m.n}. maç</b><span>{m.d ? `${longDate(m.d)} · ${m.t}` : 'Saha bekleniyor'}</span></div>
        <div className="row">
          <TeamLink name={m.h} className={`side${cls(hw)}`}><Crest name={m.h} /><span>{m.h}</span></TeamLink>
          <div className={`sc${p ? ' num' : ' up'}`}>{p ? `${m.s[0]} – ${m.s[1]}` : 'Oynanacak'}</div>
          <TeamLink name={m.a} className={`side r${cls(aw)}`}><Crest name={m.a} /><span>{m.a}</span></TeamLink>
        </div>
        {goals && <div className="gl"><b>Goller:</b> {goals}</div>}
      </GlassCard>
    </motion.div>
  )
}

const FILTERS = [['all', 'Tümü'], ['1', '1. Grup'], ['2', '2. Grup'], ['3', '3. Grup'], ['up', 'Oynanacak']]
function Fixtures() {
  const [f, setF] = useState(() => { try { return localStorage.getItem('fx-filter') || 'all' } catch { return 'all' } })
  useEffect(() => { try { localStorage.setItem('fx-filter', f) } catch { /* yok */ } }, [f])
  const list = MATCHES.filter(m => f === 'all' || (f === 'up' ? !m.s : String(m.g) === f)).sort((x, y) => key(x).localeCompare(key(y)))
  const days = [...new Set(list.map(m => m.d))]
  return (
    <section id="fikstur" className="band"><div className="wrap">
      <Head k="Maçlar" title="Fikstür ve sonuçlar">
        {!!MATCHES.length && <div className="flt glass" role="group" aria-label="Filtre">
          {FILTERS.map(([k, l]) => (
            <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)}>
              {f === k && <motion.span layoutId="fpill" className="pill" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}{l}
            </button>
          ))}
        </div>}
      </Head>
      {!MATCHES.length ? <p className="empty-note glass">Fikstür kura çekiminden sonra burada açıklanacak.</p> : !list.length && <p style={{ color: 'var(--mute)' }}>Oynanacak maç kalmadı.</p>}
      {days.map(d => (
        <div className="wk" key={d || 'tbd'}><h3>{d ? longDate(d) : 'Saha bekleniyor · bu sırayla oynanacak'}</h3>
          <motion.div layout className="cards">
            <AnimatePresence mode="popLayout">
              {list.filter(m => m.d === d).map(m => <MatchCard key={m.n} m={m} />)}
            </AnimatePresence>
          </motion.div>
        </div>
      ))}
    </div></section>
  )
}

/* ---------------- Knockout ---------------- */
const shortLab = s => (s || '').replace('Çeyrek final ', 'ÇF').replace('Yarı final ', 'YF')
const goalList = (sc, t) => { const l = (sc || []).filter(x => x[1] === t); return [...new Set(l.map(x => x[0]))].map(n => ({ n, c: l.filter(x => x[0] === n).length })) }

function Cup() {
  return (
    <svg viewBox="0 0 120 150" aria-hidden="true">
      <defs>
        <linearGradient id="gold" x1="0" x2="1"><stop offset="0" stopColor="#9c7428" /><stop offset=".45" stopColor="#ffe7a8" /><stop offset=".6" stopColor="#e8c27a" /><stop offset="1" stopColor="#8a6420" /></linearGradient>
        <linearGradient id="base" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2a2f" /><stop offset="1" stopColor="#0b0b0d" /></linearGradient>
      </defs>
      <path d="M30 10h60v28c0 22-13 38-30 38S30 60 30 38Z" fill="url(#gold)" />
      <path d="M30 18H14c0 20 8 30 20 32M90 18h16c0 20-8 30-20 32" fill="none" stroke="url(#gold)" strokeWidth="6" />
      <path d="M42 16c0 18 4 30 12 38" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" />
      <rect x="54" y="74" width="12" height="26" fill="url(#gold)" /><path d="M38 100h44l6 18H32Z" fill="url(#gold)" />
      <rect x="26" y="118" width="68" height="24" rx="5" fill="url(#base)" stroke="rgba(232,194,122,.5)" />
      <rect x="40" y="125" width="40" height="10" rx="2" fill="url(#gold)" opacity=".85" />
    </svg>
  )
}

// Ağaçtaki konumlar (kutunun yüzdesi olarak: x, y)
const KPOS = { 'ÇF1': [9, 27], 'ÇF2': [9, 79], 'YF1': [29, 53], 'F': [50, 53], 'YF2': [71, 53], 'ÇF3': [91, 27], 'ÇF4': [91, 79] }
const KW = { cf: 16, yf: 16, f: 18 } // kutu genişliği (%)
const KLINKS = [['ÇF1', 'YF1'], ['ÇF2', 'YF1'], ['ÇF3', 'YF2'], ['ÇF4', 'YF2'], ['YF1', 'F'], ['YF2', 'F']]

function BNode({ k, i }) {
  const w = winner(k), [x, y] = KPOS[k.id]
  return (
    <div className="kb-pos" style={{ left: `${x - KW[k.r] / 2}%`, top: `${y}%`, width: `${KW[k.r]}%` }}>
    <motion.div className={`kb-n kb-${k.r}${k.s ? ' done' : ''}`}
      initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .15 + i * .07, duration: .5, ease }}>
      {[['h', 'lh', 0], ['a', 'la', 1]].map(([n, l, j]) => (
        <TeamLink key={n} name={k[n]} className={`kb-t${w ? (w === k[n] ? ' win' : ' lose') : ''}`}>
          {k[n] ? <Crest name={k[n]} /> : <span className="q">?</span>}
          <span className="kb-name">{k[n] || shortLab(k[l])}</span>
          <b className="num">{k.s ? k.s[j] : ''}</b>
        </TeamLink>
      ))}
      {k.p && <i className="kb-pen">pen. {k.p[0]}-{k.p[1]}</i>}
    </motion.div>
    </div>
  )
}

function Bracket({ ko }) {
  const by = Object.fromEntries(ko.filter(k => k.id).map(k => [k.id, k]))
  const fin = by.F, champ = winner(fin)
  const path = ([a, b]) => {
    const [x1, y1] = KPOS[a], [x2, y2] = KPOS[b], left = x2 > x1
    const s = x1 + (left ? 1 : -1) * KW[by[a].r] / 2, e = x2 - (left ? 1 : -1) * KW[by[b].r] / 2, m = (s + e) / 2
    return `M${s} ${y1}H${m}V${y2}H${e}`
  }
  return (
    <div className="kb glass">
      <div className="kb-lab" style={{ left: '9%' }}><span className="lf">Çeyrek final</span><span className="ls">ÇF</span></div>
      <div className="kb-lab" style={{ left: '29%' }}><span className="lf">Yarı final</span><span className="ls">YF</span></div>
      <div className="kb-lab" style={{ left: '71%' }}><span className="lf">Yarı final</span><span className="ls">YF</span></div>
      <div className="kb-lab" style={{ left: '91%' }}><span className="lf">Çeyrek final</span><span className="ls">ÇF</span></div>
      <svg className="kb-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {KLINKS.map(l => <path key={l.join()} d={path(l)} className="kb-l" vectorEffect="non-scaling-stroke" />)}
        {KLINKS.filter(([a]) => winner(by[a])).map(l => (
          <motion.path key={'g' + l.join()} d={path(l)} className="kb-l on" vectorEffect="non-scaling-stroke"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .5, duration: .8, ease }} />
        ))}
      </svg>
      <motion.div className="kb-cup" animate={{ y: [0, -6, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}><Cup /></motion.div>
      <div className="kb-flab">Final</div>
      {['ÇF1', 'ÇF2', 'YF1', 'F', 'YF2', 'ÇF3', 'ÇF4'].map((id, i) => <BNode key={id} k={by[id]} i={i} />)}
      <div className={`kb-champ${champ ? ' on' : ''}`}>
        {champ ? <><span>Şampiyon</span><b>{champ}</b></> : <><span>Kupa kimin olacak?</span><b>{fin.d ? shortDate(fin.d) : 'Final'} · {VENUE}</b></>}
      </div>
    </div>
  )
}

function KMatch({ k }) {
  const w = winner(k), done = !!k.s
  const tag = w && (k.r === 'f' ? 'Şampiyon' : k.r === '3' ? 'Üçüncü' : 'Tur atladı')
  const side = (n, l) => (
    <TeamLink name={k[n]} className={`km-t${n === 'a' ? ' r' : ''}${w ? (w === k[n] ? ' win' : ' lose') : ''}`}>
      <span className="km-c">{k[n] ? <Crest name={k[n]} /> : <span className="q">?</span>}</span>
      <span className="km-n">{k[n] || k[l]}</span>
      {tag && w === k[n] && <span className="km-tag">{tag}</span>}
    </TeamLink>
  )
  const gh = done && k.h ? goalList(k.sc, k.h) : [], ga = done && k.a ? goalList(k.sc, k.a) : []
  return (
    <GlassCard className={`km${k.r === 'f' ? ' fin' : ''}`} size={320}>
      <div className="km-top"><b>{k.lab}</b><span className={done ? 'end' : ''}>{done ? 'Maç sonu' : `${longDate(k.d)}${k.t ? ` · ${k.t}` : ''}`}</span></div>
      <div className="km-row">
        {side('h', 'lh')}
        <div className="km-mid">
          {done ? <b className="num">{k.s[0]}<i>–</i>{k.s[1]}</b> : <b className="num tm">{k.t || 'vs'}</b>}
          {k.p && <em>Penaltılar {k.p[0]}–{k.p[1]}</em>}
          {!done && <small>{VENUE}</small>}
        </div>
        {side('a', 'la')}
      </div>
      {(gh.length > 0 || ga.length > 0) && (
        <div className="km-g">
          <ul>{gh.map(g => <li key={g.n}><i>⚽</i>{g.n}{g.c > 1 && <b>×{g.c}</b>}</li>)}</ul>
          <ul className="r">{ga.map(g => <li key={g.n}>{g.c > 1 && <b>×{g.c}</b>}{g.n}<i>⚽</i></li>)}</ul>
        </div>
      )}
    </GlassCard>
  )
}

const KTABS = [['cf', 'Çeyrek final', ['cf']], ['yf', 'Yarı final', ['yf']], ['f', 'Final', ['f', '3']], ['po', 'Play-off', ['po']]]
function Knockout() {
  const ko = knockout()
  const cur = ko.find(k => k.r !== '3' && k.r !== 'po' && !k.s)?.r || 'f'
  const [tab, setTab] = useState(cur)
  const list = ko.filter(k => KTABS.find(t => t[0] === tab)[2].includes(k.r)).sort((a, b) => (a.r === 'f') - (b.r === 'f'))
  return (
    <section id="eleme" className="band"><div className="wrap">
      <Head k="Eleme" title="Kupaya giden yol" note="Kazanan bir üst tura çıkar. Berabere biten maçta penaltılara gidilir." />
      <Bracket ko={ko} />
      <div className="km-head">
        <h3>Maç merkezi</h3>
        <div className="flt glass" role="tablist" aria-label="Tur">
          {KTABS.map(([id, l]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} aria-pressed={tab === id} onClick={() => setTab(id)}>
              {tab === id && <motion.span layoutId="kpill" className="pill" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}{l}
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} className="km-list" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .3, ease }}>
          {list.map(k => <KMatch key={k.lab} k={k} />)}
        </motion.div>
      </AnimatePresence>
    </div></section>
  )
}

/* ---------------- Scorers ---------------- */
const inits = n => n.trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toLocaleUpperCase('tr')
function Avatar({ p, big }) {
  return <span className={'av logo' + (big ? ' big' : '')} style={{ '--tc': INFO[p.t]?.c || '#555' }} title={p.t}><Crest name={p.t} /></span>
}
const MEDAL = ['', 'gold', 'silver', 'bronze']
function Scorers() {
  const open = useContext(TeamCtx)
  const l = scorers()
  // aynı gol sayısı aynı sırayı paylaşır
  l.forEach((p, i) => (p.rk = i && l[i - 1].g === p.g ? l[i - 1].rk : i + 1))
  const king = l[0], podium = l.slice(1, 3), rest = l.slice(3)
  const played = t => teamReport(t).st.o || 1
  return (
    <section id="gol" className="band"><div className="wrap">
      <Head k="Golcüler" title="Gol krallığı" note="Her maçtan sonra güncellenir. Oyuncuya dokununca takımı açılır." />
      {!l.length && <p className="empty-note glass">Henüz gol atılmadı. İlk golü atan buraya yazılır.</p>}


      {king && (
        <motion.button type="button" className="king" style={{ '--tc': INFO[king.t]?.c || '#555' }} onClick={() => open(king.t)}
          initial={{ opacity: 0, y: 24, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .7, ease }}>
          <div className="k-bg" aria-hidden="true"><Crest name={king.t} /></div>
          <div className="k-rays" aria-hidden="true" />
          <div className="k-main">
            <span className="k-tag">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M3 18h18l-1.5-10-4.5 4-3-7-3 7-4.5-4Z" fill="currentColor" /></svg>
              Gol kralı
            </span>
            <div className="k-who">
              <Avatar p={king} big />
              <div>
                <b className="k-name">{king.n}</b>
                <span className="k-team">{king.t}</span>
              </div>
            </div>
            <span className="k-avg">Maç başı {(king.g / played(king.t)).toFixed(1).replace('.', ',')} gol</span>
          </div>
          <div className="k-goals"><b className="num">{king.g}</b><span>gol</span></div>
          <ShineBorder shineColor={['#e8c27a', '#fff3c4', '#e3261c']} borderWidth={1.5} />
        </motion.button>
      )}

      {!!podium.length && <div className="gk-pod">
        {podium.map((p, i) => (
          <motion.button type="button" key={p.n + p.t} className={`pm ${MEDAL[p.rk] || ''}`} style={{ '--tc': INFO[p.t]?.c || '#555' }} onClick={() => open(p.t)}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 + i * .08, duration: .6, ease }}>
            <span className="medal num">{p.rk}</span>
            <Avatar p={p} />
            <b className="pm-n">{p.n}</b>
            <span className="pm-t">{p.t}</span>
            <span className="pm-g"><b className="num">{p.g}</b> gol</span>
          </motion.button>
        ))}
      </div>}

      {!!rest.length && <div className="gk-list glass">
        {rest.map((p, i) => (
          <motion.button type="button" className="gr" key={p.n + p.t} onClick={() => open(p.t)} style={{ '--tc': INFO[p.t]?.c || '#555' }}
            initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .25 + i * .04, duration: .45, ease }}>
            <span className="gr-r num">{p.rk}</span>
            <Avatar p={p} />
            <span className="gr-n"><b>{p.n}</b><small>{p.t}</small></span>
            <span className="gr-balls" aria-hidden="true">{Array.from({ length: Math.min(p.g, 5) }, (_, j) => <i key={j}>⚽</i>)}</span>
            <span className="gr-g num">{p.g}</span>
          </motion.button>
        ))}
      </div>}
    </div></section>
  )
}

function Background() {
  return <div className="bgfx" aria-hidden="true"><div className="blob b1" /><div className="blob b2" /><div className="blob b3" /><div className="grid" /><div className="grain" /></div>
}

const shortName = n => { const w = n.trim().split(/\s+/); if (n.length <= 10 || w.length < 2) return n; const a = w[0][0] + '. ' + w[w.length - 1]; return a.length <= 13 ? a : w[0] + ' ' + w[w.length - 1][0] + '.' }
const ROW_Y = { F: 17, O: 41, D: 64, K: 86 }
function Pitch({ squad, color }) {
  const { rows, bench } = lineup(squad)
  return (
    <div className="kd" style={{ '--tc': color }}>
      <div className="pitch">
        <svg className="lines" viewBox="0 0 68 100" preserveAspectRatio="none" aria-hidden="true">
          <g fill="none" stroke="rgba(255,255,255,.55)" strokeWidth=".45" vectorEffect="non-scaling-stroke">
            <rect x="2" y="2" width="64" height="96" rx=".5" />
            <line x1="2" y1="50" x2="66" y2="50" />
            <ellipse cx="34" cy="50" rx="9" ry="9" />
            <rect x="15" y="2" width="38" height="15" /><rect x="25" y="2" width="18" height="5.5" />
            <rect x="15" y="83" width="38" height="15" /><rect x="25" y="92.5" width="18" height="5.5" />
            <path d="M27 17a9 9 0 0 0 14 0M27 83a9 9 0 0 1 14 0" />
          </g>
          <g fill="rgba(255,255,255,.7)"><circle cx="34" cy="50" r=".7" /><circle cx="34" cy="12" r=".5" /><circle cx="34" cy="88" r=".5" /></g>
        </svg>
        {Object.entries(rows).flatMap(([z, ps]) => ps.map((p, i) => (
          <motion.div className={'pp' + (z === 'K' ? ' gk' : '') + (p.k ? ' cap' : '')} key={p.ad}
            style={{ left: `${(100 * (i + 1)) / (ps.length + 1)}%`, top: `${ROW_Y[z]}%` }}
            initial={{ opacity: 0, scale: .6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .15 + i * .05 + (z === 'F' ? 0 : z === 'O' ? .1 : z === 'D' ? .2 : .3), duration: .4, ease }}>
            <span className="shirt"><b className={p.no != null ? 'num' : 'ini'}>{p.no ?? p.ad.trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toLocaleUpperCase('tr')}</b>{p.k && <em>K</em>}{p.gol > 0 && <i className="num">{p.gol}</i>}</span>
            <span className="pn" title={p.ad}>{shortName(p.ad)}</span>
          </motion.div>
        )))}
      </div>
      {bench.length > 0 && <div className="bench">
        <span className="bl">Yedekler</span>
        {bench.map(p => <span className="bp" key={p.ad}><b className="num">{p.no ?? '–'}</b>{p.ad}{p.k && <em>K</em>}{p.gol > 0 && <i className="num">{p.gol} gol</i>}</span>)}
      </div>}
    </div>
  )
}

function TeamSheet({ name, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!name) return
    const prev = document.activeElement
    const onKey = e => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    const o = document.body.style.overflow; document.body.style.overflow = 'hidden'
    setTimeout(() => ref.current?.focus(), 50)
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = o; prev?.focus?.() }
  }, [name, onClose])
  const r = name ? teamReport(name) : null
  return (
    <AnimatePresence>
      {name && (
        <motion.div className="sheet-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div className="sheet glass" role="dialog" aria-modal="true" aria-labelledby="sheet-title" tabIndex={-1} ref={ref}
            initial={{ y: 60, opacity: 0, scale: .97 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ duration: .45, ease }}
            onClick={e => e.stopPropagation()}>
            <button type="button" className="x" onClick={onClose} aria-label="Kapat">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
            <div className="sh-top" style={{ '--tc': INFO[name]?.c || '#555' }}>
              <div className="sh-crest"><Crest name={name} /></div>
              <div>
                <h3 id="sheet-title">{name}</h3>
                <p>{r.pos ? `${gl(r.pos.g)} · ${r.pos.i}. sırada · ${r.pos.p} puan` : r.group ? gl(r.group) : 'Kura bekleniyor'}</p>
              </div>
            </div>
            <div className="sh-stats">
              {[['Oynanan', r.st.o], ['Galibiyet', r.st.w], ['Beraberlik', r.st.d], ['Mağlubiyet', r.st.l], ['Attığı', r.st.f], ['Yediği', r.st.a]].map(([l, v]) => <div key={l}><b className="num">{v}</b><span>{l}</span></div>)}
            </div>

            <h4>Kadro{r.squad.length > 0 && <span className="sh-cnt">{r.squad.length} oyuncu</span>}</h4>
            {!r.squad.length && <p className="sh-empty">Kadro yakında açıklanacak.</p>}
            {r.squad.length > 0 && <Pitch squad={r.squad} color={INFO[name]?.c || '#1f4fa0'} />}

            <h4>Oynanan maçlar</h4>
            {!r.played.length && <p className="sh-empty">Henüz oynanmış maç yok.</p>}
            <div className="sh-list">
              {r.played.map(m => {
                const home = m.h === name, opp = home ? m.a : m.h, us = home ? m.s[0] : m.s[1], them = home ? m.s[1] : m.s[0]
                const res = us > them ? 'G' : us < them ? 'M' : 'B'
                const ours = (m.sc || []).filter(x => x[1] === name), theirs = (m.sc || []).filter(x => x[1] === opp)
                const fmt = l => [...new Set(l.map(x => x[0]))].map(p => { const c = l.filter(x => x[0] === p).length; return p + (c > 1 ? ` (${c})` : '') }).join(', ')
                return (
                  <div className="sh-m" key={(m.n || m.lab) + opp}>
                    <div className="sh-mh"><span className="res" style={{ background: FC[res] }}>{res}</span><span className="lab">{m.lab}{m.d ? ` · ${shortDate(m.d)}` : ''}</span></div>
                    <div className="sh-mr">
                      <span className="us">{name}</span>
                      <b className="num">{us} – {them}</b>
                      <span className="opp"><Crest name={opp} />{opp}</span>
                    </div>
                    {(ours.length > 0 || theirs.length > 0) && <div className="sh-g">
                      {ours.length > 0 && <div><i>{name}:</i> {fmt(ours)}</div>}
                      {theirs.length > 0 && <div><i>{opp}:</i> {fmt(theirs)}</div>}
                    </div>}
                  </div>
                )
              })}
            </div>

            {r.scorers.length > 0 && <>
              <h4>Takımın golcüleri</h4>
              <div className="sh-sc">{r.scorers.map(x => <div key={x.p}><span>{x.p}</span><b className="num">{x.c}</b></div>)}</div>
            </>}

            <h4>Sıradaki maçlar</h4>
            {!r.upcoming.length && <p className="sh-empty">{r.group ? 'Planlanmış maç yok.' : 'Fikstür kuradan sonra açıklanacak.'}</p>}
            <div className="sh-list">
              {r.upcoming.map(m => { const opp = m.h === name ? m.a : m.h; return (
                <div className="sh-m up" key={(m.n || m.lab) + opp}><div className="sh-mh"><span className="lab">{m.lab}</span><span className="lab">{m.d ? `${longDate(m.d)} · ${m.t}` : 'Saha bekleniyor'}</span></div>
                  <div className="sh-mr"><span className="us">{name}</span><b className="vs2">vs</b><span className="opp"><Crest name={opp} />{opp}</span></div></div>) })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function App() {
  const [team, setTeam] = useState(null)
  const close = React.useCallback(() => setTeam(null), [])
  const route = useRoute()
  return (
    <TeamCtx.Provider value={setTeam}>
      <Background />
      <ScrollProgress />
      <Nav on={route} />
      <AnimatePresence mode="wait">
        <motion.main key={route} initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -16, filter: 'blur(6px)' }} transition={{ duration: .45, ease }}>
          {route === 'home' && <><Hero /><Ticker /><QuickLinks /></>}
          {route === 'tahmin' && <><div className="pagetop" /><Tahmin Head={Head} Crest={Crest} /></>}
          {route === 'puan' && <><div className="pagetop" /><Standings /></>}
          {route === 'fikstur' && <><div className="pagetop" /><Fixtures /></>}
          {route === 'eleme' && <><div className="pagetop" /><Knockout /></>}
          {route === 'gol' && <><div className="pagetop" /><Scorers /></>}
        </motion.main>
      </AnimatePresence>
      <footer className="band"><div className="wrap">
        <span><b>Bölümler Arası Spor Turnuvaları</b> · Öğrenciler tarafından düzenlenen bağımsız bir organizasyondur.</span>
        <span>Kayıt ve bilgi: Kaan Tekin, 0552 220 8374 · Instagram: TRÜ_turnuva</span>
        <span style={{ fontSize: 12 }}>Bazı animasyonlar Magic UI'dan (MIT) uyarlanmıştır.</span>
      </div></footer>
      <TeamSheet name={team} onClose={close} />
    </TeamCtx.Provider>
  )
}