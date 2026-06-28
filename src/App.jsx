import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Hero from './components/Hero'
import Wishes from './components/Wishes'
import Gallery from './components/Gallery'
import FloatingHearts from './components/FloatingHearts'
import Footer from './components/Footer'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  return (
    <div className="app">
      <FloatingHearts />
      <Hero />
      <Wishes />
      <Gallery />
      <Footer />
    </div>
  )
}
