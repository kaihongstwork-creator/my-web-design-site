/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
      },
      colors: {
        ink: {
          50: '#f6f6f4',
          100: '#e9e9e5',
          200: '#d4d4cc',
          300: '#b3b3a7',
          400: '#8c8c7e',
          500: '#6b6b5e',
          600: '#525249',
          700: '#3d3d37',
          800: '#2a2a26',
          900: '#1a1a17',
          950: '#0f0f0d',
        },
        accent: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
          950: '#042f2e',
        },
      },
    },
  },
  plugins: [],
};
