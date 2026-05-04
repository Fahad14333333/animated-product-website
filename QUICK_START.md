# QUICK START GUIDE

Get up and running with the FUTURE portfolio in 5 minutes.

## 🚀 Installation

```bash
# 1. Clone or download the repository
cd animated-product-website

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# Visit: http://localhost:5173
```

## 📂 File Structure Quick Reference

```
src/
├── components/           # React components
│   ├── HeroSection.jsx
│   ├── CardsSection.jsx
│   ├── NeuralNetwork.jsx (3D background)
│   ├── CustomCursor.jsx
│   └── ...
├── hooks/               # Custom React hooks
│   ├── useAnimations.js
│   ├── useCustomCursor.js
│   └── useLenisScroll.js
├── App.jsx              # Main app
├── index.css            # Global styles
└── main.jsx             # Entry point
```

## 🎨 Most Common Customizations

### 1. Change Brand Colors
Edit `tailwind.config.js`:
```javascript
neon: {
  blue: '#YOUR_COLOR_HEX',
  purple: '#YOUR_COLOR_HEX',
  pink: '#YOUR_COLOR_HEX',
}
```

### 2. Update Hero Text
Edit `src/components/HeroSection.jsx`:
```javascript
{'YOUR TEXT'.split('').map((char, i) => (
  <span key={i} className="inline-block">{char}</span>
))}
```

### 3. Update Feature Cards
Edit `src/components/CardsSection.jsx`:
```javascript
const cards = [
  {
    title: 'Your Feature',
    description: 'Your description',
    icon: (props) => <svg>{/* icon */}</svg>,
  },
];
```

### 4. Adjust Animation Speed
Find `duration:` in any component file:
```javascript
duration: 0.8,  // Change this number (seconds)
```

### 5. Change Particle Count
Edit `src/components/NeuralNetwork.jsx`:
```javascript
const particleCount = 150;  // Increase or decrease
```

## 💻 Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🔧 Component Usage Snippets

### Using Animation Hooks

```javascript
import { useParallax, useCardRotation, useScrollAnimation } from '../hooks';

// Parallax effect
useParallax(ref, 0.5);

// Card 3D rotation
useCardRotation(cardRef);

// Scroll trigger
useScrollAnimation(ref, { 
  properties: { opacity: 1, y: 0 },
  duration: 0.8 
});
```

### Framer Motion Animations

```javascript
import { motion } from 'framer-motion';

// Simple animation
<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} />

// Hover animation
<motion.button whileHover={{ scale: 1.05 }} />

// Scroll trigger
<motion.div whileInView={{ opacity: 1 }} viewport={{ once: true }} />
```

## 📱 Testing Responsiveness

```bash
# Open DevTools: F12 or Cmd+Option+I
# Click device toggle in DevTools (top-left)
# Test on different screen sizes:
# - Mobile: 375px, 768px
# - Tablet: 1024px
# - Desktop: 1440px+
```

## 🐛 Common Issues & Fixes

### Issue: Smooth scroll not working
**Fix:** Import `useLenisScroll` in App.jsx

### Issue: 3D background not rendering
**Fix:** Check browser WebGL support (not supported in some older browsers)

### Issue: Animations stuttering
**Fix:** Reduce particle count or disable on mobile

### Issue: Text animation too fast/slow
**Fix:** Change `duration` value in component

## 📊 Performance Tips

1. **Check FPS**: DevTools > Performance tab > Record
2. **Lower particle count** on slower devices
3. **Disable parallax** on mobile if needed
4. **Use Chrome DevTools** Lighthouse for audit

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
# Follow prompts
```

### Netlify
1. Connect GitHub repo
2. Build command: `npm run build`
3. Publish directory: `dist`

### GitHub Pages
```bash
npm run build
# Push dist folder to gh-pages branch
```

## 📚 Key Libraries Overview

| Library | Purpose | Docs |
|---------|---------|------|
| **Framer Motion** | Component animations | [Link](https://framer.com/motion) |
| **GSAP** | Scroll animations | [Link](https://gsap.com) |
| **Three.js** | 3D graphics | [Link](https://threejs.org) |
| **Tailwind CSS** | Styling | [Link](https://tailwindcss.com) |
| **Lenis** | Smooth scroll | [Link](https://lenis.darkroom.engineering/) |

## 🎯 Next Steps

1. ✅ Customize colors to match your brand
2. ✅ Update content (text, images, links)
3. ✅ Test on mobile devices
4. ✅ Add Google Analytics
5. ✅ Deploy to live server
6. ✅ Monitor performance

## 💡 Tips & Tricks

### Hide Element on Mobile
```jsx
<div className="hidden md:block">Desktop only</div>
```

### Responsive Text Size
```jsx
<h1 className="text-2xl md:text-4xl lg:text-6xl">Text</h1>
```

### Quick Animation
```jsx
<motion.div animate={{ scale: 1.1 }} transition={{ duration: 0.3 }} />
```

### Stop Animation on Reduced Motion
```jsx
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion)').matches;
if (prefersReducedMotion) return;
```

## 🔐 Security Notes

- Keep dependencies updated: `npm update`
- Audit vulnerabilities: `npm audit`
- Don't commit `.env` files
- Use environment variables for API keys

## 📞 Support Resources

- **React**: https://react.dev
- **Tailwind**: https://tailwindcss.com/docs
- **Framer**: https://framer.com/motion
- **GSAP**: https://gsap.com/docs
- **Three.js**: https://threejs.org/docs

## 🎓 Learning Path

1. Understand React components & hooks
2. Learn Tailwind CSS basics
3. Explore Framer Motion animations
4. Study GSAP ScrollTrigger
5. Dive into Three.js for 3D

## ✨ Pro Tips

- **Use DevTools** to inspect and debug
- **Reduce motion** for users who prefer it
- **Test on real devices** regularly
- **Profile performance** in production
- **Optimize images** before deploying
- **Use CDN** for faster loading
- **Monitor analytics** after launch

## 🚀 You're Ready!

Start building your amazing portfolio. Visit http://localhost:5173 and begin customizing!

Need help? Check ANIMATION_GUIDE.md and CUSTOMIZATION_GUIDE.md for detailed examples.

---

**Happy coding!** 🎉
