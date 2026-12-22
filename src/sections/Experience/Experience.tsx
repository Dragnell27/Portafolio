import { experience } from '../../data/experience'
import { SectionHeading } from '../../components/SectionHeading/SectionHeading'
import { TimelineItem } from '../../components/TimelineItem/TimelineItem'
import './Experience.css'

export function Experience() {
  return (
    <section id="experiencia">
      <div className="container">
        <SectionHeading
          eyebrow="Experiencia profesional"
          title="Mi trayectoria."
          description="Un recorrido por las empresas y proyectos donde he aportado como desarrollador."
        />

        <ol className="timeline">
          {experience.map((item, index) => (
            <TimelineItem key={item.id} experience={item} index={index} />
          ))}
        </ol>
      </div>
    </section>
  )
}
