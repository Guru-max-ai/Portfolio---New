import { motion } from 'framer-motion';
import { fadeUp, viewportSettings } from '../animations/variants';
import { education } from '../data/portfolioData';
import { FiMapPin, FiCalendar, FiAward } from 'react-icons/fi';

/**
 * Education section — premium horizontal timeline
 */
const Education = () => {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          className="mb-20"
        >
          <p className="section-label mb-3">02 — Education</p>
          <h2
            id="education-heading"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, letterSpacing: '-0.02em', color: '#f0f0f0' }}
          >
            Academic journey.
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Horizontal connector for desktop */}
          <div
            className="hidden lg:block absolute top-[52px] left-0 right-0 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, #1a1a1a 10%, #1a1a1a 90%, transparent)' }}
            aria-hidden="true"
          />

          <div className="grid lg:grid-cols-2 gap-8">
            {education.map((edu, i) => (
              <motion.article
                key={edu.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportSettings}
                transition={{ delay: i * 0.15 }}
                className="relative"
                aria-label={`${edu.degree} at ${edu.institution}`}
              >
                {/* Timeline dot */}
                <div
                  className="hidden lg:flex absolute top-[44px] left-8 w-4 h-4 rounded-full items-center justify-center z-10"
                  style={{
                    background: edu.status === 'Current' ? '#10b981' : '#2563eb',
                    boxShadow: `0 0 16px ${edu.status === 'Current' ? 'rgba(16,185,129,0.5)' : 'rgba(37,99,235,0.5)'}`,
                  }}
                  aria-hidden="true"
                />

                <div
                  className="p-8 rounded-2xl h-full transition-all duration-300 hover:border-[#2a2a2a]"
                  style={{
                    background: '#111',
                    border: '1px solid #1a1a1a',
                    marginTop: '0',
                  }}
                >
                  {/* Status badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className={edu.status === 'Current' ? 'badge badge-green' : 'badge'}>
                      <span
                        style={{
                          width: '6px', height: '6px', borderRadius: '50%',
                          background: edu.status === 'Current' ? '#10b981' : '#2563eb',
                          flexShrink: 0,
                        }}
                      />
                      {edu.status}
                    </span>
                    {edu.grade && (
                      <div className="flex items-center gap-2">
                        <FiAward size={14} color="#f59e0b" />
                        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.9rem', fontWeight: 600, color: '#f59e0b' }}>
                          {edu.grade}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Degree */}
                  <h3
                    style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.25rem', fontWeight: 700, color: '#f0f0f0', marginBottom: '8px', letterSpacing: '-0.01em' }}
                  >
                    {edu.degree}
                  </h3>

                  {/* Institution */}
                  <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.95rem', color: '#888', fontWeight: 500, marginBottom: '4px' }}>
                    {edu.institution}
                  </p>

                  {/* Meta */}
                  <div className="flex flex-wrap items-center gap-4 mb-6 mt-4">
                    <div className="flex items-center gap-2">
                      <FiMapPin size={12} color="#555" />
                      <span style={{ fontSize: '0.8rem', color: '#555' }}>{edu.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FiCalendar size={12} color="#555" />
                      <span style={{ fontSize: '0.8rem', color: '#555' }}>{edu.period}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p style={{ fontSize: '0.875rem', color: '#666', lineHeight: 1.7, marginBottom: '16px' }}>
                    {edu.description}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2">
                    {edu.highlights.map((h, j) => (
                      <span
                        key={j}
                        style={{
                          fontSize: '0.75rem',
                          color: '#666',
                          background: '#0d0d0d',
                          border: '1px solid #1a1a1a',
                          padding: '3px 10px',
                          borderRadius: '100px',
                          fontFamily: "'Space Grotesk', sans-serif",
                        }}
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
