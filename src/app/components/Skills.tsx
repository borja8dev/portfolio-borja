const skillGroups = [
  {
    title: 'Backend',
    items: ['Java 21', 'Spring Boot 3', 'Spring Security', 'JWT', 'APIs REST', 'JPA/Hibernate', 'Maven'],
  },
  {
    title: 'Datos',
    items: ['SQL', 'PostgreSQL', 'Flyway', 'Prisma'],
  },
  {
    title: 'Frontend y Node',
    items: ['React 18', 'TypeScript', 'Tailwind CSS', 'Thymeleaf', 'htmx', 'Node.js', 'Express'],
  },
  {
    title: 'Testing',
    items: ['JUnit 5', 'AssertJ', 'MockMvc', 'Mockito', 'Jest', 'Vitest', 'Cypress'],
  },
  {
    title: 'Herramientas',
    items: ['Git', 'GitHub', 'Docker', 'Docker Compose', 'OpenAPI/Swagger', 'Stripe API', 'Linux (básico)'],
  },
  {
    title: 'Arquitectura',
    items: ['Hexagonal', 'Clean Architecture', 'patrón Repository', 'SOLID', 'multi-tenant'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <p className="section-label" aria-hidden="true">02 / tecnologías</p>
      <h2 className="section-title" id="skills-title">Tecnologías</h2>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div key={group.title} className="skill-group">
            <h3 className="skill-group-title">{group.title}</h3>
            <ul className="tag-row">
              {group.items.map((item) => (
                <li key={item} className="tag tag-amber">{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="skills-learning">
        <strong>Ahora aprendiendo:</strong> Kubernetes y CI/CD.
      </p>
    </section>
  )
}
