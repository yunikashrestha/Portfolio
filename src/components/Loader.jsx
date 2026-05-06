import { motion } from 'framer-motion';

export const Loader = () => {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-primary)] overflow-hidden"
      initial={{ y: 0 }}
      exit={{ 
        y: '-100%', 
        transition: { 
          duration: 0.8, 
          ease: [0.76, 0, 0.24, 1] 
        } 
      }}
    >
      <div className="relative flex flex-col items-center">
        {/* Animated Glow Behind Logo */}
        <motion.div
          className="absolute -inset-4 bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] opacity-30 blur-2xl rounded-full"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Logo Container */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative z-10 w-20 h-20 bg-[var(--bg-card)] border border-[var(--border)] text-[var(--accent)] flex items-center justify-center rounded-xl font-mono font-bold text-4xl shadow-glow overflow-hidden"
        >
          {/* Shimmer Effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
            initial={{ x: '-150%' }}
            animate={{ x: '150%' }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          <img src='/logo.png'/>
        </motion.div>

        {/* Loading Bar */}
        <div className="mt-8 w-48 h-1 bg-[var(--bg-card)] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{
              duration: 2,
              ease: "easeInOut"
            }}
          />
        </div>
      </div>
    </motion.div>
  );
};
