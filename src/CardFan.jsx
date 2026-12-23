import { useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

const VIDEO_SRC = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'

/* Mini UI "screenshots" and event cards are drawn in CSS — no photography. */
function MiniScreenshot({ variant }) {
  return (
    <div className={`mini-shot mini-shot-${variant}`}>
      <div className="mini-shot-bar"><i /><i /><i /></div>
      <div className="mini-shot-body">
        <span className="mini-shot-title" />
        <div className="mini-shot-stats"><b /><b /><b /></div>
        <div className="mini-shot-lines"><i /><i /></div>
      </div>
    </div>
  )
}

function EventCard({ label, sub, color }) {
  return (
    <div className="event-card" style={{ background: color }}>
      <span className="event-card-dot" />
      <strong>{label}</strong>
      <small>{sub}</small>
    </div>
  )
}

const CARDS = [
  {
    id: 'work',
    label: 'Recent work',
    desc: 'Fintech dashboards and product flows designed to feel clear, calm, and useful.',
    button: 'Read case studies',
    bg: '#FDD0A4',
    href: '#work',
    stickers: [
      { type: 'shot', variant: 'a', x: -36, y: -58, r: -8, w: 152 },
      { type: 'shot', variant: 'b', x: 120, y: -74, r: 7, w: 140 },
      { type: 'shot', variant: 'c', x: 52, y: -18, r: -3, w: 120 },
    ],
  },
  {
    id: 'video',
    label: 'Design in motion',
    desc: 'A little look at the details — the hover, the flow, the feeling.',
    button: 'Watch the vibe',
    bg: '#DCD7CF',
    video: VIDEO_SRC,
    href: '#about',
  },
  {
    id: 'projects',
    label: 'Side projects',
    desc: 'Daily design practice, small experiments, and things I build for fun.',
    button: 'See what I shipped',
    bg: '#D3CEFE',
    href: 'https://www.instagram.com/daily_design13/',
    external: true,
    stickers: [
      { type: 'icon', emoji: '✦', color: '#7C6EE6', x: -14, y: -58, r: -10, w: 64 },
      { type: 'icon', emoji: '📱', color: '#FFB36B', x: 66, y: -76, r: 8, w: 64 },
      { type: 'icon', emoji: '🎨', color: '#6BCB9A', x: 146, y: -46, r: -6, w: 64 },
      { type: 'icon', emoji: '⚡', color: '#6BA7E8', x: 52, y: -10, r: 12, w: 64 },
    ],
  },
  {
    id: 'talks',
    label: 'Public talks',
    desc: 'Sharing what I learn about design, product craft, and building better experiences.',
    button: 'Explore my talks',
    bg: '#A9D8FF',
    href: '#experience',
    stickers: [
      { type: 'event', label: 'Design Matters', sub: 'Tokyo · 2025', color: '#2B3347', x: -24, y: -62, r: -7, w: 132 },
      { type: 'event', label: 'Digital Leute', sub: 'Cologne · 2025', color: '#145A46', x: 118, y: -72, r: 8, w: 132 },
      { type: 'event', label: 'Growth Design', sub: 'Podcast', color: '#B05C5C', x: 52, y: -12, r: -4, w: 124 },
    ],
  },
]

const REST_ROT = [7, -5, 5, -5]
const STEP = 270 // 320px card width - 50px overlap
const CARD_W = 320
const CARD_H = 370

function Sticker({ st, si, reduce }) {
  return (
    <motion.div
      className="pointer-events-none absolute z-30"
      style={{ left: `calc(50% + ${st.x}px)`, top: st.y, width: st.w }}
      initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.4, y: 12, rotate: st.r - 6 }}
      animate={{ opacity: 1, scale: 1, y: 0, rotate: st.r }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 10 }}
      transition={{ duration: reduce ? 0.15 : 0.28, delay: reduce ? 0 : si * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      {st.type === 'shot' ? (
        <MiniScreenshot variant={st.variant} />
      ) : st.type === 'event' ? (
        <EventCard label={st.label} sub={st.sub} color={st.color} />
      ) : (
        <div
          className="flex h-16 w-16 items-center justify-center rounded-[18px] border-4 border-white text-2xl shadow-[0_10px_24px_rgba(0,0,0,0.14)]"
          style={{ background: st.color }}
        >
          {st.emoji}
        </div>
      )}
    </motion.div>
  )
}

