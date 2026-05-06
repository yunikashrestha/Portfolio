import { motion } from 'framer-motion';
import { useScrollAnimation, containerVariants, itemVariants } from '../hooks/useScrollAnimation';
import { skills } from '../data/portfolioData';

const SkillCategory = ({ title, items, inView, categoryIndex }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ delay: categoryIndex * 0.1 }}
      className="mb-8 md:mb-12"
    >
      <h3 className="text-lg font-bold text-[var(--accent)] mb-4 font-mono">
        {title}
      </h3>
      <motion.div
        className="flex flex-wrap gap-3"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        {items.map((skill, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="badge cursor-pointer group"
          >
            {skill}
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export const Skills = () => {
  const { ref, inView } = useScrollAnimation();

  const skillCategories = [
    { title: 'Frontend', items: skills.frontend },
    { title: 'Backend', items: skills.backend },
    { title: 'Tools & DevOps', items: skills.tools },
    { title: 'Design', items: skills.design },
  ];

  return (
    <section id="skills" className="py-16 md:py-24 lg:py-32 bg-[var(--bg-secondary)]">
      <div className="container" ref={ref}>
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.6 }}
          className="section-label"
        >
          02. SKILLS
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-12"
        >
          Expertise & Proficiencies
        </motion.h2>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 md:gap-10\">
          {skillCategories.map((category, categoryIndex) => (
            <SkillCategory
              key={category.title}
              title={category.title}
              items={category.items}
              inView={inView}
              categoryIndex={categoryIndex}
            />
          ))}
        </div>

        {/* Top Skills with Progress */}
        {/* <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-16 md:mt-24 pt-16 border-t border-[var(--border)]"
        >
          <h3 className="text-xl font-bold mb-8">Core Competencies</h3>
          <div className="space-y-6">
            {[
              { name: 'React & Modern Frontend', progress: 95 },
              { name: 'Full Stack Development', progress: 90 },
              { name: 'JavaScript/TypeScript', progress: 95 },
              { name: 'Database Design', progress: 85 },
              { name: 'Cloud Architecture', progress: 80 },
            ].map((skill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: 0.3 + i * 0.05 }}
              >
                <div className="flex justify-between mb-2">
                  <span className="font-mono text-sm text-[var(--text-primary)]">
                    {skill.name}
                  </span>
                  <span className="text-[var(--accent)] font-bold font-mono">
                    {skill.progress}%
                  </span>
                </div>
                <div className="h-2 bg-[var(--bg-card)] rounded-full overflow-hidden border border-[var(--border)]">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] rounded-full"
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${skill.progress}%` } : { width: 0 }}
                    transition={{ delay: 0.5 + i * 0.1, duration: 1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div> */}
      </div>
    </section>
  );
};
