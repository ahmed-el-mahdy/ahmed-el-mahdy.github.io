/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        carbon: {
          950: '#161513',
          900: '#1f1d1a',
          850: '#25221e',
          800: '#2b2723',
          700: '#3f3932',
          600: '#5a5248'
        },
        telemetry: {
          teal: '#2b5b53',
          cyan: '#4a6b73',
          emerald: '#3d6b52',
          amber: '#b45d36'
        }
      },
      fontFamily: {
        brand: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      backgroundImage: {
        'carbon-grid':
          'linear-gradient(to right, rgba(38, 215, 194, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(38, 215, 194, 0.055) 1px, transparent 1px)'
      },
      backgroundSize: {
        'carbon-grid': '64px 64px'
      }
    }
  },
  plugins: []
};
