/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#17211b",
        canvas: "#f5f7f4",
        panel: "#ffffff",
        line: "#dfe5df",
        muted: "#667168",
        moss: {
          50: "#eef8f0",
          100: "#d9efde",
          500: "#33884a",
          600: "#24733a",
          700: "#1d5d31"
        },
        amber: "#bd6a19",
        danger: "#c33b38"
      },
      boxShadow: {
        lift: "0 18px 48px rgba(31, 50, 38, 0.10)"
      }
    }
  },
  plugins: []
};
