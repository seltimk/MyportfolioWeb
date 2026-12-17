import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import SectionHeading from '../components/SectionHeading'
import ProjectModal from '../components/ProjectModal'

export default function Projects({ data }) {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const projects = filter === 'All' ? data.projects : data.projects.filter((project) => project.category === filter)

  return (
    <section id="projects" className="section projects-section">
      <div className="shell">
        <SectionHeading eyebrow="SELECTED PROJECTS" title="Work built around real needs." aside="A selection of applications, prototypes, and engineering experiments." />
        <div className="project-toolbar" aria-label="Filter projects">
          {data.projectFilters.map((item) => (
            <button key={item} type="button" className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>
          ))}
        </div>
        <motion.div className="projects-grid" layout>
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.id}
              layout
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.05 }}
            >
              <button type="button" className={`project-preview accent-${project.accent}`} onClick={() => setSelected(project)} aria-label={`View details for ${project.name}`}>
                <div className="preview-window">
                  <div className="preview-dots"><i /><i /><i /></div>
                  <div className="preview-lines"><b /><b /><b /></div>
                  <div className="preview-chart"><i /><i /><i /><i /><i /></div>
                </div>
                <span className="preview-open"><FiArrowUpRight /></span>
              </button>
              <div className="project-card-copy">
                <div className="project-card-meta"><span>{project.category}</span>{project.prototype && <span>Prototype</span>}</div>
                <h3>{project.name}</h3>
                <p>{project.tagline}</p>
                <button className="text-link" type="button" onClick={() => setSelected(project)}>Explore project <FiArrowUpRight /></button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
