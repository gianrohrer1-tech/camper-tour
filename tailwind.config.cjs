module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#f7fbff',
          100: '#eef6ff',
          200: '#d8e9ff',
          500: '#2B6CF6'
        },
        muted: '#9aa4b2'
      },
      borderRadius: {
        '4xl': '1.25rem',
        '5xl': '2rem'
      },
      boxShadow: {
        soft: '0 8px 30px rgba(20,25,30,0.08)',
        glow: '0 12px 40px rgba(43,108,246,0.12)'
      }
    }
  },
  plugins: [],
}
