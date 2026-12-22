import { motion } from 'framer-motion'
import { EASE_EDITORIAL } from '../../lib/motion'
import { technologies, techCategories } from '../../data/technologies'
import { SectionHeading } from '../../components/SectionHeading/SectionHeading'
import { TechnologyItem } from '../../components/TechnologyItem/TechnologyItem'
import './TechStack.css'

export function TechStack() {
  return (
    <section id="tecnologias">
      <div className="container">
        <SectionHeading
          eyebrow="Tecnologías"
          title="Con qué trabajo."
          description="Tecnologías con las que he trabajado en proyectos reales, agrupadas por categoría."
        />

        <div className="tech-categories">
          {techCategories.map((category, index) => {
            const items = technologies.filter((tech) => tech.category === category)

            return (
              <motion.div
                key={category}
                className="tech-category"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: EASE_EDITORIAL }}
              >
                <h3 className="tech-category__title">{category}</h3>
                <ul className="tech-category__list">
                  {items.map((tech) => (
                    <TechnologyItem key={tech.name} {...tech} />
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
