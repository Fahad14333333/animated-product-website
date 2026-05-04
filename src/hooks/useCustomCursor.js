import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Hook for custom animated cursor
 * @returns {Object} Cursor element and methods
 */
export const useCustomCursor = () => {
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const cursorDot = cursorDotRef.current;

    if (!cursor || !cursorDot) return;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    // Animation loop
    const animate = () => {
      cursorX += (mouseX - cursorX) * 0.2;
      cursorY += (mouseY - cursorY) * 0.2;

      cursor.style.left = `${cursorX}px`;
      cursor.style.top = `${cursorY}px`;

      requestAnimationFrame(animate);
    };

    animate();

    // Track mouse position
    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      cursorDot.style.left = `${e.clientX}px`;
      cursorDot.style.top = `${e.clientY}px`;
    };

    // Hover states for interactive elements
    const handleMouseEnter = () => {
      setIsHovering(true);
      gsap.to(cursor, {
        duration: 0.3,
        scale: 1.5,
        borderColor: 'rgba(0, 217, 255, 1)',
        boxShadow: '0 0 20px rgba(0, 217, 255, 0.8)',
      });
      gsap.to(cursorDot, {
        duration: 0.3,
        scale: 0,
      });
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
      gsap.to(cursor, {
        duration: 0.3,
        scale: 1,
        borderColor: 'rgba(0, 217, 255, 0.5)',
        boxShadow: '0 0 10px rgba(184, 0, 230, 0.5)',
      });
      gsap.to(cursorDot, {
        duration: 0.3,
        scale: 1,
      });
    };

    // Interactive elements
    const interactiveElements = document.querySelectorAll(
      'button, a, input, textarea, [data-interactive]'
    );

    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', () => {
      cursor.style.opacity = '1';
      cursorDot.style.opacity = '1';
    });
    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
      cursorDot.style.opacity = '0';
    });

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return { cursorRef, cursorDotRef, isHovering };
};
