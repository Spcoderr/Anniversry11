import { useEffect, useState, useRef } from 'react'

const STAT_COLORS = [
  { bg: '#E8325A', shadow: 'rgba(232,50,90,.5)',  icon: '💑' },
  { bg: '#D4A017', shadow: 'rgba(212,160,23,.5)', icon: '📅' },
  { bg: '#7C3FB0', shadow: 'rgba(124,63,176,.5)', icon: '🌍' },
  { bg: '#34C5A0', shadow: 'rgba(52,197,160,.5)', icon: '💌' },
]

function StatCard({ icon, value, label, color, delay }) {
  const [displayed, setDisplayed] = useState(0)
  const numericValue = typeof value === 'number' ? value : null
  const cardRef = useRef(null)

  /* count-up animation */
  useEffect(() => {
    if (!numericValue) return
    let start = 0
    const step = Math.ceil(numericValue / 60)
    const t = setInterval(() => {
      start = Math.min(start + step, numericValue)
      setDisplayed(start)
      if (start >= numericValue) clearInterval(t)
    }, 25)
    return () => clearInterval(t)
  }, [numericValue])

  /* ripple on click */
  const rippleClick = (e) => {
    const el = cardRef.current
    if (!el) return
    const dot = document.createElement('span')
    dot.style.cssText = `
      position:absolute; left:50%; top:50%;
      width:20px; height:20px; border-radius:50%;
      background:${color.bg}44;
      animation: ripple 0.8s ease forwards;
      pointer-events:none; z-index:10;
    `
    el.appendChild(dot)
    setTimeout(() => dot.remove(), 800)
  }

  /* 3-D tilt */
  const onMove = (e) => {
    const el = cardRef.current; if (!el) return
    const { left, top, width, height } = el.getBoundingClientRect()
    const x = ((e.clientX - left) / width  - 0.5) * 22
    const y = ((e.clientY - top)  / height - 0.5) * -22
    el.style.transform = `perspective(700px) rotateY(${x}deg) rotateX(${y}deg) scale(1.06)`
    el.style.boxShadow = `0 25px 60px ${color.shadow}`
  }
  const onLeave = () => {
    const el = cardRef.current; if (!el) return
    el.style.transform = 'perspective(700px) rotateY(0deg) rotateX(0deg) scale(1)'
    el.style.boxShadow = `0 4px 20px ${color.shadow}55`
  }

  return (
    <div
      ref={cardRef}
      onClick={rippleClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative overflow-hidden rounded-2xl p-5 md:p-7 text-center flex flex-col items-center"
      style={{
        background: `${color.bg}10`,
        border: `1px solid ${color.bg}44`,
        backdropFilter: 'blur(20px)',
        transition: 'transform .35s ease, box-shadow .35s ease',
        boxShadow: `0 4px 20px ${color.shadow}55`,
        cursor: 'pointer',
        animationDelay: `${delay}s`,
      }}
    >
      {/* Morphing blob bg decoration */}
      <div
        className="absolute -top-6 -right-6 w-20 h-20 pointer-events-none"
        style={{
          background: `${color.bg}20`,
          animation: `morphBlob 8s ease-in-out infinite`,
          animationDelay: `${delay * 1.5}s`,
        }}
      />

      {/* Icon */}
      <div
        className="text-4xl md:text-5xl mb-3 relative z-10"
        style={{ animation: `emojiPop 4s ease-in-out infinite`, animationDelay: `${delay}s` }}
      >
        {icon}
      </div>

      {/* Value */}
      <div
        className="text-3xl md:text-4xl font-bold mb-1 relative z-10"
        style={{
          fontFamily: 'Times New Roman, serif',
          background: `linear-gradient(135deg, ${color.bg}, #FDF6E3)`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        {numericValue ? displayed.toLocaleString() : value}
        {typeof value === 'number' && value > 5 ? '+' : ''}
      </div>

      {/* Label */}
      <div
        className="text-xs md:text-sm uppercase tracking-widest relative z-10"
        style={{ color: `${color.bg}cc`, fontFamily: 'Times New Roman, serif', letterSpacing: '0.12em' }}
      >
        {label}
      </div>

      {/* Bottom glow line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5"
        style={{ background: `linear-gradient(to right, transparent, ${color.bg}, transparent)`, animation: `borderGlow 2s ease-in-out infinite`, animationDelay: `${delay}s` }}
      />
    </div>
  )
}

export default function LoveCounter() {
  const anniversary = new Date('2015-05-10')
  const now = new Date()
  const diffDays  = Math.floor((now - anniversary) / 86400000)
  const diffYears = now.getFullYear() - anniversary.getFullYear()

  const stats = [
    { icon: '💑', value: diffYears, label: 'Years Together',    color: STAT_COLORS[0] },
    { icon: '📅', value: diffDays,  label: 'Days of Love',      color: STAT_COLORS[1] },
    { icon: '🌍', value: '∞',       label: 'Adventures Shared', color: STAT_COLORS[2] },
    { icon: '💌', value: '∞',       label: 'Love Letters',      color: STAT_COLORS[3] },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
      {stats.map((s, i) => (
        <StatCard key={i} {...s} delay={i * 0.2} />
      ))}
    </div>
  )
}
