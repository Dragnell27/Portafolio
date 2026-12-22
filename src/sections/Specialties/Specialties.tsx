import { motion } from 'framer-motion'
import { EASE_EDITORIAL } from '../../lib/motion'
import { specialties } from '../../data/specialties'
import { SectionHeading } from '../../components/SectionHeading/SectionHeading'
import './Specialties.css'

export function Specialties() {
  return (
    <section id="especialidades">
      <div className="container">
        <SectionHeading
          eyebrow="Especialidades"
          title="En qué me enfoco."
          description="Cuatro áreas donde concentro mi trabajo como desarrollador Full Stack."
        />

        <div className="specialties-grid">
          {specialties.map(({ id, icon: Icon, name, description, relatedTech, note }, index) => (
            <motion.article
              key={id}
              className={`specialty-card specialty-card--${index}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: EASE_EDITORIAL }}
            >
              <Icon size={28} strokeWidth={1.5} className="specialty-card__icon" />
              <h3 className="specialty-card__name">{name}</h3>
              <p className="specialty-card__description">{description}</p>

              {relatedTech && (
                <ul className="specialty-card__tech">
                  {relatedTech.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              )}

              {note && <p className="specialty-card__note">{note}</p>}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
