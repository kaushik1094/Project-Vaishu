import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { navLinks, profile } from '../data.js'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const handleClick = (e, id) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setOpen(false)
    }
  }

  return (
    <motion.header
      className={`nav ${scrolled ? 'nav--scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <a
        href="#top"
        className="nav__brand"
        onClick={(e) => {
          e.preventDefault()
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
      >
        <span className="nav__logo" aria-hidden="true">
          <span className="nav__logo-dot" />
        </span>
        <span className="nav__brand-text">
          {profile.firstName}
          <span className="nav__brand-dot">.</span>
        </span>
      </a>

      <nav className="nav__links" aria-label="Primary">
        {navLinks.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            onClick={(e) => handleClick(e, l.id)}
            className={`nav__link ${active === l.id ? 'is-active' : ''}`}
          >
            {l.label}
            {active === l.id && (
              <motion.span layoutId="nav-underline" className="nav__underline" />
            )}
          </a>
        ))}
      </nav>

      <a
        href={profile.socials.linkedin}
        target="_blank"
        rel="noreferrer"
        className="nav__cta"
      >
        <span>Let&apos;s talk</span>
        <span className="nav__cta-arrow" aria-hidden="true">
          ↗
        </span>
      </a>

      <button
        className={`nav__burger ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        <span />
        <span />
        <span />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="nav__mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {navLinks.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={(e) => handleClick(e, l.id)}
                className={`nav__mobile-link ${active === l.id ? 'is-active' : ''}`}
              >
                {l.label}
              </a>
            ))}
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="nav__mobile-cta"
            >
              Let&apos;s talk ↗
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
