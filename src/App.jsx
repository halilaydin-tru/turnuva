import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, LayoutGroup, useReducedMotion } from 'framer-motion'
import { TEAMS, MATCHES, VENUE, TOTAL_TEAMS } from './data.js'
import { BorderBeam, NumberTicker, Marquee, ShineBorder, ScrollProgress, GlassCard } from './magic.jsx'
import { lineup, INFO, ALL_TEAMS, drawDone, teamReport, table, knockout, winner, gl, matchLabel, scorers, boardMatch, stats, longDate, shortDate, key, toDate } from './logic.js'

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
  return <T type="button" className={`tlink ${className}`} onClick={e => { e.stopPropagation(); open(name) }} aria-label={`${name} takım sayfası`}>{children}
