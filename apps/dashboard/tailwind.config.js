/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#090D16",
        surface: "#0F1623",
        elevated: "#151E2E",
        borderSubtle: "#1F2A3D",
        borderStrong: "#2B3A55",
        accent: {
          DEFAULT: "#38BDF8",
          indigo: "#6366F1",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
};

