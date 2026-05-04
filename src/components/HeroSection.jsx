import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { useMouseParallax } from '../hooks/useAnimations';

/**
 * Hero Section Component
 * Features fullscreen animated background, staggered text, and parallax effects
 */
const HeroSection = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const containerRef = useRef(null);
  const ctaRef = useRef(null);

  useMouseParallax(containerRef, 15);

  useEffect(() => {
    // Stagger animation for title
    if (titleRef.current) {
      const chars = titleRef.current.querySelectorAll('span');
      gsap.from(chars, {
        duration: 0.7,
        opacity: 0,
        y: 40,
        stagger: 0.08,
        ease: 'back.out',
      });
    }

    // Stagger animation for subtitle
    if (subtitleRef.current) {
      gsap.from(subtitleRef.current, {
        duration: 0.8,
        opacity: 0,
        y: 30,
        delay: 0.5,
        ease: 'power2.out',
      });
    }

    // CTA button animation
    if (ctaRef.current) {
      gsap.from(ctaRef.current, {
        duration: 0.8,
        opacity: 0,
        scale: 0.8,
        delay: 0.8,
        ease: 'back.out',
      });
    }
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-neon-blue/10 via-transparent to-neon-purple/10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-dark-900/30 to-transparent pointer-events-none" />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-4 SM:px-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Main Title */}
        <h1
          ref={titleRef}
          className="text-6xl md:text-8xl font-bold mb-6 text-glow-bright"
          style={{
            wordSpacing: '100vw',
            lineHeight: '1.2',
          }}
        >
          {'FUTURE'.split('').map((char, i) => (
            <span key={i} className="inline-block">
              {char}
            </span>
          ))}
        </h1>

        {/* Subtitle with gradient */}
        <motion.p
          ref={subtitleRef}
          className="text-lg md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto gradient-text"
          variants={itemVariants}
        >
          Experience the next generation of interactive design. Where innovation
          meets imagination.
        </motion.p>

        {/* CTA Button */}
        <motion.div ref={ctaRef} variants={itemVariants}>
          <button
            data-interactive
            className="group relative px-8 py-4 text-lg font-semibold rounded-lg overflow-hidden"
          >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Glass effect */}
            <div className="absolute inset-0 glass-dark" />

            {/* Text */}
            <span className="relative z-10 flex items-center gap-2">
              Explore Now
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </span>
          </button>
        </motion.div>

        {/* Floating elements */}
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-neon-blue/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
        />

        <motion.div
          className="absolute bottom-20 right-10 w-40 h-40 bg-neon-purple/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.2, 0.4],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
          }}
        />
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center gap-2">
          <p className="text-sm text-gray-400">Scroll to explore</p>
          <svg
            className="w-6 h-6 text-neon-blue"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
