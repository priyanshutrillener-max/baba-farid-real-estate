/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#071426',
        obsidian: '#080B10',
        royal: '#153B72',
        champagne: '#D7B56D',
        'champagne-light': '#F4ECCB',
        'champagne-muted': '#B39350',
        ivory: '#F5F3EE',
        slatecard: '#0D131C',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #E8CB8B 0%, #D7B56D 45%, #B89146 100%)',
        'gold-subtle': 'linear-gradient(135deg, rgba(215,181,109,0.22) 0%, rgba(215,181,109,0.04) 100%)',
        'navy-vignette': 'radial-gradient(circle at 50% 35%, rgba(21,59,114,0.28) 0%, rgba(7,20,38,0.85) 58%, rgba(8,11,16,0.98) 100%)',
      },
      boxShadow: {
        'gold-glow': '0 0 36px rgba(215, 181, 109, 0.22)',
        'luxury-card': '0 24px 60px rgba(0, 0, 0, 0.52)',
      },
    },
  },
  plugins: [],
};
