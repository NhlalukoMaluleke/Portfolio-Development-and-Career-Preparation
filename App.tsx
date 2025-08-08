import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('section-hidden');
            entry.target.classList.add('section-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px',
        threshold: 0.1
      }
    );

    const sections = document.querySelectorAll('.section-hidden');
    sections.forEach((section) => observer.observe(section));

    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div id="home">
          <Hero />
        </div>
        <div id="about" className="section-hidden">
          <About />
        </div>
        <div id="skills" className="section-hidden">
          <Skills />
        </div>
        <div id="projects" className="section-hidden">
          <Projects />
        </div>
        <div id="contact" className="section-hidden">
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;