import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

const HEADLINES = ['Design Engineer', 'Product Designer']

/* Original 11x11 pixel grids. 0 = transparent, other digits map to a palette. */
const SPRITES = {
  bot: {
    grid: [
      '00111110000',
      '01222221000',
      '01202201000',
      '01222221000',
      '00111110000',
      '01111111000',
      '11011101100',
      '01011101000',
      '00100010000',
      '01100011000',
      '00000000000',
    ],
    palette: { 1: '#4F8F6B', 2: '#E9F2E7' },
  },
  blob: {
    grid: [
      '00011100000',
      '00122210000',
      '01222221000',
      '01202201000',
      '01222221000',
      '00122210000',
      '01100011000',
      '01000001000',
      '00000000000',
      '00000000000',
      '00000000000',
    ],
    palette: { 1: '#131313', 2: '#F3F4EF' },
  },
  cat: {
    grid: [
      '01000001000',
      '01100011000',
      '01222221000',
      '01202201000',
      '01222221000',
      '00122210000',
      '01111111000',
      '01011101000',
      '00100010000',
      '01100011000',
      '00000000000',
    ],
    palette: { 1: '#E07A6A', 2: '#FFF5EE' },
  },
  star: {
    grid: [
      '00001000000',
      '00011100000',
      '01122211000',
      '00120210000',
      '00122210000',
      '01101011000',
      '01000001000',
      '00000000000',
      '00000000000',
      '00000000000',
      '00000000000',
    ],
    palette: { 1: '#4F8F6B', 2: '#E8A86A', 3: '#E07A6A', 4: '#8B7FD8' },
    colorMap: { 1: '#4F8F6B', 2: '#F2C06B', 3: '#E07A6A', 4: '#8B7FD8' },
  },
  /* Second set: design-tool themed */
  pen: {
    grid: [
      '00000001100',
      '00000012210',
      '00000112210',
      '00001112210',
      '00011222100',
      '00112211000',
      '01122100000',
      '01211000000',
      '01100000000',
      '01000000000',
      '00000000000',
    ],
    palette: { 1: '#131313', 2: '#F2C06B' },
  },
  frame: {
    grid: [
      '01111111000',
      '01000001000',
      '01033301000',
      '01030001000',
      '01033301000',
      '01000001000',
      '01044401000',
      '01044401000',
      '01000001000',
      '01111111000',
      '00000000000',
    ],
    palette: { 1: '#4F8F6B', 3: '#E07A6A', 4: '#8B7FD8' },
  },
  cube: {
    grid: [
      '00011100000',
      '00122210000',
      '01222221000',
      '01233321000',
      '01233321000',
      '01222221000',
      '00122210000',
      '00011100000',
      '00000000000',
      '00000000000',
      '00000000000',
    ],
    palette: { 1: '#131313', 2: '#8B7FD8', 3: '#C9C1F5' },
  },
  spark: {
    grid: [
      '00001000000',
      '00011100000',
      '00112210000',
      '01122211000',
      '00122210000',
      '00011100000',
      '00001000000',
      '00000000000',
      '00000000000',
      '00000000000',
      '00000000000',
    ],
    palette: { 1: '#E07A6A', 2: '#F2C06B' },
  },
}

function PixelSprite({ type, size = 45 }) {
  const sprite = SPRITES[type] || SPRITES.bot
  const colors = sprite.colorMap || sprite.palette
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 11 11"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="drop-shadow-[0_2px_0_rgba(19,19,19,0.08)]"
    >
      {sprite.grid.map((row, y) =>
        row.split('').map((c, x) =>
          c !== '0' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={colors[c] || '#131313'} /> : null,
        ),
      )}
    </svg>
  )
}

