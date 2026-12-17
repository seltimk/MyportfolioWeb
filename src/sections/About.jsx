import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'

export default function About({ data }) {
  return (
    <section id="about" className="section">
      <div className="shell">
        <SectionHeading eyebrow="ABOUT" title="Engineering with purpose." aside="A foundation in chemistry, directed toward useful software." />
        <div className="about-layout">
          <motion.div className="about-story" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }}>
            <p>{data.about}</p>
            <div className="signature">{data.signature}</div>
          </motion.div>
          <div className="principles">
            {data.principles.map(([number, title, text]) => (
              <motion.article key={number} initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: Number(number) * 0.03 }}>
                <span>{number}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
