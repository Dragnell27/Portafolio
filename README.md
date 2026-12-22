# Portafolio — Jaider Valencia

Portafolio profesional de Jaider Valencia, Desarrollador Full Stack. One-page en React + Vite +
TypeScript, con identidad "Dark Digital Experience — Editorial Developer Portfolio".

## Resumen de lo implementado

- Navbar sticky con indicador de sección activa, blur de fondo y menú móvil.
- Hero en dos columnas con fotografía real, halo verde y animaciones de entrada.
- Sección "Sobre mí" editorial con cuatro datos destacados.
- Especialidades en distribución asimétrica (Backend, Frontend, Security & Payments, Database).
- Tecnologías agrupadas por categoría, con logos oficiales (simple-icons) y respaldo genérico
  (lucide-react) para las marcas que no tienen logo disponible en ninguna librería (Java, Oracle,
  AWS y LinkedIn).
- Proyectos presentados como casos de estudio (Innova Tech Web, Innova Tech Desktop, Mi Chat), con
  capturas reales de cada proyecto (recuperadas del repositorio anterior).
- Línea de tiempo de experiencia profesional (Infodec, IP Total Software, Innova Tech de Occidente).
- Sección de contacto con enlace `mailto` real y CTAs a GitHub, LinkedIn y CV.
- Footer minimalista con año dinámico.
- Animaciones con Framer Motion, scroll suave con Lenis, y soporte de `prefers-reduced-motion`.
- SEO básico (meta description, Open Graph, Twitter Card), `robots.txt` y `sitemap.xml`.

## Estructura final

```text
jaider-portfolio/
├── public/
│   ├── images/{profile,projects,backgrounds}/
│   ├── documents/CV_JAIDER_VALENCIA.pdf
│   ├── favicon.svg, robots.txt, sitemap.xml
├── src/
│   ├── components/   (Navbar, Footer, Button, SectionHeading, SocialLinks,
│   │                  ProjectCase, TechnologyItem, TimelineItem)
│   ├── sections/      (Hero, About, Specialties, TechStack, Projects, Experience, Contact)
│   ├── data/           (profile, navigation, projects, technologies, experience, about,
│   │                    specialties, socialLinks — contenido centralizado)
│   ├── hooks/           (useActiveSection, usePrefersReducedMotion, useSmoothScroll)
│   ├── lib/              (motion.ts — constantes compartidas de animación)
│   ├── styles/            (variables, globals, animations, responsive)
│   ├── types/              (tipos compartidos)
│   ├── App.tsx, main.tsx
└── index.html
```

## Dependencias instaladas

- `react`, `react-dom` — base del proyecto (scaffold Vite).
- `framer-motion` — animaciones e interacciones.
- `lucide-react` — iconografía general.
- `simple-icons` — logos oficiales de tecnologías y marcas.
- `gsap` — disponible para animaciones complejas puntuales (no usada aún; agrégala solo si una
  animación lo justifica, según el criterio del prompt original).
- `lenis` — scroll suave (respeta `prefers-reduced-motion`).

## Comandos para ejecutar

```bash
npm install
npm run dev       # desarrollo local
npm run build     # build de producción (tsc -b && vite build)
npm run preview   # sirve el build de producción localmente
npm run lint       # oxlint
```

## Archivos donde modificar contenido

Todo el contenido está centralizado en `src/data/`:

- `profile.ts` — nombre, rol, ubicación, email, GitHub, LinkedIn, ruta del CV y del avatar.
- `navigation.ts` — enlaces del navbar.
- `projects.ts` — los tres proyectos (descripción, funcionalidades, tecnologías, enlaces, imagen).
- `technologies.ts` — stack agrupado por categoría.
- `experience.ts` — experiencia profesional (empresa, cargo, periodo, responsabilidades).
- `about.ts` / `specialties.ts` — datos destacados y especialidades.

## Ubicación donde reemplazar la fotografía

`public/images/profile/avatar.jpg` (referenciada desde `src/data/profile.ts` → `avatar`).
Reemplaza el archivo manteniendo el mismo nombre, o cambia la ruta en `profile.ts`.

## Ubicación donde reemplazar capturas de proyectos

`public/images/projects/` (`innova-tech-web.png`, `innova-tech-desktop.jpg`, `mi-chat.png`).
Para actualizarlas, reemplaza el archivo correspondiente y ajusta la ruta `image` en
`src/data/projects.ts` si cambias el nombre o la extensión.

## Instrucciones para actualizar el CV

Reemplaza `public/documents/CV_JAIDER_VALENCIA.pdf` por el PDF actualizado, manteniendo el mismo
nombre de archivo (o actualiza la ruta `cv` en `src/data/profile.ts`).

## Despliegue en Netlify

1. Sube el proyecto a un repositorio Git (GitHub/GitLab/Bitbucket).
2. En Netlify: "Add new site" → "Import an existing project" → selecciona el repositorio.
3. Build command: `npm run build`.
4. Publish directory: `dist`.
5. Despliega. Una vez tengas el dominio final, actualiza:
   - `<loc>` en `public/sitemap.xml`.
   - `og:url` / `canonical` en `index.html` si decides agregarlos.

## Pendientes antes de producción

- Reemplazar la URL placeholder de `public/sitemap.xml` por el dominio real una vez desplegado.
- Opcional: agregar certificaciones o métricas reales si llegan a confirmarse (no se incluyeron
  datos no verificados).
