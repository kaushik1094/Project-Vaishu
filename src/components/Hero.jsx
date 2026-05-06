import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { profile } from '../data.js'
import { FiArrowDown, FiMail, FiMapPin } from 'react-icons/fi'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
import './Hero.css'

const headline = ['Hi,', 'I’m', profile.firstName + '.']

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
}

const item = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const blobY1 = useTransform(scrollYProgress, [0, 1], [0, 200])
  const blobY2 = useTransform(scrollYProgress, [0, 1], [0, -200])
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.2])

  return (
    <section id="top" className="hero" ref={ref}>
      <motion.div className="hero__blob hero__blob--pink" style={{ y: blobY1 }} />
      <motion.div className="hero__blob hero__blob--blue" style={{ y: blobY2 }} />
      <motion.div className="hero__blob hero__blob--purple" />

      <motion.div
        className="hero__inner"
        variants={container}
        initial="hidden"
        animate="show"
        style={{ opacity: heroOpacity }}
      >
        <motion.div className="hero__badge" variants={item}>
          <span className="hero__badge-pulse" />
          Available for new opportunities
        </motion.div>

        <motion.h1 className="hero__title">
          {headline.map((word, i) => (
            <motion.span key={i} className="hero__word" variants={item}>
              {word === profile.firstName + '.' ? (
                <span className="gradient-text-aurora">{word}</span>
              ) : (
                word
              )}{' '}
            </motion.span>
          ))}
        </motion.h1>

        <motion.div className="hero__role" variants={item}>
          <span className="hero__role-line" />
          <span>{profile.role}</span>
        </motion.div>

        <motion.p className="hero__tagline" variants={item}>
          {profile.tagline}
        </motion.p>

        <motion.div className="hero__cta-row" variants={item}>
          <a href="#contact" className="hero__cta-primary">
            <span>Get in touch</span>
            <span className="hero__cta-arrow">→</span>
          </a>
          <a href="#experience" className="hero__cta-secondary">
            <span>View my work</span>
          </a>
        </motion.div>

        <motion.div className="hero__meta" variants={item}>
          <span className="hero__meta-item">
            <FiMapPin /> {profile.location}
          </span>
          <span className="hero__meta-divider" />
          <a className="hero__meta-item" href={profile.email}>
            <FiMail /> Email
          </a>
          <span className="hero__meta-divider" />
          <a
            className="hero__meta-item"
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin /> LinkedIn
          </a>
          <span className="hero__meta-divider" />
          <a
            className="hero__meta-item"
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub /> GitHub
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        aria-label="Scroll to about"
      >
        <span>Scroll</span>
        <FiArrowDown />
      </motion.a>

      <div className="hero__marquee" aria-hidden="true">
        <div className="hero__marquee-track">
          {Array.from({ length: 2 }).map((_, k) => (
            <div className="hero__marquee-row" key={k}>
              {[
                'React.js',
                '.NET',
                'TypeScript',
                'Azure',
                'Google Cloud',
                'C#',
                'Power Platform',
                'SQL',
                'REST APIs',
                'Responsive Design',
              ].map((s) => (
                <span className="hero__marquee-item" key={s}>
                  <span className="hero__marquee-star">✦</span>
                  {s}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
