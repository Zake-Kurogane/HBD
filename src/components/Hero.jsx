import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import './Hero.css'

export default function Hero() {
  const sectionRef = useRef(null)
  const cakeRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const nameRef = useRef(null)
  const btnRef = useRef(null)
  const confettiRef = useRef([])

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    // entrance
    tl.fromTo(cakeRef.current, { scale: 0, rotate: -20, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 1 })
      .fromTo(titleRef.current, { y: -60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, '-=0.4')
      .fromTo(nameRef.current, { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: 'back.out(1.7)' }, '-=0.4')
      .fromTo(subtitleRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, '-=0.3')
      .fromTo(btnRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.2')

    // idle cake bounce
    gsap.to(cakeRef.current, {
      y: -12,
      duration: 1.8,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    })

    // confetti burst on click
    const handleCakeClick = () => {
      const rect = cakeRef.current.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2

      for (let i = 0; i < 20; i++) {
        const dot = document.createElement('div')
        dot.className = 'confetti-dot'
        const colors = ['#ff85b3', '#f9ca24', '#9b59b6', '#ff6b6b', '#48dbfb', '#1dd1a1']
        dot.style.background = colors[Math.floor(Math.random() * colors.length)]
        dot.style.left = cx + 'px'
        dot.style.top = cy + 'px'
        document.body.appendChild(dot)

        const angle = (i / 20) * Math.PI * 2
        const dist = 80 + Math.random() * 100
        gsap.to(dot, {
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist - 60,
          opacity: 0,
          scale: Math.random() * 1.5 + 0.5,
          duration: 0.9 + Math.random() * 0.4,
          ease: 'power2.out',
          onComplete: () => dot.remove(),
        })
      }
    }

    cakeRef.current.addEventListener('click', handleCakeClick)
    return () => cakeRef.current?.removeEventListener('click', handleCakeClick)
  }, [])

  return (
    <section className="hero" ref={sectionRef}>
      <div className="hero__bg-circles" aria-hidden="true">
        <div className="circle circle--1" />
        <div className="circle circle--2" />
        <div className="circle circle--3" />
      </div>

      <div className="hero__content">
        <div className="hero__cake" ref={cakeRef} title="Click me!">
          🎂
        </div>

        <h1 className="hero__title" ref={titleRef}>
          Happy Birthday
        </h1>

        <p className="hero__name" ref={nameRef}>
          Ate Rachel <span>🎉</span>
        </p>

        <p className="hero__subtitle" ref={subtitleRef}>
          Wishing you a day as wonderful and radiant as you are!
        </p>

        <a className="hero__btn" ref={btnRef} href="#wishes">
          See Your Wishes ↓
        </a>
      </div>
    </section>
  )
}
