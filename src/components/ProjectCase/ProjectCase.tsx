import { motion } from 'framer-motion'
import { EASE_EDITORIAL } from '../../lib/motion'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../../types'
import { Button } from '../Button/Button'
import './ProjectCase.css'

export function ProjectCase({ project }: { project: Project }) {
  const reversed = project.layout === 'image-right'
  const wide = project.layout === 'image-wide'

  return (
    <motion.article
      className={`project-case ${reversed ? 'project-case--reversed' : ''} ${wide ? 'project-case--wide' : ''}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
    >
      <motion.div
        className="project-case__media"
        whileHover={{ scale: 1.015 }}
        transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
      >
        <img
          src={project.image}
          alt={
            project.imageIsMockup
              ? `Mockup ilustrativo de ${project.name}`
              : `Captura de pantalla de ${project.name}`
          }
          loading="lazy"
        />
        {project.imageIsMockup && (
          <span className="project-case__mockup-tag">Representación visual</span>
        )}
      </motion.div>

      <div className="project-case__content">
        <span className="project-case__index">
          {project.index} / {project.tag}
        </span>
        <h3 className="project-case__name">{project.name}</h3>
        <p className="project-case__type">{project.type}</p>
        <p className="project-case__description">{project.description}</p>

        <div className="project-case__block">
          <h4>Funcionalidades</h4>
          <ul>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className="project-case__block">
          <h4>Mi rol</h4>
          <p>{project.role}</p>
        </div>

        <div className="project-case__block">
          <h4>Aspectos técnicos</h4>
          <ul>
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>

        <ul className="project-case__tech">
          {project.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="project-case__links">
          {project.links.map((link) => (
            <Button
              key={link.href}
              as="a"
              href={link.href}
              target="_blank"
              rel="noreferrer noopener"
              variant="secondary"
              icon={<ArrowUpRight size={16} />}
            >
              {link.label}
            </Button>
          ))}
        </div>
      </div>
    </motion.article>
  )
}
