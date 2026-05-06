import { motion } from 'framer-motion'
import { profile } from '../data.js'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
import { FiMail, FiArrowUpRight } from 'react-icons/fi'
import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="section-inner">
        <motion.div
          className="contact__card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="contact__bg" aria-hidden="true">
            <div className="contact__bg-blob contact__bg-blob--1" />
            <div className="contact__bg-blob contact__bg-blob--2" />
            <div className="contact__bg-blob contact__bg-blob--3" />
          </div>

          <span className="section-eyebrow contact__eyebrow">
            <span className="dot" />
            Get in touch
          </span>

          <h2 className="contact__title">
            Let&apos;s build something <br />
            <span className="gradient-text-aurora">brilliant</span> together.
          </h2>

          <p className="contact__sub">
            I&apos;m always open to chatting about new opportunities, collaborations, or
            just a friendly hello.
          </p>

          <div className="contact__actions">
            <a
              className="contact__primary"
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
              <span>Connect on LinkedIn</span>
              <FiArrowUpRight className="contact__primary-arrow" />
            </a>
            <a className="contact__secondary" href={profile.email}>
              <FiMail />
              <span>Send an email</span>
            </a>
          </div>

          <div className="contact__socials">
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="contact__social-icon"
            >
              <FaLinkedin />
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="contact__social-icon"
            >
              <FaGithub />
            </a>
            <a
              href={profile.email}
              aria-label="Email"
              className="contact__social-icon"
            >
              <FiMail />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
