import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'

export default function Highlights({ data }) {
  return (
    <section className="section">
      <div className="shell">
        <SectionHeading eyebrow="WHAT I BRING" title="Useful thinking, from idea to implementation." />
        <div className="highlights-grid">
          {data.highlights.map((item, index) => (
            <motion.article key={item.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
              <span>0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
