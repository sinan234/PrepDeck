/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        jee: {
          blue: '#1e40af',
          cyan: '#0284c7',
          amber: '#d97706',
          emerald: '#059669',
          purple: '#7c3aed',
          rose: '#e11d48',
          slate: '#0f172a',
          dark: '#0b0f19',
          card: '#131b2e',
          border: '#1e293b',
        },
        nta: {
          green: '#10b981',
          red: '#ef4444',
          purple: '#8b5cf6',
          gray: '#6b7280',
          yellow: '#f59e0b',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}
