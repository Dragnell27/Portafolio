import { Server, MonitorSmartphone, ShieldCheck, Database } from 'lucide-react'
import type { Specialty } from '../types'

export const specialties: Specialty[] = [
  {
    id: 'backend',
    icon: Server,
    name: 'Backend Development',
    description:
      'Desarrollo de servicios, APIs y lógica de negocio utilizando arquitecturas organizadas, integraciones y tecnologías backend.',
    relatedTech: ['Java', 'PHP', 'Laravel', 'Spring Boot', 'Node.js', 'NestJS'],
  },
  {
    id: 'frontend',
    icon: MonitorSmartphone,
    name: 'Frontend Development',
    description:
      'Construcción de interfaces modernas, componentes reutilizables y experiencias de usuario funcionales.',
    relatedTech: ['JavaScript', 'React', 'Angular', 'HTML', 'CSS'],
  },
  {
    id: 'security',
    icon: ShieldCheck,
    name: 'Security & Payments',
    description:
      'Experiencia trabajando con integraciones de pago, seguridad de aplicaciones y buenas prácticas relacionadas con PCI DSS y OWASP API Security.',
    note: 'No se presentan certificaciones personales no confirmadas.',
  },
  {
    id: 'database',
    icon: Database,
    name: 'Database & Integrations',
    description:
      'Diseño de consultas, integración con diferentes motores de bases de datos y comunicación entre sistemas.',
    relatedTech: ['Oracle', 'MySQL', 'PostgreSQL', 'DynamoDB'],
  },
]
