import { socialLinks } from '../../data/socialLinks'
import './SocialLinks.css'

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={['social-links', className].filter(Boolean).join(' ')}>
      {socialLinks.map(({ label, href, render }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
            className="social-links__link"
            aria-label={label}
          >
            {render()}
          </a>
        </li>
      ))}
    </ul>
  )
}
