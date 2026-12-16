/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        carbon: {
          950: '#05080d',
          900: '#0a0f17',
          850: '#101622',
          800: '#161b26',
          700: '#242c3c',
          600: '#39455c'
        },
        telemetry: {
          teal: '#26d7c2',
          cyan: '#38bdf8',
          emerald: '#10b981',
          amber: '#f5b84b'
        }
      },
      fontFamily: {
        brand: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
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
