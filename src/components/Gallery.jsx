import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Gallery.css'

const memories = [
  { emoji: '🥂', label: 'Celebrations Together' },
  { emoji: '🌺', label: 'Beautiful Moments' },
  { emoji: '😂', label: 'Endless Laughter' },
  { emoji: '🤗', label: 'Warm Hugs' },
  { emoji: '🍰', label: 'Sweet Treats' },
  { emoji: '🌙', label: 'Late Night Talks' },
]

export default function Gallery() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const itemsRef = useRef([])

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: headerRef.current, start: 'top 80%' },
      }
    )

    itemsRef.current.forEach((el, i) => {
      const row = Math.floor(i / 3)
      const fromX = i % 2 === 0 ? -40 : 40
      gsap.fromTo(
        el,
        { x: fromX, opacity: 0, scale: 0.88 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          delay: (i % 3) * 0.1,
          ease: 'back.out(1.4)',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        }
      )
    })
  }, [])

  return (
    <section className="gallery" ref={sectionRef}>
      <div className="gallery__header" ref={headerRef}>
        <span className="gallery__tag">Memories</span>
        <h2 className="gallery__title">Moments That Matter</h2>
        <p className="gallery__lead">
          Every memory with you is a treasure we hold dear.
        </p>
      </div>

      <div className="gallery__grid">
        {memories.map((m, i) => (
          <div
            key={i}
            className="memory-tile"
            ref={(el) => (itemsRef.current[i] = el)}
          >
            <div className="memory-tile__emoji">{m.emoji}</div>
            <p className="memory-tile__label">{m.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