function PixelGlobe({ size = 38 }) {
  const grid = [
    '00011111000',
    '00122222100',
    '01223222210',
    '12332223221',
    '12322222221',
    '12223222221',
    '12222233221',
    '01222222210',
    '00122222100',
    '00011111000',
    '00000000000',
  ]
  const colors = { 1: '#131313', 2: '#E9F2E7', 3: '#4F8F6B' }
  return (
    <svg width={size} height={size} viewBox="0 0 11 11" shapeRendering="crispEdges" aria-hidden="true">
      {grid.map((row, y) =>
        row.split('').map((c, x) =>
          c !== '0' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={colors[c]} /> : null,
        ),
      )}
    </svg>
  )
}

const CREATURE_SETS = [
  [
    { id: 'a', type: 'bot', tip: 'Pixel-perfect... mostly.' },
    { id: 'b', type: 'blob', tip: 'Flow: interrupted.' },
    { id: 'c', type: 'cat', tip: 'Ctrl+Z yourself.' },
    { id: 'd', type: 'star', tip: 'Token budget exceeded!' },
  ],
  [
    { id: 'e', type: 'pen', tip: 'Auto-layout broke again.' },
    { id: 'f', type: 'frame', tip: 'One more iteration...' },
    { id: 'g', type: 'cube', tip: 'Shipped before lunch.' },
    { id: 'h', type: 'spark', tip: 'User tested. User won.' },
  ],
]

