import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useScrollAnimation, containerVariants, itemVariants } from '../hooks/useScrollAnimation';
import { projects } from '../data/portfolioData';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const ProjectCard = ({ project, inView }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`group relative overflow-hidden rounded-lg bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--accent)] transition-all duration-300 cursor-pointer h-full ${project.featured ? 'md:col-span-2 md:row-span-2' : ''
        }`}
    >
      {/* Image */}
      <div className="relative w-full h-60 md:h-80 overflow-hidden bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] opacity-10">
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--bg-card)]"
          animate={isHovered ? { opacity: 0.5 } : { opacity: 0 }}
        />
      </div>

      {/* Content */}
      <div className="p-6 md:p-8 flex flex-col h-full justify-between">
        {/* Header */}
        <div>
          <h3 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-[var(--accent)] transition-colors">
            {project.title}
          </h3>
          <p className="text-[var(--text-muted)] text-sm mb-4">{project.description}</p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.slice(0, 3).map((tag, i) => (
            <span
              key={i}
              className="text-xs font-mono bg-[var(--accent)] bg-opacity-10 text-[var(--accent)] px-2 py-1 rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-4">
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[var(--accent)] hover:text-[var(--accent-2)] transition-colors font-mono text-sm"
            whileHover={{ x: 5 }}
          >
            <FiGithub /> Code
          </motion.a>
          <motion.a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[var(--accent)] hover:text-[var(--accent-2)] transition-colors font-mono text-sm"
            whileHover={{ x: 5 }}
          >
            <FiExternalLink /> Live
          </motion.a>
        </div>
      </div>

      {/* Hover Overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-[var(--bg-card)] via-transparent to-transparent pointer-events-none"
        initial={{ y: '100%' }}
        animate={isHovered ? { y: 0 } : { y: '100%' }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

export const Projects = () => {
  const { ref, inView } = useScrollAnimation();
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Web', 'Mobile', 'OSS'];
  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-16 md:py-24 lg:py-32 bg-[var(--bg-secondary)]">
      <div className="container" ref={ref}>
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.6 }}
          className="section-label"
        >
          04. PROJECTS
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-8"
        >
          Featured Work
        </motion.h2>

        

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 gap-6 auto-rows-max"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard project={project} inView={inView} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
