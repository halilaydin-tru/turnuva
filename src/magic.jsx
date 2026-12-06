// Magic UI bileşenlerinden uyarlandı (MIT License, Copyright (c) Magic UI)
// https://github.com/magicuidesign/magicui — Tailwind yerine düz CSS ile
import React, { useCallback, useEffect, useRef } from 'react'
import { motion, useInView, useMotionTemplate, useMotionValue, useScroll, useSpring } from 'framer-motion'

export function BorderBeam({ size = 80, duration = 6, delay = 0, colorFrom = '#ff4a3d', colorTo = '#f2c14e', borderWidth = 2, reverse = false }) {
  return (
    <div className="beam" style={{ '--bw': `${borderWidth}px` }} aria-hidden="true">
      <motion.div
        className="beam-dot"
        style={{ width: size, offsetPath: `rect(0 auto auto 0 round ${size}px)`, '--cf': colorFrom, '--ct': colorTo }}
        initial={{ offsetDistance: '0%' }}
        animate={{ offsetDistance: reverse ? ['100%', '0%'] : ['0%', '100%'] }}
        transition={{ repeat: Infinity, ease: 'linear', duration, delay: -delay }}
      />
    </div>
  )
}

export function NumberTicker({ value, decimals = 0, delay = 0 }) {
  const ref = useRef(null)
  const mv = useMotionValue(0)
  const spring = useSpring(mv, { damping: 60, stiffness: 100 })
  const inView = useInView(ref, { once: true })
  useEffect(() => { if (inView) { const t = setTimeout(() => mv.set(value), delay * 1000); return () => clearTimeout(t) } }, [inView, value, delay, mv])
  useEffect(() => spring.on('change', v => {
    if (ref.current) ref.current.textContent = Number(v).toLocaleString('tr-TR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
  }), [spring, decimals])
  return <span ref={ref} className="num">{(0).toLocaleString('tr-TR', { minimumFractionDigits: decimals })}</span>
}

export function Marquee({ children, reverse = false, pauseOnHover = true, repeat = 4, duration = 40, className = '' }) {
  return (
    <div className={`mq ${pauseOnHover ? 'mq-pause' : ''} ${className}`} style={{ '--dur': `${duration}s` }}>
      {Array.from({ length: repeat }, (_, i) => (
        <div key={i} className="mq-track" style={reverse ? { animationDirection: 'reverse' } : undefined} aria-hidden={i > 0 || undefined}>{children}</div>
      ))}
    </div>
  )
}

export function ShineBorder({ borderWidth = 2, duration = 10, shineColor = ['#f2c14e', '#ff4a3d', '#fff3c4'] }) {
  return (
    <div className="shine" aria-hidden="true" style={{
      '--bw': `${borderWidth}px`, '--dur': `${duration}s`,
      backgroundImage: `radial-gradient(transparent,transparent,${[].concat(shineColor).join(',')},transparent,transparent)`,
    }} />
  )
}

export function MagicCard({ children, className = '', as = 'div', size = 260, color = 'rgba(227,38,28,.16)', ...rest }) {
  const mx = useMotionValue(-size), my = useMotionValue(-size)
  const bg = useMotionTemplate`radial-gradient(${size}px circle at ${mx}px ${my}px, ${color}, transparent 100%)`
  const border = useMotionTemplate`radial-gradient(${size}px circle at ${mx}px ${my}px, #ff4a3d, #262a33 100%)`
  const move = useCallback(e => { const r = e.currentTarget.getBoundingClientRect(); mx.set(e.clientX - r.left); my.set(e.clientY - r.top) }, [mx, my])
  const leave = useCallback(() => { mx.set(-size); my.set(-size) }, [mx, my, size])
  const M = motion[as]
  return (
    <M className={`mcard ${className}`} onPointerMove={move} onPointerLeave={leave} {...rest}>
      <motion.div className="mcard-edge" style={{ background: border }} aria-hidden="true" />
      <motion.div className="mcard-glow" style={{ background: bg }} aria-hidden="true" />
      <div className="mcard-in">{children}</div>
    </M>
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return <motion.div className="sprog" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
}

// Fareyi takip eden ışık + hafif 3D eğim (glass kartlar için)
export function GlassCard({ children, className = '', as = 'div', tilt = 0, glow = 'rgba(232,194,122,.14)', size = 320, style, ...rest }) {
  const mx = useMotionValue(-999), my = useMotionValue(-999)
  const rx = useSpring(0, { stiffness: 200, damping: 20 }), ry = useSpring(0, { stiffness: 200, damping: 20 })
  const bg = useMotionTemplate`radial-gradient(${size}px circle at ${mx}px ${my}px, ${glow}, transparent 70%)`
  const move = useCallback(e => {
    const r = e.currentTarget.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top
    mx.set(x); my.set(y)
    if (tilt) { rx.set(((y / r.height) - .5) * -tilt); ry.set(((x / r.width) - .5) * tilt) }
  }, [mx, my, rx, ry, tilt])
  const leave = useCallback(() => { mx.set(-999); my.set(-999); rx.set(0); ry.set(0) }, [mx, my, rx, ry])
  const M = motion[as]
  return (
    <M className={`glass ${className}`} onPointerMove={move} onPointerLeave={leave} style={{ rotateX: rx, rotateY: ry, ...style }} {...rest}>
      {children}
      <motion.div className="spot" style={{ background: bg }} aria-hidden="true" />
    </M>
  )
}