function Creature({ char, index, headlineKey, reduce, paused, tipVisible, onShowTip, onHideTip }) {
  const [pos, setPos] = useState(() => 8 + index * 20 + (index % 2 ? 5 : 0))
  const [dir, setDir] = useState(index % 2 === 0 ? 1 : -1)
  const [hop, setHop] = useState(0)
  const [flip, setFlip] = useState(false)

  useEffect(() => {
    if (reduce || paused) return
    const timer = setInterval(() => {
      setPos((p) => {
        let next = p + dir * (2 + Math.random() * 3)
        if (next > 84) { setDir(-1); next = 84 }
        if (next < 4) { setDir(1); next = 4 }
        return next
      })
      if (Math.random() > 0.45) setHop((h) => h + 1)
      if (Math.random() > 0.84) setFlip((f) => !f)
      if (Math.random() > 0.72) setDir((d) => -d)
    }, 850 + index * 110)
    return () => clearInterval(timer)
  }, [dir, index, paused, reduce])

  const activate = () => onShowTip(char.id, char.tip)
  const deactivate = () => onHideTip(char.id)

  return (
    <motion.div
      className="absolute top-0 z-20"
      style={{ left: `${pos}%` }}
      animate={reduce ? { x: '-50%', y: 0 } : { x: '-50%', y: paused ? 0 : [0, -7, 0] }}
      transition={paused || reduce ? { duration: 0.15 } : { duration: 0.35, ease: 'easeOut' }}
      onMouseEnter={activate}
      onMouseLeave={deactivate}
      onClick={activate}
      onFocus={activate}
      onBlur={deactivate}
      role="button"
      tabIndex={0}
      aria-label={`${char.type} character: ${char.tip}`}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate() } }}
    >
      <AnimatePresence>
        {tipVisible && (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 6, rotate: -3 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 4, rotate: -2 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute -top-12 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#131313] px-3 py-2 text-[11px] leading-none text-white shadow-lg"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            {char.tip}
            <span className="absolute left-1/2 top-full -translate-x-1/2 border-[6px] border-transparent border-t-[#131313]" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        key={`${headlineKey}-${hop}`}
        animate={reduce ? {} : { rotate: paused ? 0 : [0, dir * 4, 0], scaleX: flip ? -1 : 1 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="cursor-pointer"
      >
        <PixelSprite type={char.type} />
      </motion.div>
    </motion.div>
  )
}

/* Letters clip into / out of an invisible line box so the wave never shifts layout. */
function HeadlineWord({ text, mode, reduce }) {
  const letters = [...text]
  return (
    <span className="inline-flex flex-wrap justify-start" aria-label={text}>
      {letters.map((ch, i) => (
        <span key={`${text}-${i}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            initial={reduce ? { opacity: 0 } : { y: '110%', opacity: 0 }}
            animate={reduce ? { opacity: 1 } : { y: '0%', opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { y: '-115%', opacity: 0 }}
            transition={
              reduce
                ? { duration: 0.25 }
                : mode === 'exit'
                  ? { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.03 }
                  : { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.03 }
            }
            style={{ whiteSpace: ch === ' ' ? 'pre' : 'normal' }}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export default function FunHero({ onNavigate }) {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [showChars, setShowChars] = useState(true)
  const [hoveredId, setHoveredId] = useState(null)
  const [tips, setTips] = useState({})
  const [scrollPct, setScrollPct] = useState(0)
  const timers = useRef({})
  const headlineKey = HEADLINES[index]

  useEffect(() => {
    const id = setInterval(() => {
      setShowChars(false)
      setIndex((i) => (i + 1) % HEADLINES.length)
      // ~900ms wave + ~500ms before the new creatures drop in
      setTimeout(() => setShowChars(true), reduce ? 900 : 1400)
    }, 7000)
    return () => clearInterval(id)
  }, [reduce])

  useEffect(() => {
    const onScroll = () => {
      const root = document.documentElement
      const max = root.scrollHeight - root.clientHeight
      setScrollPct(max > 0 ? Math.round((root.scrollTop / max) * 100) : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    // Clear any lingering tooltip timers on unmount
    const t = timers.current
    return () => Object.values(t).forEach((id) => clearTimeout(id))
  }, [])

  const showTip = (id, text) => {
    clearTimeout(timers.current[id])
    setHoveredId(id)
    setTips((prev) => ({ ...prev, [id]: text }))
  }

  const hideTip = (id) => {
    setHoveredId(null)
    clearTimeout(timers.current[id])
    // Tooltips may stay briefly so two can be visible at once
    timers.current[id] = setTimeout(() => {
      setTips((prev) => {
        const next = { ...prev }
        delete next[id]
        return next
      })
    }, 1500)
  }

  const creatures = useMemo(() => CREATURE_SETS[index % CREATURE_SETS.length], [index])
  const go = (id) => onNavigate?.(id) ?? document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <section className="hero-playful relative overflow-hidden bg-[#F3F4EF] text-[#131313]">
      {/* Top row: intro left, pixel globe + recap label right */}
      <div className="mx-auto flex w-[min(1280px,calc(100%-40px))] flex-col gap-8 pt-24 sm:pt-28 md:w-[min(1280px,calc(100%-48px))] md:flex-row md:items-start md:justify-between md:gap-10 md:pt-32">
        <p className="max-w-[480px] text-[18px] leading-[1.75] sm:text-[21px] md:text-[25px]" style={{ fontFamily: "'Manrope', sans-serif" }}>
          7+ years fueled by coffee{' '}
          <span className="mx-0.5 inline-flex items-center gap-1.5 rounded-full border border-[#cfcfc8] bg-[#F8F8F5] px-2.5 py-1 align-middle text-[13px] sm:mx-1 sm:gap-2 sm:px-3 sm:text-[15px] md:text-[16px]">
            <span>☕</span><span className="font-semibold text-[#131313]">3</span><span className="text-[#7d7d77]">today</span>
          </span>{' '}
          and too many running shoes{' '}
          <span className="mx-0.5 inline-flex items-center gap-1.5 rounded-full border border-[#cfcfc8] bg-[#F8F8F5] px-2.5 py-1 align-middle text-[13px] sm:mx-1 sm:gap-2 sm:px-3 sm:text-[15px] md:text-[16px]">
            <span>👟</span><span className="font-semibold text-[#131313]">1,460</span><span className="text-[#7d7d77]">km</span>
          </span>
          , I build things people actually enjoy using.
        </p>

        <button
          type="button"
          onClick={() => go('work')}
          className="group flex w-fit shrink-0 items-center gap-3 self-start rounded-full bg-[#131313] py-2 pl-2 pr-4 text-white transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#131313]"
          aria-label="View my 2026 recap — jump to selected work"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F4EF] sm:h-10 sm:w-10">
            <PixelGlobe size={30} />
          </span>
          <span className="text-[11px] font-medium tracking-tight sm:text-[12px]" style={{ fontFamily: "'Space Mono', monospace" }}>
            View my 2026 recap
          </span>
        </button>
      </div>

      {/* Bottom: huge headline + wandering pixel creatures */}
      <div className="mx-auto flex w-[min(1280px,calc(100%-40px))] flex-col justify-end pb-10 pt-24 sm:pb-12 sm:pt-32 md:w-[min(1280px,calc(100%-48px))] md:pb-14 md:pt-56">
        <div className="relative">
          {/* Creatures sit on the top edge of the headline letters */}
          <div className="pointer-events-none absolute inset-x-0 -top-2 z-20 h-16 sm:h-20 md:top-0 md:h-24">
            <AnimatePresence mode="wait">
              {showChars && (
                <motion.div
                  key={headlineKey}
                  initial={reduce ? { opacity: 0 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0 }}
                  transition={{ duration: reduce ? 0.25 : 0.2 }}
                  className="pointer-events-none absolute inset-0"
                >
                  {creatures.map((char, i) => (
                    <motion.div
                      key={char.id}
                      className="pointer-events-auto absolute inset-0"
                      initial={reduce ? { opacity: 0 } : { opacity: 0, y: -50 }}
                      animate={reduce ? { opacity: 1 } : { opacity: 1, y: [-50, 0, -6, 0] }}
                      transition={
                        reduce
                          ? { duration: 0.25 }
                          : { duration: 0.65, delay: i * 0.09, times: [0, 0.62, 0.82, 1], ease: 'easeOut' }
                      }
                    >
                      <Creature
                        key={`${headlineKey}-${char.id}`}
                        char={char}
                        index={i}
                        headlineKey={headlineKey}
                        reduce={reduce}
                        paused={hoveredId === char.id}
                        tipVisible={Boolean(tips[char.id])}
                        onShowTip={showTip}
                        onHideTip={hideTip}
                      />
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <h1
            className="relative grid max-w-full font-semibold leading-[0.92] tracking-[-0.04em] [overflow-wrap:anywhere] lg:whitespace-nowrap lg:[overflow-wrap:normal]"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 'clamp(42px, 10.5vw, 150px)' }}
            aria-label={headlineKey}
          >
            <AnimatePresence initial={false} mode={reduce ? 'wait' : 'sync'}>
              <motion.span
                key={headlineKey}
                className="col-start-1 row-start-1 block"
                initial={reduce ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 1, transition: { duration: 0 } }}
                transition={{ duration: 0.25 }}
              >
                <HeadlineWord text={headlineKey} mode="enter" reduce={reduce} />
              </motion.span>
            </AnimatePresence>
          </h1>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-5 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-end sm:gap-6">
          <p className="max-w-[440px] text-[14px] leading-7 text-[#5f6762]" style={{ fontFamily: "'Manrope', sans-serif" }}>
            UI/UX designer working across fintech, SaaS, and mobile — turning messy problems into
            interfaces people actually enjoy using.
          </p>
          <div className="flex items-center gap-5 text-[13px] sm:gap-6" style={{ fontFamily: "'Manrope', sans-serif" }}>
            <a className="transition-colors hover:text-[#3E6A56]" href="#work" onClick={(e) => { e.preventDefault(); go('work') }}>See my work</a>
            <a className="transition-colors hover:text-[#3E6A56]" href="#contact" onClick={(e) => { e.preventDefault(); go('contact') }}>Let’s talk</a>
          </div>
        </div>
      </div>

      {/* Right edge: thin vertical scroll line with percentage */}
      <div className="fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex" aria-hidden="true">
        <span className="text-[10px] tracking-wider text-[#5f6762]" style={{ fontFamily: "'Space Mono', monospace" }}>
          {String(scrollPct).padStart(2, '0')}%
        </span>
        <div className="relative h-28 w-px bg-[#cfcfc8]">
          <div className="absolute inset-x-0 top-0 bg-[#131313] transition-[height] duration-150" style={{ height: `${scrollPct}%` }} />
        </div>
      </div>
    </section>
  )
}
