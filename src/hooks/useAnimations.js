import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Hook for scroll-triggered animations
 * @param {RefObject} ref - The element reference
 * @param {Object} animation - Animation configuration
 */
export const useScrollAnimation = (ref, animation = {}) => {
  useEffect(() => {
    if (!ref.current) return;

    const triggerElement = ref.current;

    gsap.registerPlugin(ScrollTrigger);

    gsap.to(triggerElement, {
      scrollTrigger: {
        trigger: triggerElement,
        start: animation.start || 'top center',
        end: animation.end || 'bottom center',
        markers: false,
        onEnter: () => {
          gsap.to(triggerElement, {
            duration: animation.duration || 0.8,
            ...animation.properties,
            ease: animation.ease || 'power2.out',
          });
        },
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [ref, animation]);
};

/**
 * Hook for parallax scroll effect
 * @param {RefObject} ref - The element reference
 * @param {Number} speed - Parallax speed multiplier
 */
export const useParallax = (ref, speed = 0.5) => {
  useEffect(() => {
    if (!ref.current) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (ref.current) {
        ref.current.style.transform = `translateY(${scrollY * speed}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);
};

/**
 * Hook for mouse parallax effect
 * @param {RefObject} ref - The element reference
 * @param {Number} strength - Parallax strength
 */
export const useMouseParallax = (ref, strength = 20) => {
  useEffect(() => {
    if (!ref.current) return;

    const element = ref.current;
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      const xValue = (clientX - innerWidth / 2) / (innerWidth / 2);
      const yValue = (clientY - innerHeight / 2) / (innerHeight / 2);

      element.style.transform = `
        rotateX(${yValue * strength}deg) 
        rotateY(${xValue * strength}deg)
      `;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [strength]);
};

/**
 * Hook for staggered text animation
 * @param {RefObject} ref - The element reference
 * @param {Object} animation - Animation configuration
 */
export const useStaggeredText = (ref, animation = {}) => {
  useEffect(() => {
    if (!ref.current) return;

    const text = ref.current.textContent;
    const chars = text.split('');
    ref.current.innerHTML = chars
      .map((char) => `<span class="inline-block">${char}</span>`)
      .join('');

    gsap.from(ref.current.querySelectorAll('span'), {
      duration: animation.duration || 0.5,
      opacity: 0,
      y: animation.y || 20,
      stagger: animation.stagger || 0.05,
      ease: animation.ease || 'back.out',
    });
  }, [ref, animation]);
};

/**
 * Hook for magnetic button effect
 * @param {RefObject} ref - The button reference
 * @param {Number} strength - Magnetic strength
 */
export const useMagneticButton = (ref, strength = 50) => {
  useEffect(() => {
    if (!ref.current) return;

    const button = ref.current;
    const handleMouseMove = (e) => {
      const rect = button.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) / 2;
      const deltaY = (e.clientY - centerY) / 2;

      const distance = Math.sqrt(
        Math.pow(deltaX, 2) + Math.pow(deltaY, 2)
      );

      if (distance < strength) {
        button.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
      }
    };

    const handleMouseLeave = () => {
      button.style.transform = 'translate(0, 0)';
    };

    window.addEventListener('mousemove', handleMouseMove);
    button.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      button.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength]);
};

/**
 * Hook for 3D card rotation on hover
 * @param {RefObject} ref - The card reference
 */
export const useCardRotation = (ref) => {
  useEffect(() => {
    if (!ref.current) return;

    const card = ref.current;
    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const angleX = (e.clientY - centerY) / 10;
      const angleY = (centerX - e.clientX) / 10;

      card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg)`;
    };

    const handleMouseLeave = () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [ref]);
};
