/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // تم دمج جميع الألوان في مكان واحد
        'primary-green': '#0A6B53',
        'card-blue': '#C1E2EC',
        'border-blue': '#71B5CF',
        'emerald': '#34C759',
        'medical-red': '#FF3B30',
      },
      fontFamily: {
        'arabic': ['Almarai', 'Cairo', 'sans-serif'],
      },
    },
  },
  plugins: [],
}