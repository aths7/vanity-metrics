/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        bg: '#0D0D14',
        surface: '#16161f',
        border: '#222230',
        purple: '#6C4DFF',
        green: '#4ade80',
        red: '#f87171',
        amber: '#F59E0B',
      },
      borderRadius: {
        card: '16px',
        btn: '14px',
        badge: '20px',
      },
    },
  },
  plugins: [],
};
