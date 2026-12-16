/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Solid botanical editorial palette derived strictly from 02_logo.jpg & 01_facebook_profile.jpg
        canopy: "#1D6333",
        "canopy-deep": "#144925",
        midnight: "#10232E",
        crimson: "#9E2B25",
        "crimson-deep": "#7A1E19",
        ochre: "#C78D20",
        "ochre-soft": "#D9C797",
        paper: "#F9F7F1",
        parchment: "#EFF3EA",
        "card-ivory": "#FCFBF8",
        hairline: "#D4CFC2",
        ink: "#14221C",
        "ink-muted": "#4A5A51"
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
