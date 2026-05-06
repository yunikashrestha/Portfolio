import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { experience } from '../data/portfolioData';

export const Experience = () => {
  const { ref, inView } = useScrollAnimation();

  return (
    <section id="experience" className="py-16 md:py-24 lg:py-32 overflow-hidden">
      <div className="container" ref={ref}>

        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.6 }}
          className="section-label"
        >
          03. EXPERIENCE
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-16"
        >
          Professional Journey
        </motion.h2>

        {/* Timeline — `relative` fixes the absolute line escaping to the page */}
        <div className="relative">

          {/* Vertical spine line */}
          <motion.div
            className="absolute top-0 bottom-0 hidden md:block"
            style={{
              left: '31px',
              width: '1px',
              background: 'linear-gradient(to bottom, transparent, var(--accent) 10%, var(--accent) 90%, transparent)',
              opacity: 0.4,
            }}
            initial={{ scaleY: 0, originY: 0 }}
            animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.4, delay: 0.3, ease: 'easeOut' }}
          />

          <div className="space-y-8 md:space-y-10">
            {experience.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ delay: index * 0.18 + 0.2, duration: 0.75, ease: 'easeOut' }}
                className="flex gap-6 md:gap-10"
              >
                {/* Left column — node + index */}
                <div className="hidden md:flex flex-col items-center flex-shrink-0" style={{ width: '64px' }}>
                  {/* Index node */}
                  <motion.div
                    className="relative z-10 flex items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg-primary)] flex-shrink-0"
                    style={{ width: '64px', height: '64px', marginTop: '28px' }}
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : { scale: 0 }}
                    transition={{ delay: index * 0.18 + 0.4, duration: 0.4, type: 'spring', stiffness: 200 }}
                    whileHover={{ scale: 1.15 }}
                  >
                    {/* Pulse ring */}
                    <motion.div
                      className="absolute inset-0 rounded-full border border-[var(--accent)]"
                      animate={{ scale: [1, 1.6], opacity: [0.4, 0] }}
                      transition={{ duration: 2.4, repeat: Infinity, delay: index * 0.4 }}
                    />
                    <span
                      className="font-mono font-bold text-[var(--accent)]"
                      style={{ fontSize: '13px', letterSpacing: '0.05em' }}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </motion.div>
                </div>

                {/* Right column — card */}
                <motion.div
                  className="flex-1 min-w-0 group"
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.3 }}
                >
                  <div
                    className="relative overflow-hidden rounded-xl transition-all duration-500"
                    style={{
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border)',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = 'var(--accent)';
                      e.currentTarget.style.boxShadow = '0 20px 60px -12px color-mix(in srgb, var(--accent) 15%, transparent)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = 'var(--border)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    {/* Animated top accent bar */}
                    <motion.div
                      className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--accent)]"
                      style={{ originX: 0 }}
                      initial={{ scaleX: 0 }}
                      animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
                      transition={{ delay: index * 0.18 + 0.5, duration: 0.9, ease: 'easeOut' }}
                    />

                    {/* Decorative background index number */}
                    <div
                      className="absolute -right-2 -top-4 font-black leading-none select-none pointer-events-none text-[var(--accent)]"
                      style={{ fontSize: '140px', opacity: 0.035, fontVariantNumeric: 'tabular-nums' }}
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </div>

                    <div className="p-7 md:p-9 relative">
                      {/* Card header */}
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                        <div>
                          {/* Company */}
                          <p
                            className="font-mono font-bold text-[var(--accent)] mb-1.5 uppercase tracking-widest"
                            style={{ fontSize: '11px' }}
                          >
                            {job.company}
                          </p>
                          {/* Role */}
                          <h3
                            className="font-bold leading-tight transition-colors duration-300 group-hover:text-[var(--accent)]"
                            style={{ fontSize: 'clamp(1.25rem, 3vw, 1.75rem)' }}
                          >
                            {job.role}
                          </h3>
                        </div>

                        {/* Duration pill */}
                        <div className="flex-shrink-0 mt-1">
                          <span
                            className="inline-flex items-center gap-2 font-mono font-bold rounded-full px-4 py-1.5"
                            style={{
                              fontSize: '11px',
                              background: 'color-mix(in srgb, var(--accent) 8%, transparent)',
                              border: '1px solid color-mix(in srgb, var(--accent) 30%, transparent)',
                              color: 'var(--accent)',
                            }}
                          >
                            <motion.span
                              className="block rounded-full bg-[var(--accent)]"
                              style={{ width: '6px', height: '6px', flexShrink: 0 }}
                              animate={{ opacity: [1, 0.3, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                            />
                            {job.duration}
                          </span>
                        </div>
                      </div>

                      {/* Animated divider */}
                      <div
                        className="h-px mb-6 origin-left transition-all duration-700"
                        style={{
                          width: '48px',
                          background: 'var(--accent)',
                        }}
                        ref={el => {
                          if (!el) return;
                          const parent = el.closest('.group');
                          const expand = () => (el.style.width = '100%');
                          const contract = () => (el.style.width = '48px');
                          parent?.addEventListener('mouseenter', expand);
                          parent?.addEventListener('mouseleave', contract);
                        }}
                      />

                      {/* Description */}
                      <p
                        className="leading-relaxed mb-7"
                        style={{ fontSize: '14px', color: 'var(--text-muted)' }}
                      >
                        {job.description}
                      </p>

                      {/* Responsibilities — 2-column grid */}
                      <div className="grid sm:grid-cols-2 gap-2.5">
                        {job.responsibilities.map((resp, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -12 }}
                            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
                            transition={{
                              delay: index * 0.18 + 0.55 + i * 0.07,
                              duration: 0.4,
                            }}
                            className="flex gap-3 rounded-lg px-4 py-3 transition-all duration-200"
                            style={{
                              fontSize: '13px',
                              color: 'var(--text-muted)',
                              background: 'color-mix(in srgb, var(--accent) 3%, transparent)',
                              border: '1px solid color-mix(in srgb, var(--accent) 10%, transparent)',
                            }}
                            onMouseEnter={e => {
                              e.currentTarget.style.background = 'color-mix(in srgb, var(--accent) 8%, transparent)';
                              e.currentTarget.style.borderColor = 'color-mix(in srgb, var(--accent) 25%, transparent)';
                            }}
                            onMouseLeave={e => {
                              e.currentTarget.style.background = 'color-mix(in srgb, var(--accent) 3%, transparent)';
                              e.currentTarget.style.borderColor = 'color-mix(in srgb, var(--accent) 10%, transparent)';
                            }}
                          >
                            {/* Small index */}
                            <span
                              className="font-mono font-bold flex-shrink-0"
                              style={{ fontSize: '11px', color: 'var(--accent)', marginTop: '1px' }}
                            >
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <span className="leading-snug">{resp}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};