import { profile } from '../data.js'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__logo" />
          <span>{profile.name}</span>
        </div>
        <p className="footer__meta">
          Designed & built with <span className="footer__heart">♥</span> using React
          + Vite + Framer Motion. © {year}
        </p>
      </div>
    </footer>
  )
}
