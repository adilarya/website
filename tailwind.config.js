/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans:  ['"Instrument Sans"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        mono:  ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        // Cinematic: black page, white text, cool greys. No accent color; the
        // photo is the only image and white is the only highlight.
        paper: {
          DEFAULT: '#000000', // page background
          raised:  '#1a1a1a', // popups and the Terminal banner
          sunk:    '#27272a', // fills inside popups (chips, inputs)
        },
        ink: {
          DEFAULT: '#ffffff', // primary text
          soft:    '#c9ccd1', // secondary text
          muted:   '#9197a1', // metadata / captions
        },
        accent: {
          DEFAULT: '#ffffff', // filled buttons, focus
          soft:    '#ffffff', // text links (underlined)
        },
        line: '#27272a',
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
