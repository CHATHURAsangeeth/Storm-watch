/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],

  theme: {
    extend: {
      backgroundImage:{
        'footer-part' : " url('../backgroundWatch.jpg')"
      }
    },
  },
  plugins: [],
}

