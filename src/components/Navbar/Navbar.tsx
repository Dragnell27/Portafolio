import { useEffect, useState } from 'react'
import { EASE_EDITORIAL } from '../../lib/motion'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { navigation } from '../../data/navigation'
import { PROFILE } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { Button } from '../Button/Button'
import './Navbar.css'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeId = useActiveSection(navigation.map((item) => item.id))

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#inicio" className="navbar__logo" aria-label={`${PROFILE.name} — inicio`}>
          JD
        </a>

        <nav className="navbar__nav" aria-label="Navegación principal">
          <ul>
            {navigation.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={activeId === item.id ? 'is-active' : ''}
                  aria-current={activeId === item.id ? 'true' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <Button as="a" href={PROFILE.cv} download variant="secondary" icon={<Download size={16} />}>
            Descargar CV
          </Button>
        </div>

        <button
          type="button"
          className="navbar__toggle"
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="navbar__mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            aria-label="Navegación móvil"
          >
            <ul>
              {navigation.map((item) => (
                <li key={item.id}>
                  <a href={item.href} onClick={() => setMobileOpen(false)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <Button
              as="a"
              href={PROFILE.cv}
              download
              variant="primary"
              icon={<Download size={16} />}
              className="navbar__mobile-cta"
            >
              Descargar CV
            </Button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
