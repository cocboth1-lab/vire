/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js}", "./public/**/*.html"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Montserrat", "sans-serif"],
      },
      colors: {
        coffee: {
          bg:     "#2a1a12",
          surface:"#342118",
          card:   "#3c2415",
          border: "#4d3424",
          hover:  "#5a4030",
          text:   "#f5ebe0",
          muted:  "#b09888",
          cream:  "#faf3eb",
        },
        caramel: {
          50:  "#fdf8f3",
          100: "#f8ecdd",
          200: "#f0d6b8",
          300: "#e8d5c0",
          400: "#d4a574",
          500: "#c4956a",
          600: "#a0714f",
          700: "#7a5238",
          800: "#5c3a25",
          900: "#3c2415",
        },
      },
      boxShadow: {
        'md-dark': '0 4px 6px -1px rgba(0,0,0,0.4), 0 2px 4px -2px rgba(0,0,0,0.3)',
        'lg-dark': '0 10px 15px -3px rgba(0,0,0,0.5), 0 4px 6px -4px rgba(0,0,0,0.4)',
        'xl-dark': '0 20px 25px -5px rgba(0,0,0,0.6), 0 8px 10px -6px rgba(0,0,0,0.4)',
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease-out",
        "slide-up": "slideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(16px) scale(0.97)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
      },
    },
  },
  plugins: [],
};
