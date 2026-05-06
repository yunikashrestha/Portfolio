import { motion } from 'framer-motion';
import { FiArrowUp } from 'react-icons/fi';
import { navigation, hero } from '../data/portfolioData';

export const Footer = () => {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { name: 'GitHub', url: hero.github },
    { name: 'LinkedIn', url: hero.linkedin },
    { name: 'Twitter', url: hero.twitter },
  ];

  return (
    <footer className="bg-[var(--bg-primary)] border-t border-[var(--border)] pt-10">
      <div className="container py-12 md:py-16\">
        {/* Content */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-12 h-12 bg-[var(--accent)] text-[var(--bg-primary)] flex items-center justify-center rounded font-mono font-bold mb-4">
              <img src='/logo.png' className='h-full w-full object-cover' />
            </div>
            <p className="text-[var(--text-muted)] text-sm">
              Full Stack Developer and RAG Developer crafting beautiful, functional digital experiences.
            </p>
          </motion.div>

          {/* Navigation Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <h4 className="font-bold mb-4">Navigation</h4>
            <ul className="space-y-2">
              {navigation.slice(0, 4).map((item) => (
                <li key={item.id}>
                  <motion.a
                    href={`#${item.id}`}
                    className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors text-sm"
                    whileHover={{ x: 5 }}
                  >
                    {item.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h4 className="font-bold mb-4">Connect</h4>
            <ul className="space-y-2">
              {socialLinks.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors text-sm"
                    whileHover={{ x: 5 }}
                  >
                    {link.name} ↗
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-[var(--border)] py-8 flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-[var(--text-muted)] text-sm font-mono"
          >
            © {new Date().getFullYear()} Yunika Shrestha. All rights reserved.
          </motion.p>

          {/* Back to Top Button */}
          <motion.button
            onClick={handleBackToTop}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 rounded-full border-2 border-[var(--accent)] flex items-center justify-center text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--bg-primary)] transition-colors"
            aria-label="Back to top"
          >
            <FiArrowUp className="text-lg" />
          </motion.button>
        </div>

        {/* Footer Text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center text-[var(--text-muted)] text-xs mt-8 font-mono"
        >
          Designed & Built by Yunika Shrestha. Crafted with React, Tailwind CSS & Framer Motion.
        </motion.p>
      </div>
    </footer>
  );
};
