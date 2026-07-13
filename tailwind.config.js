/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', '"Roboto"', 'sans-serif'],
        display: ['"Racing Sans One"', '"Bebas Neue"', 'sans-serif'],
      },
      colors: {
        // F1 Team Colors
        amg: '#00D2BE', // Mercedes AMG-Petronas Teal
        amgSilver: '#C0C0C0',
        amgDark: '#000000',
        redbull: '#1E41FF', // Red Bull Racing Navy
        redbullRed: '#FF1801',
        redbullYellow: '#FFEA00',
        redbullDark: '#0600EF',
        ferrari: '#DC0000', // Scuderia Ferrari Red
        ferrariYellow: '#FFD700',
        ferrariDark: '#8B0000',
        ferrariBlack: '#000000',
        // Legacy colors for compatibility
        cosmic: '#0A0A0A',
        nebula: '#00D2BE',
        starlight: '#C0C0C0',
        comet: '#FF1801',
        void: '#000000',
        ocean: '#0600EF',
        emerald: '#00D2BE',
        coral: '#DC0000',
        sage: '#FFEA00',
      },
      boxShadow: {
        glow: '0 0 25px rgba(0, 210, 190, 0.65)',
        aureole: '0 0 45px rgba(255, 234, 0, 0.55)',
        racing: '0 0 30px rgba(220, 0, 0, 0.8)',
        speed: '0 0 20px rgba(30, 65, 255, 0.6)',
      },
      backgroundImage: {
        'checkered': 'repeating-linear-gradient(45deg, #000 0, #000 20px, #fff 20px, #fff 40px)',
        'racing-lines': 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)',
      },
      keyframes: {
        'speed-line': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100vw)' },
        },
        'racing-grid': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '100px 100px' },
        },
        'pulse-racing': {
          '0%, 100%': { opacity: 0.6, transform: 'scale(1)' },
          '50%': { opacity: 1, transform: 'scale(1.05)' },
        },
        'speed-blur': {
          '0%': { transform: 'translateX(-100px) scaleX(0.5)', opacity: 0 },
          '50%': { opacity: 0.8 },
          '100%': { transform: 'translateX(100vw) scaleX(2)', opacity: 0 },
        },
        'checkered-move': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '40px 40px' },
        },
        'tech-scan': {
          '0%': { transform: 'translateY(-100%)', opacity: 0 },
          '50%': { opacity: 1 },
          '100%': { transform: 'translateY(100vh)', opacity: 0 },
        },
      },
      animation: {
        'speed-line': 'speed-line 2s linear infinite',
        'racing-grid': 'racing-grid 20s linear infinite',
        'pulse-racing': 'pulse-racing 2s ease-in-out infinite',
        'speed-blur': 'speed-blur 3s ease-out infinite',
        'checkered-move': 'checkered-move 1s linear infinite',
        'tech-scan': 'tech-scan 8s linear infinite',
      },
    },
  },
  plugins: [],
};