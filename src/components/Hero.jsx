import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiArrowDown, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';
import { hero } from '../data/portfolioData';

const SplitText = ({ text, delay = 0 }) => {
  // Split text into words first, then characters
  const words = text.split(' ');

  // Container variants to handle staggering of children automatically
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: delay * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      rotateX: 90, // Adds a slight 3D "flip" effect
    },
  };

  return (
    <motion.div
      style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}
      variants={container}
      initial="hidden"
      whileInView="visible" // Optional: triggers when scrolled into view
      viewport={{ once: true }}
      className="text-4xl md:text-6xl" // Adjust size as needed
    >
      {words.map((word, index) => (
        <span
          key={index}
          className="inline-flex whitespace-nowrap mr-[0.25em]"
        >
          {word.split('').map((char, i) => (
            <motion.span
              key={i}
              variants={child}
              className="inline-block font-display font-bold text-transparent bg-gradient-to-br from-[var(--accent)] via-[var(--accent)] to-[var(--accent-2)] bg-clip-text select-none"
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.div>
  );
};

export const Hero = () => {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 pb-20"
    >

      <div className="container flex flex-col items-center text-center gap-8">
        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 hidden lg:flex flex-col gap-8 md:gap-4"
        >
          {[
            { Icon: FiGithub, url: hero.github },
            { Icon: FiLinkedin, url: hero.linkedin },
            { Icon: FiTwitter, url: hero.twitter },
          ].map((item, i) => (
            <motion.a
              key={i}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, color: 'var(--accent)' }}
              className="text-[var(--text-muted)] text-2xl"
            >
              <item.Icon />
            </motion.a>
          ))}
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="space-y-6 md:space-y-8"
        >
          {/* Name */}
          <div className="h-24 md:h-32 flex items-center justify-center">
            <SplitText text={hero.name} delay={0.1} />
          </div>

          {/* Roles */}
          <div className="h-12 flex items-center justify-center">
            <TypeAnimation
              sequence={hero.roles.flatMap((role) => [role, 1500])}
              wrapper="span"
              cursor={true}
              repeat={Infinity}
              className="text-xl md:text-2xl text-[var(--accent)] font-mono font-semibold"
            />
          </div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-[var(--text-muted)] max-w-2xl text-lg"
          >
            {hero.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <motion.a
              href="#projects"
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work
            </motion.a>
            <motion.a
              href={hero.cv}
              className="btn btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              target='_blank'
            >
              Download CV
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 flex flex-col items-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <p className="text-[var(--text-muted)] text-sm mb-2 font-mono">Scroll to explore</p>
          <FiArrowDown className="text-[var(--accent)] text-2xl" />
        </motion.div>
      </div>
    </section>
  );
};
