import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#06111f',
        navy: '#07182c',
        graphite: '#141a24',
        cyan: '#43dfff',
        blueedge: '#2563ff',
        esg: '#46e884',
        steel: '#8ca3b9',
      },
      boxShadow: {
        glow: '0 0 40px rgba(67, 223, 255, 0.18)',
        green: '0 0 34px rgba(70, 232, 132, 0.2)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        radialgrid:
          'radial-gradient(circle at 18% 12%, rgba(67, 223, 255, 0.16), transparent 28%), radial-gradient(circle at 78% 18%, rgba(70, 232, 132, 0.12), transparent 24%), linear-gradient(135deg, #06111f 0%, #091a2d 44%, #111827 100%)',
      },
    },
  },
  plugins: [],
} satisfies Config;
