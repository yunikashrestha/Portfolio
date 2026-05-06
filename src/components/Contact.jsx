import { motion } from 'framer-motion';
import { useState } from 'react';
import { useScrollAnimation, containerVariants, itemVariants } from '../hooks/useScrollAnimation';
import { contact } from '../data/portfolioData';
import { FiMail, FiMapPin, FiCheckCircle } from 'react-icons/fi';

const FloatingLabel = ({ label, id }) => {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");

  const isFilled = value.length > 0;
  const isTextArea = id === 'message';

  // Common styles for both input and textarea
  const inputClasses = "w-full bg-transparent border-b-2 border-[var(--border)] focus:border-[var(--accent)] py-3 transition-colors focus:outline-none focus:shadow-none text-[var(--text-primary)]";

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {isTextArea ? (
        <textarea
          id={id}
          rows="4"
          className={`${inputClasses} resize-none`}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => setValue(e.target.value)}
          value={value}
        />
      ) : (
        <input
          id={id}
          type={id === 'email' ? 'email' : 'text'}
          className={inputClasses}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => setValue(e.target.value)}
          value={value}
        />
      )}

      <motion.label
        htmlFor={id}
        className="absolute left-2 pointer-events-none font-mono"
        initial={{ y: 12, fontSize: "14px" }}
        animate={{
          // Move up if focused OR has text
          y: (focused || isFilled) ? -10 : 12,
          fontSize: (focused || isFilled) ? "12px" : "14px",
          color: (focused || isFilled) ? "var(--accent)" : "var(--text-muted)",
          background: (focused || isFilled) ? "#101015" : "",
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        {label}
      </motion.label>
    </motion.div>
  );
};

export const Contact = () => {
  const { ref, inView } = useScrollAnimation();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-16 md:py-24 lg:py-32 bg-[var(--bg-secondary)] relative overflow-hidden">
      <div className="container relative z-10" ref={ref}>
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.6 }}
          className="section-label"
        >
          06. CONTACT
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold mb-16 max-w-3xl"
        >
          {contact.title}
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start\">
          {/* Left - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="space-y-8"
          >
            {/* Description */}
            <p className="text-[var(--text-muted)] text-lg leading-relaxed">
              {contact.description}
            </p>

            {/* Email */}
            <motion.a
              href={`mailto:${contact.email}`}
              className="flex items-start gap-4 group hover:text-[var(--accent)] transition-colors"
              whileHover={{ x: 5 }}
            >
              <FiMail className="text-[var(--accent)] mt-1 flex-shrink-0 text-xl" />
              <div>
                <p className="text-sm text-[var(--text-muted)] font-mono">Email</p>
                <p className="text-lg font-mono">{contact.email}</p>
              </div>
            </motion.a>

            {/* Location */}
            <motion.div
              className="flex items-start gap-4"
              whileHover={{ x: 5 }}
            >
              <FiMapPin className="text-[var(--accent)] mt-1 flex-shrink-0 text-xl" />
              <div>
                <p className="text-sm text-[var(--text-muted)] font-mono">Location</p>
                <p className="text-lg font-mono">{contact.location}</p>
              </div>
            </motion.div>

            {/* Availability */}
            <motion.div
              className="flex items-start gap-4"
              whileHover={{ x: 5 }}
            >
              <motion.div
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <FiCheckCircle className="text-[var(--accent)] mt-1 text-xl" />
              </motion.div>
              <div>
                <p className="text-sm text-[var(--text-muted)] font-mono">Status</p>
                <p className="text-lg font-mono">{contact.availability}</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="bg-[var(--bg-card)] border border-[var(--border)] rounded-lg p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Name */}
              <FloatingLabel label="Your Name" id="name" />

              {/* Email */}
              <FloatingLabel label="Your Email" id="email" />

              {/* Message */}
              <FloatingLabel label="Your Message" id="message" />

              {/* Submit Button */}
              <motion.button
                type="submit"
                className="w-full btn btn-primary flex justify-center"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {submitted ? (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-2"
                  >
                    <FiCheckCircle /> Message Sent!
                  </motion.span>
                ) : (
                  'Send Message'
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
