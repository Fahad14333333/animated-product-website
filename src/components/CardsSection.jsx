import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { useCardRotation } from '../hooks/useAnimations';

/**
 * Animated 3D Card Component
 * Rotates in 3D space on mouse movement
 */
const AnimatedCard = ({ icon: Icon, title, description, delay = 0 }) => {
  const cardRef = useRef(null);

  useCardRotation(cardRef);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="relative group h-80"
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
    >
      {/* Card background */}
      <div className="absolute inset-0 glass rounded-2xl p-8 overflow-hidden">
        {/* Gradient border animation */}
        <div className="absolute inset-0 rounded-2xl p-0.5 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Glass content */}
        <div className="relative h-full flex flex-col justify-between rounded-2xl bg-gradient-to-br from-dark-900/95 to-dark-800/95 p-8">
          {/* Icon */}
          <div className="w-16 h-16 rounded-xl glass-dark flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-8 h-8 text-neon-blue" />
          </div>

          {/* Text content */}
          <div>
            <h3 className="text-xl font-bold mb-2 text-white group-hover:text-neon-blue transition-colors">
              {title}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {description}
            </p>
          </div>

          {/* Hover effect - glow */}
          <motion.div
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(0, 217, 255, 0.1), transparent)',
            }}
            transition={{ duration: 0.3 }}
          />

          {/* Bottom accent line */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-neon-blue via-neon-purple to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-2xl" />
        </div>
      </div>
    </motion.div>
  );
};

/**
 * Cards Section Component
 */
const CardsSection = () => {
  const cards = [
    {
      title: 'Interactive Design',
      description:
        'Immersive experiences that respond to user interactions with fluid animations and smooth transitions.',
      icon: (props) => (
        <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      title: '3D Visualization',
      description:
        'Cutting-edge Three.js powered 3D models and animations that bring concepts to life.',
      icon: (props) => (
        <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5a4 4 0 100-8 4 4 0 000 8z"
          />
        </svg>
      ),
    },
    {
      title: 'Performance',
      description:
        'Optimized for 60fps animations with proper resource management and lazy loading.',
      icon: (props) => (
        <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
    },
    {
      title: 'Responsive Layout',
      description:
        'Beautiful design that adapts seamlessly across all devices and screen sizes.',
      icon: (props) => (
        <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      title: 'Smooth Scrolling',
      description:
        'Lenis-powered smooth scrolling with dynamic scroll-triggered animations.',
      icon: (props) => (
        <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
    },
    {
      title: 'Modern Stack',
      description:
        'Built with React, Vite, Tailwind CSS, GSAP, and the latest web technologies.',
      icon: (props) => (
        <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 20l4-16m4 4l4 4m0 0l-4 4m4-4H3"
          />
        </svg>
      ),
    },
  ];

  return (
    <section className="relative w-full py-24 px-4 md:px-8">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 217, 255, 0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 217, 255, 0.5) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4 gradient-text"
          >
            Features & Capabilities
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Explore what makes this portfolio truly outstanding.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <AnimatedCard
              key={index}
              title={card.title}
              description={card.description}
              icon={card.icon}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CardsSection;
