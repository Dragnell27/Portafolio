import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 'innova-tech-web',
    index: '01',
    tag: 'E-COMMERCE',
    name: 'Innova Tech Web',
    type: 'E-commerce de productos tecnológicos',
    description:
      'Plataforma de comercio electrónico enfocada en la comercialización de productos tecnológicos, con funcionalidades para explorar productos, gestionar compras y administrar preferencias del usuario.',
    features: [
      'Catálogo de productos.',
      'Búsqueda de productos.',
      'Carrito de compras.',
      'Lista de deseos.',
      'Gestión de múltiples direcciones de envío.',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'jQuery', 'HTML', 'CSS', 'Bootstrap'],
    role: 'Desarrollo Full Stack del catálogo, carrito de compras y gestión de direcciones de envío.',
    highlights: [
      'Arquitectura MVC con Laravel.',
      'Gestión de sesión y preferencias del usuario.',
      'Integración de catálogo con base de datos relacional.',
    ],
    links: [{ label: 'Ver repositorio', href: 'https://github.com/Dragnell27/InnovaTech-web' }],
    image: '/images/projects/innova-tech-web.png',
    imageIsMockup: false,
    layout: 'image-left',
  },
  {
    id: 'innova-tech-desktop',
    index: '02',
    tag: 'DESKTOP APPLICATION',
    name: 'Innova Tech Desktop',
    type: 'Aplicación de escritorio para gestión comercial',
    description:
      'Aplicación de escritorio orientada a la gestión de productos y procesos comerciales, permitiendo centralizar diferentes tareas administrativas.',
    features: [
      'Gestión de productos.',
      'Gestión de pedidos a proveedores.',
      'Envío de ofertas.',
      'Generación de reportes masivos.',
      'Administración de parámetros.',
    ],
    technologies: ['Java', 'MySQL', 'CSS'],
    role: 'Desarrollo Full Stack y administración de base de datos de la aplicación de escritorio.',
    highlights: [
      'Aplicación de escritorio construida en Java.',
      'Generación de reportes masivos para procesos administrativos.',
      'Administración directa de parámetros del sistema.',
    ],
    links: [{ label: 'Ver repositorio', href: 'https://github.com/Dragnell27/InnovaTech-Desktop' }],
    image: '/images/projects/innova-tech-desktop.jpg',
    imageIsMockup: false,
    layout: 'image-right',
  },
  {
    id: 'mi-chat',
    index: '03',
    tag: 'REAL-TIME COMMUNICATION',
    name: 'Mi Chat',
    type: 'Aplicación de mensajería en tiempo real',
    description:
      'Aplicación de chat que permite la comunicación instantánea entre usuarios mediante una arquitectura basada en eventos y comunicación en tiempo real.',
    features: [
      'Mensajería instantánea.',
      'Comunicación mediante Socket.IO.',
      'Inicio de sesión.',
      'Prevención de sesiones duplicadas.',
    ],
    technologies: ['PHP', 'JavaScript', 'Node.js', 'Socket.IO', 'MySQL'],
    role: 'Desarrollo Full Stack del flujo de autenticación y la capa de comunicación en tiempo real.',
    highlights: [
      'Comunicación en tiempo real basada en eventos con Socket.IO.',
      'Control de sesiones duplicadas por usuario.',
    ],
    links: [
      { label: 'Ver proyecto', href: 'https://github.com/Dragnell27/MiChat' },
      { label: 'Ver demo', href: 'https://michat-production-a5c7.up.railway.app/' },
    ],
    image: '/images/projects/mi-chat.png',
    imageIsMockup: false,
    layout: 'image-wide',
  },
]
