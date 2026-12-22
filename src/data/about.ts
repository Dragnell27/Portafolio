import { Blocks, Lock, Share2, Gauge } from 'lucide-react'
import type { AboutHighlight } from '../types'

export const aboutHighlights: AboutHighlight[] = [
  {
    icon: Blocks,
    title: 'Desarrollo Full Stack',
    description: 'Construcción de interfaces, servicios backend y bases de datos como un mismo producto.',
  },
  {
    icon: Share2,
    title: 'Integración de sistemas',
    description: 'Comunicación entre plataformas, servicios y procesos internos de negocio.',
  },
  {
    icon: Lock,
    title: 'Seguridad de aplicaciones',
    description: 'Buenas prácticas de seguridad aplicadas al desarrollo y a sistemas de pago.',
  },
  {
    icon: Gauge,
    title: 'Optimización de procesos',
    description: 'Mejoras de rendimiento, escalabilidad y mantenibilidad del software.',
  },
]
