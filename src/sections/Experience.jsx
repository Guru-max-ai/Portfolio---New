import { motion } from 'framer-motion';
import { fadeUp, viewportSettings } from '../animations/variants';
import { experience } from '../data/portfolioData';
import { FiCheck } from 'react-icons/fi';

/**
 * Experience section — clean timeline
 */
const Experience = () => {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          className="mb-20"
        >
          <p className="section-label mb-3">07 — Experience</p>
          <h2
            id="experience-heading"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, letterSpacing: '-0.02em', color: '#f0f0f0' }}
          >
            The journey builds.
          </h2>
        </motion.div>

        <div className="max-w-3xl">
          {experience.map((exp, i) => (
            <motion.article
              key={exp.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportSettings}
              className="relative p-8 rounded-2xl"
              style={{ background: '#111', border: '1px solid #1a1a1a' }}
              aria-label={`${exp.role} at ${exp.company}`}
            >
              {/* Top meta */}
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div>
                  <h3
                    style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.2rem', fontWeight: 700, color: '#f0f0f0', marginBottom: '4px' }}
                  >
                    {exp.role}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: '#2563eb', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 500 }}>
                    {exp.company}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    style={{
                      fontSize: '0.75rem',
                      color: '#888',
                      background: '#0d0d0d',
                      border: '1px solid #1a1a1a',
                      padding: '4px 12px',
                      borderRadius: '100px',
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    {exp.period}
                  </span>
                  <span
                    style={{
                      fontSize: '0.7rem',
                      color: '#10b981',
                      background: 'rgba(16,185,129,0.1)',
                      border: '1px solid rgba(16,185,129,0.2)',
                      padding: '4px 12px',
                      borderRadius: '100px',
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 600,
                    }}
                  >
                    {exp.type}
                  </span>
                </div>
              </div>

              {/* Points */}
              <ul className="space-y-3" role="list">
                {exp.points.map((point, j) => (
                  <motion.li
                    key={j}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: j * 0.07 }}
                    className="flex items-start gap-3"
                  >
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)' }}
                    >
                      <FiCheck size={11} color="#2563eb" />
                    </div>
                    <span style={{ fontSize: '0.9rem', color: '#777', lineHeight: 1.6 }}>{point}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.article>
          ))}

          {/* Open to work callout */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            className="mt-6 p-6 rounded-2xl flex items-center gap-4"
            style={{ background: 'rgba(37,99,235,0.05)', border: '1px solid rgba(37,99,235,0.15)' }}
          >
            <div className="pulse-dot" style={{ flexShrink: 0 }} />
            <div>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.95rem', fontWeight: 600, color: '#f0f0f0' }}>
                Open to Internship Opportunities
              </p>
              <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '2px' }}>
                Looking for a team where I can learn, contribute, and grow as a developer.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
