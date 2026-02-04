import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx,mdx}',
    './src/components/**/*.{ts,tsx,mdx}',
    './src/content/**/*.{mdx}'
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          900: '#0b0f1a',
          800: '#121826',
          700: '#1b2333',
          600: '#2b3245'
        },
        sand: {
          50: '#f7f4f0',
          100: '#efe9e1',
          200: '#e3d7c9'
        },
        aurora: {
          300: '#9dd6ff',
          400: '#6ab9ff',
          500: '#3c8bff',
          600: '#2e63e8'
        },
        plum: {
          300: '#d2b6ff',
          400: '#b48bff',
          500: '#8b63ff'
        },
        moss: {
          400: '#7dc4a0',
          500: '#5aa47f'
        }
      },
      fontFamily: {
        sans: ['var(--font-manrope)', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 12px 40px rgba(15, 23, 42, 0.08)'
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle at top left, rgba(156, 214, 255, 0.45), transparent 45%), radial-gradient(circle at 30% 20%, rgba(210, 182, 255, 0.35), transparent 40%)'
      }
    }
  },
  plugins: [require('@tailwindcss/typography')]
};

export default config;
