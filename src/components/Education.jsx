import { motion } from 'framer-motion';
import { useScrollAnimation, containerVariants, itemVariants } from '../hooks/useScrollAnimation';
import { education, certifications } from '../data/portfolioData';

export const Education = () => {
  const { ref, inView } = useScrollAnimation();

  return (
    <section id="education" className="py-16 md:py-24 lg:py-32 overflow-hidden">
      <div className="container" ref={ref}>
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.6 }}
          className="section-label"
        >
          05. EDUCATION
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-16"
        >
          Education
        </motion.h2>

        {/* Education Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 gap-6 mb-16"
        >
          {education.map((edu, index) => (
            <motion.div key={edu.id} variants={itemVariants} className="group">
              <div className="relative overflow-hidden rounded-lg border-2 border-transparent hover:border-[var(--accent)] transition-all duration-300 p-8 bg-[var(--bg-card)] bg-opacity-50 backdrop-blur h-full">
                {/* Animated gradient border */}
                <motion.div
                  className="absolute inset-0 rounded-lg p-[2px] pointer-events-none"
                  initial={{ backgroundPosition: '0% 0%' }}
                  animate={{ backgroundPosition: '100% 100%' }}
                  transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse' }}
                  style={{
                    background: 'linear-gradient(90deg, var(--accent), var(--accent-2), var(--accent))',
                    backgroundSize: '200% 200%',
                    opacity: 0,
                  }}
                />

                {/* Logo Placeholder */}
                <motion.div
                  className="w-16 h-16 bg-white rounded-lg mb-6 flex items-center justify-center"
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="text-[var(--bg-primary)] font-bold font-mono text-xs text-center px-2">
                    <img src={edu.logo}/>
                  </div>
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-2">{edu.degree}</h3>
                <p className="text-[var(--accent)] font-mono text-sm mb-2">{edu.institution}</p>
                <div className="flex justify-between text-[var(--text-muted)] text-sm mb-4">
                  <span>{edu.year}</span>
                  <span>GPA: {edu.gpa}</span>
                </div>
                <div className="text-sm text-[var(--text-muted)] mb-4">
                  <div className="inline-block bg-[var(--accent)] bg-opacity-10 text-[var(--accent)] px-3 py-1 rounded font-mono text-xs">
                    {edu.honors}
                  </div>
                </div>
                <ul className="space-y-2">
                  {edu.achievements.map((achievement, i) => (
                    <li key={i} className="text-sm text-[var(--text-muted)] flex gap-2">
                      <span className="text-[var(--accent)]">▸</span>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Certifications */}
        {/* <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="pt-16 border-t border-[var(--border)]"
        >
          <h3 className="text-2xl font-bold mb-8">Professional Certifications</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {certifications.map((cert, i) => (
              <motion.a
                key={cert.id}
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                className="group bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--accent)] rounded-lg p-6 transition-all duration-300 hover:shadow-lg hover:shadow-[var(--accent)]/20 cursor-pointer"
              >
                <p className="font-mono text-[var(--accent)] text-xs mb-2 group-hover:scale-110 transition-transform">
                  {cert.year}
                </p>
                <p className="font-bold mb-1">{cert.name}</p>
                <p className="text-[var(--text-muted)] text-sm">{cert.issuer}</p>
              </motion.a>
            ))}
          </div>
        </motion.div> */}
      </div>
    </section>
  );
};
