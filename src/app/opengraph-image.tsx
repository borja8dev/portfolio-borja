import { ImageResponse } from 'next/og'

export const alt = 'Borja Rodríguez Castillo, Desarrollador Java Junior en Valencia'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const technologies = ['Java 21', 'Spring Boot', 'APIs REST', 'PostgreSQL', 'React', 'TypeScript']

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '72px 80px',
          background: '#09090b',
          borderTop: '8px solid #e11d48',
          color: '#fafafa',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, color: '#f43f5e', letterSpacing: 4, marginBottom: 28 }}>
          BORJA.DEV
        </div>
        <div style={{ display: 'flex', fontSize: 72, fontWeight: 700, lineHeight: 1.05 }}>
          Borja Rodríguez Castillo
        </div>
        <div style={{ display: 'flex', fontSize: 52, fontWeight: 700, color: '#f43f5e', marginTop: 12 }}>
          Desarrollador Java Junior
        </div>
        <div style={{ display: 'flex', fontSize: 30, color: '#a1a1aa', marginTop: 18 }}>
          Alaquàs, Valencia · Remoto o traslado
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 48 }}>
          {technologies.map((tech) => (
            <div
              key={tech}
              style={{
                display: 'flex',
                fontSize: 26,
                color: '#f59e0b',
                border: '2px solid rgba(245, 158, 11, 0.45)',
                padding: '8px 18px',
                borderRadius: 4,
              }}
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  )
}
