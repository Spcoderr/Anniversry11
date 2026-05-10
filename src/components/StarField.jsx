import { useEffect, useRef } from 'react'

export default function StarField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf

    function resize() {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const stars = Array.from({ length: 220 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.4 + 0.3,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.008 + 0.003,
      hue: Math.floor(Math.random() * 3), // 0=white 1=rose 2=gold
    }))

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const now = Date.now() / 1000
      stars.forEach(s => {
        const alpha = 0.15 + 0.85 * (0.5 + 0.5 * Math.sin(now * s.speed * 6 + s.phase))
        let color
        if (s.hue === 1) color = `rgba(228,90,120,${alpha})`
        else if (s.hue === 2) color = `rgba(212,160,23,${alpha * 0.7})`
        else color = `rgba(253,246,227,${alpha})`
        ctx.beginPath()
        ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2)
        ctx.fillStyle = color
        ctx.fill()
      })
      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])

  return <canvas ref={canvasRef} id="stars-canvas" />
}