function VideoCardContent({ card, isActive, videoRef, muted, playing, onPlay, onToggleSound, reduce }) {
  return (
    <>
      <video
        ref={videoRef}
        src={card.video}
        muted={muted}
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden="true"
      />
      <div className={`absolute inset-0 transition-colors duration-300 ${isActive ? 'bg-black/30' : 'bg-black/10'}`} />
      <button
        type="button"
        onClick={onToggleSound}
        className="absolute left-4 top-4 z-10 rounded-full bg-white/85 px-3 py-1.5 text-[11px] font-semibold text-[#2B3347] backdrop-blur"
        style={{ fontFamily: "'Figtree', sans-serif" }}
        aria-label={muted ? 'Unmute video' : 'Mute video'}
      >
        {muted ? 'Sound off' : 'Sound on'}
      </button>
      <AnimatePresence>
        {isActive && !playing && (
          <motion.button
            type="button"
            initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            onClick={onPlay}
            aria-label="Play video with sound"
            className="absolute left-1/2 top-1/2 z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#2B3347] shadow-lg"
          >
            <svg width="22" height="24" viewBox="0 0 24 24" fill="currentColor" className="ml-1"><path d="M8 5l12 7-12 7z" /></svg>
          </motion.button>
        )}
      </AnimatePresence>
      <div className="relative z-10 mt-auto">
        <p className="text-[15px] font-medium text-white/85" style={{ fontFamily: "'Figtree', sans-serif" }}>A little motion</p>
        <h3 className="mt-1 text-[36px] font-bold leading-none text-white" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
          {card.label}
        </h3>
      </div>
    </>
  )
}

