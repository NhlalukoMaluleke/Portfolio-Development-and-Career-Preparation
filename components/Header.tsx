import React, { useState, useEffect } from 'react';
import MenuIcon from './icons/MenuIcon';
import CloseIcon from './icons/CloseIcon';

// Moved outside to prevent re-creation on renders
const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

const Header: React.FC = () => {
  const [activeLink, setActiveLink] = useState('#home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: '-40% 0px -60% 0px',
      }
    );

    const sections = navLinks.map(({ href }) => {
        // querySelector can return null, so we need a check
        if (href === '#home') return document.getElementById('home');
        return document.querySelector(href);
    });

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
    setActiveLink(href);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a 
              href="#home"
              onClick={(e) => handleNavLinkClick(e, '#home')}
              className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[var(--peter-river-blue)] to-[var(--midnight-blue)]"
            >
              Portfolio
            </a>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavLinkClick(e, link.href)}
                  className={`px-4 py-2 rounded-md text-sm font-semibold transition-all duration-300 ${
                    activeLink === link.href
                      ? 'text-white bg-[var(--peter-river-blue)]'
                      : 'text-[var(--midnight-blue)] hover:bg-[var(--clouds-white)]'
                  }`}
                  aria-current={activeLink === link.href ? 'page' : undefined}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
           {/* Mobile menu button */}
           <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-[var(--midnight-blue)] hover:text-[var(--peter-river-blue)] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--peter-river-blue)]"
                aria-controls="mobile-menu"
                aria-expanded={isMobileMenuOpen}
              >
                <span className="sr-only">Open main menu</span>
                {isMobileMenuOpen ? (
                  <CloseIcon className="block h-6 w-6" />
                ) : (
                  <MenuIcon className="block h-6 w-6" />
                )}
              </button>
            </div>
        </div>
      </nav>

       {/* Mobile menu, show/hide based on menu state. */}
       <div 
        className={`md:hidden transition-all duration-300 ease-in-out bg-white/95 backdrop-blur-lg ${isMobileMenuOpen ? 'max-h-96 opacity-100 shadow-lg' : 'max-h-0 opacity-0'} overflow-hidden`}
        id="mobile-menu"
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavLinkClick(e, link.href)}
              className={`block px-3 py-3 rounded-md text-base font-semibold ${
                activeLink === link.href
                  ? 'bg-[var(--peter-river-blue)] text-white'
                  : 'text-[var(--midnight-blue)] hover:bg-[var(--clouds-white)]'
              }`}
              aria-current={activeLink === link.href ? 'page' : undefined}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;