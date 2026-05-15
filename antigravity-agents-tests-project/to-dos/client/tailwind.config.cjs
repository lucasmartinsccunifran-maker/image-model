/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        'surface-2': 'var(--color-surface-2)',
        border: 'var(--color-border)',
        accent: 'var(--color-accent)',
        'accent-glow': 'var(--color-accent-glow)',
        urgent: 'var(--color-urgent)',
        medium: 'var(--color-medium)',
        low: 'var(--color-low)',
        text: 'var(--color-text)',
        'text-muted': 'var(--color-text-muted)',
      }
    },
  },
  plugins: [],
}
