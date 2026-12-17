import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiArrowUpRight, FiGithub, FiX } from 'react-icons/fi'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined
    const onKey = (event) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div className="modal-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
          <motion.div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.98 }}>
            <button className="modal-close" type="button" onClick={onClose} aria-label="Close project details"><FiX /></button>
            <div className={`project-preview modal-preview accent-${project.accent}`}>
              <div className="preview-window"><div className="preview-dots"><i /><i /><i /></div><div className="preview-lines"><b /><b /><b /></div></div>
            </div>
            <div className="modal-content">
              <p className="eyebrow">{project.category}{project.prototype ? ' · Prototype / hackathon' : ''}</p>
              <h2 id="project-modal-title">{project.name}</h2>
              <p className="modal-tagline">{project.tagline}</p>
              <div className="modal-details">
                <div><h3>Purpose</h3><p>{project.purpose}</p></div>
                <div><h3>Contribution</h3><p>{project.contribution}</p></div>
              </div>
              {project.demoNote && <p className="project-note">{project.demoNote}</p>}
              {project.deploymentNote && <p className="project-note">{project.deploymentNote}</p>}
              <div className="stack-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
              <div className="modal-actions">
                {project.liveUrl ? <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noreferrer">Live demo <FiArrowUpRight /></a> : <span className="button button-disabled">Live link coming soon</span>}
                {project.sourceUrl ? <a className="button button-secondary" href={project.sourceUrl} target="_blank" rel="noreferrer"><FiGithub /> Source code</a> : <span className="button button-disabled"><FiGithub /> Source link coming soon</span>}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
