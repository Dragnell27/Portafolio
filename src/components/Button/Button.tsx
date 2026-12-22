import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { motion } from 'framer-motion'
import { EASE_EDITORIAL } from '../../lib/motion'
import './Button.css'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

interface ButtonOwnProps {
  variant?: ButtonVariant
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  children: ReactNode
  className?: string
}

type AsButton = ButtonOwnProps & { as?: 'button' } & Omit<
    ComponentPropsWithoutRef<'button'>,
    keyof ButtonOwnProps
  >
type AsAnchor = ButtonOwnProps & { as: 'a' } & Omit<ComponentPropsWithoutRef<'a'>, keyof ButtonOwnProps>

type ButtonProps = AsButton | AsAnchor

const MotionButton = motion.create('button')
const MotionAnchor = motion.create('a')

export function Button({
  as = 'button',
  variant = 'primary',
  icon,
  iconPosition = 'right',
  children,
  className,
  ...rest
}: ButtonProps) {
  const Component = as === 'a' ? MotionAnchor : MotionButton
  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="btn__icon">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="btn__icon">{icon}</span>}
    </>
  )

  return (
    <Component
      className={['btn', `btn--${variant}`, className].filter(Boolean).join(' ')}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.15, ease: EASE_EDITORIAL }}
      {...(rest as Record<string, unknown>)}
    >
      {content}
    </Component>
  )
}
