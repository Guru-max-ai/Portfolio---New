import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { fadeUp, viewportSettings } from '../animations/variants';
import { projects } from '../data/portfolioData';
import { FiArrowRight, FiCheck, FiX, FiZap } from 'react-icons/fi';

/**
 * Projects section — detailed case study layout
 */
const Projects = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const project = projects[0];

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'problem', label: 'Problem' },
    { id: 'solution', label: 'Solution' },
    { id: 'features', label: 'Features' },
    { id: 'challenges', label: 'Challenges' },
  ];

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          className="mb-20"
        >
          <p className="section-label mb-3">04 — Projects</p>
          <h2
            id="projects-heading"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, letterSpacing: '-0.02em', color: '#f0f0f0' }}
          >
            Work that matters.
          </h2>
        </motion.div>

        {/* Project showcase */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          className="rounded-3xl overflow-hidden"
          style={{ border: '1px solid #1a1a1a', background: '#0d0d0d' }}
        >
          {/* Project header */}
          <div
            className="p-8 md:p-12"
            style={{ borderBottom: '1px solid #1a1a1a', background: 'linear-gradient(135deg, rgba(37,99,235,0.05), transparent)' }}
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="badge">{project.category}</span>
                  <span className="badge badge-green">
                    <span style={{ width: '6px', height: '6px', background: '#10b981', borderRadius: '50%' }} />
                    {project.status}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: '#555' }}>{project.year}</span>
                </div>
                <h3
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 700, color: '#f0f0f0', letterSpacing: '-0.02em', marginBottom: '8px' }}
                >
                  {project.title}
                </h3>
                <p style={{ fontSize: '1rem', color: '#666', fontFamily: "'Space Grotesk', sans-serif" }}>
                  {project.subtitle}
                </p>
              </div>

              {/* Tech stack pills */}
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, i) => (
                  <span
                    key={i}
                    style={{
                      fontSize: '0.75rem',
                      color: '#888',
                      background: '#111',
                      border: '1px solid #1a1a1a',
                      padding: '4px 12px',
                      borderRadius: '100px',
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Tab navigation */}
          <div
            className="flex overflow-x-auto"
            style={{ borderBottom: '1px solid #1a1a1a' }}
            role="tablist"
            aria-label="Project details tabs"
          >
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`tab-panel-${tab.id}`}
                className="relative px-6 py-4 whitespace-nowrap transition-colors duration-200"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  color: activeTab === tab.id ? '#f0f0f0' : '#555',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  borderBottom: activeTab === tab.id ? '2px solid #2563eb' : '2px solid transparent',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              id={`tab-panel-${activeTab}`}
              role="tabpanel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="p-8 md:p-12"
            >
              {activeTab === 'overview' && (
                <div className="grid md:grid-cols-2 gap-12">
                  <div>
                    <p style={{ fontSize: '1rem', color: '#888', lineHeight: 1.8 }}>{project.overview}</p>
                    <div className="mt-8 space-y-3">
                      <p style={{ fontSize: '0.7rem', color: '#555', letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: "'Space Grotesk', sans-serif" }}>
                        Future Plans
                      </p>
                      {project.futureImprovements.map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <FiArrowRight size={14} color="#2563eb" style={{ marginTop: '4px', flexShrink: 0 }} />
                          <p style={{ fontSize: '0.875rem', color: '#666' }}>{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Visual mockup placeholder */}
                  <div
                    className="rounded-2xl flex flex-col items-center justify-center gap-4 min-h-[200px]"
                    style={{ background: '#111', border: '1px solid #1a1a1a' }}
                  >
                    <div
                      className="w-16 h-28 rounded-2xl border-2"
                      style={{ borderColor: '#2563eb', background: 'rgba(37,99,235,0.05)' }}
                    >
                      <div className="w-full h-2 bg-[#2563eb] rounded-t-xl opacity-60" />
                      <div className="p-2 space-y-1 mt-2">
                        {[80, 60, 70, 50].map((w, i) => (
                          <div key={i} className="h-1 rounded-full bg-[#1a1a1a]" style={{ width: `${w}%` }} />
                        ))}
                      </div>
                    </div>
                    <p style={{ fontSize: '0.75rem', color: '#444', fontFamily: "'Space Grotesk', sans-serif" }}>
                      Android App Mockup
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'problem' && (
                <div className="max-w-2xl">
                  <div
                    className="p-6 rounded-2xl mb-6"
                    style={{ background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.1)' }}
                  >
                    <FiX size={20} color="#ef4444" style={{ marginBottom: '12px' }} />
                    <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.2rem', fontWeight: 600, color: '#f0f0f0', marginBottom: '12px' }}>
                      The Problem
                    </p>
                    <p style={{ fontSize: '1rem', color: '#888', lineHeight: 1.8 }}>{project.problem}</p>
                  </div>
                </div>
              )}

              {activeTab === 'solution' && (
                <div className="max-w-2xl">
                  <div
                    className="p-6 rounded-2xl"
                    style={{ background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.1)' }}
                  >
                    <FiCheck size={20} color="#10b981" style={{ marginBottom: '12px' }} />
                    <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.2rem', fontWeight: 600, color: '#f0f0f0', marginBottom: '12px' }}>
                      The Solution
                    </p>
                    <p style={{ fontSize: '1rem', color: '#888', lineHeight: 1.8 }}>{project.solution}</p>
                  </div>
                </div>
              )}

              {activeTab === 'features' && (
                <div className="grid sm:grid-cols-2 gap-4">
                  {project.features.map((feature, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-3 p-4 rounded-xl"
                      style={{ background: '#111', border: '1px solid #1a1a1a' }}
                    >
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: 'rgba(37,99,235,0.15)' }}
                      >
                        <FiCheck size={12} color="#2563eb" />
                      </div>
                      <span style={{ fontSize: '0.875rem', color: '#d0d0d0', fontFamily: "'Space Grotesk', sans-serif" }}>
                        {feature}
                      </span>
                    </motion.div>
                  ))}
                </div>
              )}

              {activeTab === 'challenges' && (
                <div className="space-y-4 max-w-2xl">
                  {project.challenges.map((challenge, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex gap-4 p-5 rounded-xl"
                      style={{ background: '#111', border: '1px solid #1a1a1a' }}
                    >
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: 'rgba(245,158,11,0.1)' }}
                      >
                        <FiZap size={14} color="#f59e0b" />
                      </div>
                      <p style={{ fontSize: '0.9rem', color: '#777', lineHeight: 1.7 }}>{challenge}</p>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* More projects coming */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          className="mt-8 p-8 rounded-2xl flex items-center justify-between"
          style={{ background: '#111', border: '1px solid #1a1a1a', borderStyle: 'dashed' }}
        >
          <div>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', fontWeight: 600, color: '#f0f0f0' }}>
              More projects coming soon
            </p>
            <p style={{ fontSize: '0.85rem', color: '#555', marginTop: '4px' }}>
              Currently building exciting new things...
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="pulse-dot" />
            <span style={{ fontSize: '0.8rem', color: '#10b981', fontFamily: "'Space Grotesk', sans-serif" }}>In Progress</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
