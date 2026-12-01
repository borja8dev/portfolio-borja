import type { Metadata } from 'next'
import './globals.css'
import { Analytics } from '@vercel/analytics/react'
import { SITE_URL } from '@/lib/site'

const title = 'Borja Rodríguez | Desarrollador Java Junior en Valencia'
const description =
  'Desarrollador Java junior en Valencia. Proyectos con Java, Spring Boot, PostgreSQL, React y TypeScript. Disponible para incorporarme.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  authors: [{ name: 'Borja Rodríguez Castillo' }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title,
    description,
    url: '/',
    siteName: 'Borja.dev',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
