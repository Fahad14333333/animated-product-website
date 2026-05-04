# CUSTOMIZATION GUIDE

Complete guide to customizing the FUTURE portfolio to match your brand and style.

## Color Customization

### Primary Colors
Edit `tailwind.config.js`:

```javascript
colors: {
  neon: {
    blue: '#00d9ff',      // Change primary accent
    purple: '#b800e6',    // Change secondary accent
    pink: '#ff006e',      // Change accent
    green: '#00ff88',     // Change success color
  },
  dark: {
    900: "#0a0e27",       // Change primary dark bg
    800: "#1a1d3a",       // Change secondary dark bg
    700: "#16213e",       // Change tertiary dark bg
  }
}
```

### Gradient Customization
Update gradients in component files:

```javascript
// In HeroSection.jsx
<div className="bg-gradient-to-b from-neon-blue/10 via-transparent to-neon-purple/10" />

// Change to:
<div className="bg-gradient-to-b from-[#your-color]/10 via-transparent to-[#other-color]/10" />
```

### CSS Glow Effects
Edit `src/index.css`:

```css
.glow-blue {
  box-shadow: 0 0 20px rgba(0, 217, 255, 0.5), 
              0 0 40px rgba(0, 217, 255, 0.3);
}

/* Customize to your colors */
.glow-custom {
  box-shadow: 0 0 20px rgba(YOUR_R, YOUR_G, YOUR_B, 0.5), 
              0 0 40px rgba(YOUR_R, YOUR_G, YOUR_B, 0.3);
}
```

## Typography Customization

### Font Families
Update global styles in `src/index.css`:

```css
body {
  font-family: 'Poppins', 'Helvetica', sans-serif;
  /* or import from Google Fonts */
}
```

Add Google Fonts to `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
```

### Font Sizes
Edit `tailwind.config.js`:

```javascript
theme: {
  fontSize: {
    'sm': ['14px', '20px'],
    'base': ['16px', '24px'],
    'lg': ['18px', '28px'],
    'xl': ['20px', '28px'],
    '2xl': ['24px', '32px'],
    // ... add custom sizes
  }
}
```

## Animation Timing

### Global Animation Speed
All animation durations can be adjusted:

```javascript
// In HeroSection.jsx - Change base animation speed
gsap.from(chars, {
  duration: 0.7,  // Change this value (seconds)
  opacity: 0,
  y: 40,
  stagger: 0.08,  // Delay between each char
  ease: 'back.out',
})
```

### Easing Functions
Replace `ease` values with:
- `'linear'` - Constant speed
- `'power1.inOut'` - Gentle
- `'power2.inOut'` - Smooth
- `'power4.inOut'` - Dramatic
- `'back.out'` - Bounce effect
- `'elastic.out'` - Spring effect

### Scroll Speed
Adjust Lenis settings in `App.jsx`:

```javascript
useLenisScroll({
  duration: 1.2,    // 1.2 seconds for scroll animation
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
});
```

## Hero Section Customization

### Text Content
Edit `HeroSection.jsx`:

```javascript
<h1>
  {'YOUR TEXT'.split('').map((char, i) => (
    <span key={i}>{char}</span>
  ))}
</h1>
```

### Hero Animation Speed
```javascript
// Change stagger timing
gsap.from(chars, {
  duration: 0.7,
  stagger: 0.08,  // Increase for slower reveal
  // ...
});
```

### Background Effects
```javascript
// Customize floating background blobs
<motion.div
  className="w-32 h-32 bg-neon-blue/20 rounded-full blur-3xl"
  animate={{
    scale: [1, 1.2, 1],
    opacity: [0.3, 0.5, 0.3],
  }}
  transition={{
    duration: 4,  // Change duration
    repeat: Infinity,
  }}
/>
```

## Cards Section Customization

### Card Count & Grid
Edit `CardsSection.jsx`:

```javascript
// Change grid columns
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

// To:
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
```

### Card Content
Update the cards array:

```javascript
const cards = [
  {
    title: 'Your Feature',
    description: 'Your feature description',
    icon: (props) => (
      <svg {...props}>{/* Your SVG */}</svg>
    ),
  },
  // Add more cards
];
```

### Card Hover Effects
Adjust rotation strength in `useCardRotation`:

```javascript
const angleX = (e.clientY - centerY) / 10;  // Change 10 to adjust strength
const angleY = (centerX - e.clientX) / 10;
```

## Navigation & Layout

### Add Navigation Bar
Create `src/components/Navigation.jsx`:

```javascript
export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 glass">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
        <h2 className="text-2xl font-bold gradient-text">FUTURE</h2>
        <ul className="flex gap-8">
          <li><a href="#home">Home</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}
```

