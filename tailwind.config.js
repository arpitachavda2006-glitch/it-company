/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#2563EB',
          navy: '#0B1220',
          purple: '#7C3AED',
          cyan: '#06B6D4',
          light: '#F5F7FB',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'tech-glass': '0 24px 60px -15px rgba(11, 18, 32, 0.14)',
        'blue-glow': '0 20px 50px -12px rgba(37, 99, 235, 0.35)',
        'purple-glow': '0 20px 50px -12px rgba(124, 58, 237, 0.35)',
      },
    },
  },
  plugins: [],
}
