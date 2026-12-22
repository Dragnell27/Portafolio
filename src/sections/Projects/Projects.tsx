import { projects } from '../../data/projects'
import { SectionHeading } from '../../components/SectionHeading/SectionHeading'
import { ProjectCase } from '../../components/ProjectCase/ProjectCase'
import './Projects.css'

export function Projects() {
  return (
    <section id="proyectos">
      <div className="container">
        <SectionHeading
          eyebrow="Proyectos destacados"
          title="Casos de estudio."
          description="Una muestra de proyectos en los que he trabajado, con el contexto, el problema que resuelven y mi rol en cada uno."
        />

        <div className="projects-list">
          {projects.map((project) => (
            <ProjectCase key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
