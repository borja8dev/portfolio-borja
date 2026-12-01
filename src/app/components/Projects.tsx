import { projects } from '@/lib/projects'
import ProjectCard from './ProjectCard'

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <p className="section-label" aria-hidden="true">01 / proyectos</p>
      <h2 className="section-title" id="projects-title">Proyectos</h2>
      <p className="section-intro">Aplicaciones pensadas para resolver problemas reales.</p>

      <div className="projects-list">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
