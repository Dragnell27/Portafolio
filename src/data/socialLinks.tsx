import type { ReactNode } from 'react'
import { Mail } from 'lucide-react'
import { BrandIcon, type BrandSlug } from '../components/SocialLinks/BrandIcon'
import { PROFILE } from './profile'

export interface SocialLinkEntry {
  label: string
  href: string
  render: () => ReactNode
}

export const socialLinks: SocialLinkEntry[] = [
  {
    label: 'GitHub',
    href: PROFILE.github,
    render: () => <BrandIcon slug={'github' satisfies BrandSlug} />,
  },
  {
    label: 'LinkedIn',
    href: PROFILE.linkedin,
    render: () => <BrandIcon slug={'linkedin' satisfies BrandSlug} />,
  },
  {
    label: 'Email',
    href: `mailto:${PROFILE.email}`,
    render: () => <Mail size={18} strokeWidth={1.75} />,
  },
]
