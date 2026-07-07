import { motion } from 'framer-motion';
import { fadeUp, viewportSettings } from '../animations/variants';
import { quotes } from '../data/portfolioData';
import { useState, useEffect } from 'react';

/**
 * Rotating quote section — elegant full-width typography moment
 */
const QuoteSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent(prev => (prev + 1) % quotes.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const quote = quotes[current];

  return (
    <section
      className="py-28 text-center relative overflow-hidden"
      aria-label="Inspirational quote"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(37,99,235,0.04), transparent)' }}
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
        >
          <span style={{ fontSize: '4rem', color: '#1a1a1a', fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1, display: 'block', marginBottom: '8px' }} aria-hidden="true">
            "
          </span>
          <blockquote
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(1.3rem, 3vw, 2rem)',
              fontWeight: 600,
              color: '#f0f0f0',
              lineHeight: 1.4,
              letterSpacing: '-0.02em',
              marginBottom: '24px',
            }}
          >
            {quote.text}
          </blockquote>
          <cite
            style={{
              fontStyle: 'normal',
              fontSize: '0.85rem',
              color: '#555',
              fontFamily: "'Space Grotesk', sans-serif",
              letterSpacing: '0.1em',
            }}
          >
            — {quote.author}
          </cite>
        </motion.div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-8" role="tablist" aria-label="Quote navigation">
          {quotes.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              role="tab"
              aria-selected={current === i}
              aria-label={`Quote ${i + 1}`}
              style={{
                width: current === i ? '24px' : '6px',
                height: '6px',
                background: current === i ? '#2563eb' : '#222',
                borderRadius: '100px',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuoteSection;
