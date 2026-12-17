import { FaGithub, FaLinkedinIn, FaWhatsapp, FaXTwitter } from 'react-icons/fa6'

export default function SocialLinks({ social, className = '', includeWhatsApp = false }) {
  const links = [
    ['X', social.x, FaXTwitter],
    ['LinkedIn', social.linkedin, FaLinkedinIn],
    ['GitHub', social.github, FaGithub],
  ]

  if (includeWhatsApp) links.push(['WhatsApp', social.whatsapp, FaWhatsapp])

  return (
    <div className={`social-links ${className}`}>
      {links.map(([label, href, Icon]) => (
        href
          ? (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
              <Icon />
            </a>
          )
          : (
            <button
              key={label}
              className="social-link-disabled"
              type="button"
              disabled
              title={`${label} profile URL not configured`}
              aria-label={`${label} profile URL not configured`}
            >
              <Icon />
            </button>
          )
      ))}
    </div>
  )
}
