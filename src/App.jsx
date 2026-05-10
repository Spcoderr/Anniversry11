import { useEffect, useRef, useState } from 'react'
import StarField from './components/StarField'
import FloatingPetals from './components/FloatingPetals'
import LoveCounter from './components/LoveCounter'
import Timeline from './components/Timeline'
import PhotoGallery from './components/PhotoGallery'

/* ─────────────────────────────────────────────
   SCROLL REVEAL HOOK
───────────────────────────────────────────── */
function useReveal(selector = '.reveal') {
  useEffect(() => {
    const els = document.querySelectorAll(selector)
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

/* ─────────────────────────────────────────────
   SECTION WRAPPER — fully centred
───────────────────────────────────────────── */
function Section({ id, children, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) el.classList.add('visible') },
      { threshold: 0.08 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <section
      id={id}
      ref={ref}
      className={`reveal py-20 md:py-28 ${className}`}
    >
      <div className="page-wrapper">
        {children}
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   SECTION TITLE — centred
───────────────────────────────────────────── */
function SectionTitle({ emoji, sub, main, light = false }) {
  return (
    <div className="flex flex-col items-center text-center mb-14 md:mb-20">
      <div className="text-5xl mb-4 float-anim">{emoji}</div>
      <p
        className="text-base md:text-lg italic mb-3"
        style={{
          fontFamily: 'Times New Roman, serif',
          color: '#D4A017',
          letterSpacing: '0.06em',
        }}
      >
        {sub}
      </p>
      <h2
        className="text-3xl md:text-5xl lg:text-6xl font-bold"
        style={{
          fontFamily: 'Times New Roman, serif',
          fontStyle: 'italic',
          background: 'linear-gradient(135deg, #E8325A 0%, #D4A017 45%, #7C3FB0 100%)',
          backgroundSize: '200% auto',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          animation: 'shimmer 5s linear infinite',
        }}
      >
        {main}
      </h2>
      <div
        className="flex items-center gap-3 mt-5"
        style={{ width: 'min(320px, 90%)' }}
      >
        <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, #C41E3A)' }} />
        <span style={{ color: '#D4A017', fontSize: '1.2rem' }}>✦</span>
        <div className="flex-1 h-px" style={{ background: 'linear-gradient(to left, transparent, #C41E3A)' }} />
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   HERO SECTION
───────────────────────────────────────────── */
function Hero() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { const t = setTimeout(() => setMounted(true), 200); return () => clearTimeout(t) }, [])

  const years = new Date().getFullYear() - 2015

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden"
      style={{ zIndex: 10 }}
    >
      {/* Spotlight */}
      <div className="hero-spotlight" />

      {/* Orbit rings — decorative */}
      <div
        className="absolute rounded-full pointer-events-none hidden md:block"
        style={{
          width: '500px', height: '500px',
          top: '50%', left: '50%',
          transform: 'translate(-50%,-50%) rotateX(65deg)',
          border: '1px solid rgba(196,30,58,.18)',
          animation: 'orbitRing 25s linear infinite',
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none hidden md:block"
        style={{
          width: '700px', height: '700px',
          top: '50%', left: '50%',
          transform: 'translate(-50%,-50%) rotateX(65deg)',
          border: '1px solid rgba(212,160,23,.10)',
          animation: 'orbitRing 40s linear infinite reverse',
        }}
      />

      {/* Main content */}
      <div
        className="relative page-wrapper flex flex-col items-center"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'translateY(0)' : 'translateY(40px)',
          transition: 'opacity 1.4s cubic-bezier(.22,.61,.36,1), transform 1.4s cubic-bezier(.22,.61,.36,1)',
        }}
      >
        {/* Floating heart */}
        <div className="text-7xl md:text-9xl mb-6 heartbeat" style={{ filter: 'drop-shadow(0 0 30px rgba(196,30,58,.8))' }}>
          💖
        </div>

        {/* Sub-heading */}
        <p
          className="italic mb-5 text-lg md:text-xl"
          style={{
            fontFamily: 'Times New Roman, serif',
            color: '#D4A017',
            letterSpacing: '0.08em',
            textShadow: '0 0 20px rgba(212,160,23,.4)',
          }}
        >
          ✦ A love story that began in 2015 ✦
        </p>

        {/* Main heading */}
        <h1
          className="font-bold leading-tight mb-6"
          style={{
            fontFamily: 'Times New Roman, serif',
            fontStyle: 'italic',
            fontSize: 'clamp(2.4rem, 8vw, 6rem)',
            background: 'linear-gradient(135deg, #E8325A 0%, #FDF6E3 35%, #D4A017 65%, #7C3FB0 100%)',
            backgroundSize: '300% auto',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            animation: 'shimmer 5s linear infinite',
            textAlign: 'center',
          }}
        >
          Happy Anniversary,<br />My Dearest Love 🌹
        </h1>

        {/* Quote */}
        <p
          className="italic text-lg md:text-2xl mb-10 max-w-xl"
          style={{
            fontFamily: 'Times New Roman, serif',
            color: 'rgba(253,246,227,.75)',
            textShadow: '0 0 15px rgba(196,30,58,.3)',
            lineHeight: 1.6,
          }}
        >
          &ldquo;You are my today and all of my tomorrows — forever is not enough.&rdquo;
        </p>

        {/* Year badge */}
        <div
          className="inline-flex items-center gap-4 px-7 py-3 rounded-full mb-10"
          style={{
            background: 'rgba(196,30,58,.12)',
            border: '1px solid rgba(212,160,23,.35)',
            backdropFilter: 'blur(16px)',
          }}
        >
          <span style={{ fontFamily: 'Times New Roman,serif', fontStyle: 'italic', color: 'rgba(253,246,227,.8)', fontSize: '0.95rem' }}>
            Since 10th May 2015
          </span>
          <span style={{ color: 'rgba(212,160,23,.5)' }}>|</span>
          <span style={{ fontFamily: 'Times New Roman,serif', fontStyle: 'italic', color: '#D4A017', fontSize: '0.95rem' }}>
            {years} Years of Pure Magic
          </span>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
          <a href="#gallery" className="btn-glow">
            <span>💕</span>
            <span>Relive Our Memories</span>
          </a>
          <a href="#letter" className="btn-outline">
            <span>💌</span>
            <span>Read My Letter to You</span>
          </a>
        </div>
      </div>

      {/* Scroll hint */}
      <div
        className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-2"
        style={{ animation: 'floatUp 3s ease-in-out infinite' }}
      >
        <span style={{ fontFamily: 'Times New Roman,serif', fontStyle: 'italic', color: 'rgba(212,160,23,.5)', fontSize: '.85rem' }}>
          Scroll to explore our story
        </span>
        <div className="w-px h-8" style={{ background: 'linear-gradient(to bottom, #C41E3A, transparent)' }} />
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   LOVE LETTER
───────────────────────────────────────────── */
function LoveLetter() {
  return (
    <div
      className="max-w-2xl mx-auto relative rounded-3xl overflow-hidden"
      style={{
        border: '1px solid rgba(212,160,23,.25)',
        boxShadow: '0 0 80px rgba(196,30,58,.2), 0 30px 80px rgba(0,0,0,.6)',
      }}
    >
      {/* Gold top border glow */}
      <div
        className="h-1 w-full"
        style={{ background: 'linear-gradient(to right, transparent, #D4A017, #C41E3A, #5B2D8E, transparent)' }}
      />

      <div
        className="p-8 md:p-12"
        style={{ background: 'linear-gradient(160deg, rgba(28,3,53,.95) 0%, rgba(13,1,24,.98) 100%)' }}
      >
        {/* Watermark */}
        <div
          className="absolute top-6 right-6 text-9xl select-none pointer-events-none"
          style={{ opacity: 0.04 }}
        >
          💌
        </div>

        <div className="text-4xl text-center mb-5">💌</div>

        <p
          className="italic text-center text-xl md:text-2xl mb-8"
          style={{ fontFamily: 'Times New Roman,serif', color: '#D4A017' }}
        >
          My Dearest Love,
        </p>

        <div
          className="space-y-5"
          style={{ fontFamily: 'Times New Roman,serif', color: 'rgba(253,246,227,.82)', fontSize: '1.05rem', lineHeight: '2', textAlign: 'center' }}
        >
          <p>
            Every morning I wake up, my very first thought is of you &mdash; your smile, your warmth,
            the way your eyes light up when you laugh. After all these years, you still give me butterflies
            that I never, ever want to lose.
          </p>
          <p>
            From the very first day our paths crossed in 2015, I knew something extraordinary had begun.
            What started as a beautiful feeling grew into the greatest love story I could ever have imagined.
            You have been my home, my adventure, my anchor, and my wings &mdash; all at once.
          </p>
          <p>
            Through forests and railway tracks, through sunshine and monsoon rain &mdash; you have always been
            the most extraordinary part of this life. The way you hold a pink teddy bear, the way you
            dance in that beautiful pink saree, the way you look when you don&apos;t realise I&apos;m
            watching &mdash; these are the moments I treasure most deeply.
          </p>
          <p>
            Today, on our anniversary, I want you to know with absolute certainty: I would choose you again.
            In every lifetime, in every universe, across every story ever told &mdash; I would always
            find my way back to you.
          </p>
          <p style={{ color: 'rgba(253,246,227,.95)', fontWeight: 'bold' }}>
            You are not just my love. You are my favourite human being on this entire planet. 🌍
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center text-center">
          <div className="w-16 h-px mb-4" style={{ background: 'linear-gradient(to right,#C41E3A,#D4A017)' }} />
          <p className="italic text-lg" style={{ fontFamily: 'Times New Roman,serif', color: 'rgba(253,246,227,.55)' }}>
            Forever &amp; always yours,
          </p>
          <p
            className="italic text-2xl md:text-3xl mt-1"
            style={{ fontFamily: 'Times New Roman,serif', color: '#D4A017' }}
          >
            Your Baba 💖
          </p>
        </div>

        <div className="flex justify-center gap-3 mt-8">
          {['🌹', '💕', '✨', '💖', '🌺'].map((e, i) => (
            <span key={i} className="twinkle text-xl" style={{ animationDelay: `${i * 0.35}s` }}>{e}</span>
          ))}
        </div>
      </div>

      <div
        className="h-1 w-full"
        style={{ background: 'linear-gradient(to right, transparent, #5B2D8E, #C41E3A, #D4A017, transparent)' }}
      />
    </div>
  )
}

/* ─────────────────────────────────────────────
   REASONS I LOVE YOU
───────────────────────────────────────────── */
const reasons = [
  { icon: '😊', text: 'Your smile is the most radiant thing I have ever witnessed', accent: '#E8325A' },
  { icon: '🤗', text: 'Your embrace feels like home on the coldest of nights', accent: '#D4A017' },
  { icon: '💪', text: 'You make me stronger simply by standing beside me', accent: '#7C3FB0' },
  { icon: '🎭', text: 'You transform ordinary moments into extraordinary memories', accent: '#34C5A0' },
  { icon: '🦋', text: 'You still give me butterflies, every single day without fail', accent: '#E8325A' },
  { icon: '🌟', text: 'You are the light that guides me through every darkness', accent: '#D4A017' },
  { icon: '😂', text: 'Your laughter is the most beautiful sound in the universe', accent: '#E8325A' },
  { icon: '🗺️', text: 'Every adventure becomes magical when you are beside me', accent: '#34C5A0' },
  { icon: '🎯', text: 'You inspire me to be the finest version of myself', accent: '#7C3FB0' },
  { icon: '💫', text: 'With you, each day becomes a reason for endless gratitude', accent: '#D4A017' },
  { icon: '🌹', text: 'You are my perfect calm in the midst of every storm', accent: '#E8325A' },
  { icon: '♾️', text: 'My love for you is boundless — infinite as the stars above', accent: '#7C3FB0' },
]

function ReasonsGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
      {reasons.map((r, i) => (
        <div
          key={i}
          className="rounded-2xl p-5 text-center"
          style={{
            background: `${r.accent}0d`,
            border: `1px solid ${r.accent}33`,
            transition: 'transform .4s cubic-bezier(.23,1,.32,1), box-shadow .4s ease',
            cursor: 'default',
            backdropFilter: 'blur(16px)',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'perspective(600px) rotateX(-10deg) rotateY(8deg) scale(1.07)'
            e.currentTarget.style.boxShadow = `0 20px 50px ${r.accent}55, 0 0 30px ${r.accent}33`
            e.currentTarget.style.border = `1px solid ${r.accent}88`
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'none'
            e.currentTarget.style.boxShadow = 'none'
            e.currentTarget.style.border = `1px solid ${r.accent}33`
          }}
        >
          <div
            className="text-4xl mb-3 float-anim"
            style={{ animationDelay: `${i * 0.18}s`, filter: `drop-shadow(0 0 8px ${r.accent}88)` }}
          >
            {r.icon}
          </div>
          <p
            className="text-sm md:text-base leading-relaxed italic"
            style={{ fontFamily: 'Times New Roman,serif', color: 'rgba(253,246,227,.8)' }}
          >
            {r.text}
          </p>
        </div>
      ))}
    </div>
  )
}

/* ─────────────────────────────────────────────
   NAVBAR
───────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])

  const links = [
    ['#gallery', '📸', 'Gallery'],
    ['#timeline', '💫', 'Story'],
    ['#letter', '💌', 'Letter'],
    ['#reasons', '🌹', 'Reasons'],
  ]

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between"
      style={{
        padding: '0.85rem 1.5rem',
        background: scrolled ? 'rgba(13,1,24,.92)' : 'rgba(13,1,24,.4)',
        backdropFilter: 'blur(24px)',
        borderBottom: `1px solid ${scrolled ? 'rgba(212,160,23,.2)' : 'transparent'}`,
        transition: 'all .4s ease',
      }}
    >
      {/* Logo */}
      <div
        className="italic font-bold"
        style={{
          fontFamily: 'Times New Roman,serif',
          fontSize: '1.1rem',
          background: 'linear-gradient(135deg,#C41E3A,#D4A017)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        💖 Our Story
      </div>

      {/* Links */}
      <div className="flex items-center gap-1 sm:gap-4">
        {links.map(([href, emoji, label]) => (
          <a
            key={href}
            href={href}
            className="flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-full transition-all"
            style={{
              fontFamily: 'Times New Roman,serif',
              fontStyle: 'italic',
              fontSize: '.85rem',
              color: 'rgba(253,246,227,.6)',
              transition: 'all .3s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(196,30,58,.15)'; e.currentTarget.style.color = '#D4A017' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(253,246,227,.6)' }}
          >
            <span>{emoji}</span>
            <span className="hidden sm:inline">{label}</span>
          </a>
        ))}
      </div>
    </nav>
  )
}

/* ─────────────────────────────────────────────
   MAIN APP
───────────────────────────────────────────── */
export default function App() {
  useReveal('.reveal')
  useReveal('.reveal-left')
  useReveal('.reveal-right')

  return (
    <div className="bg-midnight min-h-screen relative">
      <StarField />
      <FloatingPetals />
      <Navbar />

      <div className="relative" style={{ zIndex: 10 }}>

        {/* ── Hero ────────────────────── */}
        <Hero />

        {/* ── Stats ───────────────────── */}
        <Section id="stats">
          <LoveCounter />
        </Section>

        {/* ── Gallery ─────────────────── */}
        <Section id="gallery">
          <SectionTitle emoji="📸" sub="Captured Moments" main="Our Beautiful Memories" />
          <PhotoGallery />
        </Section>

        {/* ── Timeline ────────────────── */}
        <Section id="timeline">
          <SectionTitle emoji="💫" sub="Through the Years" main="Our Love Story" />
          <Timeline />
        </Section>

        {/* ── Letter ──────────────────── */}
        <Section id="letter">
          <SectionTitle emoji="💌" sub="From the Depths of My Heart" main="A Letter Just for You" />
          <LoveLetter />
        </Section>

        {/* ── Reasons ─────────────────── */}
        <Section id="reasons">
          <SectionTitle emoji="🌹" sub="Twelve Reasons" main="Why I Love You So" />
          <ReasonsGrid />
        </Section>

        {/* ── Footer ──────────────────── */}
        <footer
          className="py-16 text-center"
          style={{ borderTop: '1px solid rgba(212,160,23,.12)' }}
        >
          <div className="page-wrapper flex flex-col items-center">
            <div className="text-6xl mb-5 heartbeat" style={{ filter: 'drop-shadow(0 0 30px rgba(196,30,58,.8))' }}>
              💑
            </div>
            <h3
              className="italic text-2xl md:text-4xl mb-3"
              style={{ fontFamily: 'Times New Roman,serif', color: 'rgba(253,246,227,.9)' }}
            >
              Happy Anniversary, My Love
            </h3>
            <p
              className="italic mb-6 max-w-md"
              style={{ fontFamily: 'Times New Roman,serif', color: 'rgba(253,246,227,.45)', fontSize: '.95rem' }}
            >
              Since 10th May 2015 — Growing more deeply in love with every passing day
            </p>
            <div className="flex justify-center gap-4 text-2xl">
              {['💖', '🌹', '✨', '💕', '🌸'].map((e, i) => (
                <span key={i} className="twinkle" style={{ animationDelay: `${i * 0.4}s` }}>{e}</span>
              ))}
            </div>
            <p
              className="italic mt-8 text-xs"
              style={{ fontFamily: 'Times New Roman,serif', color: 'rgba(196,30,58,.35)' }}
            >
              Made with love, just for you 💖
            </p>
          </div>
        </footer>
      </div>
    </div>
  )
}
