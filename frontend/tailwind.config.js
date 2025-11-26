/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.08)",
      },
      colors: {
        brand: {
          500: "#10b981", // green
          600: "#059669",
          700: "#047857",
          blue: "#2563eb"
        }
      }
    },
  },
  plugins: [],
};
