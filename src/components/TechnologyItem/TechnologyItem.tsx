import { motion } from 'framer-motion'
import { EASE_EDITORIAL } from '../../lib/motion'
import type { Technology } from '../../types'
import { TechIcon } from './TechIcon'
import './TechnologyItem.css'

export function TechnologyItem({ name, icon }: Technology) {
  return (
    <motion.li
      className="technology-item"
      whileHover={{ y: -4, borderColor: 'var(--color-border-hover)' }}
      transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
    >
      <TechIcon slug={icon} name={name} />
      <span className="technology-item__name">{name}</span>
    </motion.li>
  )
}
