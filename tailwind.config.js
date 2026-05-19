/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        /** Flat key so utilities `text-mixr-accent` resolve reliably to CSS var */
        "mixr-accent": "rgb(var(--mixr-accent-rgb) / <alpha-value>)",
        mixr: {
          bg: "#000000",
          "off-black": "#181818",
          surface: "#121212",
          border: "#1f1f1f",
          muted: "#737373",
          /** Rail — dark bluish gray vs pure black canvas */
          sidebar: "#1a1f28",
          /** Active nav pill — muted dark purple */
          "nav-active": "#2a2438",
          /** Divider lines between nav groups (cool gray) */
          "sidebar-divider": "#323945",
          /** Rail / upgrade card inner border */
          "sidebar-rule": "#2a313d",
          /** Right edge of rail — subtle cool separation */
          "sidebar-edge": "#252b36",
          /** Inactive nav label (mockup ~ #9CA3AF) */
          "nav-muted": "#9CA3AF",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "10px",
      },
    },
  },
  plugins: [],
};
