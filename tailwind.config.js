/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1E40AF",
        "primary-dark": "#1E3A8A",
        accent: "#7C3AED",
        success: "#059669",
        warning: "#D97706",
        danger: "#DC2626",
        background: "#F8FAFC",
        surface: "#FFFFFF",
        text: {
          primary: "#1E293B",
          secondary: "#64748B",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "xl": "0.75rem",
        "lg": "0.5rem",
        "md": "0.375rem",
      },
    },
  },
  plugins: [],
};
