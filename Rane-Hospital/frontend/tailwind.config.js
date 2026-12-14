/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Exact solid palette sampled from 01_facebook_profile.jpg (Zero gradients, zero neon)
        botanical: "#2D662C",
        "botanical-leaf": "#418339",
        pine: "#1B3B1E",
        sprout: "#A9CD45",
        cobalt: "#124DA5",
        "cobalt-dark": "#0C377A",
        crimson: "#C81D25",
        "sage-wash": "#EEF4E7",
        "sage-mist": "#E1EAD6",
        "sage-border": "#C5D4B5",
        paper: "#F9FAF5",
        ink: "#121814",
        slateink: "#465349"
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", '"Times New Roman"', "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"]
      }
    }
  },
  plugins: []
};
