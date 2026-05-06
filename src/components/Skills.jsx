import { motion } from 'framer-motion'
import { skills } from '../data.js'
import './Skills.css'

const card = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="section-inner">
        <motion.div
          className="skills__header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">
            <span className="dot" />
            Skills & toolbox
          </span>
          <h2 className="section-title">
            The stack I reach for to <span className="gradient-text">ship fast</span>.
          </h2>
          <p className="section-subtitle">
            Comfortable across the stack — from pixel-perfect React UI to dependable
            .NET services and cloud-deployed workloads.
          </p>
        </motion.div>

        <div className="skills__grid">
          {skills.map((g) => (
            <motion.div
              key={g.group}
              className="skill-card"
              style={{ '--accent': g.color }}
              variants={card}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 200, damping: 22 }}
            >
              <div className="skill-card__bg" aria-hidden="true" />
              <div className="skill-card__head">
                <span className="skill-card__chip" aria-hidden="true">
                  <span className="skill-card__chip-inner" />
                </span>
                <h3 className="skill-card__title">{g.group}</h3>
              </div>
              <ul className="skill-card__list">
                {g.items.map((s) => (
                  <li key={s} className="skill-card__pill">
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
