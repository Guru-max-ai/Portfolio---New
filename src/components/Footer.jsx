import { motion } from 'framer-motion';
import { fadeUp, viewportSettings } from '../animations/variants';
import { personalInfo } from '../data/portfolioData';

/**
 * Footer — clean and minimal
 */
const Footer = () => {
  const year = new Date().getFullYear();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      className="py-12 mt-0"
      style={{ borderTop: '1px solid #111' }}
      role="contentinfo"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            className="flex items-center gap-3"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)' }}
            >
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', fontWeight: 700, color: '#2563eb' }}>G</span>
            </div>
            <div>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.85rem', fontWeight: 600, color: '#888' }}>
                Guruprasath G
              </p>
              <p style={{ fontSize: '0.7rem', color: '#444' }}>Full Stack Developer</p>
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.nav
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            aria-label="Footer navigation"
          >
            <ul className="flex items-center gap-6 flex-wrap justify-center" role="list">
              {['about', 'skills', 'projects', 'contact'].map(id => (
                <li key={id}>
                  <button
                    onClick={() => scrollTo(id)}
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: '0.8rem',
                      color: '#444',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      textTransform: 'capitalize',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={e => e.target.style.color = '#888'}
                    onMouseLeave={e => e.target.style.color = '#444'}
                  >
                    {id}
                  </button>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Copyright */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            style={{ fontSize: '0.75rem', color: '#333', fontFamily: "'Space Grotesk', sans-serif" }}
          >
            © {year} Guruprasath G
          </motion.p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
