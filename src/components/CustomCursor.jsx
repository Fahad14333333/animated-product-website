import React from 'react';
import { useCustomCursor } from '../hooks/useCustomCursor';

/**
 * Custom Animated Cursor Component
 * Replaces the default cursor with an animated custom cursor
 */
const CustomCursor = () => {
  const { cursorRef, cursorDotRef } = useCustomCursor();

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed w-8 h-8 border-2 rounded-full pointer-events-none z-50"
        style={{
          borderColor: 'rgba(0, 217, 255, 0.5)',
          boxShadow: '0 0 10px rgba(184, 0, 230, 0.5)',
          transform: 'translate(-50%, -50%)',
          opacity: 0,
        }}
      />
      <div
        ref={cursorDotRef}
        className="fixed w-2 h-2 bg-neon-blue rounded-full pointer-events-none z-50"
        style={{
          transform: 'translate(-50%, -50%)',
          opacity: 0,
          boxShadow: '0 0 10px rgba(0, 217, 255, 0.8)',
        }}
      />
    </>
  );
};

export default CustomCursor;
