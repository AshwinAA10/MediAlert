/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'medialert-bg': '#0A0F1E',
        'medialert-surface': '#111827',
        'medialert-card': '#1A2235',
        'medialert-border': '#1E2D45',
        'medialert-accent': '#00E5A0',
        'medialert-blue': '#5B8FFF',
        'medialert-danger': '#FF6B6B',
        'medialert-warning': '#FFD166',
        'medialert-text': '#F0F4FF',
        'medialert-muted': '#7A8FAF',
      },
      fontFamily: {
        'dm-sans': '"DM Sans", sans-serif',
        'dm-mono': '"DM Mono", monospace',
      },
      borderRadius: {
        phone: '48px',
      },
      spacing: {
        'notch': '34px',
      },
    },
  },
  plugins: [],
}
