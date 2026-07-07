import { motion } from 'framer-motion';
import { useState } from 'react';
import { fadeUp, viewportSettings } from '../animations/variants';
import { personalInfo, socialLinks } from '../data/portfolioData';
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from 'react-icons/fa';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';
import { FiSend, FiMapPin, FiPhone, FiMail } from 'react-icons/fi';

const iconMap = {
  FaGithub: FaGithub,
  FaLinkedin: FaLinkedin,
  FaInstagram: FaInstagram,
  FaEnvelope: FaEnvelope,
  FaHackerrank: SiHackerrank,
  SiLeetcode: SiLeetcode,
};

/**
 * Social dock — macOS-style icon dock
 */
const SocialDock = () => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={viewportSettings}
    className="flex items-center justify-center gap-2 flex-wrap"
    role="list"
    aria-label="Social links"
  >
    {socialLinks.map((link, i) => {
      const Icon = iconMap[link.icon];
      return (
        <motion.a
          key={i}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          role="listitem"
          aria-label={`Visit ${link.label}`}
          whileHover={{ y: -8, scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative group flex flex-col items-center gap-2"
          style={{ textDecoration: 'none' }}
        >
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200"
            style={{
              background: '#111',
              border: '1px solid #1a1a1a',
            }}
          >
            {Icon && <Icon size={20} color="#666" style={{ transition: 'color 0.2s ease' }} />}
          </div>
          {/* Tooltip */}
          <span
            className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '0.65rem',
              color: '#888',
              background: '#111',
              border: '1px solid #1a1a1a',
              padding: '3px 8px',
              borderRadius: '6px',
              whiteSpace: 'nowrap',
            }}
          >
            {link.label}
          </span>
        </motion.a>
      );
    })}
  </motion.div>
);

/**
 * Contact section with form and social dock
 */
const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // 'sending' | 'sent' | null

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate send
    await new Promise(r => setTimeout(r, 1500));
    setStatus('sent');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus(null), 4000);
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          className="mb-20 text-center"
        >
          <p className="section-label mb-3">08 — Contact</p>
          <h2
            id="contact-heading"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, letterSpacing: '-0.02em', color: '#f0f0f0', marginBottom: '16px' }}
          >
            Let's Build Something
            <br />
            <span style={{ color: '#2563eb' }}>Amazing Together.</span>
          </h2>
          <p style={{ fontSize: '1rem', color: '#666', maxWidth: '480px', margin: '0 auto' }}>
            Got an opportunity, an idea, or just want to say hi? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Left — contact info */}
          <div className="space-y-6">
            {[
              { icon: FiMail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
              { icon: FiPhone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
              { icon: FiMapPin, label: 'Location', value: personalInfo.location, href: null },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportSettings}
                transition={{ delay: i * 0.1 }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    className="flex items-center gap-4 p-5 rounded-xl group"
                    style={{ background: '#111', border: '1px solid #1a1a1a', textDecoration: 'none', transition: 'border-color 0.2s ease' }}
                    aria-label={`${item.label}: ${item.value}`}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.15)' }}
                    >
                      <item.icon size={16} color="#2563eb" />
                    </div>
                    <div>
                      <p style={{ fontSize: '0.7rem', color: '#555', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: "'Space Grotesk', sans-serif" }}>
                        {item.label}
                      </p>
                      <p style={{ fontSize: '0.95rem', color: '#d0d0d0', fontWeight: 500, fontFamily: "'Space Grotesk', sans-serif" }}>
                        {item.value}
                      </p>
                    </div>
                  </a>
                ) : (
                  <div
                    className="flex items-center gap-4 p-5 rounded-xl"
                    style={{ background: '#111', border: '1px solid #1a1a1a' }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.15)' }}
                    >
                      <item.icon size={16} color="#2563eb" />
                    </div>
                    <div>
                      <p style={{ fontSize: '0.7rem', color: '#555', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: "'Space Grotesk', sans-serif" }}>
                        {item.label}
                      </p>
                      <p style={{ fontSize: '0.95rem', color: '#d0d0d0', fontWeight: 500, fontFamily: "'Space Grotesk', sans-serif" }}>
                        {item.value}
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}

            {/* Availability */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportSettings}
              transition={{ delay: 0.3 }}
              className="p-5 rounded-xl"
              style={{ background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.15)' }}
            >
              <div className="flex items-center gap-3">
                <div className="pulse-dot" />
                <div>
                  <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.95rem', fontWeight: 600, color: '#f0f0f0' }}>
                    {personalInfo.availability}
                  </p>
                  <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '2px' }}>
                    Actively seeking opportunities — response within 24 hours.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right — contact form */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            transition={{ delay: 0.1 }}
          >
            <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="name" style={{ fontSize: '0.75rem', color: '#555', display: 'block', marginBottom: '6px', fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '0.05em' }}>
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="input-field"
                    required
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label htmlFor="email" style={{ fontSize: '0.75rem', color: '#555', display: 'block', marginBottom: '6px', fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '0.05em' }}>
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="input-field"
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label htmlFor="subject" style={{ fontSize: '0.75rem', color: '#555', display: 'block', marginBottom: '6px', fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '0.05em' }}>
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  className="input-field"
                  required
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" style={{ fontSize: '0.75rem', color: '#555', display: 'block', marginBottom: '6px', fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '0.05em' }}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or opportunity..."
                  className="input-field"
                  rows={5}
                  required
                  style={{ resize: 'vertical' }}
                />
              </div>

              <button
                type="submit"
                className="btn-primary w-full justify-center"
                disabled={status === 'sending'}
                aria-label="Send message"
              >
                {status === 'sending' ? (
                  <>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      style={{ display: 'inline-block', width: '14px', height: '14px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%' }}
                    />
                    Sending...
                  </>
                ) : status === 'sent' ? (
                  '✓ Message Sent!'
                ) : (
                  <>Send Message <FiSend size={14} /></>
                )}
              </button>
            </form>
          </motion.div>
        </div>

        {/* Social dock */}
        <div className="divider mb-12" aria-hidden="true" />
        <SocialDock />
      </div>
    </section>
  );
};

export default Contact;
