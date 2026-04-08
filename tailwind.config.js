/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#ec4899",   // pink
        secondary: "#f472b6", // light pink
        accent: "#f9a8d4",    // soft pink
        background: "#fff1f5", // very light pink bg
        text: "#3f3f46"
      },
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"]
      }
    },
  },
  plugins: [],
}