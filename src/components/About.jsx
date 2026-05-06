import { motion } from 'framer-motion'
import { profile, education } from '../data.js'
import { FiBookOpen, FiMapPin } from 'react-icons/fi'
import './About.css'

const fade = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function About() {
  return (
    <section id="about" className="about">
      <div className="section-inner">
        <motion.div
          className="about__header"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={fade}
        >
          <span className="section-eyebrow">
            <span className="dot" />
            About me
          </span>
          <h2 className="section-title">
            A curious engineer who loves <span className="gradient-text">shipping</span>{' '}
            polished, dependable software.
          </h2>
        </motion.div>

        <div className="about__grid">
          <motion.p
            className="about__paragraph"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fade}
          >
            {profile.about}
          </motion.p>

          <motion.div
            className="about__stats"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.08 } },
            }}
          >
            {profile.highlights.map((h) => (
              <motion.div
                key={h.label}
                className="about__stat"
                variants={fade}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              >
                <span className="about__stat-value gradient-text-aurora">
                  {h.value}
                </span>
                <span className="about__stat-label">{h.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="about__edu"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fade}
        >
          <div className="about__edu-icon">
            <FiBookOpen />
          </div>
          <div className="about__edu-body">
            <span className="about__edu-eyebrow">Education</span>
            <h3 className="about__edu-title">{education.degree}</h3>
            <p className="about__edu-school">{education.school}</p>
            <p className="about__edu-meta">
              <span>{education.period}</span>
              <span className="about__dot" />
              <span>
                <FiMapPin /> {education.location}
              </span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
