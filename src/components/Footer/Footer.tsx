import { PROFILE } from '../../data/profile'
import { SocialLinks } from '../SocialLinks/SocialLinks'
import './Footer.css'

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">JD</span>
          <p>{PROFILE.name}</p>
          <p className="footer__muted">{PROFILE.role}</p>
          <p className="footer__muted">{PROFILE.location}</p>
        </div>

        <SocialLinks className="footer__links" />
      </div>

      <div className="container footer__bottom">
        <p>Diseñado y desarrollado con dedicación.</p>
        <p>&copy; {currentYear} {PROFILE.name}</p>
      </div>
    </footer>
  )
}
