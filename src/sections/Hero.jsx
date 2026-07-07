import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { FiArrowDown, FiArrowRight, FiDownload } from 'react-icons/fi';
import { personalInfo } from '../data/portfolioData';
import avatarImg from '../assets/user-avatar.jpg';

/**
 * Animated code terminal in the hero — looks like a real IDE
 */
const CodeTerminal = () => {
  const lines = [
    { indent: 0, content: 'const developer = {', color: '#f0f0f0' },
    { indent: 1, content: 'name: ', value: '"Guruprasath G"', color: '#888', valueColor: '#60a5fa' },
    { indent: 1, content: 'role: ', value: '"Full Stack Developer"', color: '#888', valueColor: '#34d399' },
    { indent: 1, content: 'status: ', value: '"Open to Internships"', color: '#888', valueColor: '#f59e0b' },
    { indent: 1, content: 'skills: ', value: '["React", "JS", "Java"]', color: '#888', valueColor: '#a78bfa' },
    { indent: 1, content: 'passion: ', value: '"Building things"', color: '#888', valueColor: '#60a5fa' },
    { indent: 0, content: '}', color: '#f0f0f0' },
    { indent: 0, content: '', color: '' },
    { indent: 0, content: 'developer.build("world");', color: '#888', valueColor: '' },
  ];

  const [visible, setVisible] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(prev => {
        if (prev >= lines.length) { clearInterval(timer); return prev; }
        return prev + 1;
      });
    }, 180);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="relative w-full max-w-md"
      style={{
        background: '#0d0d0d',
        border: '1px solid #1a1a1a',
        borderRadius: '16px',
        overflow: 'hidden',
        fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
      }}
    >
      {/* Terminal header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1a1a1a]">
        <div className="w-3 h-3 rounded-full" style={{ background: '#ff5f57' }} />
        <div className="w-3 h-3 rounded-full" style={{ background: '#ffbd2e' }} />
        <div className="w-3 h-3 rounded-full" style={{ background: '#28ca41' }} />
        <span style={{ fontSize: '0.7rem', color: '#444', marginLeft: '8px', letterSpacing: '0.05em' }}>
          portfolio.js
        </span>
      </div>

      {/* Code content */}
      <div className="p-6" style={{ minHeight: '240px' }}>
        <div className="flex gap-4">
          {/* Line numbers */}
          <div className="flex flex-col" style={{ color: '#333', fontSize: '0.78rem', lineHeight: '1.9', userSelect: 'none', minWidth: '20px', textAlign: 'right' }}>
            {lines.slice(0, visible).map((_, i) => (
              <span key={i}>{i + 1}</span>
            ))}
          </div>
          {/* Code */}
          <div className="flex flex-col" style={{ fontSize: '0.78rem', lineHeight: '1.9' }}>
            {lines.slice(0, visible).map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                style={{ paddingLeft: `${line.indent * 16}px` }}
              >
                <span style={{ color: line.color }}>{line.content}</span>
                {line.value && <span style={{ color: line.valueColor }}>{line.value}</span>}
                {line.indent > 0 && line.content && <span style={{ color: '#444' }}>,</span>}
              </motion.div>
            ))}
            {visible > 0 && visible < lines.length && (
              <span style={{ color: '#2563eb', animation: 'pulse 1s infinite' }}>█</span>
            )}
          </div>
        </div>
      </div>

      {/* Bottom status bar */}
      <div className="px-4 py-2 border-t border-[#1a1a1a] flex items-center justify-between">
        <span style={{ fontSize: '0.65rem', color: '#333' }}>JavaScript • UTF-8</span>
        <div className="flex items-center gap-2">
          <div className="pulse-dot" style={{ width: '6px', height: '6px' }} />
          <span style={{ fontSize: '0.65rem', color: '#10b981' }}>Running</span>
        </div>
      </div>
    </div>
  );
};

/**
 * Hero section with animated name, headline, and code terminal
 */
