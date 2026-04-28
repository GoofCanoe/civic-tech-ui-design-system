/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './App.js',
    './components/**/*.{js,jsx,ts,tsx}',
    './pages/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--color-background)',
        surface: 'var(--color-surface)',
        text: 'var(--color-text)',
        border: 'var(--color-border)',
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        accent: 'var(--color-accent)'
      },
      boxShadow: {
        primary: '0 10px 20px rgba(47, 62, 158, 0.25)'
      }
    }
  },
  plugins: []
};
