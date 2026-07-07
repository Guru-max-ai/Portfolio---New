import { motion } from 'framer-motion';
import { fadeUp, fadeLeft, fadeRight, staggerContainer, viewportSettings } from '../animations/variants';
import { personalInfo, funFacts, exploringNow } from '../data/portfolioData';
import { FiMapPin, FiBook, FiCode, FiZap } from 'react-icons/fi';

const AboutCard = ({ icon: Icon, label, value, delay }) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={viewportSettings}
    transition={{ delay }}
    className="flex items-center gap-4 p-4 rounded-xl"
    style={{ background: '#111', border: '1px solid #1a1a1a' }}
  >
    <div
      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
      style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.15)' }}
    >
      <Icon size={16} color="#2563eb" />
    </div>
    <div>
      <p style={{ fontSize: '0.7rem', color: '#555', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: "'Space Grotesk', sans-serif" }}>
        {label}
      </p>
      <p style={{ fontSize: '0.9rem', color: '#d0d0d0', fontWeight: 500, fontFamily: "'Space Grotesk', sans-serif" }}>
        {value}
      </p>
    </div>
  </motion.div>
);

/**
 * About Me section — timeline narrative style
 */
const About = () => {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          className="mb-20"
        >
          <p className="section-label mb-3">01 — About Me</p>
          <h2
            id="about-heading"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, letterSpacing: '-0.02em', color: '#f0f0f0' }}
          >
            The story so far.
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left — narrative */}
          <div>
            {/* Timeline items */}
            <div className="relative pl-8">
              <div className="timeline-line" aria-hidden="true" />

              {[
                {
                  year: '2022',
                  title: 'The Beginning',
                  text: 'Started my BCA journey at Sri Krishnasamy Arts and Science College — discovered my passion for programming and web technologies.',
                  icon: FiBook,
                },
                {
                  year: '2024',
                  title: 'Building & Exploring',
                  text: 'Started building real projects — a smartphone anti-theft system, participated in hackathons, and completed an IoT internship. Won a Cyber Hackathon prize.',
                  icon: FiCode,
                },
                {
                  year: '2025',
                  title: 'BCA Completed → MCA Begins',
                  text: 'Graduated BCA with 79% and enrolled in MCA at KGISL Institute of Information Management, Coimbatore. Diving deeper into full-stack development.',
                  icon: FiZap,
                },
                {
                  year: 'Now',
                  title: 'Crafting the Future',
                  text: 'Actively learning React ecosystem, Node.js, and improving DSA skills. Seeking internship opportunities to work on real-world software products.',
                  icon: FiMapPin,
                  active: true,
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeLeft}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportSettings}
                  transition={{ delay: i * 0.1 }}
                  className="relative mb-10 last:mb-0"
                >
                  <div className="timeline-dot" aria-hidden="true" style={item.active ? { background: '#10b981', boxShadow: '0 0 16px rgba(16,185,129,0.5)' } : {}} />
                  <div className="ml-6">
                    <div className="flex items-center gap-3 mb-2">
                      <span style={{
                        fontSize: '0.7rem',
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontWeight: 600,
                        letterSpacing: '0.1em',
                        color: item.active ? '#10b981' : '#2563eb',
                        background: item.active ? 'rgba(16,185,129,0.1)' : 'rgba(37,99,235,0.1)',
                        border: `1px solid ${item.active ? 'rgba(16,185,129,0.2)' : 'rgba(37,99,235,0.2)'}`,
                        padding: '2px 8px',
                        borderRadius: '100px',
                      }}>
                        {item.year}
                      </span>
                      <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', fontWeight: 600, color: '#f0f0f0' }}>
                        {item.title}
                      </h3>
                    </div>
                    <p style={{ fontSize: '0.9rem', color: '#666', lineHeight: 1.7 }}>{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — info + fun facts */}
          <div className="space-y-6">
            {/* Info cards */}
            <div className="grid grid-cols-2 gap-3">
              <AboutCard icon={FiMapPin} label="Location" value="Coimbatore, TN" delay={0} />
              <AboutCard icon={FiBook} label="Degree" value="MCA (Current)" delay={0.05} />
              <AboutCard icon={FiCode} label="Focus" value="Frontend Dev" delay={0.1} />
              <AboutCard icon={FiZap} label="Status" value="Open to Work" delay={0.15} />
            </div>

            {/* Philosophy */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportSettings}
              className="p-6 rounded-2xl"
              style={{ background: '#111', border: '1px solid #1a1a1a' }}
            >
              <p className="section-label mb-3">Philosophy</p>
              <blockquote
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.05rem', fontWeight: 500, color: '#d0d0d0', lineHeight: 1.6, fontStyle: 'italic' }}
              >
                "{personalInfo.philosophyQuote}"
              </blockquote>
            </motion.div>

            {/* Exploring Now */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportSettings}
              className="p-6 rounded-2xl"
              style={{ background: '#111', border: '1px solid #1a1a1a' }}
            >
              <p className="section-label mb-4">What I'm Exploring</p>
              <div className="flex flex-wrap gap-2">
                {exploringNow.map((item, i) => (
                  <span
                    key={i}
                    style={{
                      fontSize: '0.8rem',
                      color: '#888',
                      background: '#0d0d0d',
                      border: '1px solid #1a1a1a',
                      padding: '4px 12px',
                      borderRadius: '100px',
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Fun facts */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportSettings}
              className="p-6 rounded-2xl"
              style={{ background: '#111', border: '1px solid #1a1a1a' }}
            >
              <p className="section-label mb-4">Fun Facts</p>
              <div className="space-y-3">
                {funFacts.slice(0, 3).map((fact, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span style={{ fontSize: '1rem' }}>{fact.emoji}</span>
                    <p style={{ fontSize: '0.85rem', color: '#666', lineHeight: 1.5 }}>{fact.fact}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
