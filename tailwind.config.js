/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // EARTHY SHADES PALETTE
        // Oat Cream: #E8DDC4 | Taupe: #A89983 | Clay: #B96548
        // Moss: #7C7A4D      | Brown: #76513B | Ochre: #C28B32
        oat: {
          DEFAULT: '#E8DDC4',
          50: '#F4EFE2',
          100: '#E8DDC4',
          200: '#DDD0B1',
          300: '#CFC09B',
        },
        taupe: {
          DEFAULT: '#A89983',
          light: '#CEC3B0',
          dark: '#8C7D68',
        },
        clay: {
          DEFAULT: '#B96548',
          dark: '#994E35',
          light: '#CC7D62',
          50: '#F6EAE5',
        },
        moss: {
          DEFAULT: '#7C7A4D',
          dark: '#5F5D39',
          light: '#969463',
          50: '#F1F0E6',
        },
        brown: {
          DEFAULT: '#76513B',
          dark: '#573B2A',
          deep: '#3E291D',
          light: '#91674E',
          50: '#F3EAE4',
        },
        ochre: {
          DEFAULT: '#C28B32',
          dark: '#9E6F22',
          light: '#D6A14A',
          50: '#F7EFE0',
        },

        // Semantic theme mappings across all components
        ivory: {
          DEFAULT: '#E8DDC4', // Oat Cream
          50: '#F4EFE2',
          100: '#E8DDC4',
          200: '#DDD0B1',
          300: '#CFC09B',
        },
        parchment: {
          DEFAULT: '#C9BCA6', // Soft Taupe border/surface
          light: '#DFD4BF',
          dark: '#A89983', // Exact Taupe
        },
        terracotta: {
          DEFAULT: '#B96548', // Exact Clay
          dark: '#994E35',
          light: '#CC7D62',
          50: '#F6EAE5',
        },
        turmeric: {
          DEFAULT: '#C28B32', // Exact Ochre
          dark: '#9E6F22',
          light: '#D6A14A',
          50: '#F7EFE0',
        },
        forest: {
          DEFAULT: '#7C7A4D', // Exact Moss
          dark: '#5F5D39',
          light: '#969463',
          50: '#F1F0E6',
        },
        indigo: {
          DEFAULT: '#76513B', // Exact Brown
          deep: '#5C3E2C',
          dark: '#422C1F',
          light: '#8E644B',
          50: '#F3EAE4',
        },
        charcoal: {
          DEFAULT: '#462F21', // Deep Earth Brown for primary ink & dark sections
          dark: '#352318',
          muted: '#76513B', // Exact Brown
          light: '#A89983', // Exact Taupe
        },
      },
      fontFamily: {
        serif: ['var(--font-fraunces)', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'sans-serif'],
        cormorant: ['var(--font-cormorant)', 'Cormorant Garamond', 'serif'],
      },
      letterSpacing: {
        'widest-editorial': '0.22em',
        'subtle': '0.04em',
      },
      boxShadow: {
        'craft': '0 20px 40px -15px rgba(118, 81, 59, 0.14)',
        'craft-hover': '0 30px 60px -12px rgba(118, 81, 59, 0.22)',
        'elevated': '0 10px 30px rgba(70, 47, 33, 0.09)',
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
