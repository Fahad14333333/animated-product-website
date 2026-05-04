# FUTURE - Futuristic Animated Portfolio Website

> An Awwwards-level interactive portfolio website featuring advanced animations, 3D graphics, and smooth interactions built with modern web technologies.

## 🚀 Features

### Visual & Interactive Elements
- **3D Neural Network Background**: Interactive particle system with mouse tracking using Three.js
- **Smooth Scrolling**: Lenis-powered smooth scroll experience across the entire site
- **Custom Animated Cursor**: Transforms on hover with glow effects and magnetic interactions
- **Glassmorphism Design**: Modern frosted glass effects with gradient overlays
- **Neon Aesthetics**: Vibrant blue, purple, and pink color scheme with glowing text effects

### Animation Features
- **GSAP ScrollTrigger**: Scroll-based pinning, zoom effects, and horizontal scroll animations
- **Framer Motion**: Smooth page transitions, staggered animations, and spring-based physics
- **3D Card Rotations**: Cards rotate in perspective as you move your mouse
- **Parallax Effects**: Multiple layers with different scroll speeds create depth
- **Magnetic Buttons**: CTA buttons follow cursor movement subtly
- **Ripple Effects**: Click animations that ripple outward with smooth transitions
- **Infinite Rotations**: Continuously rotating showcase elements with physics-based motion

### Performance Optimized
- **Lazy Loading**: Heavy components load on-demand
- **60fps Animations**: Optimized rendering with requestAnimationFrame
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Code Splitting**: Efficient module organization

## 📋 Tech Stack

- **React 18**: Modern UI framework with hooks
- **Vite**: Ultra-fast build tool and dev server
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: Production-ready animation library
- **GSAP (GreenSock)**: Professional-grade animations with ScrollTrigger
- **Three.js**: 3D graphics and WebGL rendering
- **Lenis**: Smooth scrolling library
- **Shadcn UI**: Component patterns (ready for integration)

## 📦 Project Structure

```
animated-product-website/
├── src/
│   ├── components/
│   │   ├── NeuralNetwork.jsx          # 3D background with particle system
│   │   ├── CustomCursor.jsx           # Animated cursor component
│   │   ├── HeroSection.jsx            # Landing section with hero animations
│   │   ├── CardsSection.jsx           # Feature cards with 3D rotation
│   │   ├── ScrollAnimationsSection.jsx # GSAP ScrollTrigger showcase
│   │   ├── RotatingShowcase.jsx       # Infinite animations showcase
│   │   ├── LoadingScreen.jsx          # Intro loading animation
│   │   ├── Footer.jsx                 # Footer with ripple effects
│   │   └── index.js                   # Component exports
│   ├── hooks/
│   │   ├── useAnimations.js           # Custom animation hooks
│   │   ├── useCustomCursor.js         # Cursor animation hook
│   │   ├── useLenisScroll.js          # Smooth scroll hook
│   │   └── index.js                   # Hook exports
│   ├── App.jsx                        # Main app component
│   ├── main.jsx                       # React entry point
│   └── index.css                      # Global styles
├── package.json
├── tailwind.config.js
├── vite.config.js
├── postcss.config.js
├── .eslintrc.json
├── index.html
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd animated-product-website

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The site will be available at `http://localhost:5173`

## 🎨 Key Components Overview

### NeuralNetwork (Three.js Background)
```javascript
- 150 interactive particles
- Mouse-responsive physics
- Dynamic connection lines
- 60fps optimized rendering
- Boundary collision detection
```

### HeroSection
```javascript
- Fullscreen hero with parallax
- Staggered text animations
- Animated scroll indicator
- Floating gradient orbs
- Responsive typography
```

### CardsSection
```javascript
- 3D card rotation on hover
- Glass morphism effect
- Gradient border animations
- Staggered entrance animation
- Interactive hover states
```

### ScrollAnimationsSection
```javascript
- Vertical scroll zoom effects
- Horizontal scroll pinning
- GSAP ScrollTrigger integration
- Scrub-based animations
```

### RotatingShowcase
```javascript
- Infinite rotating showcase
- Physics-based floating animations
- Orbital item placement
- Multi-layer animations
```

## 🎯 Animation Hooks

### useScrollAnimation
Scroll-triggered animations with GSAP ScrollTrigger
```javascript
const { ref } = useScrollAnimation(elementRef, {
  properties: { opacity: 1, y: 0 },
  duration: 0.8,
  start: 'top center',
  ease: 'power2.out'
});
```

### useParallax
Parallax scroll effect with adjustable speed
```javascript
useParallax(elementRef, 0.5); // Speed multiplier
```

### useMouseParallax
3D parallax effect responding to mouse movement
```javascript
useMouseParallax(elementRef, 20); // Strength of effect
```

