/** @type {import('tailwindcss').Config} */
export default {
  // Här pekar vi pa alla filer dar Tailwind-klasser kan finnas
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
