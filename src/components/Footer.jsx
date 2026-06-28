import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Footer.css'

export default function Footer() {
  const ref = useRef(null)
  const candlesRef = useRef([])

  useEffect(() => {
    gsap.fromTo(
      ref.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 90%' },
      }
    )

    // flicker candles
    candlesRef.current.forEach((c) => {
      gsap.to(c, {
        scaleY: 0.85,
        scaleX: 1.1,
        duration: 0.15 + Math.random() * 0.1,
        ease: 'power1.inOut',
        yoyo: true,
        repeat: -1,
        delay: Math.random() * 0.3,
      })
    })
  }, [])

  return (
    <footer className="footer" ref={ref}>
      <div className="footer__candles" aria-hidden="true">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="candle">
            <div className="candle__flame" ref={(el) => (candlesRef.current[i] = el)} />
            <div className="candle__body" />
          </div>
        ))}
      </div>

      <p className="footer__msg">
        🎂 Make a wish, Ate Rachel! 🎂
      </p>
      <h2 className="footer__hbd">Happy Birthday!</h2>
      <p className="footer__love">Made with 💖 just for you</p>
    </footer>
  )
}
