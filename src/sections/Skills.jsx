import { motion } from 'framer-motion';
import { useState } from 'react';
import { fadeUp, staggerContainer, viewportSettings } from '../animations/variants';
import { skills, currentlyLearning } from '../data/portfolioData';
import {
  FaHtml5, FaCss3Alt, FaReact, FaJava, FaGit, FaGithub, FaNodeJs, FaFigma
} from 'react-icons/fa';
import {
  SiJavascript, SiTailwindcss, SiExpress, SiMongodb
} from 'react-icons/si';
import { MdCode } from 'react-icons/md';

// Icon map
const iconMap = {
  FaHtml5: <FaHtml5 />, FaCss3Alt: <FaCss3Alt />, FaReact: <FaReact />,
  FaJava: <FaJava />, FaGit: <FaGit />, FaGithub: <FaGithub />,
  FaNodeJs: <FaNodeJs />, FaFigma: <FaFigma />,
  SiJavascript: <SiJavascript />, SiTailwindcss: <SiTailwindcss />,
  SiVisualstudiocode: <MdCode />,
  SiExpress: <SiExpress />,
  SiMongodb: <SiMongodb />,
};

const CATEGORIES = [
  { key: 'frontend', label: 'Frontend', color: '#2563eb' },
  { key: 'programming', label: 'Programming', color: '#8B5CF6' },
  { key: 'tools', label: 'Tools', color: '#10B981' },
  { key: 'learning', label: 'Learning', color: '#F59E0B' },
];

/**
 * Single skill bubble with hover animation
 */
