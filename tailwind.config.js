/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './MyBodyInteractiveHomePage1.html',
    './src/App.js',
    './src/pages/**/*.js',
    './src/components/**/*.js'
  ],
  theme: {
    extend: {
      colors: {
        crimson: '#9F133A',
        raspberry: '#CF366C',
        lightpink: '#FEACEC'
      },
      fontFamily: {
        kefa: [
          'Kefa',
          'Noto Naskh Arabic',
          'Noto Serif Devanagari',
          'Noto Sans Bengali',
          'Noto Sans Hanifi Rohingya',
          'Georgia',
          'serif'
        ]
      }
    }
  },
  plugins: []
};
