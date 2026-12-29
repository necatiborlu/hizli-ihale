/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0f4c81",
          dark: "#0a3560",
          light: "#1e6fbf",
          bg: "#eef2ff",
        },
        sidebar: {
          bg: "#0a1628",
          active: "#1a3a6c",
          text: "#8fa3c0",
        },
        accent: {
          green: "#22c55e",
          "green-bg": "#f0fdf4",
          "green-border": "#dcfce7",
          orange: "#f59e0b",
          "orange-bg": "#fff7ed",
          "orange-border": "#ffedd5",
          red: "#ef4444",
          "red-bg": "#fef2f2",
          "red-border": "#fecaca",
        },
        surface: "#f8f9fb",
        muted: "#6b7280",
        secondary: "#9ca3af",
        foreground: "#1a1a2e",
        border: "#e5e7eb",
      },
    },
  },
  plugins: [],
};
