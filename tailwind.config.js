/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#070d18',
          900: '#0b1626',
          850: '#0d1a2d',
          800: '#121f36',
          700: '#1a2c4a',
          600: '#25406a',
        },
        ink: {
          0: '#f5f8fc',
          300: '#c3cfe0',
          500: '#8ea0ba',
          600: '#6b7d98',
        },
        gold: {
          200: '#fff6c2',
          300: '#ffe066',
          400: '#ffcb05',
          500: '#e6b400',
          600: '#b38600',
        },
        amber: {
          400: '#ffb35c',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Helvetica Neue"', 'sans-serif'],
        body: ['Inter', '"Helvetica Neue"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', '"Courier New"', 'monospace'],
      },
      maxWidth: {
        site: '1180px',
      },
      borderRadius: {
        card: '14px',
        xl2: '20px',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(.22,.9,.3,1)',
      },
    },
  },
  plugins: [],
};
