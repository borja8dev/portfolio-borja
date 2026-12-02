export interface Project {
  id: string
  name: string
  type: string
  description: string
  highlights: string[]
  stack: string[]
  repoUrl?: string
}

export const projects: Project[] = [
  {
    id: 'quotation-api',
    name: 'API de presupuestos para Agloval SL',
    type: 'Backend · Java',
    description:
      'API REST que genera presupuestos de materiales de carpintería: calcula precios, aplica descuentos y exporta el documento en PDF.',
    highlights: [
      'Autenticación con JWT y Spring Security, con acceso según rol',
      'Descuentos por volumen y acumulables, y control de estados del presupuesto',
      'Arquitectura hexagonal: dominio, aplicación e infraestructura',
      '157 tests y documentación con OpenAPI/Swagger',
      'Migraciones con Flyway y despliegue con Docker',
    ],
    stack: [
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'PostgreSQL',
      'JPA/Hibernate',
      'Flyway',
      'Maven',
      'Docker',
      'OpenAPI',
    ],
    repoUrl: 'https://github.com/borja8dev/quotation-system-api',
  },
  {
    id: 'presupuesta',
    name: 'Presupuesta',
    type: 'Aplicación propia · En desarrollo',
    description:
      'Aplicación de presupuestos para autónomos de oficios: reformas, fontanería, electricidad y climatización.',
    highlights: [
      'Presupuestos creados desde el móvil, con PDF y envío por WhatsApp o email',
      'Enlace público para que el cliente acepte y firme',
      'Cada empresa ve solo sus datos: multi-tenant con Hibernate y test de aislamiento',
      'Suscripciones con Stripe en modo de prueba',
      'Más de 450 tests',
    ],
    stack: [
      'Java 21',
      'Spring Boot 3',
      'Spring Security',
      'Thymeleaf',
      'htmx',
      'PostgreSQL',
      'Flyway',
      'Stripe',
    ],
  },
  {
    id: 'board-cutter',
    name: 'Calculadora de corte de tableros para Agloval SL',
    type: 'Full-stack · TypeScript',
    description:
      'Aplicación web para pedir tableros en medidas personalizadas: calcula qué parte del tablero se usa y ajusta el precio automáticamente.',
    highlights: [
      'Interfaz en React y TypeScript; API en Node.js y Express',
      'Arquitectura hexagonal en el backend',
      'Datos en PostgreSQL con Prisma',
      'Tests con Jest, Vitest y Cypress',
    ],
    stack: [
      'React 18',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Prisma',
      'PostgreSQL',
      'Jest',
      'Vitest',
      'Cypress',
    ],
    repoUrl: 'https://github.com/borja8dev/agloval-custom-cutter',
  },
  {
    id: 'forja',
    name: 'Forja',
    type: 'Tooling · IA aplicada',
    description:
      'Arnés propio de agentes sobre Claude Code para usar la IA con método: cada agente tiene un rol y un modelo fijo, y las reglas las hacen cumplir hooks en lugar del prompt.',
    highlights: [
      '11 agentes con modelo fijo por rol: Opus, Sonnet y Haiku',
      'Flujo según el tamaño de la tarea, de un cambio rápido al ciclo completo con specs y revisión',
      'Hooks que bloquean secretos, git push, rm -rf fuera del proyecto, curl | sh y tests debilitados',
      'Reglas globales reducidas de 68 KB a 3,7 KB; tareas de texto simples en un modelo local con Ollama',
      '8 archivos de tests de shell escritos test-first, ShellCheck limpio',
      'Conectado a mi dashboard, con una oficina 2D donde cada agente se enciende cuando trabaja',
    ],
    stack: ['Claude Code', 'Subagentes', 'Skills', 'Hooks', 'Bash', 'ShellCheck', 'Ollama'],
    repoUrl: 'https://github.com/borja8dev/forja',
  },
]
