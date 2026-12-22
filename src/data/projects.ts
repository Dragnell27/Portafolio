import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 'cuadre',
    index: '01',
    tag: 'FINTECH · CONCILIACIÓN',
    name: 'Cuadre',
    type: 'Conciliación mensual de pagos para tesorería',
    description:
      'Aplicación que cruza las ventas de un canal de recaudo con el extracto bancario, las retenciones y el mayor contable. Muestra el mes como un calendario de pagos, señala cada diferencia y acompaña el cierre hasta los documentos aprobados.',
    features: [
      'Carga y validación de ventas, extractos, retenciones y mayor contable (Excel y CSV).',
      'Motor de conciliación por día de pago, con fines de semana, feriados y tolerancias.',
      'Bandeja de excepciones con responsable, comentarios y resolución.',
      'Cierre del mes con aprobaciones y generación de PDF y Excel.',
      'Roles (analista, jefatura, gerencia, administración) y auditoría.',
    ],
    technologies: ['Go', 'Gin', 'PostgreSQL', 'Next.js', 'React', 'TypeScript', 'Docker'],
    role: 'Desarrollo completo: modelo de datos, motor de reglas, API, interfaz y despliegue.',
    highlights: [
      'Motor de conciliación puro, probado regla por regla sin base de datos.',
      'Cargas de más de 70 mil filas en borrador antes de confirmar.',
      'Sesiones con cookie segura, permisos por rol y bitácora de cambios.',
    ],
    links: [
      { label: 'Ver demo', href: 'https://cuadre-8g4o.onrender.com' },
      { label: 'Ver repositorio', href: 'https://github.com/Dragnell27/cuadre-app' },
    ],
    image: '/images/projects/cuadre.webp',
    imageIsMockup: false,
    layout: 'image-left',
  },
  {
    id: 'constructor-modulos',
    index: '02',
    tag: 'LOW-CODE · PANEL ADMIN',
    name: 'Constructor de módulos',
    type: 'Panel que genera módulos CRUD sobre bases de datos existentes',
    description:
      'Panel de administración donde se conecta una base de datos y, con un asistente, se arma un módulo completo: tabla, columnas, catálogos y acciones. El módulo aparece en el menú listo para usar, con permisos y auditoría, sin escribir código.',
    features: [
      'Asistente en cuatro pasos: origen, tablas y relaciones, columnas y acciones.',
      'Plantillas de conexión con valores fijos y variables cifrados.',
      'Módulos de varias tablas con llaves foráneas y listas dinámicas.',
      'Usuarios y roles con permisos por módulo y por acción.',
      'Bitácora de auditoría de las operaciones.',
    ],
    technologies: ['Go', 'Gin', 'GORM', 'PostgreSQL', 'Next.js', 'React', 'TypeScript'],
    role: 'Diseño y desarrollo del constructor, del motor de consultas y del control de acceso.',
    highlights: [
      'SQL generado con lista blanca de tablas y columnas y parámetros ligados.',
      'Credenciales cifradas en reposo que nunca vuelven al navegador.',
      'Permisos compactos en el token para responder sin consultar la base.',
    ],
    links: [
      { label: 'Ver demo', href: 'https://constructor-modulos.onrender.com' },
      { label: 'Ver repositorio', href: 'https://github.com/Dragnell27/constructor-modulos' },
    ],
    image: '/images/projects/constructor-modulos.webp',
    imageIsMockup: false,
    layout: 'image-right',
  },
  {
    id: 'zonacero',
    index: '03',
    tag: 'IMPACTO SOCIAL',
    name: 'ZonaCero',
    type: 'Gestión de emergencias, donaciones y entregas',
    description:
      'Aplicación para coordinar la ayuda en una emergencia: la comunidad la reporta, se publica qué se necesita, los voluntarios se comprometen a llevarlo y la bodega controla las donaciones que entran y salen.',
    features: [
      'Reporte de emergencias con mapa, gravedad y verificación.',
      'Necesidades con avance de lo pedido, lo comprometido y lo recibido.',
      'Inventario de donaciones con alertas de vencimiento.',
      'Entregas a familias y avisos push aunque la app esté cerrada.',
      'Roles: administración, bodega, coordinación, voluntariado y ciudadanía.',
    ],
    technologies: ['Python', 'Flask', 'PostgreSQL', 'JavaScript', 'Supabase', 'Web Push'],
    role: 'Desarrollo full stack: modelo de datos, flujos por rol, avisos y despliegue.',
    highlights: [
      'Aplicación instalable (PWA) con notificaciones push.',
      'Protección CSRF, límite de intentos y contraseñas con hash.',
      'Migraciones propias y datos de demostración por rol.',
    ],
    links: [
      { label: 'Ver demo', href: 'https://zonacero.onrender.com' },
      { label: 'Ver repositorio', href: 'https://github.com/Dragnell27/zonacero' },
    ],
    image: '/images/projects/zonacero.webp',
    imageIsMockup: false,
    layout: 'image-left',
  },
]
