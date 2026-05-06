import { motion } from 'framer-motion';
import { useScrollAnimation, containerVariants, itemVariants } from '../hooks/useScrollAnimation';
import { about } from '../data/portfolioData';

const StatCard = ({ label, value, index, inView }) => (
  <motion.div
    variants={itemVariants}
    className="relative overflow-hidden rounded-xl group transition-all duration-500"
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
    whileHover={{ y: -4 }}
    transition={{ duration: 0.3 }}
  >
    {/* Animated top accent bar */}
    <motion.div
      className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--accent)]"
      style={{ originX: 0 }}
      initial={{ scaleX: 0 }}
      animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
      transition={{ delay: 0.6 + index * 0.1, duration: 0.8, ease: 'easeOut' }}
    />

    {/* Ghost background number */}
    <div
      className="absolute -right-1 -bottom-3 font-black leading-none select-none pointer-events-none text-[var(--accent)]"
      style={{ fontSize: '80px', opacity: 0.04 }}
      aria-hidden="true"
    >
      {String(index + 1).padStart(2, '0')}
    </div>

    <div className="p-7 md:p-8 text-center relative pt-10">
      <motion.div
        className="font-bold text-[var(--accent)] mb-2 leading-none"
        style={{ fontSize: 'clamp(2.25rem, 5vw, 3rem)' }}
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
      >
        {value}
      </motion.div>
      <div
        className="font-mono uppercase tracking-widest"
        style={{ fontSize: '10px', color: 'var(--text-muted)', letterSpacing: '0.08em' }}
      >
        {label}
      </div>
    </div>
  </motion.div>
);

export const About = () => {
  const { ref, inView } = useScrollAnimation();

  return (
    <section id="about" className="py-16 md:py-24 lg:py-32 overflow-hidden">
      <div className="container" ref={ref}>

        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.6 }}
          className="section-label"
        >
          01. ABOUT
        </motion.div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start mb-20 lg:mb-24">

          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
            style={{ minHeight: '420px' }}
          >
            {/* Offset decorative border frame */}
            <motion.div
              className="absolute rounded-xl"
              style={{
                inset: 0,
                top: '12px',
                left: '12px',
                border: '1px solid color-mix(in srgb, var(--accent) 30%, transparent)',
                borderRadius: '12px',
              }}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            />

            {/* Main image container */}
            <div
              className="absolute inset-0 rounded-xl overflow-hidden"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
              }}
            >
              {/* Subtle gradient fill */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(135deg, color-mix(in srgb, var(--accent) 12%, transparent) 0%, transparent 60%)',
                }}
              />

              {/* Grid pattern overlay */}
              <div
                className="absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage:
                    'linear-gradient(var(--accent) 1px, transparent 1px), linear-gradient(90deg, var(--accent) 1px, transparent 1px)',
                  backgroundSize: '32px 32px',
                }}
              />

              {/* Centered avatar placeholder */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                {/* Avatar ring */}
                <div className="relative">
                  <motion.div
                    className="rounded-full"
                    style={{
                      width: '100px',
                      height: '100px',
                      border: '2px solid color-mix(in srgb, var(--accent) 40%, transparent)',
                      background: 'color-mix(in srgb, var(--accent) 8%, transparent)',
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  />
                  {/* Orbit dot */}
                  <motion.div
                    className="absolute rounded-full bg-[var(--accent)]"
                    style={{
                      width: '8px',
                      height: '8px',
                      top: '50%',      // Center vertically
                      left: '50%',     // Center horizontally
                      marginTop: '-4px', // Offset half of height
                      marginLeft: '46px', // This creates the radius (half of ring width minus dot offset)
                      transformOrigin: '-46px center' // Forces rotation around the ring's center
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                  />
                  {/* Inner avatar circle */}
                  <div
                    className="absolute inset-3 rounded-full flex items-center justify-center"
                    style={{ background: 'color-mix(in srgb, var(--accent) 15%, transparent)' }}
                  >
                    <div className='h-20 w-20 rounded-full overflow-hidden'>
                      <img src='/y.jpg' className='h-full w-full object-cover'/>
                    </div>
                  </div>
                </div>
              </div>

              {/* Corner accent — top right */}
              <motion.div
                className="absolute top-4 right-4"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div
                  className="rounded-full"
                  style={{
                    width: '6px',
                    height: '6px',
                    background: 'var(--accent)',
                  }}
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Text Column */}
          <div className='flex flex-col'>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-3xl md:text-4xl font-bold mb-16"
            >
              {about.title}
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="space-y-8"
            >
              <p
                className="leading-relaxed text-base"
                style={{ color: 'var(--text)', fontSize: '15px', lineHeight: '1.6' }}
              >
                {about.description}
              </p>

              {/* Blockquote */}
              <motion.blockquote
                className="relative rounded-xl border-l-4 transition-all duration-500"
                style={{
                  borderLeftColor: 'var(--accent)',
                  background: 'color-mix(in srgb, var(--accent) 3%, transparent)',
                  paddingLeft: '1.5rem',
                }}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                <p
                  className="italic font-display leading-relaxed py-4"
                  style={{ fontSize: '16px', color: 'var(--text)' }}
                >
                  "{about.quote}"
                </p>
              </motion.blockquote>
            </motion.div>
          </div>
        </div>

        {/* Divider */}
        <motion.div
          className="h-[1px] my-16 md:my-20"
          style={{
            background: 'linear-gradient(to right, transparent, var(--border) 20%, var(--border) 80%, transparent)',
          }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        />

        {/* Stats Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="mb-12"
        >
          <p
            className="font-mono uppercase tracking-widest"
            style={{ fontSize: '11px', color: 'var(--text-muted)', letterSpacing: '0.1em' }}
          >
            Key Metrics
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
        >
          {about.stats.map((stat, i) => (
            <StatCard key={i} label={stat.label} value={stat.value} index={i} inView={inView} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};
