/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'oklch(1 0 0)',
        mist: 'oklch(0.988 0 0)',
        surface: 'oklch(0.972 0 0)',
        line: 'oklch(0.88 0 0)',
        graphite: 'oklch(0.48 0 0)',
        ink: 'oklch(0.18 0 0)',
        coal: 'oklch(0.12 0 0)'
      },
      boxShadow: {
        soft: '0 18px 50px oklch(0.18 0 0 / 0.1)',
        tight: '0 10px 22px oklch(0.18 0 0 / 0.06)'
      },
      borderRadius: {
        panel: '16px'
      },
      letterSpacing: {
        snug: '-0.03em'
      },
      fontFamily: {
        sans: ['Segoe UI Variable Text', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'sans-serif']
      }
    }
  },
  plugins: []
}
