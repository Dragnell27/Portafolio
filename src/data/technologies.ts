import type { Technology } from '../types'

export const technologies: Technology[] = [
  // Backend
  { name: 'Java', category: 'Backend', icon: 'java' },
  { name: 'Go', category: 'Backend', icon: 'go' },
  { name: 'PHP', category: 'Backend', icon: 'php' },
  { name: 'Laravel', category: 'Backend', icon: 'laravel' },
  { name: 'Spring Boot', category: 'Backend', icon: 'springboot' },
  { name: 'Node.js', category: 'Backend', icon: 'nodedotjs' },
  { name: 'NestJS', category: 'Backend', icon: 'nestjs' },
  { name: 'Python', category: 'Backend', icon: 'python' },

  // Frontend
  { name: 'JavaScript', category: 'Frontend', icon: 'javascript' },
  { name: 'TypeScript', category: 'Frontend', icon: 'typescript' },
  { name: 'React', category: 'Frontend', icon: 'react' },
  { name: 'Next.js', category: 'Frontend', icon: 'nextdotjs' },
  { name: 'Angular', category: 'Frontend', icon: 'angular' },
  { name: 'HTML5', category: 'Frontend', icon: 'html5' },
  { name: 'CSS3', category: 'Frontend', icon: 'css' },
  { name: 'Bootstrap', category: 'Frontend', icon: 'bootstrap' },
  { name: 'jQuery', category: 'Frontend', icon: 'jquery' },

  // Bases de datos
  { name: 'MySQL', category: 'Bases de datos', icon: 'mysql' },
  { name: 'Oracle', category: 'Bases de datos', icon: 'oracle' },
  { name: 'PostgreSQL', category: 'Bases de datos', icon: 'postgresql' },
  { name: 'DynamoDB', category: 'Bases de datos', icon: 'dynamodb' },

  // Herramientas y ecosistema
  { name: 'Git', category: 'Herramientas y ecosistema', icon: 'git' },
  { name: 'Socket.IO', category: 'Herramientas y ecosistema', icon: 'socketdotio' },
  { name: 'Docker', category: 'Herramientas y ecosistema', icon: 'docker' },
  { name: 'AWS', category: 'Herramientas y ecosistema', icon: 'aws' },
]

export const techCategories = [
  'Backend',
  'Frontend',
  'Bases de datos',
  'Herramientas y ecosistema',
] as const
