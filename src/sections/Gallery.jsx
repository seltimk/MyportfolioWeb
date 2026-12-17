import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FiArrowLeft, FiArrowRight, FiPause, FiPlay } from 'react-icons/fi'
import SectionHeading from '../components/SectionHeading'

// Add new photos here, then place the image file in public/gallery.
const photos = [
  {
    src: '/gallery/gallery-01.png',
    title: 'A day to remember',
    alt: 'Standing with a guest at an event',
    caption: 'A memorable day, shared with people who inspire me.',
  },
  {
    src: '/gallery/gallery-02.png',
    title: 'Sharing an idea',
    alt: 'Presenting at a laptop beside a presentation screen',
    caption: 'Turning thoughtful ideas into conversations and action.',
  },
  {
    src: '/gallery/gallery-03.png',
    title: 'Learning out loud',
    alt: 'Speaking beside a presentation screen',
    caption: 'Every opportunity to learn is an opportunity to grow.',
  },
  {
    src: '/gallery/gallery-04.png',
    title: 'People who make it count',
    alt: 'Sitting with another attendee at an event',
    caption: 'Good conversations and generous collaboration stay with you.',
  },
  {
    src: '/gallery/gallery-05.png',
    title: 'Showing up',
    alt: 'Standing with another attendee at a conference',
    caption: 'Making space for new connections, perspectives, and possibilities.',
  },
  {
    src: '/gallery/gallery-06.png',
    title: 'A shared milestone',
    alt: 'Standing with another attendee after an event',
    caption: 'Progress feels even better when it is shared.',
  },
  {
    src: '/gallery/gallery-07.png',
    title: 'Keep inspiring',
    alt: 'Portrait at a leadership conference',
    caption: 'A reminder to lead with curiosity and intention.',
  },
  {
    src: '/gallery/gallery-08.png',
    title: 'Taking the stage',
    alt: 'Speaking at an earth summit',
    caption: 'Finding my voice and sharing what matters.',
  },
  {
    src: '/gallery/gallery-09.png',
    title: 'Speak with purpose',
    alt: 'Speaking into a microphone at an event',
    caption: 'Clear communication can turn a good idea into momentum.',
  },
  {
    src: '/gallery/gallery-10.png',
    title: 'In the flow',
    alt: 'Working at a computer in a shared workspace',
    caption: 'Focused time, thoughtful work, and a little room to experiment.',
  },
  {
    src: '/gallery/gallery-11.png',
    title: 'Better together',
    alt: 'A team gathered around laptops in a workspace',
    caption: 'The best work often starts with people building together.',
  },
  {
    src: '/gallery/gallery-12.png',
    title: 'Finding my voice',
    alt: 'Speaking to an audience',
    caption: 'Each new room is a chance to share, listen, and learn.',
  },
  {
    src: '/gallery/gallery-13.png',
    title: 'The next chapter',
    alt: 'Standing at a professional event',
    caption: 'Every chapter adds something valuable to the journey.',
  },
  {
    src: '/gallery/gallery-14.png',
    title: 'A proud moment',
    alt: 'Holding a University of Jos certificate',
    caption: 'A milestone built on persistence, curiosity, and hard work.',
  },
  {
    src: '/gallery/gallery-15.png',
    title: 'Earned, not given',
    alt: 'Holding an academic certificate',
    caption: 'A moment to pause, appreciate the work, and keep moving.',
  },
  {
    src: '/gallery/gallery-16.png',
    title: 'Sharing what I learn',
    alt: 'Presenting to an audience beside a screen',
    caption: 'Learning gets stronger when you share it with others.',
  },
  {
    src: '/gallery/gallery-17.png',
    title: 'The work behind the moments',
    alt: 'Working at a laptop',
    caption: 'Curiosity, focus, and a willingness to keep getting better.',
  },
]

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const shouldReduceMotion = useReducedMotion()
  const activePhoto = photos[activeIndex]

  useEffect(() => {
    if (!isPlaying || shouldReduceMotion || photos.length < 2) return undefined

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % photos.length)
    }, 5000)

    return () => window.clearInterval(intervalId)
  }, [isPlaying, shouldReduceMotion])

  const showPhoto = (index) => {
    setActiveIndex((index + photos.length) % photos.length)
  }

  return (
    <section id="gallery" className="section gallery-section">
      <div className="shell">
        <SectionHeading
          eyebrow="MILESTONES"
          title="A few moments along the way."
          aside="From learning rooms to stages, these snapshots capture the people, places, and small wins that keep me moving."
        />
        <div className="gallery">
          <div className="gallery-stage">
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={activePhoto.src}
                className="gallery-image"
                src={activePhoto.src}
                alt={activePhoto.alt}
                initial={{ opacity: 0, scale: 1.035, x: 18 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.985, x: -18 }}
                transition={{ duration: shouldReduceMotion ? 0.01 : 0.45, ease: 'easeOut' }}
              />
            </AnimatePresence>
            <div className="gallery-image-shade" aria-hidden="true" />
            <div className="gallery-count" aria-label={`Photo ${activeIndex + 1} of ${photos.length}`}>
              <span>{String(activeIndex + 1).padStart(2, '0')}</span>
              <i />
              <span>{String(photos.length).padStart(2, '0')}</span>
            </div>
            <div className="gallery-stage-caption">
              <span>FIELD NOTES / {String(activeIndex + 1).padStart(2, '0')}</span>
              <h3>{activePhoto.title}</h3>
            </div>
            <div className="gallery-arrows">
              <button type="button" onClick={() => showPhoto(activeIndex - 1)} aria-label="Show previous photo">
                <FiArrowLeft />
              </button>
              <button type="button" onClick={() => showPhoto(activeIndex + 1)} aria-label="Show next photo">
                <FiArrowRight />
              </button>
            </div>
          </div>

          <div className="gallery-details">
            <div className="gallery-details-top">
              <p className="eyebrow"><span />MOMENTS THAT MOVE ME</p>
              <span className="gallery-index">{String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}</span>
            </div>
            <div className="gallery-copy" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activePhoto.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: shouldReduceMotion ? 0.01 : 0.25 }}
                >
                  <h3>{activePhoto.title}</h3>
                  <p>{activePhoto.caption}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="gallery-controls">
              <div className="gallery-progress" aria-hidden="true">
                <span style={{ transform: `scaleX(${(activeIndex + 1) / photos.length})` }} />
              </div>
              <button
                className="gallery-play"
                type="button"
                onClick={() => setIsPlaying((playing) => !playing)}
                disabled={shouldReduceMotion}
                aria-label={shouldReduceMotion ? 'Automatic playback disabled by reduced motion preference' : isPlaying ? 'Pause slideshow' : 'Play slideshow'}
              >
                {isPlaying ? <FiPause /> : <FiPlay />}
                <span>{shouldReduceMotion ? 'REDUCED MOTION' : isPlaying ? 'PAUSE' : 'PLAY'}</span>
              </button>
            </div>
          </div>

          <div className="gallery-thumbnails" aria-label="Choose a photo">
            {photos.map((photo, index) => (
              <button
                key={photo.src}
                className={index === activeIndex ? 'active' : ''}
                type="button"
                onClick={() => showPhoto(index)}
                aria-label={`Show photo ${index + 1}: ${photo.title}`}
                aria-current={index === activeIndex ? 'true' : undefined}
              >
                <img src={photo.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
