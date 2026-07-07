import { motion } from 'framer-motion';
import { techStackWall } from '../data/portfolioData';

/**
 * Infinite horizontal marquee — tech stack names scrolling
 */
const Marquee = () => {
  const doubled = [...techStackWall, ...techStackWall];

  return (
    <div className="relative overflow-hidden py-6 border-y border-[#1a1a1a]" aria-label="Technology stack" aria-hidden="true">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, #090909, transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(270deg, #090909, transparent)' }} />

      <div className="flex overflow-hidden">
        <div className="marquee-track flex items-center gap-12 flex-shrink-0">
          {doubled.map((tech, i) => (
            <span
              key={i}
              className="flex items-center gap-3 whitespace-nowrap select-none"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '0.8rem',
                fontWeight: 500,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#444',
              }}
            >
              <span style={{ color: '#2563eb', fontSize: '0.5rem' }}>◆</span>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
