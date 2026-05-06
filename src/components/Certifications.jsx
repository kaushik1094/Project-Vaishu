import { motion } from 'framer-motion'
import { certifications } from '../data.js'
import { FiAward } from 'react-icons/fi'
import './Certifications.css'

const card = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Certifications() {
  return (
    <section id="certifications" className="certs">
      <div className="section-inner">
        <motion.div
          className="certs__header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">
            <span className="dot" />
            Certifications
          </span>
          <h2 className="section-title">
            Continuously <span className="gradient-text">learning</span>, validated.
          </h2>
        </motion.div>

        <motion.div
          className="certs__grid"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {certifications.map((c) => (
            <motion.div
              key={c.title}
              className="cert"
              style={{ '--accent': c.accent }}
              variants={card}
              whileHover={{ y: -6, rotate: -0.5 }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
            >
              <div className="cert__icon">
                <FiAward />
              </div>
              <div className="cert__year">{c.year}</div>
              <h3 className="cert__title">{c.title}</h3>
              <div className="cert__issuer">
                <span className="cert__issuer-dot" />
                {c.issuer}
              </div>
              <div className="cert__shine" aria-hidden="true" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
