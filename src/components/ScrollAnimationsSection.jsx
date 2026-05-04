import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll Animations Section
 * Demonstrates GSAP ScrollTrigger capabilities with pinning and zoom effects
 */
const ScrollAnimationsSection = () => {
  const zoomRefs = useRef([]);
  const containerRef = useRef(null);
  const horizontalRef = useRef(null);

  useEffect(() => {
    // Zoom and fade effect on scroll
    zoomRefs.current.forEach((el, index) => {
      if (!el) return;

      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: 'top 70%',
          end: 'top 20%',
          scrub: 0.5,
          markers: false,
        },
        opacity: 0,
        scale: 0.8,
        duration: 1,
      });
    });

    // Horizontal scroll effect
    if (horizontalRef.current) {
      const horizontalSection = horizontalRef.current;
      const scrollWidth = horizontalSection.scrollWidth;

      gsap.to(horizontalSection, {
        scrollTrigger: {
          trigger: horizontalSection,
          start: 'top top',
          end: `+=${scrollWidth}`,
          pin: true,
          scrub: 1,
          markers: false,
        },
        x: -scrollWidth,
        duration: 1,
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section className="relative w-full">
      {/* Vertical scroll with zoom effect section */}
      <div
        ref={containerRef}
        className="relative w-full py-32 px-4 md:px-8 space-y-24"
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-16 gradient-text text-center"
          >
            Scroll-Triggered Animations
          </motion.h2>

          {/* Zoom effect items */}
          <div className="space-y-32">
            {[
              {
                title: 'Dynamic Scaling',
                description:
                  'Elements scale and fade in as you scroll, creating depth and dimension.',
                icon: '🎯',
              },
              {
                title: 'Parallax Motion',
                description:
                  'Layers move at different speeds creating a 3D parallax effect.',
                icon: '🌌',
              },
              {
                title: 'Pinned Sections',
                description:
                  'Sections can be pinned while content scrolls horizontally.',
                icon: '📌',
              },
              {
                title: 'Smooth Transitions',
                description:
                  'Scrub animations tied directly to scroll progress for smooth control.',
                icon: '✨',
              },
            ].map((item, index) => (
              <div
                key={index}
                ref={(el) => zoomRefs.current.push(el)}
                className="glass rounded-2xl p-12 hover:glow-blue transition-all duration-300"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-neon-blue">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-lg">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Horizontal scroll section */}
      <div className="relative w-full py-24 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Horizontal Scroll (Drag to Explore)
          </h2>
          <p className="text-gray-400">Scroll down to trigger horizontal movement</p>
        </div>

        <div
          ref={horizontalRef}
          className="flex gap-8 px-8 pb-8 overflow-x-auto scrollbar-hide"
          style={{ scrollBehavior: 'auto' }}
        >
          {[1, 2, 3, 4, 5].map((item) => (
            <div
              key={item}
              className="flex-shrink-0 w-96 h-96 glass-dark rounded-2xl p-8 flex flex-col items-center justify-center gap-4 hover:glow-blue transition-all"
            >
              <div className="text-6xl">
                {['🚀', '🎨', '⚡', '🔮', '🌟'][item - 1]}
              </div>
              <h3 className="text-2xl font-bold text-neon-blue">
                Card {item}
              </h3>
              <p className="text-gray-400 text-center">
                Scroll down to move this section horizontally
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScrollAnimationsSection;
