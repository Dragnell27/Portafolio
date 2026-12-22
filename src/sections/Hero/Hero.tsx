import { motion } from 'framer-motion'
import { EASE_EDITORIAL } from '../../lib/motion'
import { ArrowDown, Download } from 'lucide-react'
import { PROFILE } from '../../data/profile'
import { Button } from '../../components/Button/Button'
import { SocialLinks } from '../../components/SocialLinks/SocialLinks'
import './Hero.css'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_EDITORIAL } },
}

export function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero__grid">
        <motion.div className="hero__text" variants={container} initial="hidden" animate="show">
          <motion.span className="eyebrow" variants={item}>
            Desarrollador Full Stack
          </motion.span>

          <motion.h1 className="hero__title" variants={item}>
            Hola, soy <span className="hero__title-accent">Jaider Valencia.</span>
          </motion.h1>

          <motion.p className="hero__subtitle" variants={item}>
            Construyo soluciones digitales.
          </motion.p>

          <motion.p className="hero__description" variants={item}>
            Desarrollador Full Stack enfocado en crear aplicaciones, integrar sistemas y construir
            soluciones eficientes y escalables. Me interesa transformar problemas complejos en
            productos digitales funcionales, seguros y bien estructurados.
          </motion.p>

          <motion.div className="hero__actions" variants={item}>
            <Button as="a" href="#proyectos" variant="primary">
              Ver proyectos
            </Button>
            <Button as="a" href={PROFILE.cv} download variant="secondary" icon={<Download size={16} />}>
              Descargar CV
            </Button>
          </motion.div>

          <motion.div variants={item}>
            <SocialLinks className="hero__socials" />
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__media"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE_EDITORIAL }}
        >
          <div className="hero__halo" aria-hidden="true" />
          <div className="hero__frame">
            <img src={PROFILE.avatar} alt={`Fotografía de ${PROFILE.name}`} />
          </div>
          <span className="hero__geo" aria-hidden="true" />
        </motion.div>
      </div>

      <motion.a
        href="#sobre-mi"
        className="hero__scroll-hint"
        aria-label="Desplazarse a la siguiente sección"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <ArrowDown size={18} />
      </motion.a>
    </section>
  )
}
