/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        "light-bg": "#f7f3ff",
        "light-text": "#1a1340",
        "light-card": "#ffffffcc",

        "dark-bg": "#05050b",
        "dark-text": "#e4e4f5",
        "dark-card": "#0e0e18cc",
      },
      boxShadow: {
        neon: "0 0 10px rgba(201,182,255,0.4)",
      },
      backgroundImage: {
        "nebula-dark": "radial-gradient(circle at 20% 30%, rgba(84,0,200,0.2), rgba(0,0,0,1)), radial-gradient(circle at 80% 70%, rgba(255,100,200,0.15), rgba(0,0,0,1))",
        "nebula-light": "radial-gradient(circle at 20% 30%, rgba(200,150,255,0.25), white)",
      }
    }
  },
  plugins: [],
};
