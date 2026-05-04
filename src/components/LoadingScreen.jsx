import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Loading Screen Component
 * Animated progress bar and intro sequence
 */
const LoadingScreen = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 30;
      if (currentProgress > 100) currentProgress = 100;
      setProgress(currentProgress);
    }, 300);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 w-full h-full bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900 flex flex-col items-center justify-center z-50"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Content */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-6xl md:text-8xl font-bold gradient-text mb-8">
          FUTURE
        </h1>

        <p className="text-gray-400 text-lg mb-16">
          Initializing interactive experience...
        </p>

        {/* Progress Bar */}
        <div className="w-64 h-1 bg-dark-700 rounded-full overflow-hidden mb-8">
          <motion.div
            className="h-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        <p className="text-neon-blue font-mono text-sm">
          {Math.round(progress)}%
        </p>
      </motion.div>

      {/* Animated background elements */}
      <motion.div
        className="absolute top-20 left-20 w-40 h-40 bg-neon-blue/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
      />

      <motion.div
        className="absolute bottom-20 right-20 w-40 h-40 bg-neon-purple/20 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.3, 0.5],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      />

      {/* Floating text */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <p className="text-gray-600 text-sm font-mono">▶ Press Start</p>
      </motion.div>
    </motion.div>
  );
};

export default LoadingScreen;