const SkillBubble = ({ skill, color, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8, y: 20 }}
    whileInView={{ opacity: 1, scale: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    whileHover={{ y: -4, scale: 1.05 }}
    className="skill-bubble"
    style={{ '--hover-color': color }}
    role="listitem"
  >
    <span style={{ color, fontSize: '1.1rem', display: 'flex', alignItems: 'center' }}>
      {iconMap[skill.icon] || '◆'}
    </span>
    <span>{skill.name}</span>
  </motion.div>
);

/**
 * Currently learning panel with animated progress
 */
const LearningPanel = () => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={viewportSettings}
    className="p-8 rounded-2xl"
    style={{ background: '#111', border: '1px solid #1a1a1a' }}
  >
    <div className="flex items-center gap-3 mb-6">
      <div className="pulse-dot" />
      <p className="section-label" style={{ color: '#10b981' }}>Currently Learning</p>
    </div>

    <div className="space-y-5">
      {currentlyLearning.map((item, i) => (
        <div key={i}>
          <div className="flex items-center justify-between mb-2">
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.9rem', fontWeight: 500, color: '#d0d0d0' }}>
              {item.name}
            </span>
            <span style={{ fontSize: '0.75rem', color: '#555' }}>{item.progress}%</span>
          </div>
          <div className="h-1 rounded-full overflow-hidden" style={{ background: '#1a1a1a' }}>
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, #2563eb, #60a5fa)' }}
              initial={{ width: 0 }}
              whileInView={{ width: `${item.progress}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.1, ease: 'easeOut' }}
            />
          </div>
        </div>
      ))}
    </div>

    <p style={{ fontSize: '0.8rem', color: '#444', marginTop: '20px', fontStyle: 'italic' }}>
      Learning consistently every day.
    </p>
  </motion.div>
);

/**
 * GitHub-style contribution heatmap (placeholder)
 */
const ContributionHeatmap = () => {
  // Generate 52 weeks × 7 days of placeholder data
  const weeks = 26;
  const days = 7;
  const cells = Array.from({ length: weeks * days }, (_, i) => ({
    level: Math.floor(Math.random() * 5), // 0-4
  }));

  const colors = ['#0d0d0d', '#1e3a5f', '#1d4ed8', '#2563eb', '#60a5fa'];

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportSettings}
      className="p-8 rounded-2xl"
      style={{ background: '#111', border: '1px solid #1a1a1a' }}
    >
      <div className="flex items-center justify-between mb-6">
        <p className="section-label">Contribution Activity</p>
        <span style={{ fontSize: '0.75rem', color: '#555' }}>Placeholder</span>
      </div>

      <div
        className="grid gap-[3px]"
        style={{ gridTemplateColumns: `repeat(${weeks}, 1fr)` }}
        role="img"
        aria-label="GitHub contribution heatmap placeholder"
      >
        {cells.map((cell, i) => (
          <div
            key={i}
            className="heatmap-cell"
            style={{ background: colors[cell.level] }}
            title={`${cell.level} contributions`}
          />
        ))}
      </div>

      <div className="flex items-center gap-2 mt-4 justify-end">
        <span style={{ fontSize: '0.7rem', color: '#444' }}>Less</span>
        {colors.map((c, i) => (
          <div key={i} className="heatmap-cell" style={{ background: c, width: '10px', height: '10px' }} />
        ))}
        <span style={{ fontSize: '0.7rem', color: '#444' }}>More</span>
      </div>
    </motion.div>
  );
};

/**
 * Skills section — interactive bubbles by category
 */
const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const allSkills = Object.entries(skills).flatMap(([category, items]) =>
    items.map(skill => ({ ...skill, category }))
  );

  const filtered = activeCategory === 'all'
    ? allSkills
    : skills[activeCategory] || [];

  const catColor = CATEGORIES.find(c => c.key === activeCategory)?.color || '#2563eb';

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          className="mb-16"
        >
          <p className="section-label mb-3">03 — Skills</p>
          <h2
            id="skills-heading"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, letterSpacing: '-0.02em', color: '#f0f0f0' }}
          >
            Tools of the craft.
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left: Skills bubbles */}
          <div className="lg:col-span-2">
            {/* Category filter */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportSettings}
              className="flex flex-wrap gap-2 mb-10"
              role="tablist"
              aria-label="Skill categories"
            >
              <button
                onClick={() => setActiveCategory('all')}
                role="tab"
                aria-selected={activeCategory === 'all'}
                className="transition-all duration-200"
                style={{
                  padding: '6px 16px',
                  borderRadius: '100px',
                  fontSize: '0.8rem',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 500,
                  background: activeCategory === 'all' ? '#2563eb' : '#111',
                  color: activeCategory === 'all' ? '#fff' : '#666',
                  border: `1px solid ${activeCategory === 'all' ? '#2563eb' : '#1a1a1a'}`,
                  cursor: 'pointer',
                }}
              >
                All
              </button>
              {CATEGORIES.map(cat => (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  role="tab"
                  aria-selected={activeCategory === cat.key}
                  className="transition-all duration-200"
                  style={{
                    padding: '6px 16px',
                    borderRadius: '100px',
                    fontSize: '0.8rem',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 500,
                    background: activeCategory === cat.key ? cat.color : '#111',
                    color: activeCategory === cat.key ? '#fff' : '#666',
                    border: `1px solid ${activeCategory === cat.key ? cat.color : '#1a1a1a'}`,
                    cursor: 'pointer',
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </motion.div>

            {/* Skill bubbles grid */}
            {activeCategory === 'all' ? (
              <div className="space-y-8">
                {CATEGORIES.map(cat => (
                  <div key={cat.key}>
                    <p style={{ fontSize: '0.7rem', color: '#555', letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: "'Space Grotesk', sans-serif", marginBottom: '12px' }}>
                      {cat.label}
                    </p>
                    <div
                      className="flex flex-wrap gap-3"
                      role="list"
                      aria-label={`${cat.label} skills`}
                    >
                      {(skills[cat.key] || []).map((skill, j) => (
                        <SkillBubble key={skill.name} skill={skill} color={cat.color} delay={j * 0.05} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-wrap gap-3"
                role="list"
                aria-label={`${activeCategory} skills`}
              >
                {(skills[activeCategory] || []).map((skill, j) => (
                  <SkillBubble key={skill.name} skill={skill} color={catColor} delay={j * 0.05} />
                ))}
              </motion.div>
            )}
          </div>

          {/* Right: Learning Panel */}
          <div className="space-y-6">
            <LearningPanel />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
