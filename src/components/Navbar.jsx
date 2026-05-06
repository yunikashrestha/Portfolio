import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { navigation } from '../data/portfolioData';
import { FiMenu, FiX } from 'react-icons/fi';

export const Navbar = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // 1. Handle Scroll background change
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Intersection Observer to detect active section
  useEffect(() => {
    const observerOptions = {
      root: null,
      // Adjust threshold: 0.5 means when 50% of the section is visible
      // Adjust rootMargin to trigger earlier or later
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe each section based on your navigation data
    navigation.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id) => {
    // We let the observer handle setActiveSection, 
    // but we still scroll the user to the target
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 py-5 ${isScrolled
          ? 'glass-panel border-b border-t-0 border-l-0 border-r-0 rounded-none'
          : 'bg-transparent'
        }`}
    >
      <div className="container flex items-center justify-between py-6">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-2xl font-bold"
        >
          <div className="w-10 h-10 bg-[var(--accent)] flex items-center justify-center rounded">
            <img src="/logo.png" alt="logo" className='h-full w-full object-cover' />
          </div>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8">
          {navigation.map((item) => (
            <motion.button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-sm font-mono transition-colors relative ${activeSection === item.id ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                }`}
              whileHover={{ color: 'var(--accent)' }}
            >
              {item.label}
              {/* Optional: Animated underline for active state */}
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[var(--accent)]"
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-[var(--accent)] text-2xl"
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[var(--bg-secondary)] border-t border-[var(--border)] overflow-hidden"
          >
            <div className="container py-6 flex flex-col gap-4">
              {navigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left transition-colors ${activeSection === item.id ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};