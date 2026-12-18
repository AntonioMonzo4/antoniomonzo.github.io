import { useEffect } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import Marquee from '../components/Marquee/Marquee';
import About from '../components/About/About';
import Experience from '../components/Experience/Experience';
import Projects from '../components/Projects/Projects';
import Education from '../components/Education/Education';
import Skills from '../components/Skills/Skills';
import Contact from '../components/Contact/Contact';
import Footer from '../components/Footer/Footer';
import MobileCTA from '../components/MobileCTA/MobileCTA';
import usePageMeta from '../hooks/usePageMeta';

function HomePage() {
  usePageMeta({
    title: 'Antonio Monzó | Full-Stack Developer • Backend • IoT',
    description:
      'Portfolio de Antonio Monzó, Full-Stack Developer en Madrid. Desarrollo web con React, Python, FastAPI, AWS y Docker, proyectos de IoT con Arduino y Raspberry Pi.',
    path: '/',
  });

  // Vuelve al inicio al navegar a /#seccion desde otras páginas
  useEffect(() => {
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Saltar al contenido principal
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Education />
        <Skills />
        <Contact />
      </main>

      <Footer />
      <MobileCTA />
    </>
  );
}

export default HomePage;
