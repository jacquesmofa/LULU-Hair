import type { Config } from 'tailwindcss';

// Lulu Hair design tokens: "Couronne" (the crown in her logo). See brand-dna.md.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Royal violet: the colour of her logo
        royal: { DEFAULT: '#5B2D8E', bright: '#8E5CD0', deep: '#43206B' },
        // Plum night: the dark sections
        plum: { DEFAULT: '#23132F', 2: '#2E1A3D', 3: '#3C2550', line: '#4F3664' },
        // Champagne gold: the crown, the salon's warm light
        gold: { DEFAULT: '#CFA65E', bright: '#EBD29C', deep: '#86642A' },
        // Porcelain and marble: the salon's light walls
        porcelain: '#FCFAF7',
        marble: { DEFAULT: '#F5F0EB', line: '#E8DFE6' },
        lilac: { DEFAULT: '#F1EAF8', 2: '#E4D7F1' },
        ink: '#21152A', // text on light
        mauve: '#6B5A74', // quiet text on light
        haze: '#CDBFD8', // quiet text on plum
      },
      fontFamily: {
        display: ['Gloock', 'Georgia', 'serif'],
        sans: ['"Urbanist Variable"', 'system-ui', 'sans-serif'],
        script: ['Allura', 'cursive'],
      },
      maxWidth: { page: '80rem' },
    },
  },
  plugins: [],
} satisfies Config;
