import { FiArrowUp } from 'react-icons/fi'
import SocialLinks from './SocialLinks'

export default function Footer({ data }) {
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <div>
          <button className="brand footer-brand" type="button" onClick={toTop} aria-label="Back to top"><span>SKB</span><i /></button>
          <p>{data.signoff}</p>
        </div>
        <SocialLinks social={data.social} />
        <p className="footer-signature">Built with intention. Always solving.</p>
        <button className="back-top" type="button" onClick={toTop} aria-label="Back to top"><FiArrowUp /></button>
        <p className="copyright">© {new Date().getFullYear()} {data.name}</p>
      </div>
    </footer>
  )
}
