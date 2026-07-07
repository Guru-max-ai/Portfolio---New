import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

/**
 * Premium page loader — shows on initial mount, then fades out
 */
const Loader = ({ onComplete }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 300);
          return 100;
        }
        return prev + 4;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{ background: '#090909' }}
      exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.43, 0.13, 0.23, 0.96] } }}
    >
      {/* Logo mark */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="mb-8"
      >
        <div
          className="w-16 h-16 rounded-2xl border border-blue-600/30 flex items-center justify-center"
          style={{ background: 'rgba(37,99,235,0.08)' }}
        >
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.8rem', fontWeight: 700, color: '#2563eb' }}>
            G
          </span>
        </div>
      </motion.div>

      {/* Counter */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.8rem', color: '#555', letterSpacing: '0.2em', marginBottom: '20px' }}
      >
        {String(count).padStart(3, '0')}
      </motion.span>

      {/* Progress bar */}
      <div className="w-48 h-px bg-[#1a1a1a] relative overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 h-full bg-blue-600"
          style={{ width: `${count}%` }}
          transition={{ ease: 'linear' }}
        />
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.7rem', color: '#333', letterSpacing: '0.3em', marginTop: '20px', textTransform: 'uppercase' }}
      >
        Loading Portfolio
      </motion.p>
    </motion.div>
  );
};

export default Loader;