### useCardRotation
3D rotation on mouse movement
```javascript
useCardRotation(cardRef);
```

### useMagneticButton
Magnetic attraction to cursor
```javascript
useMagneticButton(buttonRef, 50); // Pull strength
```

### useCustomCursor
Custom animated cursor with glow effects
```javascript
const { cursorRef, cursorDotRef } = useCustomCursor();
```

### useLenisScroll
Smooth scrolling with Lenis
```javascript
useLenisScroll({
  duration: 1.2,
  smooth: true
});
```

## 🎬 Animation Patterns

### Staggered Text Animation
Text characters animate in sequence with delay
```javascript
<h1>
  {'TEXT'.split('').map((char, i) => (
    <span key={i} className="inline-block">{char}</span>
  ))}
</h1>
```

### 3D Card Hover
Cards rotate in X/Y based on mouse position
```javascript
style={{
  transform: `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg)`
}}
```

### Scroll Pinning
Section stays in viewport while content scrolls horizontally
```javascript
gsap.to(element, {
  scrollTrigger: {
    trigger: element,
    pin: true,
    scrub: 1,
    end: `+=${scrollWidth}`
  }
});
```

## 📱 Responsive Design

- **Mobile**: Touch-optimized, simplified animations for performance
- **Tablet**: Medium breakpoint with optimized layouts
- **Desktop**: Full effects and smooth interactions

## ⚡ Performance Considerations

1. **Three.js Optimization**
   - Particle count adjusted for device capability
   - WebGL buffer reuse
   - Efficient geometry updates

2. **Animation Optimization**
   - Use `will-change` CSS property strategically
   - Debounced event listeners
   - RequestAnimationFrame for smooth 60fps

3. **Loading**
   - Lazy load Three.js component
   - Code splitting for route-based loading
   - Progressive enhancement

## 🎨 Color Palette

- **Primary**: `#00d9ff` (Neon Blue)
- **Secondary**: `#b800e6` (Neon Purple)
- **Accent**: `#ff006e` (Neon Pink)
- **Success**: `#00ff88` (Neon Green)
- **Background**: `#0a0e27` (Dark Navy)

## 🔧 Customization

### Colors
Edit color values in `tailwind.config.js`:
```javascript
colors: {
  neon: {
    blue: '#00d9ff',
    purple: '#b800e6',
    pink: '#ff006e',
  }
}
```

### Animation Speed
Modify timing in individual component files:
```javascript
duration: 0.8 // Change animation duration
stagger: 0.05 // Change stagger delay
```

### Particle Count
Adjust in `NeuralNetwork.jsx`:
```javascript
const particleCount = 150; // Increase/decrease particles
```

## 📊 Browser Support

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Deployment

```bash
# Build for production
npm run build

# The `dist` folder is ready to be deployed
# Can be deployed to Vercel, Netlify, GitHub Pages, etc.
```

### Vercel Deployment
```bash
npm install -g vercel
vercel
```

## 📝 Best Practices

1. **Animation Performance**
   - Always use `transform` and `opacity` for animations
   - Avoid animating layout properties
   - Use GPU acceleration with `will-change`

2. **Code Organization**
   - Keep hooks modular and reusable
   - Separate concerns (styling vs animation)
   - Comment complex animation logic

3. **Accessibility**
   - Provide prefers-reduced-motion support
   - Ensure cursor is visible
   - Maintain keyboard navigation

## 🐛 Troubleshooting

### Smooth Scroll Not Working
Ensure Lenis hook is initialized in App.jsx:
```javascript
useLenisScroll() // Must be called once
```

### 3D Camera Not Rendering
Check Three.js component is mounted:
```javascript
if (!container) return; // Verify container exists
```

### Animations Stuttering
- Reduce particle count
- Disable parallax on mobile
- Check for performance bottlenecks in DevTools

## 📚 Resources

- [Framer Motion Docs](https://www.framer.com/motion/)
- [GSAP Documentation](https://gsap.com/)
- [Three.js Docs](https://threejs.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Documentation](https://react.dev/)
- [Lenis Scroll](https://lenis.darkroom.engineering/)

## 🎯 Awwwards Inspiration

This portfolio follows award-winning design principles:

- ✨ Unique visual identity
- 🎬 Smooth, purposeful animations
- 📱 Mobile-first responsive design
- ⚡ Smooth performance and fluid interactions
- 🎨 Modern color palette and typography
- 🔗 Clear information hierarchy
- 💫 Delightful micro-interactions

## 📄 License

MIT License - Feel free to use this in your projects!

## 👤 Author

Built with ❤️ for creating exceptional web experiences.

---

**Ready to explore the future?** Open `index.html` and dive in! 🚀