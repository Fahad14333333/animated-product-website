import React from 'react';
import { motion } from 'framer-motion';

/**
 * Rotating Showcase Section
 * Features infinite rotating elements and physics-based animations
 */
const RotatingShowcase = () => {
  const items = [
    {
      id: 1,
      title: 'Fluid Motion',
      color: 'from-neon-blue to-neon-purple',
      emoji: '🌊',
    },
    {
      id: 2,
      title: 'Neural AI',
      color: 'from-neon-purple to-neon-pink',
      emoji: '🧠',
    },
    {
      id: 3,
      title: 'Digital Dreams',
      color: 'from-neon-pink to-neon-green',
      emoji: '💫',
    },
    {
      id: 4,
      title: 'Code Magic',
      color: 'from-neon-green to-neon-blue',
      emoji: '✨',
    },
  ];

  return (
    <section className="relative w-full py-32 px-4 md:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Infinite Animations
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Experience continuously rotating and floating UI elements with smooth
            physics-based animations
          </p>
        </motion.div>

        {/* Rotating Circle Container */}
        <div className="relative w-full max-w-4xl mx-auto h-96 flex items-center justify-center">
          {/* Central circle */}
          <motion.div
            className="absolute w-24 h-24 rounded-full glass-dark flex items-center justify-center text-3xl"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            🎯
          </motion.div>

          {/* Rotating items */}
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              className="absolute w-32 h-32"
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              style={{
                left: '50%',
                top: '50%',
                x: '-50%',
                y: '-50%',
              }}
            >
              <motion.div
                className={`w-full h-full rounded-2xl bg-gradient-to-br ${item.color} p-8 flex flex-col items-center justify-center shadow-xl cursor-pointer`}
                animate={{
                  scale: [1, 1.05, 1],
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 3 + index * 0.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  transformOrigin: 'center',
                  transform: `rotate(${(index * 360) / items.length}deg) translateY(-150px) rotate(-${(index * 360) / items.length}deg)`,
                }}
                whileHover={{
                  scale: 1.1,
                  boxShadow: '0 0 30px rgba(0, 217, 255, 0.8)',
                }}
              >
                <div className="text-4xl mb-2">{item.emoji}</div>
                <p className="text-center font-bold text-white text-sm">
                  {item.title}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Floating cards below */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-24">
          {[
            {
              label: 'Spring Physics',
              desc: 'Bounce and spring animations',
            },
            {
              label: 'Inertia Motion',
              desc: 'Momentum-based animations',
            },
            {
              label: 'Elastic Easing',
              desc: 'Smooth overshoot effects',
            },
            {
              label: 'Wave Motion',
              desc: 'Ripple and wave effects',
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="glass rounded-xl p-6 text-center"
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                duration: 3 + index * 0.3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <div className="text-2xl mb-2">
                {['🎾', '🌀', '🎪', '🌊'][index]}
              </div>
              <h3 className="font-bold text-neon-blue mb-2">{item.label}</h3>
              <p className="text-xs text-gray-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background animated blobs */}
      <motion.div
        className="absolute top-10 right-10 w-64 h-64 bg-neon-blue/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
          x: [0, 50, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ pointerEvents: 'none' }}
      />

      <motion.div
        className="absolute bottom-20 left-10 w-80 h-80 bg-neon-purple/10 rounded-full blur-3xl"
        animate={{
          scale: [1.3, 1, 1.3],
          opacity: [0.5, 0.3, 0.5],
          x: [0, -50, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ pointerEvents: 'none' }}
      />
    </section>
  );
};

export default RotatingShowcase;
