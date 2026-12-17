import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'

export default function Journey({ data }) {
  return (
    <section id="journey" className="section journey-section">
      <div className="shell">
        <SectionHeading eyebrow="JOURNEY" title="How my practice is taking shape." aside="Education and building inform the way I approach software." />
        <div className="timeline">
          {data.journey.map((entry, index) => (
            <motion.article key={`${entry.title}-${index}`} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: index * 0.06 }}>
              <div className="timeline-marker"><span /></div>
              <div className="timeline-content">
                <div className="timeline-meta"><span>{entry.type}</span><time>{entry.period}</time></div>
                <h3>{entry.title}</h3>
                <p className="timeline-place">{entry.place}</p>
                <p>{entry.detail}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