Add to `App.jsx`:
```javascript
<Navigation />
<HeroSection />
// ... rest of content
```

### Add Footer Content
Edit `Footer.jsx` to customize links and text

## Particle System Customization

### Particle Count
Edit `NeuralNetwork.jsx`:

```javascript
const particleCount = 150;  // Increase for more particles (performance impact)
```

### Particle Size
```javascript
const particleMaterial = new THREE.PointsMaterial({
  size: 2,  // Change particle size
  // ...
});
```

### Particle Colors
```javascript
color: 0x00d9ff,  // Change to hex color (0xRRGGBB format)
```

### Line Connection Distance
```javascript
if (distance < maxDistance) {  // Change maxDistance (50 default)
```

### Mouse Influence Strength
```javascript
if (distance < 50) {  // Change interact range
  particleData[i].vx += (dx / distance) * 0.5;  // Change 0.5 multiplier
}
```

## Adding New Sections

### Create a New Component

Create `src/components/NewSection.jsx`:

```javascript
import React from 'react';
import { motion } from 'framer-motion';

const NewSection = () => {
  return (
    <section className="relative w-full py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold gradient-text mb-8"
        >
          Your Section Title
        </motion.h2>
        
        {/* Your content */}
      </div>
    </section>
  );
};

export default NewSection;
```

### Add to App
Update `App.jsx`:

```javascript
import { NewSection } from './components';

// In the main motion.div:
<HeroSection />
<CardsSection />
<NewSection /> {/* Add your new section */}
<ScrollAnimationsSection />
```

## Responsive Design Tweaks

### Mobile Optimizations
Add mobile-specific styles:

```javascript
// In component
<div className="hidden md:block">Desktop only</div>
<div className="md:hidden">Mobile only</div>

// Or use Tailwind utilities
<h1 className="text-2xl md:text-4xl lg:text-6xl">Responsive heading</h1>
```

### Adjust Breakpoints
Edit `tailwind.config.js`:

```javascript
theme: {
  screens: {
    'sm': '640px',
    'md': '768px',
    'lg': '1024px',
    'xl': '1280px',
    '2xl': '1536px',
  }
}
```

### Mobile Animation Optimization
Reduce particle count on mobile:

```javascript
const particleCount = window.innerWidth < 768 ? 75 : 150;
```

## Custom CSS Classes

Add reusable classes in `src/index.css`:

```css
/* Glass card */
.card-glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  padding: 2rem;
}

/* Glow text */
.text-glow-custom {
  text-shadow: 
    0 0 20px rgba(YOUR_R, YOUR_G, YOUR_B, 0.8),
    0 0 40px rgba(YOUR_R, YOUR_G, YOUR_B, 0.6);
}

/* Shimmer effect */
@keyframes shimmer {
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
}
```

## Dark Mode Toggle

Add theme switching:

```javascript
// In App.jsx
const [isDark, setIsDark] = useState(true);

return (
  <div className={isDark ? 'dark' : 'light'}>
    <button onClick={() => setIsDark(!isDark)}>
      Toggle Theme
    </button>
    {/* Content */}
  </div>
);
```

## Performance Optimization

### Reduce Animation Complexity
```javascript
// Before - Complex animation
const animate = {
  x: [0, 100, -100, 0],
  y: [0, 50, -50, 0],
  scale: [1, 1.2, 0.8, 1],
  rotate: [0, 180, -180, 0],
};

// After - Simpler animation
const animate = {
  x: [0, 100, 0],
  scale: [1, 1.1, 1],
};
```

### Lazy Load Components
```javascript
const NeuralNetwork = React.lazy(() => import('./NeuralNetwork'));

<Suspense fallback={null}>
  <NeuralNetwork />
</Suspense>
```

### Disable Animations on Slow Devices
```javascript
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  // Run animations
}
```

## SEO Optimization

### Meta Tags
Update `index.html`:

```html
<title>Your Name - Portfolio</title>
<meta name="description" content="Your portfolio description">
<meta name="keywords" content="portfolio, web design, animation">
<meta name="author" content="Your Name">
<meta property="og:title" content="Your Name - Portfolio">
<meta property="og:description" content="Your portfolio description">
<meta property="og:image" content="og-image.png">
```

### Structured Data
Add JSON-LD:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org/",
  "@type": "Person",
  "name": "Your Name",
  "description": "Your description"
}
</script>
```

## Next Steps

1. ✅ Duplicate repository
2. ✅ Update colors to match brand
3. ✅ Add your content and images
4. ✅ Customize animations
5. ✅ Add navigation and contact
6. ✅ Deploy to Vercel/Netlify
7. ✅ Monitor performance with DevTools
