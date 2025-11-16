/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // TODO: Replace these with your exact Figma variables
        brand: {
          50:  "#F2F7FF",
          100: "#E6EFFF",
          200: "#C3D9FF",
          300: "#9FC1FF",
          400: "#6B9EFF",
          500: "#3D7CFF",
          600: "#2E61D6",
          700: "#244CA6",
          800: "#1B3B80",
          900: "#132B5F"
        },
        ink: { DEFAULT: "#0B1220", soft: "#0B1220B3" },
        limey: "#a3ff12"
      },
      boxShadow: {
        soft: "0 8px 30px rgba(0,0,0,0.08)"
      },
      borderRadius: {
        "2xl": "1.25rem"
      }
    },
  },
  plugins: [],
}
