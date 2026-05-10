import { useState, useRef } from 'react'

/* ═══════════════════════════════════════════════════════════════════════
   FINAL PHOTO MAP — 11 UNIQUE photos (duplicates removed)
   
   photo1  = Railway track landscape (wide)     → Couple
   photo2  = Railway selfie closer              → Couple
   photo3  = Kiss / pout couple (has black bars) → Couple
   photo4  = Forest selfie backpack (has black bars) → Couple
   photo6  = Jungle smiling bamboo (has black bars) → Couple
   photo7  = Teddy bear "Te Amo" smile           → Solo girl
   photo8  = Pink saree dancing                   → Solo girl
   photo9  = Green top selfie                     → Solo girl
   photo10 = Cheek-kiss romantic close-up (landscape) → Couple
   photo12 = Burgundy dress elegant pose          → Solo girl
   photo13 = Video call screenshot (both visible) → Couple

   REMOVED DUPLICATES:
   photo5  = same as photo3 (kiss/pout)
   photo11 = same as photo6 (jungle smiling)
   ═══════════════════════════════════════════════════════════════════════ */

/* 
   objectPosition per photo — to crop away black bars and 
   focus on faces, not the black letterbox areas 
*/
const COUPLE = [
  { src: '/photos/photo2.jpg',  pos: 'center center', year: '2019', emoji: '🚂', caption: 'Our railway track adventure', memory: 'Walking those tracks together — every step felt like freedom.' },
  { src: '/photos/photo10.jpg', pos: 'center center', year: '2022', emoji: '💋', caption: 'A kiss that says everything', memory: 'In that moment, the whole world disappeared — only you existed.' },
  { src: '/photos/photo1.jpg',  pos: 'center center', year: '2022', emoji: '🛤️', caption: 'Side by side on life\'s long track', memory: 'Every road we walk together becomes my favourite memory.' },
  { src: '/photos/photo3.jpg',  pos: 'center 65%',    year: '2020', emoji: '😘', caption: 'Our goofy, silly, perfect love', memory: 'This silly pout captures everything I love about us.' },
  { src: '/photos/photo4.jpg',  pos: 'center 55%',    year: '2019', emoji: '🌿', caption: 'Lost in the jungle, found in love', memory: 'That day in the forest — nothing existed but us and the trees.' },
  { src: '/photos/photo6.jpg',  pos: 'center 55%',    year: '2019', emoji: '😄', caption: 'Smiling through every adventure', memory: 'Your laughter in the jungle is the sweetest sound I have ever heard.' },
  { src: '/photos/photo13.jpg', pos: 'center 45%',    year: '2024', emoji: '📱', caption: 'Even screens can\'t keep us apart', memory: 'Miles away, yet you were still right there with me.' },
]

const SOLO = [
  { src: '/photos/photo8.jpg',  pos: 'center 30%', year: '2022', emoji: '👑', caption: 'Dancing queen in pink', memory: 'In that pink saree, you were the most beautiful person in the room.' },
  { src: '/photos/photo7.jpg',  pos: 'center center', year: '2023', emoji: '🧸', caption: 'My girl and her teddy bear', memory: 'That smile you gave the teddy is the same one that stole my heart.' },
  { src: '/photos/photo12.jpg', pos: 'center 25%', year: '2025', emoji: '🌹', caption: 'My queen — forever and always', memory: 'That look over your shoulder still takes my breath away.' },
  { src: '/photos/photo9.jpg',  pos: 'center 40%', year: '2021', emoji: '💚', caption: 'My beautiful girl', memory: 'Even in a simple selfie, you outshine the entire world.' },
]

/* ─── UNIFORM CARD HEIGHT ──────────────────────────────────────────── */
const CARD_H = 340

/* ─── ACCENT PALETTE ───────────────────────────────────────────────── */
const COUPLE_ACCENTS = ['#E8325A','#D4A017','#7C3FB0','#E8325A','#34C5A0','#D4A017','#E8325A']
const SOLO_ACCENTS   = ['#E8325A','#D4A017','#7C3FB0','#34C5A0']

