import { motion } from 'framer-motion';
import { fadeUp, viewportSettings } from '../animations/variants';
import { interests } from '../data/portfolioData';
import { HiCode, HiCube, HiPuzzle } from 'react-icons/hi';

const iconMap = { HiCode, HiCube, HiPuzzle };

/**
 * Interests section — creative horizontal cards
 */
const Interests = () => {
  return (
    <section id="interests" className="section" aria-labelledby="interests-heading">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          className="mb-20"
        >
          <p className="section-label mb-3">06 — Interests</p>
          <h2
            id="interests-heading"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, letterSpacing: '-0.02em', color: '#f0f0f0' }}
          >
            What drives me.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {interests.map((interest, i) => {
            const Icon = iconMap[interest.icon];
            return (
              <motion.article
                key={interest.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportSettings}
                transition={{ delay: i * 0.12 }}
                whileHover={{ y: -6 }}
                className="relative p-8 rounded-2xl overflow-hidden group"
                style={{ background: '#111', border: '1px solid #1a1a1a', transition: 'border-color 0.3s ease' }}
                aria-label={interest.title}
              >
                {/* BG accent */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(circle at 50% 0%, rgba(${interest.color === '#2563eb' ? '37,99,235' : interest.color === '#8B5CF6' ? '139,92,246' : '16,185,129'}, 0.04), transparent 70%)` }}
                  aria-hidden="true"
                />

                {/* Top accent line */}
                <div
                  className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg, transparent, ${interest.color}, transparent)` }}
                  aria-hidden="true"
                />

                {/* Number */}
                <span
                  className="absolute top-6 right-8"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '3rem', fontWeight: 700, color: '#111', lineHeight: 1, userSelect: 'none' }}
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className="relative z-10">
                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                    style={{
                      background: `rgba(${interest.color === '#2563eb' ? '37,99,235' : interest.color === '#8B5CF6' ? '139,92,246' : '16,185,129'}, 0.1)`,
                      border: `1px solid rgba(${interest.color === '#2563eb' ? '37,99,235' : interest.color === '#8B5CF6' ? '139,92,246' : '16,185,129'}, 0.2)`,
                    }}
                  >
                    {Icon && <Icon size={22} color={interest.color} />}
                  </div>

                  <h3
                    style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.15rem', fontWeight: 700, color: '#f0f0f0', marginBottom: '10px' }}
                  >
                    {interest.title}
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: '#666', lineHeight: 1.7 }}>
                    {interest.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Interests;
