/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans:  ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Text"', 'Inter', '"Helvetica Neue"', '"Segoe UI"', 'sans-serif'],
        mono:  ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        // Apple-style neutrals: light grey page, white cards, one blue for actions.
        paper: {
          DEFAULT: '#f5f5f7', // page background
          raised:  '#ffffff', // cards and sheets
          sunk:    '#f5f5f7', // fills inside white cards (chips, inputs)
        },
        ink: {
          DEFAULT: '#1d1d1f', // primary text
          soft:    '#424245', // secondary text
          muted:   '#6e6e73', // metadata / captions
        },
        // Actions and links only.
        accent: {
          DEFAULT: '#0071e3', // filled buttons, focus
          soft:    '#0066cc', // text links
        },
        line: 'rgba(0, 0, 0, 0.1)',
      },
      maxWidth: {
        measure: '38rem',
      },
      animation: {
        'fade-in': 'fade-in 0.7s ease-out both',
        'rise':    'rise 0.7s cubic-bezier(0.25,0.46,0.45,0.94) both',
      },
      keyframes: {
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        rise: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