/* ─── PHOTO CARD (couple grid) ─────────────────────────────────────── */
function PhotoCard({ photo, accent, index }) {
  const [flipped, setFlipped] = useState(false)
  const [lit, setLit]         = useState(false)
  const cardRef = useRef(null)

  const onMove = (e) => {
    const el = cardRef.current; if (!el) return
    const { left, top, width, height } = el.getBoundingClientRect()
    const x = ((e.clientX - left) / width  - 0.5) * 16
    const y = ((e.clientY - top)  / height - 0.5) * -16
    el.style.transform = `perspective(900px) rotateY(${x}deg) rotateX(${y}deg) scale(1.04)`
  }
  const onLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) scale(1)'
  }

  return (
    <>
      <div
        ref={cardRef}
        className="photo-card relative"
        style={{
          height: CARD_H,
          transition: 'transform .4s cubic-bezier(.23,1,.32,1)',
          borderRadius: '1.25rem',
          overflow: 'hidden',
          boxShadow: `0 8px 32px rgba(0,0,0,.55), 0 0 0 1px ${accent}33`,
          cursor: 'pointer',
        }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onClick={() => setLit(true)}
      >
        <div
          className="photo-card-inner w-full h-full"
          style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
        >
          {/* ── FRONT ── */}
          <div className="photo-card-front" style={{ width:'100%', height: CARD_H }}>
            <img
              src={photo.src}
              alt={photo.caption}
              loading="lazy"
              style={{
                width: '100%', height: '100%',
                objectFit: 'cover',
                objectPosition: photo.pos,
                display: 'block',
              }}
            />
            {/* Gradient overlay */}
            <div
              className="absolute inset-0 flex flex-col justify-end p-4"
              style={{ background: 'linear-gradient(to top, rgba(13,1,24,.95) 0%, rgba(13,1,24,.3) 55%, transparent 100%)' }}
            >
              <span
                className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full mb-1.5 w-fit"
                style={{ background:`${accent}25`, color:accent, border:`1px solid ${accent}55`, fontFamily:'Times New Roman,serif' }}
              >
                {photo.emoji} {photo.year}
              </span>
              <p className="text-sm leading-snug font-bold" style={{ color:'#FDF6E3', fontFamily:'Times New Roman,serif' }}>
                {photo.caption}
              </p>
            </div>
            {/* Flip btn */}
            <button
              className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center text-sm"
              style={{ background:`${accent}cc`, border:`1px solid ${accent}`, backdropFilter:'blur(6px)', cursor:'pointer' }}
              onClick={e => { e.stopPropagation(); setFlipped(f => !f) }}
              aria-label="Flip card"
            >
              🔄
            </button>
            {/* Heart corner */}
            <div className="absolute top-2.5 left-2.5 text-lg" style={{ animation:'heartbeat 2.5s ease infinite', animationDelay:`${index*0.3}s` }}>
              🌹
            </div>
          </div>

          {/* ── BACK ── */}
          <div
            className="photo-card-back flex flex-col items-center justify-center text-center p-5"
            style={{
              width:'100%', height: CARD_H,
              background: `linear-gradient(135deg, ${accent}15 0%, #130220 100%)`,
              border: `1px solid ${accent}44`,
            }}
          >
            <div className="text-5xl mb-3" style={{ animation:'heartbeat 2s ease infinite' }}>💖</div>
            <p className="text-base italic leading-relaxed" style={{ color:'#FDF6E3', fontFamily:'Times New Roman,serif' }}>
              &ldquo;{photo.memory}&rdquo;
            </p>
            <span className="mt-3 text-xs px-3 py-1 rounded-full"
              style={{ background:`${accent}22`, color:accent, border:`1px solid ${accent}44`, fontFamily:'Times New Roman,serif' }}>
              {photo.emoji} {photo.year}
            </span>
            <button
              className="mt-4 text-xs italic"
              style={{ color:'rgba(253,246,227,.4)', fontFamily:'Times New Roman,serif', background:'none', border:'none', cursor:'pointer' }}
              onClick={e => { e.stopPropagation(); setFlipped(false) }}
            >
              ↩ flip back
            </button>
          </div>
        </div>
      </div>

      {/* ── LIGHTBOX ── */}
      {lit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background:'rgba(10,0,20,.96)', backdropFilter:'blur(20px)' }}
          onClick={() => setLit(false)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl overflow-hidden"
            style={{ boxShadow:`0 0 80px ${accent}66`, border:`1px solid ${accent}44` }}
            onClick={e => e.stopPropagation()}
          >
            <img
              src={photo.src}
              alt={photo.caption}
              style={{ width:'100%', maxHeight:'65vh', objectFit:'cover', objectPosition: photo.pos, display:'block' }}
            />
            <div className="p-5 text-center" style={{ background:'linear-gradient(160deg,#1C0335,#0D0118)' }}>
              <p className="text-lg font-bold italic mb-1" style={{ color:accent, fontFamily:'Times New Roman,serif' }}>
                {photo.emoji} {photo.caption}
              </p>
              <p className="text-sm italic" style={{ color:'rgba(253,246,227,.6)', fontFamily:'Times New Roman,serif' }}>
                &ldquo;{photo.memory}&rdquo;
              </p>
              <div className="flex justify-center items-center gap-3 mt-3">
                <span className="text-sm" style={{ color:'#D4A017', fontFamily:'Times New Roman,serif' }}>🌹 {photo.year}</span>
                <button
                  onClick={() => setLit(false)}
                  className="text-xs px-4 py-1.5 rounded-full"
                  style={{ background:`${accent}22`, color:'rgba(253,246,227,.7)', border:`1px solid ${accent}44`, fontFamily:'Times New Roman,serif', cursor:'pointer' }}
                >
                  ✕ Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

/* ─── SOLO GIRL CARD ───────────────────────────────────────────────── */
function SoloCard({ photo, accent, featured }) {
  const [lit, setLit] = useState(false)
  const cardRef = useRef(null)

  const onMove = (e) => {
    const el = cardRef.current; if (!el) return
    const { left, top, width, height } = el.getBoundingClientRect()
    const x = ((e.clientX - left) / width - 0.5) * 14
    const y = ((e.clientY - top) / height - 0.5) * -14
    el.style.transform = `perspective(900px) rotateY(${x}deg) rotateX(${y}deg) scale(1.03)`
  }
  const onLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) scale(1)'
  }

  return (
    <>
      <div
        ref={cardRef}
        onClick={() => setLit(true)}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="relative rounded-2xl overflow-hidden cursor-pointer"
        style={{
          height: CARD_H,
          transition: 'transform .4s cubic-bezier(.23,1,.32,1), box-shadow .4s ease',
          boxShadow: `0 10px 40px rgba(0,0,0,.6), 0 0 0 1px ${accent}44`,
        }}
      >
        <img
          src={photo.src}
          alt={photo.caption}
          loading="lazy"
          style={{
            width: '100%', height: '100%',
            objectFit: 'cover',
            objectPosition: photo.pos,
            display: 'block',
          }}
        />
        {/* Overlay */}
        <div
          className="absolute inset-0 flex flex-col justify-end p-5"
          style={{ background:'linear-gradient(to top, rgba(13,1,24,.96) 0%, rgba(13,1,24,.2) 55%, transparent 100%)' }}
        >
          {featured && (
            <span className="absolute top-3 left-1/2 -translate-x-1/2 text-xs px-3 py-1 rounded-full"
              style={{ background:`${accent}25`, color:accent, border:`1px solid ${accent}66`, fontFamily:'Times New Roman,serif', backdropFilter:'blur(6px)' }}>
              👑 My Queen
            </span>
          )}
          <div className="absolute top-3 right-3 text-lg" style={{ animation:'emojiPop 4s ease-in-out infinite' }}>
            🌹
          </div>
          <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full mb-1.5 w-fit"
            style={{ background:`${accent}22`, color:accent, border:`1px solid ${accent}55`, fontFamily:'Times New Roman,serif' }}>
            {photo.emoji} {photo.year}
          </span>
          <p className="text-sm font-bold italic" style={{ color:'#FDF6E3', fontFamily:'Times New Roman,serif' }}>{photo.caption}</p>
          <p className="text-xs italic mt-1" style={{ color:'rgba(253,246,227,.5)', fontFamily:'Times New Roman,serif' }}>{photo.memory}</p>
        </div>
      </div>

      {lit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background:'rgba(10,0,20,.96)', backdropFilter:'blur(20px)' }}
          onClick={() => setLit(false)}>
          <div className="relative w-full max-w-sm rounded-3xl overflow-hidden"
            style={{ boxShadow:`0 0 80px ${accent}66`, border:`1px solid ${accent}55` }}
            onClick={e => e.stopPropagation()}>
            <img src={photo.src} alt={photo.caption}
              style={{ width:'100%', maxHeight:'65vh', objectFit:'cover', objectPosition:photo.pos, display:'block' }} />
            <div className="p-5 text-center" style={{ background:'linear-gradient(160deg,#1C0335,#0D0118)' }}>
              <p className="text-lg font-bold italic mb-1" style={{ color:accent, fontFamily:'Times New Roman,serif' }}>
                {photo.emoji} {photo.caption}
              </p>
              <p className="text-sm italic" style={{ color:'rgba(253,246,227,.6)', fontFamily:'Times New Roman,serif' }}>
                &ldquo;{photo.memory}&rdquo;
              </p>
              <button onClick={() => setLit(false)}
                className="mt-3 text-xs px-4 py-1.5 rounded-full"
                style={{ background:`${accent}22`, color:'rgba(253,246,227,.7)', border:`1px solid ${accent}44`, fontFamily:'Times New Roman,serif', cursor:'pointer' }}>
                ✕ Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

/* ─── SECTION LABEL WITH ROSES ─────────────────────────────────────── */
function GalleryLabel({ emoji, text, color }) {
  return (
    <div className="flex items-center justify-center gap-4 mb-8">
      <div className="flex items-center gap-2">
        <span style={{ animation:'emojiPop 3s ease-in-out infinite' }}>🌹</span>
        <div className="h-px w-12 sm:w-20" style={{ background:`linear-gradient(to right, transparent, ${color})` }} />
      </div>
      <span className="text-sm italic px-4 py-1.5 rounded-full whitespace-nowrap"
        style={{ color, border:`1px solid ${color}55`, background:`${color}12`, fontFamily:'Times New Roman,serif' }}>
        {emoji} {text}
      </span>
      <div className="flex items-center gap-2">
        <div className="h-px w-12 sm:w-20" style={{ background:`linear-gradient(to left, transparent, ${color})` }} />
        <span style={{ animation:'emojiPop 3s ease-in-out infinite', animationDelay:'0.5s' }}>🌹</span>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════
   MAIN GALLERY EXPORT
   ═══════════════════════════════════════════════════════════════════════ */
export default function PhotoGallery() {
  return (
    <div className="space-y-16">

      {/* ══ COUPLE MOMENTS ══════════════════════════════════════════ */}
      <div>
        <GalleryLabel emoji="💑" text="Our Moments Together" color="#E8325A" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {COUPLE.map((p, i) => (
            <PhotoCard key={`c-${i}`} photo={p} accent={COUPLE_ACCENTS[i % COUPLE_ACCENTS.length]} index={i} />
          ))}
        </div>
        {/* floating hearts between sections */}
        <div className="flex justify-center gap-4 mt-6">
          {['💖','🌹','💕','🌸','❤️'].map((e,i) => (
            <span key={i} className="text-xl" style={{ animation:'floatUp 4s ease-in-out infinite', animationDelay:`${i*0.4}s` }}>{e}</span>
          ))}
        </div>
      </div>

      {/* ══ HER SPOTLIGHT ═══════════════════════════════════════════ */}
      <div>
        <GalleryLabel emoji="✨" text="My Beautiful Girl" color="#D4A017" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {SOLO.map((p, i) => (
            <SoloCard key={`s-${i}`} photo={p} accent={SOLO_ACCENTS[i]} featured={i === 0} />
          ))}
        </div>
        {/* floating roses */}
        <div className="flex justify-center gap-4 mt-6">
          {['🌹','💐','🌺','🌸','🌷'].map((e,i) => (
            <span key={i} className="text-xl" style={{ animation:'floatUp 4.5s ease-in-out infinite', animationDelay:`${i*0.35}s` }}>{e}</span>
          ))}
        </div>
      </div>

      <p className="text-center text-sm italic" style={{ color:'rgba(212,160,23,.45)', fontFamily:'Times New Roman,serif' }}>
        🌹 Click any photo to enlarge &bull; Press 🔄 to reveal a secret memory 🌹
      </p>
    </div>
  )
}
