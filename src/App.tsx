import { motion, useScroll, useSpring } from 'framer-motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import Work from './components/Work'
import Spin from './components/Spin'
import Stack from './components/Stack'
import About from './components/About'
import Contact from './components/Contact'

export default function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 })

  return (
    <div className="grain relative min-h-screen bg-ink">
      <motion.div
        aria-hidden
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[70] h-px origin-left bg-lime"
      />
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Work />
        <Spin />
        <Stack />
        <About />
      </main>
      <Contact />
    </div>
  )
}
