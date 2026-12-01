import { CV_URL } from '@/lib/site'

const links = [
  { label: 'Proyectos', href: '#projects' },
  { label: 'Sobre mí', href: '#about' },
  { label: 'CV', href: CV_URL, external: true },
  { label: 'Contacto', href: '#contact' },
]

export default function Navbar() {
  return (
    <nav className="navbar" aria-label="Principal">
      <a href="#top" className="navbar-logo">BORJA.DEV</a>

      <ul className="navbar-links">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="navbar-link"
              {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
