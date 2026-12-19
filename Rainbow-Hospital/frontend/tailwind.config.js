/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Solid editorial palette extracted directly from 01_facebook_profile.jpg
        plum: "#6D286B",
        "plum-dark": "#4F1B4E",
        "indigo-ink": "#221F4B",
        "amber-crest": "#E5A94C",
        coral: "#C8434A",
        "teal-care": "#1E6F5C",
        "cobalt-arc": "#2D4C96",
        paper: "#FCF9F5",
        blush: "#F4EEF4",
        "crest-border": "#DCD0DC",
        ink: "#1B1626",
        muted: "#584E65"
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
