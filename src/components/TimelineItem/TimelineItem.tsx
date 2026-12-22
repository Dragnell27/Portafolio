import { motion } from 'framer-motion'
import { EASE_EDITORIAL } from '../../lib/motion'
import type { Experience } from '../../types'
import './TimelineItem.css'

export function TimelineItem({ experience, index }: { experience: Experience; index: number }) {
  return (
    <motion.li
      className="timeline-item"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: EASE_EDITORIAL }}
    >
      <div className="timeline-item__marker" aria-hidden="true">
        <span className="timeline-item__dot" />
      </div>

      <div className="timeline-item__content">
        <span className="timeline-item__period">{experience.period}</span>
        <h3 className="timeline-item__role">{experience.role}</h3>
        <p className="timeline-item__company">{experience.company}</p>
        <p className="timeline-item__description">{experience.description}</p>

        <ul className="timeline-item__responsibilities">
          {experience.responsibilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <ul className="timeline-item__tech">
          {experience.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </div>
    </motion.li>
  )
}
