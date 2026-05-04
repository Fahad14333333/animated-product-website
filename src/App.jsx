import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  NeuralNetwork,
  CustomCursor,
  HeroSection,
  CardsSection,
  ScrollAnimationsSection,
  RotatingShowcase,
  Footer,
} from './components';
import { useLenisScroll } from './hooks/useLenisScroll';
import LoadingScreen from './components/LoadingScreen';

/**
 * Main App Component
 * Orchestrates all sections with smooth page transitions and animations
 */
function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Initialize Lenis smooth scroll
  useLenisScroll({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  // Page transition variants
  const pageVariants = {
    hidden: {
      opacity: 0,
      y: 50,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
    exit: {
      opacity: 0,
      y: -50,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="w-full min-h-screen bg-dark-900 text-white overflow-x-hidden cursor-custom">
      {/* Neural Network Background */}
      <NeuralNetwork />

      {/* Custom Cursor */}
      <CustomCursor />

      {/* Loading Screen */}
      <AnimatePresence>{isLoading && <LoadingScreen />}</AnimatePresence>

      {/* Main Content */}
      <motion.main
        variants={pageVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative z-20 w-full"
      >
        {/* Hero Section */}
        <HeroSection />

        {/* Cards Section */}
        <CardsSection />

        {/* Scroll Animations Section */}
        <ScrollAnimationsSection />

        {/* Rotating Showcase */}
        <RotatingShowcase />

        {/* Footer */}
        <Footer />
      </motion.main>

      {/* Global background decorations */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/5 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl opacity-30" />
      </div>
    </div>
  );
}

export default App;
