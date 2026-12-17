import SectionHeading from '../components/SectionHeading'
import ContactForm from '../components/ContactForm'
import GoogleFormEmbed from '../components/GoogleFormEmbed'
import SocialLinks from '../components/SocialLinks'
import { FiMail } from 'react-icons/fi'

export default function Contact({ data }) {
  return (
    <section id="contact" className="section contact-section">
      <div className="shell">
        <SectionHeading eyebrow="CONTACT" title="Let’s solve something useful." aside="Projects, collaboration, or a good engineering conversation." />
        <div className="contact-layout">
          <aside className="contact-aside">
            <p>Have a problem that needs a thoughtful, practical build? Start with a short note.</p>
            <a className="contact-email" href={`mailto:${data.email}`}><FiMail /><span><small>Email</small>{data.email}</span></a>
            <SocialLinks social={data.social} />
          </aside>
          {data.contact.mode === 'google'
            ? <GoogleFormEmbed url={data.contact.googleFormUrl} />
            : <ContactForm email={data.email} />}
        </div>
      </div>
    </section>
  )
}
