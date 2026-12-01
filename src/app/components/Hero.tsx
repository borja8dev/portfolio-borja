import { CV_URL, GITHUB_URL, LINKEDIN_URL } from '@/lib/site'

const heroTags = [
  'Java 21',
  'Spring Boot',
  'APIs REST',
  'PostgreSQL',
  'JPA/Hibernate',
  'Spring Security',
  'Docker',
  'Git',
]

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-meta">
        <span className="hero-status">● Disponible para trabajar</span>
        <span className="hero-location">Alaquàs, Valencia · Remoto o traslado</span>
      </div>

      <h1 className="hero-title">
        Desarrollador <span className="hero-title-acc">Java Junior</span>
      </h1>
      <p className="hero-subtitle">Backend con Java y Spring Boot. También React y TypeScript.</p>

      <p className="hero-text">
        Construyo aplicaciones que resuelven problemas reales. He desarrollado para Agloval SL una API de
        presupuestos y una calculadora de corte de tableros, y estoy creando Presupuesta, mi propia aplicación
        de presupuestos. Busco incorporarme a un equipo donde aportar, aprender y evolucionar.
      </p>

      <ul className="tag-row" aria-label="Tecnologías principales">
        {heroTags.map((tech) => (
          <li key={tech} className="tag tag-amber">{tech}</li>
        ))}
      </ul>

      <div className="btn-row">
        <a href="#projects" className="btn btn-primary">Ver proyectos</a>
        <a href={CV_URL} download className="btn btn-ghost">Descargar CV</a>
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">GitHub</a>
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">LinkedIn</a>
      </div>
    </section>
  )
}
