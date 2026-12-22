import { Globe } from 'lucide-react'
import github from 'simple-icons/icons/github.svg?raw'

export type BrandSlug = 'github' | 'linkedin'

const rawIcons: Record<string, string> = { github }

function sanitizeSvg(svg: string): string {
  return svg.replace('<svg ', '<svg fill="currentColor" ')
}

/**
 * LinkedIn no tiene logo disponible en simple-icons ni en lucide-react
 * (ambas librerías retiraron los iconos de marca registrada).
 * Se usa un icono de respaldo genérico de Lucide.
 */
export function BrandIcon({ slug, size = 18 }: { slug: BrandSlug; size?: number }) {
  const raw = rawIcons[slug]

  if (raw) {
    return (
      <span
        className="brand-icon"
        style={{ width: size, height: size }}
        dangerouslySetInnerHTML={{ __html: sanitizeSvg(raw) }}
      />
    )
  }

  return <Globe size={size} strokeWidth={1.75} />
}
