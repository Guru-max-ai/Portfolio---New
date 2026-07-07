import { motion } from 'framer-motion';
import { fadeUp, viewportSettings } from '../animations/variants';

const codeSnippet = `// Guruprasath's approach to problem solving

const solve = async (problem) => {
  // 1. Understand the problem deeply
  const understanding = await analyze(problem);
  
  // 2. Break it into smaller pieces
  const subProblems = decompose(understanding);
  
  // 3. Build clean, readable solutions
  const solutions = subProblems.map(sub => 
    implement(sub, { clean: true, scalable: true })
  );
  
  // 4. Test thoroughly
  await Promise.all(solutions.map(test));
  
  // 5. Ship with confidence 🚀
  return deploy(solutions);
};`;

const tokens = [
  { text: 'const', color: '#c792ea' },
  { text: ' solve', color: '#82aaff' },
  { text: ' = ', color: '#89ddff' },
  { text: 'async', color: '#c792ea' },
  { text: ' (', color: '#89ddff' },
  { text: 'problem', color: '#f78c6c' },
  { text: ') => {', color: '#89ddff' },
];

/**
 * Code snippet section — shows coding philosophy visually
 */
const CodeSnippet = () => {
  const lines = codeSnippet.split('\n');

  const getColor = (line) => {
    if (line.trim().startsWith('//')) return '#546e7a';
    if (line.includes('const') || line.includes('async') || line.includes('await') || line.includes('return')) return '#c792ea';
    if (line.includes('=>')) return '#89ddff';
    if (line.includes("'")) return '#c3e88d';
    if (line.includes('{') || line.includes('}')) return '#89ddff';
    return '#d4d4d4';
  };

  return (
    <section className="py-20" aria-label="Code philosophy section">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — message */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
          >
            <p className="section-label mb-4">The Way I Code</p>
            <h2
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', fontWeight: 700, color: '#f0f0f0', letterSpacing: '-0.02em', lineHeight: 1.2, marginBottom: '20px' }}
            >
              Clean code is
              <br />
              <span style={{ color: '#2563eb' }}>intentional code.</span>
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#666', lineHeight: 1.8, marginBottom: '32px' }}>
              I believe in writing code that tells a story — readable, maintainable, and purposeful.
              Every variable name, every function, every comment is a deliberate choice.
            </p>
            <div className="space-y-3">
              {[
                'Readable over clever',
                'Simple over complex',
                'Explicit over implicit',
              ].map((principle, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span style={{ color: '#2563eb', fontSize: '0.6rem' }}>◆</span>
                  <span style={{ fontSize: '0.9rem', color: '#888', fontFamily: "'Space Grotesk', sans-serif" }}>{principle}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — code block */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            transition={{ delay: 0.1 }}
          >
            <div
              className="rounded-2xl overflow-hidden"
              style={{ background: '#0d1117', border: '1px solid #1a1a1a' }}
              role="figure"
              aria-label="Code example showing problem solving approach"
            >
              {/* Header */}
              <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: '1px solid #1a1a1a' }}>
                <div className="w-3 h-3 rounded-full" style={{ background: '#ff5f57' }} />
                <div className="w-3 h-3 rounded-full" style={{ background: '#ffbd2e' }} />
                <div className="w-3 h-3 rounded-full" style={{ background: '#28ca41' }} />
                <span style={{ fontSize: '0.7rem', color: '#444', marginLeft: '8px' }}>problem-solving.js</span>
              </div>

              {/* Code */}
              <pre style={{ padding: '24px', margin: 0, overflowX: 'auto' }}>
                {lines.map((line, i) => {
                  const isComment = line.trim().startsWith('//');
                  const isString = line.includes("'");
                  const isKeyword = line.includes('const') || line.includes('async') || line.includes('await') || line.includes('return');
                  const isEmpty = line.trim() === '';

                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.03, duration: 0.2 }}
                      style={{ display: 'flex', gap: '16px', lineHeight: '1.8' }}
                    >
                      <span style={{ color: '#333', fontSize: '0.75rem', minWidth: '20px', textAlign: 'right', userSelect: 'none', fontFamily: 'monospace' }}>
                        {isEmpty ? '' : i + 1}
                      </span>
                      <code
                        style={{
                          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                          fontSize: '0.78rem',
                          color: isComment ? '#546e7a' : isString ? '#c3e88d' : isKeyword ? '#c792ea' : '#d4d4d4',
                          whiteSpace: 'pre',
                        }}
                      >
                        {line}
                      </code>
                    </motion.div>
                  );
                })}
              </pre>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CodeSnippet;
