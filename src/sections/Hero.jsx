import { motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import { FiChevronsDown } from 'react-icons/fi'
import SocialLinks from '../components/SocialLinks'

const description =
  "I'm a software engineer passionate about building practical software solutions, exploring intelligent systems, and turning complex problems into useful technology."

export default function Hero({ data }) {
  const shouldReduceMotion = useReducedMotion()
  const pointerX = useMotionValue(0)
  const leftParallax = useTransform(pointerX, [-1, 1], [-10, 10])
  const rightParallax = useTransform(pointerX, [-1, 1], [10, -10])

  const handlePointerMove = (event) => {
    if (shouldReduceMotion || event.pointerType === 'touch') return
    pointerX.set((event.clientX / window.innerWidth) * 2 - 1)
  }

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <section
      id="home"
      className="hero-section"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => pointerX.set(0)}
    >
      <div className="hero-portraits" aria-hidden="true">
        <motion.div className="hero-portrait-side hero-portrait-left" style={{ x: leftParallax }}>
          <img src="/portrait.jpg" alt="" />
        </motion.div>
        <motion.div className="hero-portrait-side hero-portrait-right" style={{ x: rightParallax }}>
          <img src="/portrait.jpg" alt="" />
        </motion.div>
      </div>
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-content">
        <motion.img
          className="hero-avatar"
          src="/portrait.jpg"
          alt="Portrait of Seltim Katzing Bale"
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.86 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: 'easeOut' }}
        />
        <motion.div
          className="hero-copy"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.12, ease: 'easeOut' }}
        >
          <p className="hero-greeting">Hello there,</p>
          <h1>I&apos;m {data.hero.name}</h1>
          <p className="hero-support">{description}</p>
          <SocialLinks social={data.social} className="hero-social" includeWhatsApp />
        </motion.div>
      </div>

      <button className="hero-scroll" type="button" onClick={scrollToAbout} aria-label="Scroll to About">
        <FiChevronsDown aria-hidden="true" />
      </button>
      <span className="hero-corner hero-corner-left" aria-hidden="true" />
      <span className="hero-corner hero-corner-right" aria-hidden="true" />
    </section>
  )
}
