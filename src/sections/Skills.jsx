import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'

export default function Skills({ data }) {
  return (
    <section id="skills" className="section">
      <div className="shell">
        <SectionHeading eyebrow="SKILLS" title="Tools for turning ideas into working software." aside="A practical toolkit for frontend engineering and collaborative delivery." />
        <div className="skills-grid">
          {data.skillGroups.map((group, index) => (
            <motion.article key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ delay: index * 0.05 }}>
              <div className="skill-index">0{index + 1}</div>
              <h3>{group.title}</h3>
              <div className="skill-tags">
                {group.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
