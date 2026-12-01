import { CV_EN_URL, CV_URL, EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/lib/site'

const externalLink = { target: '_blank', rel: 'noopener noreferrer' }

const contactLinks = [
  { key: '@', label: EMAIL, href: `mailto:${EMAIL}` },
  { key: 'in', label: 'LinkedIn', href: LINKEDIN_URL, ...externalLink },
  { key: 'GH', label: 'GitHub', href: GITHUB_URL, ...externalLink },
]

export default function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <p className="section-label" aria-hidden="true">05 / contacto</p>
      <h2 className="section-title" id="contact-title">¿Hablamos?</h2>
      <p className="section-intro">Disponibilidad inmediata en Valencia, en remoto o con traslado.</p>

      <ul className="contact-list">
        {contactLinks.map(({ key, label, ...linkProps }) => (
          <li key={key}>
            <a className="contact-link" {...linkProps}>
              <span className="contact-key" aria-hidden="true">{key}</span>
              {label}
            </a>
          </li>
        ))}
      </ul>

      <div className="btn-row">
        <a href={CV_URL} download className="btn btn-primary">Descargar CV</a>
        <a href={CV_EN_URL} download className="btn btn-ghost" hrefLang="en" lang="en">CV in English</a>
      </div>
    </section>
  )
}