const Hero = () => {
  const scrollToNext = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Split name into characters for stagger animation
  const nameChars = "Guruprasath G".split('');

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center grid-overlay"
      aria-label="Hero section"
      style={{ paddingTop: '100px' }}
    >
      {/* Floating blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div
          className="blob absolute rounded-full opacity-[0.06]"
          style={{
            width: '600px', height: '600px',
            background: 'radial-gradient(circle, #2563eb, transparent)',
            top: '-200px', right: '-200px',
          }}
        />
        <div
          className="blob blob-delay-1 absolute rounded-full opacity-[0.04]"
          style={{
            width: '400px', height: '400px',
            background: 'radial-gradient(circle, #3b82f6, transparent)',
            bottom: '0', left: '-100px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="inline-flex items-center gap-2 mb-8"
            >
              <div className="badge">
                <div className="pulse-dot" />
                Open to Internships
              </div>
            </motion.div>

            {/* Name */}
            <div className="overflow-hidden mb-4">
              <h1
                className="flex flex-wrap"
                style={{ fontSize: 'clamp(2.8rem, 6vw, 5.5rem)', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.05 }}
                aria-label="Guruprasath G"
              >
                {nameChars.map((char, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 80 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.9 + i * 0.04,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    }}
                    style={{ color: char === ' ' ? 'transparent' : '#f0f0f0', marginRight: char === ' ' ? '16px' : '0' }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
              </h1>
            </div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.5 }}
              className="mb-6"
            >
              <p style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
                color: '#555',
                fontWeight: 500,
                letterSpacing: '0.01em',
              }}>
                <span style={{ color: '#2563eb' }}>MCA Student</span>
                {' • '}
                <span>Aspiring Full Stack Developer</span>
                {' • '}
                <span>Problem Solver</span>
              </p>
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.7 }}
              style={{
                fontSize: '1rem',
                color: '#666',
                lineHeight: 1.8,
                maxWidth: '480px',
                marginBottom: '40px',
              }}
            >
              {personalInfo.bio}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.9 }}
              className="flex flex-wrap gap-3"
            >
              <button
                className="btn-primary"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                aria-label="View projects"
              >
                View Projects <FiArrowRight size={15} />
              </button>
              <a
                href={personalInfo.resumeUrl}
                className="btn-secondary"
                download
                aria-label="Download resume"
              >
                <FiDownload size={15} /> Resume
              </a>
              <button
                className="btn-secondary"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                aria-label="Contact me"
              >
                Contact Me
              </button>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 2.1 }}
              className="flex items-center gap-8 mt-12 pt-8"
              style={{ borderTop: '1px solid #1a1a1a' }}
            >
              {[
                { value: '2+', label: 'Years Learning' },
                { value: '5+', label: 'Projects Built' },
                { value: '79%', label: 'BCA Score' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: '#f0f0f0' }}>
                    {stat.value}
                  </p>
                  <p style={{ fontSize: '0.75rem', color: '#555', marginTop: '2px' }}>{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="hidden lg:flex justify-center items-center relative"
          >
            {/* Elegant outer frame with glowing accents */}
            <div className="relative group p-3 rounded-[32px] border border-white/5 bg-[#0e0e0e] shadow-[0_0_50px_rgba(37,99,235,0.08)] overflow-hidden transition-all duration-500 hover:border-blue-600/30">
              {/* Radial gradient background hover glow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--x,50%)_var(--y,50%),rgba(37,99,235,0.15)_0%,transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Inner container */}
              <div className="relative w-[340px] h-[420px] rounded-[24px] overflow-hidden border border-white/10">
                <img
                  src={avatarImg}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover grayscale contrast-[1.1] transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                />
                
                {/* Visual grid overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/80 via-transparent to-transparent opacity-60 pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between p-4 rounded-xl border border-white/5 bg-black/40 backdrop-blur-md">
                  <div>
                    <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.85rem', fontWeight: 600, color: '#fff' }}>
                      {personalInfo.name}
                    </p>
                    <p style={{ fontSize: '0.7rem', color: '#888' }}>
                      {personalInfo.location}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span style={{ fontSize: '0.65rem', fontWeight: 600, fontFamily: "'Space Grotesk', sans-serif" }}>ACTIVE</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        onClick={scrollToNext}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 group"
        aria-label="Scroll to next section"
        style={{ cursor: 'pointer', background: 'none', border: 'none' }}
      >
        <span style={{ fontSize: '0.65rem', color: '#444', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: "'Space Grotesk', sans-serif" }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FiArrowDown size={14} color="#444" />
        </motion.div>
      </motion.button>
    </section>
  );
};

export default Hero;
