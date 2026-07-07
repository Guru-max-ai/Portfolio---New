import { motion, useScroll, useSpring } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useActiveSection } from '../hooks/usePortfolio';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

const SECTION_IDS = ['hero', 'about', 'education', 'skills', 'projects', 'achievements', 'interests', 'contact'];

/**
 * Sticky navigation with scroll progress indicator
 */
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-px bg-blue-600 origin-left z-[100]"
        style={{ scaleX }}
      />

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
        style={{ paddingTop: '18px' }}
      >
        <nav
          className="max-w-6xl mx-auto flex items-center justify-between"
          style={{
            background: scrolled ? 'rgba(9,9,9,0.85)' : 'transparent',
            backdropFilter: scrolled ? 'blur(20px)' : 'none',
            border: scrolled ? '1px solid rgba(255,255,255,0.04)' : '1px solid transparent',
            borderRadius: '16px',
            padding: '12px 24px',
            transition: 'all 0.4s ease',
          }}
          role="navigation"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <button
            onClick={() => scrollTo('#hero')}
            className="flex items-center gap-3 group"
            aria-label="Go to top"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 group-hover:scale-110"
              style={{ background: 'rgba(37,99,235,0.15)', border: '1px solid rgba(37,99,235,0.3)' }}
            >
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', fontWeight: 700, color: '#2563eb' }}>G</span>
            </div>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: '0.9rem', color: '#f0f0f0' }}>
              Guruprasath
            </span>
          </button>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1" role="list">
            {navItems.map((item) => {
              const sectionId = item.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <li key={item.label}>
                  <button
                    onClick={() => scrollTo(item.href)}
                    className={`nav-link relative px-4 py-2 rounded-lg transition-all duration-200 ${
                      isActive ? 'text-white bg-white/5' : 'text-[#888] hover:text-[#f0f0f0]'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="pulse-dot" aria-hidden="true" />
              <span style={{ fontSize: '0.75rem', color: '#10b981', fontFamily: "'Space Grotesk', sans-serif" }}>
                Open to work
              </span>
            </div>
            <button
              onClick={() => scrollTo('#contact')}
              className="btn-primary text-sm"
              aria-label="Contact me"
            >
              Let's Talk
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <motion.span
              className="block w-5 h-px bg-[#f0f0f0] origin-center"
              animate={mobileOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="block w-5 h-px bg-[#f0f0f0] origin-center"
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="block w-5 h-px bg-[#f0f0f0] origin-center"
              animate={mobileOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
            />
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden mt-2 max-w-6xl mx-auto"
            style={{
              background: 'rgba(9,9,9,0.95)',
              backdropFilter: 'blur(20px)',
              border: '1px solid #1a1a1a',
              borderRadius: '16px',
              padding: '16px',
            }}
            role="dialog"
            aria-label="Mobile navigation menu"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollTo(item.href)}
                className="block w-full text-left px-4 py-3 text-[#888] hover:text-white transition-colors rounded-lg hover:bg-white/5"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </motion.header>
    </>
  );
};

export default Navbar;
