import { useEffect } from 'react';
import Lenis from 'lenis';

// Components
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import ParticleField from './components/ParticleField';
import Marquee from './components/Marquee';
import Footer from './components/Footer';

// All sections — eagerly loaded to avoid lazy-load errors
import Hero from './sections/Hero';
import About from './sections/About';
import Education from './sections/Education';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Achievements from './sections/Achievements';
import Interests from './sections/Interests';
import Experience from './sections/Experience';
import QuoteSection from './sections/QuoteSection';
import CodeSnippet from './sections/CodeSnippet';
import Contact from './sections/Contact';

function App() {
  // Initialize Lenis smooth scroll instantly
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    const rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

      {/* Custom cursor */}
      <Cursor />

      {/* Main site */}
      <ParticleField />
      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Marquee />

        <About />
        <div className="divider max-w-6xl mx-auto px-6" />

        <Education />
        <QuoteSection />
        <div className="divider max-w-6xl mx-auto px-6" />

        <Skills />
        <div className="divider max-w-6xl mx-auto px-6" />

        <Projects />
        <CodeSnippet />
        <div className="divider max-w-6xl mx-auto px-6" />

        <Achievements />
        <div className="divider max-w-6xl mx-auto px-6" />

        <Interests />
        <div className="divider max-w-6xl mx-auto px-6" />

        <Experience />
        <div className="divider max-w-6xl mx-auto px-6" />

        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
