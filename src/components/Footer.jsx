import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

/**
 * Footer Section with Ripple Effect
 */
const Footer = () => {
  const [ripples, setRipples] = useState([]);
  const containerRef = useRef(null);

  const handleRipple = (e) => {
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const id = Date.now();
    setRipples((prev) => [...prev, { id, x, y }]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);
  };

  return (
    <footer
      ref={containerRef}
      onClick={handleRipple}
      className="relative w-full bg-gradient-to-t from-dark-900 to-dark-800 border-t border-neon-blue/20 overflow-hidden"
    >
      {/* Ripple effects */}
      {ripples.map((ripple) => (
        <motion.div
          key={ripple.id}
          className="absolute rounded-full bg-neon-blue/30 pointer-events-none"
          initial={{
            x: ripple.x,
            y: ripple.y,
            scale: 0,
            opacity: 1,
          }}
          animate={{
            scale: 4,
            opacity: 0,
          }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{
            width: '30px',
            height: '30px',
            left: 0,
            top: 0,
          }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-20">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-4">FUTURE</h3>
            <p className="text-gray-400 text-sm">
              Next-generation animated portfolio with cutting-edge design and
              interactions.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              {['Home', 'Features', 'Animations', 'About', 'Contact'].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-neon-blue transition-colors"
                      data-interactive
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              {['Documentation', 'Components', 'Patterns', 'Examples'].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-neon-blue transition-colors"
                      data-interactive
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              {[
                { icon: '𝕏', link: '#' },
                { icon: 'f', link: '#' },
                { icon: 'in', link: '#' },
                { icon: 'gh', link: '#' },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:glow-blue transition-all"
                  data-interactive
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-neon-blue/50 to-transparent mb-8" />

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2024 FUTURE Portfolio. Built with React, Vite, GSAP, and Three.js
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-neon-blue text-sm transition-colors">
              Privacy
            </a>
            <a href="#" className="text-gray-500 hover:text-neon-blue text-sm transition-colors">
              Terms
            </a>
            <a href="#" className="text-gray-500 hover:text-neon-blue text-sm transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>

      {/* Animated background elements */}
      <motion.div
        className="absolute top-20 right-20 w-40 h-40 bg-neon-blue/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        style={{ pointerEvents: 'none' }}
      />
    </footer>
  );
};

export default Footer;
