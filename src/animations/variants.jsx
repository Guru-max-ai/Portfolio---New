import { motion } from 'framer-motion';

// ── Variants ──────────────────────────────────────────────

export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const staggerFast = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

// ── Viewport settings ──────────────────────────────────────

export const viewportSettings = {
  once: true,
  margin: '-80px',
};

// ── Wrapper component for scroll reveal ────────────────────

export const ScrollReveal = ({ children, variants = fadeUp, className = '', delay = 0, ...props }) => (
  <motion.div
    variants={variants}
    initial="hidden"
    whileInView="visible"
    viewport={viewportSettings}
    className={className}
    style={{ transitionDelay: `${delay}ms` }}
    {...props}
  >
    {children}
  </motion.div>
);

// ── Page loader animation ───────────────────────────────────

export const loaderVariants = {
  initial: { opacity: 1 },
  exit: {
    opacity: 0,
    transition: { duration: 0.6, ease: 'easeInOut', delay: 0.3 },
  },
};

// ── Text character animation ────────────────────────────────

export const charVariants = {
  hidden: { opacity: 0, y: 60, rotateX: -30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.03,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};
