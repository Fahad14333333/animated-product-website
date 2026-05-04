/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: "#0a0e27",
          800: "#1a1d3a",
          700: "#16213e",
        },
        neon: {
          blue: "#00d9ff",
          purple: "#b800e6",
          pink: "#ff006e",
          green: "#00ff88",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 3s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "rotate-slow": "rotate-slow 20s linear infinite",
        "float-slow": "float-slow 8s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%, 100%": { textShadow: "0 0 10px rgba(0, 217, 255, 0.5)" },
          "50%": { textShadow: "0 0 20px rgba(184, 0, 230, 0.8)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "1", boxShadow: "0 0 20px rgba(0, 217, 255, 0.5)" },
          "50%": { opacity: "0.8", boxShadow: "0 0 40px rgba(184, 0, 230, 0.8)" },
        },
        "rotate-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
          "25%": { transform: "translateY(-15px) translateX(10px)" },
          "50%": { transform: "translateY(-30px) translateX(0px)" },
          "75%": { transform: "translateY(-15px) translateX(-10px)" },
        },
      },
    },
  },
  plugins: [],
}
