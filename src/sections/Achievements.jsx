import { motion } from 'framer-motion';
import { fadeUp, viewportSettings } from '../animations/variants';
import { achievements } from '../data/portfolioData';
import { FaTrophy } from 'react-icons/fa';
import { MdDevices } from 'react-icons/md';
import { FiCalendar } from 'react-icons/fi';

const iconMap = { FaTrophy: FaTrophy, MdDevices: MdDevices };

/**
 * Achievements section — premium cards
 */
const Achievements = () => {
  return (
    <section id="achievements" className="section" aria-labelledby="achievements-heading">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          className="mb-20"
        >
          <p className="section-label mb-3">05 — Achievements</p>
          <h2
            id="achievements-heading"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, letterSpacing: '-0.02em', color: '#f0f0f0' }}
          >
            Milestones earned.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((achievement, i) => {
            const Icon = iconMap[achievement.icon];
            return (
              <motion.article
                key={achievement.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportSettings}
                transition={{ delay: i * 0.15 }}
                className="achievement-card"
                aria-label={achievement.title}
              >
                {/* Background accent */}
                <div
                  className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-5 pointer-events-none"
                  style={{ background: `radial-gradient(circle, ${achievement.color}, transparent)`, transform: 'translate(30%, -30%)' }}
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  {/* Icon + badge row */}
                  <div className="flex items-start justify-between mb-6">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center"
                      style={{
                        background: `rgba(${achievement.color === '#F59E0B' ? '245,158,11' : '37,99,235'}, 0.1)`,
                        border: `1px solid rgba(${achievement.color === '#F59E0B' ? '245,158,11' : '37,99,235'}, 0.2)`,
                      }}
                    >
                      {Icon && <Icon size={24} color={achievement.color} />}
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        style={{
                          fontSize: '0.7rem',
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontWeight: 600,
                          letterSpacing: '0.1em',
                          color: achievement.color,
                          background: `rgba(${achievement.color === '#F59E0B' ? '245,158,11' : '37,99,235'}, 0.1)`,
                          border: `1px solid rgba(${achievement.color === '#F59E0B' ? '245,158,11' : '37,99,235'}, 0.2)`,
                          padding: '3px 10px',
                          borderRadius: '100px',
                        }}
                      >
                        {achievement.badge}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <h3
                    style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.3rem', fontWeight: 700, color: '#f0f0f0', marginBottom: '4px' }}
                  >
                    {achievement.title}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: achievement.color, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 500, marginBottom: '12px' }}>
                    {achievement.subtitle}
                  </p>
                  <p style={{ fontSize: '0.9rem', color: '#666', lineHeight: 1.7, marginBottom: '20px' }}>
                    {achievement.description}
                  </p>

                  {/* Year */}
                  <div className="flex items-center gap-2">
                    <FiCalendar size={13} color="#555" />
                    <span style={{ fontSize: '0.8rem', color: '#555' }}>{achievement.year}</span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
