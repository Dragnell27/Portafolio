import { motion } from 'framer-motion'
import { EASE_EDITORIAL } from '../../lib/motion'
import { aboutHighlights } from '../../data/about'
import './About.css'

const paragraphs = [
  'Soy desarrollador de software con más de 3 años de experiencia en la construcción de aplicaciones y soluciones tecnológicas orientadas a resolver necesidades reales de negocio.',
  'He trabajado en diferentes capas del desarrollo, desde interfaces de usuario hasta servicios backend, integración de sistemas y administración de bases de datos.',
  'Mi experiencia incluye tecnologías como Java, PHP, JavaScript, Laravel, Spring Boot, Node.js y Angular, además de trabajo relacionado con seguridad de aplicaciones y plataformas de pago.',
  'Me interesa construir software que no solamente funcione, sino que también sea mantenible, escalable y seguro.',
]

export function About() {
  return (
    <section id="sobre-mi">
      <div className="container about">
        <motion.div
          className="about__intro"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
        >
          <span className="eyebrow">Sobre mí</span>
          <h2 className="about__title">Un poco sobre mí.</h2>
        </motion.div>

        <div className="about__body">
          <div className="about__paragraphs">
            {paragraphs.map((text, index) => (
              <motion.p
                key={text}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: EASE_EDITORIAL }}
              >
                {text}
              </motion.p>
            ))}
          </div>

          <ul className="about__highlights">
            {aboutHighlights.map(({ icon: Icon, title, description }, index) => (
              <motion.li
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: EASE_EDITORIAL }}
              >
                <Icon size={22} strokeWidth={1.5} className="about__highlight-icon" />
                <h3>{title}</h3>
                <p>{description}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
