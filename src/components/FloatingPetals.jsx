import { useEffect, useState } from 'react'

const PETALS = ['🌹', '🌸', '💖', '✨', '🌺', '💕', '🦋', '🌼']

export default function FloatingPetals() {
  const [items, setItems] = useState([])

  useEffect(() => {
    const spawn = () => {
      const id = Date.now() + Math.random()
      const emoji = PETALS[Math.floor(Math.random() * PETALS.length)]
      const left = Math.random() * 95
      const dur  = Math.random() * 7 + 9
      const size = Math.random() * 12 + 14
      setItems(p => [...p.slice(-30), { id, emoji, left, dur, size }])
      setTimeout(() => setItems(p => p.filter(x => x.id !== id)), dur * 1000 + 500)
    }
    const iv = setInterval(spawn, 600)
    return () => clearInterval(iv)
  }, [])

  return (
    <div style={{ position:'fixed', inset:0, pointerEvents:'none', zIndex:6, overflow:'hidden' }}>
      {items.map(p => (
        <span
          key={p.id}
          className="petal"
          style={{
            left: `${p.left}vw`,
            top: '-40px',
            fontSize: `${p.size}px`,
            animationDuration: `${p.dur}s`,
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  )
}