export default function CardFan({ onNavigate }) {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(null)
  const [focused, setFocused] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const [mobileActive, setMobileActive] = useState(null)
  const [mobileVideoPlaying, setMobileVideoPlaying] = useState(false)
  const videoRef = useRef(null)
  const mobileVideoRef = useRef(null)
  const current = focused ?? active

  const navigate = (href, external) => {
    if (external) {
      window.open(href, '_blank', 'noopener,noreferrer')
      return
    }
    onNavigate?.(href.replace('#', ''))
  }

  const stopVideo = () => {
    setPlaying(false)
    setMuted(true)
    const v = videoRef.current
    if (v) {
      v.pause()
      v.muted = true
      v.currentTime = 0
    }
  }

  const stopMobileVideo = () => {
    setMobileVideoPlaying(false)
    const v = mobileVideoRef.current
    if (v) {
      v.pause()
      v.muted = true
      v.currentTime = 0
    }
  }

  const handlePlay = (e) => {
    e?.stopPropagation?.()
    const v = videoRef.current
    if (!v) return
    v.muted = false
    v.play().then(() => { setPlaying(true); setMuted(false) }).catch(() => {})
  }

  const toggleSound = (e) => {
    e.stopPropagation()
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }

  const handleMobilePlay = (e) => {
    e?.stopPropagation?.()
    const v = mobileVideoRef.current
    if (!v) return
    if (mobileVideoPlaying) {
      v.pause()
      v.muted = true
      setMobileVideoPlaying(false)
      return
    }
    v.muted = false
    v.play().then(() => setMobileVideoPlaying(true)).catch(() => {})
  }

  const handleCardClick = (card) => {
    if (card.id === 'video') {
      if (playing) {
        videoRef.current?.pause()
        setPlaying(false)
      } else {
        handlePlay()
      }
      return
    }
    if (card.id !== 'video') stopVideo()
    if (card.external) navigate(card.href, true)
    else navigate(card.href, false)
  }

  const getCardStyle = (i) => {
    const id = CARDS[i].id
    const isActive = current === id
    const activeIndex = CARDS.findIndex((c) => c.id === current)
    let x = 0
    let y = 0
    let rotate = REST_ROT[i]
    let scale = 1
    let opacity = 1
    let z = 40 - i * 5
    if (current !== null) {
      if (isActive) {
        rotate = 1; y = -18; scale = 1.02; z = 80
      } else {
        const dir = i < activeIndex ? -1 : 1
        x = dir * 105
        opacity = 0.5
        z = 30 - Math.abs(activeIndex - i)
      }
    }
    return { x, y, rotate, scale, opacity, zIndex: z }
  }

  return (
    <section className="bg-[#F6F1E9] px-3 py-10 sm:px-4 md:py-16" aria-label="Explore the portfolio">
      <div
        className="mx-auto w-full max-w-[1200px] overflow-hidden rounded-[20px] border border-[#e9e3d8] bg-[#FBFAF7] px-4 py-8 shadow-[0_10px_40px_rgba(43,51,71,0.05)] sm:px-5 sm:py-10 md:px-10 md:py-14"
        style={{ backgroundImage: 'radial-gradient(#d9d4ca 0.8px, transparent 0.8px)', backgroundSize: '22px 22px' }}
      >
        <div className="mb-7 flex flex-col gap-3 md:mb-8 md:flex-row md:items-end md:justify-between md:gap-6">
          <div>
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#6e7a71]" style={{ fontFamily: "'Figtree', sans-serif" }}>
              A little peek
            </p>
            <h2 className="text-[30px] font-bold leading-[1.1] tracking-[-0.02em] text-[#2B3347] sm:text-[36px] md:text-[48px]" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
              The work, the play,<br />the person behind it.
            </h2>
          </div>
          <p className="max-w-[320px] text-[15px] leading-[1.7] text-[#6a6f7a] md:block md:text-[16px]" style={{ fontFamily: "'Figtree', sans-serif" }}>
            A few doors into how I think, design, and keep learning.
          </p>
        </div>

        {/* Desktop fan */}
        <div
          className="relative hidden min-h-[520px] items-end justify-center pb-4 pt-24 md:flex"
          onMouseLeave={() => { setActive(null); stopVideo() }}
        >
          <div className="relative" style={{ width: CARD_W + STEP * 3, height: CARD_H + 30 }}>
            {CARDS.map((card, i) => {
              const s = getCardStyle(i)
              const isActive = current === card.id
              return (
                <motion.div
                  key={card.id}
                  className="absolute bottom-0 origin-center cursor-pointer"
                  style={{ width: CARD_W, height: CARD_H, left: i * STEP, zIndex: s.zIndex }}
                  animate={reduce ? { opacity: isActive || current === null ? 1 : 0.6 } : { x: s.x, y: s.y, rotate: s.rotate, scale: s.scale, opacity: s.opacity }}
                  transition={reduce ? { duration: 0.2 } : { type: 'spring', stiffness: 290, damping: 30, mass: 0.9, opacity: { duration: 0.15 } }}
                  onMouseEnter={() => setActive(card.id)}
                  onFocus={() => { setFocused(card.id); if (card.id !== 'video') stopVideo() }}
                  onBlur={() => { setFocused(null); stopVideo() }}
                  tabIndex={0}
                  role="button"
                  aria-label={card.label}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      handleCardClick(card)
                    }
                  }}
                  onClick={() => handleCardClick(card)}
                >
                  <AnimatePresence>
                    {isActive && card.stickers?.map((st, si) => (
                      <Sticker key={`${card.id}-${si}`} st={st} si={si} reduce={reduce} />
                    ))}
                  </AnimatePresence>

                  {isActive && card.id === 'video' && (
                    <motion.div
                      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute -top-16 left-2 z-30 flex items-start gap-2 text-[#145A46]"
                      style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                    >
                      <span className="text-[18px] font-semibold leading-tight">In case you are<br />tired of reading</span>
                      <svg width="44" height="40" viewBox="0 0 44 40" fill="none" aria-hidden="true">
                        <path d="M2 6C14 4 28 8 36 24M36 24L28 20M36 24L38 14" stroke="#145A46" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </motion.div>
                  )}

                  <div
                    className="relative flex h-full w-full flex-col overflow-hidden rounded-[28px] p-7"
                    style={{
                      background: card.bg,
                      boxShadow: isActive ? '0 22px 50px rgba(90, 110, 95, 0.28)' : '0 8px 24px rgba(43,51,71,0.08)',
                    }}
                  >
                    {card.video ? (
                      <VideoCardContent
                        card={card}
                        isActive={isActive}
                        videoRef={videoRef}
                        muted={muted}
                        playing={playing}
                        onPlay={handlePlay}
                        onToggleSound={toggleSound}
                        reduce={reduce}
                      />
                    ) : (
                      <>
                        <h3 className="text-[40px] font-bold leading-[0.95] tracking-[-0.02em] text-[#2B3347]" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                          {card.label}
                        </h3>
                        <p className="mt-5 max-w-[230px] text-[18px] leading-[1.45] text-[#3f4658]" style={{ fontFamily: "'Figtree', sans-serif" }}>
                          {card.desc}
                        </p>
                        <div className="mt-auto pt-6">
                          <span className="inline-flex rounded-[8px] bg-[#131313] px-5 py-3 text-[15px] font-medium text-white" style={{ fontFamily: "'Figtree', sans-serif" }}>
                            {card.button}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Mobile swipeable snap carousel — first tap activates, second tap opens */}
        <div className="md:hidden -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 pt-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CARDS.map((card) => {
            const isActive = mobileActive === card.id
            const isVideo = card.id === 'video'
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => {
                  if (!isActive) {
                    setMobileActive(card.id)
                    if (!isVideo) stopMobileVideo()
                    return
                  }
                  if (isVideo) handleMobilePlay()
                  else handleCardClick(card)
                }}
                className={`relative h-[340px] w-[82vw] max-w-[300px] flex-none snap-center overflow-hidden rounded-[26px] p-6 text-left shadow-[0_8px_24px_rgba(43,51,71,0.08)] sm:h-[360px] sm:w-[290px] ${isActive ? 'ring-2 ring-[#2B3347] ring-offset-2 ring-offset-[#FBFAF7]' : ''}`}
                style={{ background: card.bg }}
                aria-label={isActive ? card.button : `Activate ${card.label}`}
              >
                {isVideo ? (
                  <>
                    <video ref={mobileVideoRef} src={card.video} muted={!mobileVideoPlaying} loop playsInline className="absolute inset-0 h-full w-full object-cover" aria-hidden="true" />
                    <div className={`absolute inset-0 transition-colors ${mobileVideoPlaying ? 'bg-black/15' : 'bg-black/28'}`} />
                    <div className="absolute left-4 top-4 z-10 rounded-full bg-white/88 px-3 py-1.5 text-[11px] font-semibold text-[#2B3347]" style={{ fontFamily: "'Figtree', sans-serif" }}>
                      {mobileVideoPlaying ? 'Sound on' : 'Tap for sound'}
                    </div>
                    {!mobileVideoPlaying && (
                      <div className="absolute left-1/2 top-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#2B3347] shadow-lg">
                        <svg width="20" height="22" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5"><path d="M8 5l12 7-12 7z" /></svg>
                      </div>
                    )}
                    <div className="relative z-10 flex h-full flex-col justify-end">
                      <p className="text-[14px] font-medium text-white/85" style={{ fontFamily: "'Figtree', sans-serif" }}>
                        {isActive ? (mobileVideoPlaying ? 'Tap to pause' : 'Tap to play with sound') : 'Tap to activate'}
                      </p>
                      <h3 className="mt-1 text-[34px] font-bold leading-none text-white" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                        {card.label}
                      </h3>
                    </div>
                  </>
                ) : (
                  <>
                    <h3 className="text-[34px] font-bold leading-[0.95] tracking-[-0.02em] text-[#2B3347]" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                      {card.label}
                    </h3>
                    <p className="mt-4 max-w-[240px] text-[16px] leading-[1.5] text-[#3f4658]" style={{ fontFamily: "'Figtree', sans-serif" }}>
                      {card.desc}
                    </p>
                    <div className="absolute bottom-6 left-6 right-6">
                      <span className="inline-flex max-w-full rounded-[8px] bg-[#131313] px-4 py-3 text-[14px] font-medium text-white" style={{ fontFamily: "'Figtree', sans-serif" }}>
                        {isActive ? card.button : 'Tap to explore'}
                      </span>
                    </div>
                  </>
                )}
              </button>
            )
          })}
        </div>
        <p className="mt-3 text-center text-[12px] text-[#6e7a71] md:hidden" style={{ fontFamily: "'Figtree', sans-serif" }}>
          Swipe to explore · tap a card to open
        </p>
      </div>
    </section>
  )
}
