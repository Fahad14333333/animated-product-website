# ANIMATION GUIDE

This guide explains all animation systems used in the FUTURE portfolio and how to customize them.

## Table of Contents
1. [GSAP ScrollTrigger](#gsap-scrolltrigger)
2. [Framer Motion](#framer-motion)
3. [Three.js Animations](#threejs-animations)
4. [Custom Hooks](#custom-hooks)
5. [Performance Tips](#performance-tips)

## GSAP ScrollTrigger

### What It Does
ScrollTrigger allows you to trigger animations based on scroll position. In this project, it's used for:
- Zoom effects on scroll
- Horizontal scroll pinning
- Element reveal animations

### Usage Example
```javascript
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

gsap.from('.element', {
  scrollTrigger: {
    trigger: '.element',
    start: 'top center',     // When element's top reaches center of viewport
    end: 'bottom center',    // When element's bottom reaches center of viewport
    scrub: 1,                // Smooth scrub (1 = 1 second)
    pin: true,               // Pin element while scrolling
    markers: false           // Debug markers
  },
  opacity: 0,
  x: -100,
  duration: 1
});
```

### Key Properties
- **trigger**: Target element to watch
- **start**: When animation starts (relative to viewport)
- **end**: When animation ends
- **scrub**: Tie animation to scrollbar (number = smoothness)
- **pin**: Pin trigger element while section scrolls
- **markers**: Show debug markers (set to true during development)

### Cleanup
Always kill ScrollTrigger instances in cleanup:
```javascript
return () => {
  ScrollTrigger.getAll().forEach(trigger => trigger.kill());
};
```

## Framer Motion

### What It Does
Framer Motion provides smooth component animations with:
- Entrance/exit animations
- Physics-based animations (spring, bounce)
- Gesture animations (hover, tap)
- Layout animations

### Basic Usage
```javascript
import { motion } from 'framer-motion';

// Simple animation
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
  Content
</motion.div>

// Scroll-triggered animation
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
>
  Content
</motion.div>

// Hover animation
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Click me
</motion.button>
```

### Variants (Advanced)
```javascript
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

<motion.div variants={containerVariants} initial="hidden" animate="visible">
  <motion.div variants={itemVariants}>Item 1</motion.div>
  <motion.div variants={itemVariants}>Item 2</motion.div>
</motion.div>
```

### Easing Functions
Common easing options:
- `easeIn` / `easeOut` / `easeInOut`
- `circIn` / `circOut` / `circInOut`
- `backIn` / `backOut` / `backInOut`
- `anticipate`
- Custom cubic-bezier: `[0.17, 0.67, 0.83, 0.67]`

## Three.js Animations

### Particle System
The NeuralNetwork component creates an interactive particle system:

```javascript
// Update particle physics
particleData[i].vx += (Math.random() - 0.5) * 0.01;
particleData[i].vy += (Math.random() - 0.5) * 0.01;

// Apply damping
particleData[i].vx *= 0.98;
particleData[i].vy *= 0.98;

// Update position
particleData[i].x += particleData[i].vx;
particleData[i].y += particleData[i].vy;
```

### Mouse Influence
```javascript
// Calculate distance to mouse
const dx = mousePosition.x - particleData[i].x;
const dy = mousePosition.y - particleData[i].y;
const distance = Math.sqrt(dx * dx + dy * dy);

// Apply force if within range
if (distance < 50) {
  particleData[i].vx += (dx / distance) * 0.5;
  particleData[i].vy += (dy / distance) * 0.5;
}
```

### Rendering Loop
```javascript
const animate = () => {
  requestAnimationFrame(animate);
  
  // Update particle data
  updateParticles();
  
  // Update line connections
  updateLines();
  
  // Render scene
  renderer.render(scene, camera);
};
```

## Custom Hooks

### useScrollAnimation
Scroll-triggered element animations:

```javascript
useScrollAnimation(ref, {
  properties: { opacity: 1, y: 0 },
  duration: 0.8,
  start: 'top 70%',
  end: 'top 20%',
  ease: 'power2.out'
});
```

### useParallax
Parallax scrolling effect:

```javascript
useParallax(ref, 0.5); // Speed: 0.5x scroll speed
```

### useMouseParallax
3D tilt on mouse movement:

```javascript
useMouseParallax(ref, 20); // Strength: 20 degrees
```

### useCardRotation
3D card rotation on hover:

```javascript
useCardRotation(cardRef);
// Inner code handles mouse position tracking and 3D rotation
```

### useMagneticButton
Button follows cursor:

```javascript
useMagneticButton(buttonRef, 50); // Pull range: 50px
```

### useCustomCursor
Replace browser cursor:

```javascript
const { cursorRef, cursorDotRef } = useCustomCursor();
```

### useLenisScroll
Smooth page scrolling:

```javascript
useLenisScroll({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
});
```

## Performance Tips

### GPU Acceleration
Use `will-change` CSS property for animating elements:
```css
.animated-element {
  will-change: transform, opacity;
}
```

Remove after animation:
```javascript
onAnimationComplete={() => {
  element.style.willChange = 'auto';
}}
```

### Optimize Three.js
1. **Reduce particle count** on mobile
2. **Use simpler geometries** for less powerful devices
3. **Disable shadows** if not needed
4. **Use lower precision** textures
5. **Limit max draw calls** per frame

### Framer Motion Tips
1. **Use `transform` and `opacity`** for animations
2. **Avoid animating** `width`, `height`, `top`, `left`
3. **Set `layout` prop** only when needed
4. **Use `whileInView` wisely** to avoid over-rendering

### GSAP Tips
1. **Debounce scroll listeners**
2. **Use `autoKill` to prevent conflicts**
3. **Clean up with `removeEventListener`**
4. **Cache selectors** in useRef

### Code Splitting
Lazy load heavy components:
```javascript
const NeuralNetwork = React.lazy(() => import('./NeuralNetwork'));

<Suspense fallback={<div>Loading...</div>}>
  <NeuralNetwork />
</Suspense>
```

## Common Patterns

### Staggered Text Reveal
```javascript
const chars = text.split('');
gsap.from(chars, {
  duration: 0.5,
  opacity: 0,
  y: 20,
  stagger: 0.05
});
```

### Scroll Pin & Scroll
```javascript
gsap.to('.pinned-section', {
  scrollTrigger: {
    trigger: '.pinned-section',
    pin: true,
    scrub: 1,
    end: '+=500'
  }
});
```

### Infinite Rotation
```javascript
<motion.div
  animate={{ rotate: 360 }}
  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
>
```

### Ripple Effect on Click
```javascript
const handleClick = (e) => {
  const ripple = createRipple(e.clientX, e.clientY);
  setTimeout(() => removeRipple(ripple), 600);
};
```

## Debugging

### Enable Debug Markers
```javascript
markers: true // In ScrollTrigger
```

### Check FPS
Use DevTools Performance tab:
1. Open DevTools (F12)
2. Go to Performance tab
3. Record while scrolling
4. Look for 60fps target

### Profile Render Performance
```javascript
React DevTools Profiler:
1. Components tab
2. Profiler tab
3. Record interactions
4. Check render times
```

## Troubleshooting

### Animations Jumping
- Check for `transform-origin` conflicts
- Ensure elements have proper `perspective`
- Verify RAF is properly canceled in cleanup

### Scroll Not Smooth
- Check Lenis initialization
- Disable browser smooth scroll conflict
- Verify scroll event listeners are not conflicting

### 3D Effects Not Working
- Check browser WebGL support
- Verify Three.js scene initialization
- Check for renderer size issues

### Memory Leaks
- Always clean up interval/timeout
- Kill ScrollTrigger in useEffect return
- Remove event listeners properly
- Clear Three.js geometries and textures

## Next Steps

1. Modify components in `/src/components/` to match your design
2. Adjust animation timing in each component
3. Customize colors in `tailwind.config.js`
4. Add more sections by copying existing patterns
5. Optimize for your target audience/devices
