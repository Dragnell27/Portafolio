import { motion } from 'framer-motion'
import { EASE_EDITORIAL } from '../../lib/motion'
import { Download, Mail } from 'lucide-react'
import { PROFILE } from '../../data/profile'
import { Button } from '../../components/Button/Button'
import { BrandIcon } from '../../components/SocialLinks/BrandIcon'
import './Contact.css'

export function Contact() {
  return (
    <section id="contacto">
      <div className="container contact">
        <motion.div
          className="contact__intro"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
        >
          <span className="eyebrow">Contacto</span>
          <h2 className="contact__title">¿Construimos algo juntos?</h2>
          <p className="contact__description">
            Estoy abierto a conversar sobre nuevos proyectos, oportunidades profesionales y
            soluciones tecnológicas.
          </p>

          <ul className="contact__info">
            <li>
              <Mail size={16} /> <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            </li>
            <li>
              <BrandIcon slug="github" size={16} />{' '}
              <a href={PROFILE.github} target="_blank" rel="noreferrer noopener">
                {PROFILE.github.replace('https://', '')}
              </a>
            </li>
            <li>
              <BrandIcon slug="linkedin" size={16} />{' '}
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer noopener">
                {PROFILE.linkedin.replace('https://', '')}
              </a>
            </li>
          </ul>
        </motion.div>

        <motion.div
          className="contact__actions"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE_EDITORIAL }}
        >
          <Button as="a" href={`mailto:${PROFILE.email}`} variant="primary" icon={<Mail size={16} />}>
            Enviar correo
          </Button>
          <Button
            as="a"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            variant="secondary"
            icon={<BrandIcon slug="linkedin" size={16} />}
          >
            Conectar en LinkedIn
          </Button>
          <Button
            as="a"
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer noopener"
            variant="secondary"
            icon={<BrandIcon slug="github" size={16} />}
          >
            Visitar GitHub
          </Button>
          <Button as="a" href={PROFILE.cv} download variant="ghost" icon={<Download size={16} />}>
            Descargar CV
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
