import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import './FloatingHearts.css'

const EMOJIS = ['💖', '🌸', '✨', '🎀', '🌷', '💫', '🎊', '🦋']

export default function FloatingHearts() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    const particles = []

    const spawn = () => {
      const el = document.createElement('span')
      el.className = 'heart-particle'
      el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)]
      el.style.left = Math.random() * 100 + 'vw'
      el.style.fontSize = (14 + Math.random() * 20) + 'px'
      container.appendChild(el)
      particles.push(el)

      gsap.fromTo(
        el,
        { y: '100vh', opacity: 0, rotate: Math.random() * 40 - 20, scale: 0.5 },
        {
          y: '-20vh',
          opacity: 1,
          rotate: Math.random() * 60 - 30,
          scale: 1 + Math.random() * 0.5,
          duration: 5 + Math.random() * 5,
          ease: 'power1.inOut',
          onComplete: () => {
            gsap.to(el, {
              opacity: 0,
              duration: 0.5,
              onComplete: () => {
                el.remove()
                const idx = particles.indexOf(el)
                if (idx > -1) particles.splice(idx, 1)
              },
            })
          },
        }
      )
    }

    const interval = setInterval(spawn, 600)
    for (let i = 0; i < 6; i++) setTimeout(spawn, i * 200)

    return () => {
      clearInterval(interval)
      particles.forEach((p) => p.remove())
    }
  }, [])

  return <div ref={containerRef} className="hearts-container" aria-hidden="true" />
}
