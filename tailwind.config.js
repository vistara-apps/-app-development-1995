/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'theme-bg': 'hsl(210, 36%, 15%)',
        'theme-surface': 'hsl(210, 36%, 20%)',
        'theme-border': 'hsl(210, 36%, 32%)',
        'theme-accent': 'hsl(210, 70%, 50%)',
        'theme-primary': 'hsl(210, 40%, 98%)',
        'theme-text-primary': 'hsl(210, 36%, 95%)',
        'theme-text-secondary': 'hsl(210, 36%, 70%)',
      },
      borderRadius: {
        'theme-sm': '6px',
        'theme-md': '10px',
        'theme-lg': '16px',
        'theme-xl': '24px',
      },
      spacing: {
        'theme-xs': '4px',
        'theme-sm': '8px',
        'theme-md': '12px',
        'theme-lg': '16px',
        'theme-xl': '24px',
        'theme-xxl': '32px',
      },
      boxShadow: {
        'theme-card': '0 8px 24px hsla(210, 36%, 15%, 0.12)',
        'theme-dropdown': '0 4px 12px hsla(210, 36%, 15%, 0.10)',
      },
    },
  },
  plugins: [],
}