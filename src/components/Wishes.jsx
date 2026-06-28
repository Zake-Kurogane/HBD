import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Wishes.css'

const wishes = [
  {
    icon: '🌟',
    title: 'You are a Star',
    text: 'Ate Rachel, your kindness and warmth light up every room you enter. May your birthday shine as bright as you do every single day.',
  },
  {
    icon: '💪',
    title: 'Strength & Grace',
    text: 'You handle everything with such strength and grace. Wishing you a year filled with achievements and moments that make you proud.',
  },
  {
    icon: '🌸',
    title: 'Endless Joy',
    text: 'May this new chapter bring you laughter, love, and all the wonderful things you so generously give to others. Happy Birthday!',
  },
  {
    icon: '🎁',
    title: 'Blessed Year Ahead',
    text: 'Here\'s to adventures yet to come, dreams still to be realized, and memories waiting to be made. You deserve every bit of it!',
  },
]

export default function Wishes() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 80%',
        },
      }
    )

    cardsRef.current.forEach((card, i) => {
      gsap.fromTo(
        card,
        { y: 60, opacity: 0, scale: 0.92 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          delay: i * 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
        }
      )
    })
  }, [])

  return (
    <section id="wishes" className="wishes" ref={sectionRef}>
      <div className="wishes__header" ref={headerRef}>
        <span className="wishes__tag">With Love</span>
        <h2 className="wishes__title">Birthday Wishes for You</h2>
        <p className="wishes__lead">
          On this special day, we want you to know just how much you mean to us.
        </p>
      </div>

      <div className="wishes__grid">
        {wishes.map((w, i) => (
          <div
            key={i}
            className="wish-card"
            ref={(el) => (cardsRef.current[i] = el)}
          >
            <div className="wish-card__icon">{w.icon}</div>
            <h3 className="wish-card__title">{w.title}</h3>
            <p className="wish-card__text">{w.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
