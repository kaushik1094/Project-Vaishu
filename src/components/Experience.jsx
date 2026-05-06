import { motion } from 'framer-motion'
import { experience } from '../data.js'
import { FiBriefcase, FiMapPin } from 'react-icons/fi'
import './Experience.css'

const card = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="section-inner">
        <motion.div
          className="experience__header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">
            <span className="dot" />
            Experience
          </span>
          <h2 className="section-title">
            5+ years of building <span className="gradient-text">production</span> software.
          </h2>
          <p className="section-subtitle">
            From early-career associate to senior contributor — here&apos;s the path so far.
          </p>
        </motion.div>

        <div className="timeline">
          <div className="timeline__line" aria-hidden="true">
            <motion.div
              className="timeline__line-fill"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 1.6, ease: 'easeOut' }}
            />
          </div>

          {experience.map((exp, i) => (
            <motion.article
              key={exp.role + exp.period}
              className={`timeline__item timeline__item--${i % 2 === 0 ? 'left' : 'right'}`}
              variants={card}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div
                className="timeline__node"
                style={{ '--node-color': `var(--${exp.accent})` }}
                aria-hidden="true"
              >
                <span className="timeline__node-pulse" />
              </div>

              <div
                className="timeline__card"
                style={{ '--accent': `var(--${exp.accent})` }}
              >
                <div className="timeline__card-glow" aria-hidden="true" />
                <div className="timeline__period">{exp.period}</div>
                <h3 className="timeline__role">
                  <FiBriefcase className="timeline__role-icon" />
                  {exp.role}
                </h3>
                <div className="timeline__company">{exp.company}</div>
                <div className="timeline__location">
                  <FiMapPin /> {exp.location}
                </div>
                <p className="timeline__desc">{exp.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
