/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html','./src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: { colors: { nutre: {50:'#E8F3ED',100:'#C9DDD6',500:'#2C5E5A',600:'#234F4A',700:'#1C3F3B'}, sand:'#F8FAF9', accent:'#E8C766'} } },
  plugins: []
}
